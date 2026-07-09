# AI Fake News Detection System

## Overview
A full-stack web application that uses machine learning to detect fake news articles. The system analyzes news text and provides predictions with confidence scores, helping users verify the authenticity of news content.

## Project Architecture

### Frontend (React + TypeScript)
- **Hero Section**: Eye-catching landing with AI-themed background and CTA
- **Model Metrics**: Real-time display of model performance (accuracy, precision, recall, F1)
- **News Detector**: Main interface for analyzing news articles with results visualization
- **How It Works**: Educational section explaining the ML pipeline
- **Trust & Transparency**: Dataset info, methodology, and limitations

### Backend (Express + Python)
- **Express Server**: API endpoints for predictions and metrics
- **Python ML Service**: Logistic Regression model with TF-IDF vectorization
- **Training Data**: 44,910 articles (23,491 fake, 21,419 real)

### Tech Stack
- Frontend: React, TypeScript, Tailwind CSS, Shadcn UI, TanStack Query
- Backend: Express.js, Python, scikit-learn, pandas
- ML Model: Logistic Regression with TF-IDF vectorization

## Dataset
- **Fake News**: 23,491 articles (`attached_assets/Fake_1761495689245.csv`)
- **Real News**: 21,419 articles (`attached_assets/True_1761495689246.csv`)
- **Total**: 44,910 labeled articles

## Features Implemented
✅ Complete UI with hero, metrics, detector, educational sections
✅ Data schemas for predictions and model metrics
✅ Responsive design with beautiful loading/error states
✅ SEO optimization with meta tags
✅ Accessibility features with data-testid attributes
✅ ML model trained with 98.84% accuracy (exceeds 90% target)
✅ Logistic Regression with TF-IDF vectorization
✅ Prediction API endpoint (/api/predict)
✅ Model metrics API endpoint (/api/metrics)
✅ Full integration between frontend and backend
✅ Real-time predictions with confidence scores

## Model Performance
- **Accuracy**: 98.84%
- **Precision**: 98.54%
- **Recall**: 99.04%
- **F1 Score**: 98.79%
- **Training Set**: 35,918 articles
- **Test Set**: 8,980 articles

## API Endpoints
1. **POST /api/predict**: Analyze news text and get prediction
   - Request: `{ "text": "news article text" }`
   - Response: `{ "prediction": "FAKE|REAL", "confidence": 0.98, "confidencePercentage": 98.0 }`

2. **GET /api/metrics**: Get model performance metrics
   - Response: `{ "accuracy": 0.98, "precision": 0.98, "recall": 0.99, "f1Score": 0.98, ... }`

## Design System
- Primary color: Blue (#2563eb) - Trust and technology
- Success: Green - Authentic news
- Destructive: Red - Fake news
- Typography: Inter (sans), JetBrains Mono (monospace)
- Spacing: Consistent 6-8-12-16-24 scale
- Components: Shadcn UI with custom styling

## User Journey
1. User lands on hero section
2. Views model performance metrics
3. Pastes/types news article in detector
4. Clicks "Analyze Article" button
5. Receives prediction with confidence score
6. Views color-coded result (red=fake, green=real)
7. Learns about methodology in "How It Works"
8. Understands limitations in "Trust & Transparency"

## Recent Changes (2025-10-26)
- Created complete frontend with all components
- Generated AI neural network hero background
- Configured SEO meta tags
- Implemented data schemas for predictions and metrics
- Built responsive, accessible UI following design guidelines
