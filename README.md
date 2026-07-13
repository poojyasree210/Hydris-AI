# 🌊 Hydris AI

## AI-Powered Basin Risk Analysis & Decision Support System

Hydris AI is an intelligent water resource management platform that analyzes basin conditions using environmental parameters, risk scoring, machine learning predictions, and priority-based recommendations.

The system helps identify water stress risks and suggests actionable tasks for better basin management.

---

# 🚀 Features

## 1. Basin Risk Analysis

Users can provide basin parameters:

- Rainfall
- Temperature
- Groundwater level
- Pollution level
- Water demand
- Storage capacity
- Distribution leakage
- Population pressure

The system calculates:

- Risk Score
- Risk Level
- Priority Tasks

---

## 2. Machine Learning Risk Prediction

Hydris AI integrates a machine learning model to predict basin risk levels.

Output:
ML Prediction: HIGH
Confidence: 61%

The ML model learns patterns from historical basin conditions and provides additional risk estimation.

---

## 3. Priority-Based Recommendations

Based on the risk factors, Hydris AI generates tasks such as:

- Initiate groundwater recharge programs
- Reduce water leakage in distribution systems
- Increase water storage capacity
- Monitor pollution sources
- Optimize water demand management

---

## 4. Report Generation

The system generates downloadable reports containing:

- Basin parameters
- Risk score
- Risk classification
- ML prediction
- Confidence score
- Recommended actions

---

## 5. Analysis History

Previous basin analyses are stored and displayed through the reports dashboard.

Stored information includes:

- Input parameters
- Risk score
- Risk level
- ML prediction
- Confidence percentage

---

# 🏗️ System Architecture

User Input
|
↓
Frontend (Next.js)
|
↓
FastAPI Backend
|
├── Risk Engine
|
├── Task Recommendation Engine
|
├── ML Prediction Model
|
└── Database
|
↓
SQLite Database

---

# 🛠️ Tech Stack

## Frontend

- Next.js
- TypeScript
- Tailwind CSS

## Backend

- FastAPI
- Python

## Database

- SQLite
- SQLAlchemy ORM

## Machine Learning

- Python
- Scikit-learn
- Historical basin data based prediction model

---

# 📂 Project Structure

Hydris-AI

├── backend
│ ├── app
│ │ ├── main.py
│ │ ├── database.py
│ │ ├── models.py
│ │ ├── risk_engine.py
│ │ ├── ml_model.py
│ │ ├── task_engine.py
│ │ └── schemas.py
│
├── frontend
│ ├── app
│ ├── components
│ └── public
│
├── docs
│ ├── Architecture.md
│ ├── API.md
│ └── SDD.md
│
└── requirements.txt

---

# ⚙️ Installation & Setup

## Backend Setup

Clone repository:

```bash
git clone <repository-url>

cd Hydris-AI/backend

Create virtual environment:

python -m venv venv

Activate environment:

Windows:

venv\Scripts\activate

Install dependencies:

pip install -r ../requirements.txt

Run backend:

uvicorn app.main:app --reload

Backend runs at:

http://127.0.0.1:8000

API Documentation:

http://127.0.0.1:8000/docs
Frontend Setup

Open another terminal:

cd frontend

Install packages:

npm install

Run frontend:

npm run dev

Frontend runs at:

http://localhost:3000

📊 Sample Output

Example:

{
 "risk_score":125,
 "risk_level":"HIGH",
 "priority_tasks":[
    "Initiate groundwater recharge programs",
    "Reduce water leakage in distribution systems"
 ],
 "ml_prediction":"HIGH",
 "ml_confidence":61
}

🎯 Future Enhancements

GIS-based basin visualization
Real-time weather and satellite data integration
Advanced ML models
IoT sensor integration
Automated water management suggestions
Cloud deployment