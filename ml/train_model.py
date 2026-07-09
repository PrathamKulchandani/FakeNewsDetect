#!/usr/bin/env python3
"""
Fake News Detection Model Training Script
Trains a Logistic Regression classifier using TF-IDF vectorization
"""

import pandas as pd
import numpy as np
import re
from sklearn.model_selection import train_test_split
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.linear_model import LogisticRegression
from sklearn.tree import DecisionTreeClassifier
from sklearn.ensemble import RandomForestClassifier
from sklearn.calibration import CalibratedClassifierCV
from sklearn.metrics import accuracy_score, precision_score, recall_score, f1_score, classification_report
import pickle
import json
import os

def load_and_prepare_data():
    """Load and prepare the fake and real news datasets"""
    print("Loading datasets...")
    
    # Load fake news dataset
    fake_df = pd.read_csv('attached_assets/Fake_1761495689245.csv')
    fake_df['label'] = 0  # 0 for fake
    
    # Load real news dataset
    real_df = pd.read_csv('attached_assets/True_1761495689246.csv')
    real_df['label'] = 1  # 1 for real
    
    print(f"Loaded {len(fake_df)} fake news articles")
    print(f"Loaded {len(real_df)} real news articles")
    
    # Combine datasets
    df = pd.concat([fake_df, real_df], ignore_index=True)
    
    # Combine title and text for better feature extraction
    df['content'] = df['title'].fillna('') + ' ' + df['text'].fillna('')
    
    # Remove rows with empty content
    df = df[df['content'].str.strip() != '']

    # Preprocess content to remove common source tokens, urls and media artifacts
    def clean_text(s: str) -> str:
        s = str(s).lower()

        # remove urls, emails and www
        s = re.sub(r'https?://\S+', ' ', s)
        s = re.sub(r'www\.[^\s]+', ' ', s)
        s = re.sub(r'\S+@\S+', ' ', s)

        # remove domain-like tokens and common tlds (e.g., example.com, sub.example.co.uk)
        s = re.sub(r'\b[\w\.-]+\.(com|net|org|gov|edu|io|co|uk|us|ca|de|fr|ru|cn|info|ly|tv)\b', ' ', s)

        # remove paths or tokens with slashes
        s = re.sub(r'[\w\.-]+\/[\w\./-]+', ' ', s)

        # remove handles and hashtags
        s = re.sub(r'@\w+', ' ', s)
        s = re.sub(r'#\w+', ' ', s)

        # expanded blacklist of media/source tokens and common media artifacts
        blacklist = [
            # newswire / publishers
            'reuters', 'washington', 'washingtonreuters', 'washington reuters', 'washingtonpost', 'nytimes', 'newyorktimes', 'cnn', 'bbc', 'ap', 'associated press',
            'dailymail', 'theguardian', 'guardian', 'huffpost', 'forbes', 'breitbart', 'vice', 'usatoday',
            # image / media tokens
            'getty', 'gettyimages', 'shutterstock', 'photo', 'photograph', 'image', 'images', 'pic', 'pic.', 'jpg', 'jpeg', 'png', 'gif', 'video',
            # social platforms and urls
            'twitter', 'twittercom', 'twitter com', 'facebook', 'instagram', 'youtube', 'yahoo', 'reddit', 'redditcom', 'instagramcom', 'tiktok',
            # common leak tokens and short artifacts
            'via', 'credit', 'caption', 'file', 'filephoto', 'file photo', 'online', 'reported', 'report', 'sourced', 'source'
        ]

        # remove blacklist words as whole words
        for b in blacklist:
            s = re.sub(r"\b" + re.escape(b) + r"\b", ' ', s)

        # remove non-letter characters and collapse whitespace
        s = re.sub(r'[^a-z\s]', ' ', s)
        s = re.sub(r'\s+', ' ', s).strip()
        return s

    df['content'] = df['content'].apply(clean_text)

    # Remove exact duplicate articles (content) to avoid leakage / train-test overlap
    before = len(df)
    df = df.drop_duplicates(subset=['content'])
    after = len(df)
    removed = before - after
    if removed > 0:
        print(f"Removed {removed} exact duplicate articles from combined dataset")
    
    print(f"Total articles: {len(df)}")
    
    return df

def train_model(df):
    """Train the fake news detection model"""
    print("\nPreparing data for training...")
    
    # Split data into train and test sets
    X = df['content']
    y = df['label']
    
    X_train, X_test, y_train, y_test = train_test_split(
        X, y, test_size=0.2, random_state=42, stratify=y
    )
    
    print(f"Training set size: {len(X_train)}")
    print(f"Test set size: {len(X_test)}")
    
    # Create TF-IDF vectorizer with reduced features for memory efficiency
    print("\nCreating TF-IDF vectorizer...")
    vectorizer = TfidfVectorizer(
        max_features=3000,  # Reduced to 3000 features for memory efficiency
        ngram_range=(1, 2),  # Use unigrams and bigrams
        min_df=10,  # Increased min_df to reduce features
        max_df=0.7,  # Reduced max_df to filter common words
        stop_words='english'
    )
    
    # Transform training data
    X_train_tfidf = vectorizer.fit_transform(X_train)
    X_test_tfidf = vectorizer.transform(X_test)
    
    print(f"TF-IDF feature matrix shape: {X_train_tfidf.shape}")
    
    # We'll train three models: Logistic Regression, Decision Tree, Random Forest
    models = {}
    metrics_all = {}

    # Logistic Regression
    print("\nTraining Logistic Regression model...")
    clf_logistic = LogisticRegression(
        max_iter=1000,
        random_state=42,
        C=1.0,
        solver='lbfgs'
    )
    clf_logistic.fit(X_train_tfidf, y_train)
    y_pred = clf_logistic.predict(X_test_tfidf)
    accuracy = accuracy_score(y_test, y_pred)
    precision = precision_score(y_test, y_pred)
    recall = recall_score(y_test, y_pred)
    f1 = f1_score(y_test, y_pred)
    print_metrics = lambda name, a, p, r, f: (print(f"\n{name} Performance:"),
                                               print(f"Accuracy:  {a:.4f} ({a*100:.2f}%)"),
                                               print(f"Precision: {p:.4f} ({p*100:.2f}%)"),
                                               print(f"Recall:    {r:.4f} ({r*100:.2f}%)"),
                                               print(f"F1 Score:  {f:.4f} ({f*100:.2f}%)"))
    print_metrics('Logistic Regression', accuracy, precision, recall, f1)
    print("\nDetailed Classification Report:")
    print(classification_report(y_test, y_pred, target_names=['Fake', 'Real']))
    models['LOGISTIC'] = clf_logistic
    metrics_all['LOGISTIC'] = {
        'accuracy': float(accuracy),
        'precision': float(precision),
        'recall': float(recall),
        'f1Score': float(f1),
        'trainingSize': int(len(X_train)),
        'testSize': int(len(X_test))
    }

    # Decision Tree (use class_weight to mitigate class imbalance)
    # Use conservative tree settings and calibrate probabilities to avoid extreme 0/1 outputs
    print("\nTraining Decision Tree model...")
    # Stronger regularization to reduce overfitting and extreme probabilities
    base_dt = DecisionTreeClassifier(random_state=42, class_weight='balanced', max_depth=20, min_samples_leaf=10)
    # Calibrate to get better probability estimates
    clf_dt = CalibratedClassifierCV(estimator=base_dt, cv=3, method='sigmoid')
    clf_dt.fit(X_train_tfidf, y_train)
    y_pred_dt = clf_dt.predict(X_test_tfidf)
    accuracy = accuracy_score(y_test, y_pred_dt)
    precision = precision_score(y_test, y_pred_dt)
    recall = recall_score(y_test, y_pred_dt)
    f1 = f1_score(y_test, y_pred_dt)
    print_metrics('Decision Tree', accuracy, precision, recall, f1)
    print("\nDetailed Classification Report (Decision Tree):")
    print(classification_report(y_test, y_pred_dt, target_names=['Fake', 'Real']))
    models['DECISION_TREE'] = clf_dt
    metrics_all['DECISION_TREE'] = {
        'accuracy': float(accuracy),
        'precision': float(precision),
        'recall': float(recall),
        'f1Score': float(f1),
        'trainingSize': int(len(X_train)),
        'testSize': int(len(X_test))
    }

    # Random Forest (use class_weight and more estimators). Calibrate probabilities for better confidence outputs
    print("\nTraining Random Forest model...")
    # Increase estimators and regularize depth/leaf size to reduce memorization
    base_rf = RandomForestClassifier(n_estimators=300, random_state=42, class_weight='balanced', max_depth=20, min_samples_leaf=5, n_jobs=-1)
    clf_rf = CalibratedClassifierCV(estimator=base_rf, cv=3, method='sigmoid')
    clf_rf.fit(X_train_tfidf, y_train)
    y_pred_rf = clf_rf.predict(X_test_tfidf)
    accuracy = accuracy_score(y_test, y_pred_rf)
    precision = precision_score(y_test, y_pred_rf)
    recall = recall_score(y_test, y_pred_rf)
    f1 = f1_score(y_test, y_pred_rf)
    print_metrics('Random Forest', accuracy, precision, recall, f1)
    print("\nDetailed Classification Report (Random Forest):")
    print(classification_report(y_test, y_pred_rf, target_names=['Fake', 'Real']))
    models['RANDOM_FOREST'] = clf_rf
    metrics_all['RANDOM_FOREST'] = {
        'accuracy': float(accuracy),
        'precision': float(precision),
        'recall': float(recall),
        'f1Score': float(f1),
        'trainingSize': int(len(X_train)),
        'testSize': int(len(X_test))
    }

    return models, vectorizer, metrics_all

def save_model_and_artifacts(models_dict, vectorizer, metrics_dict):
    """Save all trained models, vectorizer, and metrics"""
    print("\nSaving models and artifacts...")

    # Create ml directory if it doesn't exist
    os.makedirs('ml', exist_ok=True)

    # Save each model under a distinct filename
    for key, model in models_dict.items():
        fname = f'ml/model_{key.lower()}.pkl'
        with open(fname, 'wb') as f:
            pickle.dump(model, f)
        print(f"Saved model to {fname}")

    # Save vectorizer
    with open('ml/vectorizer.pkl', 'wb') as f:
        pickle.dump(vectorizer, f)
    print("Saved vectorizer to ml/vectorizer.pkl")

    # Save metrics (per-model)
    with open('ml/metrics.json', 'w') as f:
        json.dump(metrics_dict, f, indent=2)
    print("Saved metrics to ml/metrics.json")

    print("\n✅ Training complete!")

def main():
    """Main training pipeline"""
    print("=" * 60)
    print("Fake News Detection Model Training")
    print("=" * 60)
    
    # Load data
    df = load_and_prepare_data()
    
    # Train models
    models, vectorizer, metrics = train_model(df)

    # Save artifacts
    save_model_and_artifacts(models, vectorizer, metrics)

if __name__ == '__main__':
    main()
