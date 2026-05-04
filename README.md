<div align="center">

# 🚀 Career Strategist Dashboard

An AI-powered career strategist that bridges the gap between a candidate's current profile and their target job by providing actionable, data-driven gap analysis and interview preparation.

![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Vite](https://img.shields.io/badge/Vite-B73BFE?style=for-the-badge&logo=vite&logoColor=FFD62E)
![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)
![Flask](https://img.shields.io/badge/Flask-000000?style=for-the-badge&logo=flask&logoColor=white)
![Python](https://img.shields.io/badge/Python-3776AB?style=for-the-badge&logo=python&logoColor=white)
![Google Cloud](https://img.shields.io/badge/Google_Cloud-4285F4?style=for-the-badge&logo=google-cloud&logoColor=white)

</div>

## ✨ Features

- **Dual-Source Input:** Seamlessly upload/paste your Resume and Target Job Description.
- **The "Gap Engine":** An autonomous agent that identifies specific missing keywords, technical frameworks, and soft skills.
- **Real-time Intelligence:** Web Browsing context to fetch the latest interview trends for specific companies.
- **Strategy Roadmap:** A structured output consisting of project ideas to fill gaps and "must-say" talking points.
- **"Anti-Slop" UI:** A sleek, terminal-dashboard hybrid with a high-contrast dark mode.

## 📂 Project Structure

```text
├── frontend/          # React + Vite frontend
├── backend/           # Flask API backend
└── README.md
```

## 🚀 Getting Started

### 1. Backend Setup

```bash
cd backend
python -m venv venv
venv\Scripts\activate   # On Windows
pip install -r requirements.txt
python main.py
```
*The Flask server will start on `http://localhost:8000`*

### 2. Frontend Setup

```bash
cd frontend
npm install
npm run dev
```
*The React app will start on `http://localhost:5173`*

## 🐳 Deployment (Google Cloud Run)

The application is container-ready. 

To deploy:
1. Ensure both frontend and backend are appropriately containerized.
2. Use Google Cloud Run buildpacks or provide standard `Dockerfile` definitions for each service.
# Career-Strategist-Terminal
