# Diabetes LLM Deployment System

A production-ready deployment system for a fine-tuned large language model specialized in diabetes diagnosis, management, and assessment.

## Features

- **Medical-Grade Safety**: Input validation, output filtering, and medical disclaimers
- **Scalable API**: FastAPI-based REST API with async support
- **Model Serving**: Optimized inference with caching and batching
- **Monitoring**: Health checks, metrics, and audit logging
- **Security**: Authentication, rate limiting, and data privacy
- **Compliance**: HIPAA-ready with audit trails

## Quick Start

```bash
# Install dependencies
pip install -r requirements.txt

# Configure environment
cp .env.example .env
# Edit .env with your settings

# Run the service
python -m uvicorn app.main:app --host 0.0.0.0 --port 8000

# Or use Docker
docker-compose up -d
```

## API Endpoints

- `POST /api/v1/diagnose` - Diabetes risk assessment
- `POST /api/v1/manage` - Management recommendations  
- `POST /api/v1/assess` - General diabetes assessment
- `GET /health` - Health check
- `GET /metrics` - Prometheus metrics

## Safety & Compliance

This system includes multiple safety layers:
- Medical disclaimer injection
- Output content filtering
- Input sanitization
- Audit logging for all interactions
- Rate limiting to prevent abuse

**Important**: This system is for educational/research purposes. Always consult healthcare professionals for medical decisions.