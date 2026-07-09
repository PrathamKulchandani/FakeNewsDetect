#!/usr/bin/env python3
import pandas as pd
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.feature_selection import chi2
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

# Apply cleaning to content before feature inspection
df['content'] = df['content'].apply(clean_text)

X = df['content']
y = df['label']

vec = TfidfVectorizer(max_features=3000, ngram_range=(1,2), min_df=10, stop_words='english')
Xt = vec.fit_transform(X)

chi2score, pvals = chi2(Xt, y)
features = vec.get_feature_names_out()
idx = chi2score.argsort()[::-1]
print('Top tokens most associated with label (high chi2):')
for i in idx[:50]:
    print(features[i], chi2score[i])
