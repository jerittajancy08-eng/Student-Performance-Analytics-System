# 🎓 Student Performance Analytics System

<div align="center">

![Python](https://img.shields.io/badge/Python-3.11-blue?style=for-the-badge&logo=python)
![Flask](https://img.shields.io/badge/Flask-Backend-black?style=for-the-badge&logo=flask)
![React](https://img.shields.io/badge/React-Frontend-61DAFB?style=for-the-badge&logo=react)
![Vite](https://img.shields.io/badge/Vite-Build-purple?style=for-the-badge&logo=vite)
![TailwindCSS](https://img.shields.io/badge/TailwindCSS-Styling-38B2AC?style=for-the-badge&logo=tailwind-css)
![Scikit Learn](https://img.shields.io/badge/Scikit--Learn-ML-orange?style=for-the-badge&logo=scikit-learn)

### AI-Powered Student Performance Prediction & Analytics Dashboard

A modern Machine Learning web application that predicts student performance, analyzes academic trends, and provides actionable insights through an interactive analytics dashboard.

</div>

---

# 🌐 Live Demo

### Frontend (Vercel)

https://student-performance-analytics-syste-khaki.vercel.app/

### Backend API (Render)

https://student-performance-analytics-system-2whb.onrender.com

---

# 📸 Screenshots

## Landing Page

![Landing Page](screenshots/landing.png)

---

## Dashboard

![Dashboard](screenshots/dashboard.png)

---

## Student Database

![Student Database](screenshots/students.png)

---

## Analytics

![Analytics](screenshots/analytics.png)

---

## AI Prediction

![Prediction](screenshots/prediction.png)

---

## ML Models

![ML Models](screenshots/models.png)

---

# 🚀 Features

✅ Student Performance Prediction

✅ AI-powered Score Estimation

✅ Pass / Fail Prediction

✅ Personalized Improvement Recommendations

✅ Interactive Dashboard

✅ Student Database

✅ Data Analytics

✅ Performance Visualization

✅ Machine Learning Model Comparison

✅ Modern SaaS-inspired UI

---

# 📊 Dashboard

The dashboard provides:

- Total Students
- Average Score
- Pass Rate
- Fail Rate
- Average Attendance
- Average Study Hours
- Top Performer
- At-Risk Students
- Interactive Charts
- Performance Distribution

---

# 🤖 Machine Learning

The application trains multiple regression models including:

- Linear Regression
- Random Forest Regressor
- Gradient Boosting
- Decision Tree
- Extra Trees Regressor

Evaluation Metrics

- MAE
- RMSE
- R² Score

The best performing model is automatically selected for prediction.

---

# 📁 Project Structure

```
Student-Performance-Analytics-System

│
├── backend
│   ├── app.py
│   ├── train_model.py
│   ├── requirements.txt
│   └── models/
│
├── frontend
│   ├── src
│   ├── public
│   ├── package.json
│   └── vite.config.js
│
├── dataset
│   └── StudentPerformanceFactors.csv
│
└── README.md
```

---

# 🛠 Tech Stack

## Frontend

- React
- Vite
- Tailwind CSS
- Axios
- Recharts
- Framer Motion

## Backend

- Flask
- Flask-CORS
- Pandas
- NumPy
- Scikit-learn
- Joblib

---

# ⚙ Installation

## Clone Repository

```bash
git clone https://github.com/jerittajancy08-eng/Student-Performance-Analytics-System.git
```

---

## Backend

```bash
cd backend

pip install -r requirements.txt

python train_model.py

python app.py
```

Runs on

```
http://localhost:5000
```

---

## Frontend

```bash
cd frontend

npm install

npm run dev
```

Runs on

```
http://localhost:5173
```

---

# 📡 API

## Predict Student Score

```
POST /predict
```

Example Request

```json
{
  "Hours_Studied": 18,
  "Attendance": 90,
  "Parental_Involvement": "High",
  "Access_to_Resources": "High",
  "Extracurricular_Activities": "Yes"
}
```

Response

```json
{
  "predicted_score": 84.2,
  "status": "Pass",
  "recommendation": "Maintain consistent attendance and study habits."
}
```

---

# 🎯 Future Improvements

- Authentication
- Faculty Dashboard
- Student Login
- PDF Report Generation
- Performance History
- Email Notifications
- Real-time Analytics
- AI Chat Assistant

---

# 👨‍💻 Developer

**Jeritta Jancy**

Integrated M.Tech CSE

St. Joseph's College of Engineering

GitHub

https://github.com/jerittajancy08-eng

---

# ⭐ Support

If you found this project useful,

⭐ Star the repository

🍴 Fork the project

📢 Share it with others

---

## 📜 License

MIT License
