# AI Resume Analyzer

An AI-powered Resume Analyzer that evaluates resumes and provides insights into ATS compatibility using Google's Gemini AI.

## Features

- Upload resumes in PDF format.
- Analyze resumes using Gemini AI.
- Generate an ATS compatibility score.
- Identify technical skills and work experience.
- Highlight strengths and areas for improvement.
- Provide actionable resume improvement suggestions.
- Responsive React user interface.
- Loading indicators and error handling.

## Tech Stack

**Frontend**
- React.js
- JavaScript
- Tailwind CSS
- Axios
- Vite

**Backend**
- Node.js
- Express.js
- JavaScript
- Google Gemini API
- Multer
- PDF parsing

## Project Structure

```text
ai-resume-analyzer/
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── routes/
│   ├── services/
│   ├── utils/
│   └── server.js
│
├── frontend/
│   ├── public/
│   └── src/
│       ├── components/
│       ├── services/
│       ├── App.jsx
│       └── main.jsx
│
├── .gitignore
└── README.md
```

## Security

API keys and environment variables are stored in local environment files and are not committed to GitHub.

## Future Improvements

- TypeScript implementation of the frontend.
- Additional resume analysis capabilities.
- Further UI and user experience improvements.

## Prerequisites

- Node.js
- npm
- Google Gemini API Key

## Installation and Setup

### 1. Clone the repository

git clone https://github.com/Rohini-Goudappagol/ai-resume-analyzer.git

cd ai-resume-analyzer

### 2. Backend Setup

cd backend

npm install

Create a `.env` file inside the backend folder.

Add your Gemini API key:

GEMINI_API_KEY=your_gemini_api_key_here

Start the backend:

npm start

Backend runs on http://localhost:5000

### 3. Frontend Setup

Open a new terminal from the project root.

cd frontend

npm install

Start the frontend:

npm run dev

Open the local URL displayed by Vite in your browser.

## API Endpoint

POST /api/resume/analyze

Request Content-Type: multipart/form-data

Field name: resume