# Lightweight Python image
FROM python:3.12-slim

WORKDIR /app

# Install dependencies first to improve Docker layer caching
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

# Copy the Flask application
COPY . .

# Gunicorn listens on all container interfaces
EXPOSE 8000

CMD ["gunicorn", "--bind=0.0.0.0:8000", "--workers=2", "--timeout=600", "app:app"]
