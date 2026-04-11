# Use official Python image
FROM python:3.12-slim

# Set working directory inside the container
WORKDIR /app

# Optional: install system dependencies (can help for some Python packages)
RUN apt-get update && apt-get install -y build-essential && rm -rf /var/lib/apt/lists/*

# Copy backend requirements and install them
COPY backend/requirements.txt ./backend/requirements.txt
RUN pip install --no-cache-dir -r backend/requirements.txt

# Copy backend code into the image
COPY backend/ ./backend/

# Copy built frontend files (dist) into the image
# (dist/ is created by `npm run build`)
COPY dist/ ./dist/

# Environment variables for Flask / Cloud Run
ENV PORT=8080
ENV FLASK_ENV=production
ENV PYTHONUNBUFFERED=1

# Move into backend folder to run the app from there
WORKDIR /app/backend

# Expose port 8080 (for local testing – Cloud Run ignores this)
EXPOSE 8080

# Start app using gunicorn (production WSGI server)
# app:app => app.py (module) and app = Flask(...) in it
CMD ["gunicorn", "-b", "0.0.0.0:8080", "app:app"]
