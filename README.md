# 🏥 Patient Management System

A full-stack Patient Management System built using **FastAPI** (Backend) and **React + Bootstrap** (Frontend).

---

## Features

- View All Patients
- Add New Patient
- Edit Patient
- Delete Patient
- Search Patient
- Sort Patients (Height, Weight, BMI)
- BMI Calculation
- Health Verdict
- Responsive Bootstrap UI

---

## Technologies Used

### Backend

- FastAPI
- Pydantic
- Uvicorn
- JSON File Storage

### Frontend

- React
- Bootstrap 5
- Axios
- React Router DOM
- Vite

---

## Project Structure

```
Patient/
│
├── patient.py
├── patients.json
├── requirements.txt
├── README.md
├── .gitignore
│
└── patient-frontend/
    ├── src/
    ├── public/
    ├── package.json
    └── vite.config.js
```

---

## Backend Installation

```bash
pip install -r requirements.txt
```

Run Backend

```bash
python -m uvicorn patient:app --reload
```

---

## Frontend Installation

```bash
cd patient-frontend
npm install
```

Run Frontend

```bash
npm run dev
```


