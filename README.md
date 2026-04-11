# 🚀 Next Step Guide - AI Career Guidance Platform

Next Step Guide is an AI-powered career guidance system built using **Google Cloud Platform (GCP), Flask, and React**.
The platform helps users discover the most suitable career paths based on their **interests, aptitude, and profile data**.

It uses **Gemini AI** for intelligent recommendations and is deployed on **Cloud Run**, ensuring scalability, security, and high availability.

---

## 🧠 Key Features

* 🔐 Secure Authentication (JWT-based)
* 🧠 AI Career Recommendations (Gemini API)
* 📊 Aptitude Testing System
* 📚 Career, College, Exam & Scholarship Explorer
* 👨‍🏫 Counseling Session Booking
* ☁️ Cloud Deployment (GCP Cloud Run)
* ⚡ Scalable and Serverless Architecture

---

## 📸 Screenshots

### 🏠 Home Interface

<p align="center">
  <img src="assets/screenshots/home.png" width="90%" />
</p>

---

### 🔐 Login Interface

<p align="center">
  <img src="assets/screenshots/login.png" width="80%" />
</p>

---

### 📊 Dashboard

<p align="center">
  <img src="assets/screenshots/dashboard.png" width="90%" />
</p>

---

### 🧠 AI Recommendation / Chatbot

<p align="center">
  <img src="assets/screenshots/chatbot.png" width="90%" />
</p>

---

### 📋 Aptitude Test

<p align="center">
  <img src="assets/screenshots/aptitude.png" width="90%" />
</p>

---

## 🏗️ Project Structure

```text
next-step-guide/
│── backend/
│   ├── routes/
│   ├── models/
│   ├── services/
│   └── app.py
│
│── frontend/
│   ├── components/
│   ├── pages/
│   └── assets/
│
│── Dockerfile
│── requirements.txt
│── README.md
```

---

## ☁️ Cloud Architecture

* Frontend → React (UI Layer)
* Backend → Flask (API Layer)
* Database → Cloud SQL (MySQL)
* AI Layer → Gemini API
* Deployment → Google Cloud Run

---

## 🚀 Cloud Run Deployment

This project is deployed as a **single containerized application**:

* Frontend served at `/`
* Backend APIs served at `/api/*`

---

### 🔧 Prerequisites

1. Install Google Cloud SDK
2. Authenticate:

```bash
gcloud auth login
```

3. Set project:

```bash
gcloud config set project YOUR_PROJECT_ID
```

4. Enable services:

```bash
gcloud services enable run.googleapis.com cloudbuild.googleapis.com artifactregistry.googleapis.com
```

---

### 📦 Build the Container

```bash
gcloud builds submit --tag gcr.io/YOUR_PROJECT_ID/next-step-guide
```

---

### 🚀 Deploy to Cloud Run

```bash
gcloud run deploy next-step-guide \
  --image gcr.io/YOUR_PROJECT_ID/next-step-guide \
  --platform managed \
  --region us-central1 \
  --allow-unauthenticated \
  --port 8080
```

---

## 🔐 Environment Variables

* `DB_HOST`
* `DB_USER`
* `DB_PASSWORD`
* `DB_NAME`
* `JWT_SECRET`
* `GEMINI_API_KEY`

---

## 🔧 Local Development

### Backend

```bash
cd backend
pip install -r requirements.txt
python app.py
```

---

### Full Application

* Start backend server
* Open:

```
http://localhost:8080/
```

---

### Frontend Only

* Open `frontend/index.html` using Live Server

---

## 🎯 Purpose of the Project

This project solves real-world problems:

* Lack of structured career guidance
* No personalized recommendations
* Scattered and unreliable information

👉 Provides a **centralized, AI-driven career platform**

---

## 👨‍💻 Author

**Harshit Verma**
☁️ Aspiring Cloud Engineer
📧 [harshitvmr@gmail.com](mailto:harshitvmr@gmail.com)

---

## ⭐ Support

If you like this project, consider giving it a ⭐ on GitHub!
