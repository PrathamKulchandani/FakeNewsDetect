#!/usr/bin/env python3
import pandas as pd
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.model_selection import cross_val_score, StratifiedKFold
from sklearn.linear_model import LogisticRegression
from sklearn.tree import DecisionTreeClassifier
from sklearn.ensemble import RandomForestClassifier
from sklearn.pipeline import make_pipeline
import re


def clean_text(s: str) -> str:
  s = str(s).lower()
  s = re.sub(r'https?://\S+', ' ', s)
  s = re.sub(r'www\.[^\s]+', ' ', s)
  s = re.sub(r'\S+@\S+', ' ', s)
  s = re.sub(r"\b[\w\.-]+\.(com|net|org|gov|edu|io|co|uk|us|ca|de|fr|ru|cn|info|ly|tv)\b", ' ', s)
  s = re.sub(r'[\w\.-]+\/[\w\./-]+', ' ', s)
  s = re.sub(r'@\w+', ' ', s)
  s = re.sub(r'#\w+', ' ', s)
  blacklist = [
    'reuters', 'washington', 'washingtonreuters', 'washington reuters', 'washingtonpost', 'nytimes', 'newyorktimes', 'cnn', 'bbc', 'ap',
    'getty', 'gettyimages', 'shutterstock', 'photo', 'photograph', 'image', 'images', 'pic', 'jpg', 'jpeg', 'png', 'gif', 'video',
    'twitter', 'twittercom', 'twitter com', 'facebook', 'instagram', 'youtube', 'yahoo', 'reddit', 'tiktok', 'via', 'credit', 'caption', 'file'
  ]
  for b in blacklist:
    s = re.sub(r"\b" + re.escape(b) + r"\b", ' ', s)
  s = re.sub(r'[^a-z\s]', ' ', s)
  s = re.sub(r'\s+', ' ', s).strip()
  return s


fake = pd.read_csv('attached_assets/Fake_1761495689245.csv')
real = pd.read_csv('attached_assets/True_1761495689246.csv')

fake['content'] = fake['title'].fillna('') + ' ' + fake['text'].fillna('')
real['content'] = real['title'].fillna('') + ' ' + real['text'].fillna('')

df = pd.concat([fake.assign(label=0), real.assign(label=1)], ignore_index=True)
df = df[df['content'].str.strip()!='']

# Apply cleaning to content before evaluation
df['content'] = df['content'].apply(clean_text)

X = df['content']
y = df['label']

skf = StratifiedKFold(n_splits=5, shuffle=True, random_state=42)
# Match vectorizer settings used in training
vec = TfidfVectorizer(max_features=3000, ngram_range=(1,2), min_df=10, stop_words='english')

models = {
  'Logistic': LogisticRegression(max_iter=1000, random_state=42),
  # Reverted tree hyperparameters to earlier conservative settings (before last regularization change)
  'DT': DecisionTreeClassifier(random_state=42, class_weight='balanced', max_depth=30, min_samples_leaf=5),
  'RF': RandomForestClassifier(n_estimators=200, random_state=42, class_weight='balanced', n_jobs=-1)
}

for name, m in models.items():
  pipe = make_pipeline(vec, m)
  scores = cross_val_score(pipe, X, y, cv=skf, scoring='f1')
  print(name, "F1 scores:", scores, "mean:", scores.mean())
