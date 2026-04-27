# Full-Stack Form App — Express + Flask

A full-stack contact form application with an **Express.js** frontend and a **Flask** backend.

## 📁 Folder Structure

```
docker_assignment/
├── frontend/                # Express + Node.js frontend
│   ├── app.js               # Express server (port 3000)
│   ├── package.json
│   ├── views/
│   │   └── index.ejs        # Form page (EJS template)
│   └── public/
│       ├── css/
│       │   └── style.css    # Styles
│       └── js/
│           └── main.js      # Client-side form logic
│
├── backend/                 # Flask backend
│   ├── app.py               # Flask server (port 5000)
│   └── requirements.txt     # Python dependencies
│
└── README.md
```

## 🚀 Getting Started

### 1. Start the Flask Backend

```bash
cd backend
pip install -r requirements.txt
python app.py
```

> Flask will run on **http://localhost:5000**

### 2. Start the Express Frontend

```bash
cd frontend
npm install
npm start
```

> Express will run on **http://localhost:3000**

### 3. Use the App

Open **http://localhost:3000** in your browser, fill out the form, and submit. The data is sent as JSON to the Flask backend at `/submit`.

## 🔗 API Endpoints (Flask)

| Method | Endpoint       | Description                     |
|--------|----------------|---------------------------------|
| GET    | `/`            | Health check                    |
| POST   | `/submit`      | Submit form data (JSON)         |
| GET    | `/submissions` | List all submissions (debug)    |

## ⚙️ Tech Stack

- **Frontend:** Node.js, Express, EJS, Vanilla CSS & JS
- **Backend:** Python, Flask, Flask-CORS
