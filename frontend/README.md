PrepAI – AI Voice Mock Interview

Practise interviews, build confidence, and improve one answer at a time.
PrepAI is a voice-based mock interview application that I developed to make interview practice easier and more interactive.
The idea behind this project was to create a simple platform where users can practise answering interview questions, use their microphone to record responses, and receive feedback through a final performance report.
Instead of just reading questions and preparing answers, users can experience a more interview-like practice session.

 ✨ Features

- Custom Interview Setup: Select your interview role, difficulty level and topics.
- Question Generation: Get interview questions based on the selected topics.
- Voice Interaction: Record your answers using your microphone.
- Answer Evaluation: Receive scores and feedback based on your responses.
- Performance Report: Review your answers, scores, strengths and areas for improvement.
- PDF Report: Download your interview report for future reference.
- Database Storage: Store interview sessions and submitted answers.

 🛠️ Technologies Used

Frontend
- React.js
- Vite
- CSS
- JavaScript
- Axios
- Lucide React

Backend
- Python
- FastAPI
- Uvicorn

Database
- SQLite

📁 Project Structure

```text
ai-voice-mock-interview/
│
├── frontend/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── Setup.jsx
│   │   ├── Interview.jsx
│   │   ├── Report.jsx
│   │   ├── Report.css
│   │   └── index.css
│   └── package.json
│
├── backend/
│   ├── main.py
│   ├── database.py
│   ├── requirements.txt
│   └── prepai.db
│
└── README.md
```

🚀 Getting Started

Follow these steps to run the project on your computer.

1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

```bash
cd PrepAI-AI-Voice-Mock-Interview
```

2. Start the backend

Open a terminal:

```bash
cd backend
```

Install the required Python packages:

```bash
pip install -r requirements.txt
```

Start the FastAPI server:

```bash
python -m uvicorn main:app --reload
```

The backend will run at:

`http://127.0.0.1:8000`

You can also explore the API documentation at:

`http://127.0.0.1:8000/docs`

 3. Start the frontend

Open another terminal:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open the local URL shown in your terminal, usually:

`http://localhost:5173`

📊 How It Works

1. Open PrepAI and configure your interview.
2. Choose the role, difficulty and topics.
3. Start the mock interview.
4. Read each question and record your response.
5. Submit your answers for evaluation.
6. View your final performance report.
7. Download the report as a PDF.

🧠 About the Evaluation

The current version uses an offline, rule-based evaluation approach. It considers aspects such as answer relevance, keywords, response length and clarity to generate scores and feedback.

This is an initial implementation, and there is room to improve the evaluation system further.

🔮 Future Improvements

Some features I would like to explore in future versions include:

- More personalised and detailed answer feedback.
- AI-powered interview evaluation.
- More realistic voice-based conversations.
- Additional interview categories and question sets.
- Interview progress tracking and performance history.
- Improved user experience and dashboardAbout This Project

I built PrepAI as a practical project to explore frontend development, backend APIs, database integration and voice-based user interaction.

While developing it, I got hands-on experience connecting a React frontend with a Python FastAPI backend, handling interview data and building a complete application workflow.

This project is still open to improvements, and I look forward to making it better as I continue learning.

