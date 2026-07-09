#!/usr/bin/env python3
"""
Prediction service for fake news detection
Loads trained model and makes predictions on news text
"""

import pickle
import json
import sys
import os
import re

class FakeNewsDetector:
    def __init__(self, model_key='LOGISTIC', vectorizer_path='ml/vectorizer.pkl'):
        """Initialize the detector with trained model and vectorizer
        model_key: one of LOGISTIC, DECISION_TREE, RANDOM_FOREST
        """
        model_path = self._model_path_for_key(model_key)
        """Initialize the detector with trained model and vectorizer"""
        try:
            with open(model_path, 'rb') as f:
                self.model = pickle.load(f)
            
            with open(vectorizer_path, 'rb') as f:
                self.vectorizer = pickle.load(f)
            
            print("Model and vectorizer loaded successfully", file=sys.stderr)
        except Exception as e:
            print(f"Error loading model: {str(e)}", file=sys.stderr)
            raise
    
    def predict(self, text):
        """
        Predict if news text is fake or real
        
        Args:
            text (str): News article text
            
        Returns:
            dict: Prediction result with confidence scores
        """
        try:
            # Preprocess text to match training cleaning
            def clean_text(s: str) -> str:
                s = str(s).lower()

                # remove urls, emails and www
                s = re.sub(r'https?://\S+', ' ', s)
                s = re.sub(r'www\.[^\s]+', ' ', s)
                s = re.sub(r'\S+@\S+', ' ', s)

                # remove domain-like tokens and common tlds
                s = re.sub(r"\b[\w\.-]+\.(com|net|org|gov|edu|io|co|uk|us|ca|de|fr|ru|cn|info|ly|tv)\b", ' ', s)

                # remove paths or tokens with slashes
                s = re.sub(r'[\w\.-]+\/[\w\./-]+', ' ', s)

                # remove handles and hashtags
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

            cleaned = clean_text(text)
            # Transform text using TF-IDF vectorizer
            text_tfidf = self.vectorizer.transform([cleaned])
            
            # Get prediction and probability
            prediction = self.model.predict(text_tfidf)[0]
            probabilities = self.model.predict_proba(text_tfidf)[0]
            
            # prediction is 0 (fake) or 1 (real)
            # probabilities[0] is probability of fake, probabilities[1] is probability of real
            
            result = {
                'prediction': 'REAL' if prediction == 1 else 'FAKE',
                'confidence': float(max(probabilities)),
                'confidencePercentage': float(max(probabilities) * 100),
                'probabilities': {
                    'fake': float(probabilities[0]),
                    'real': float(probabilities[1])
                }
            }
            
            return result
            
        except Exception as e:
            print(f"Error making prediction: {str(e)}", file=sys.stderr)
            raise
    
    def get_metrics(self, metrics_path='ml/metrics.json'):
        """Load and return model metrics"""
        try:
            with open(metrics_path, 'r') as f:
                return json.load(f)
        except Exception as e:
            print(f"Error loading metrics: {str(e)}", file=sys.stderr)
            raise

def main():
    """CLI interface for testing predictions"""
    if len(sys.argv) < 2:
        print("Usage: python predict.py <news_text> [MODEL_KEY]")
        print("MODEL_KEY: LOGISTIC (default), DECISION_TREE, RANDOM_FOREST")
        sys.exit(1)

    text = sys.argv[1]
    model_key = sys.argv[2] if len(sys.argv) > 2 else 'LOGISTIC'

    detector = FakeNewsDetector(model_key=model_key)
    result = detector.predict(text)
    
    print(json.dumps(result, indent=2))

def _model_path_for_key_static(key: str) -> str:
    mapping = {
        'LOGISTIC': 'ml/model_logistic.pkl',
        'DECISION_TREE': 'ml/model_decision_tree.pkl',
        'RANDOM_FOREST': 'ml/model_random_forest.pkl'
    }
    return mapping.get(key.upper(), mapping['LOGISTIC'])

setattr(FakeNewsDetector, '_model_path_for_key', staticmethod(_model_path_for_key_static))

if __name__ == '__main__':
    main()
