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