## MockMate AI
MockMate AI is a full-stack AI-powered mock interview platform that helps users practice technical interviews. It generates role-specific interview questions using Google's Gemini AI, evaluates responses, and provides detailed feedback with interview history.

## Features
- AI-generated interview questions
- Role and difficulty selection
- AI evaluation and feedback
- Interview history dashboard
- JWT authentication
- Protected routes and APIs
- Responsive UI

## Tech Stack
- Next.js 16
- React
- Tailwind CSS
- MySQL
- Gemini 2.5 Flash API
- JWT Authentication

## Project Structure
```
src/
├── app/
│   ├── api/
│   ├── dashboard/
│   ├── interview/
│   ├── login/
│   └── register/
├── lib/
└── middleware.js
```

## How It Works
1. User registers or logs in.
2. User selects a role and difficulty.
3. Gemini AI generates a complete 10-question interview.
4. Questions are stored locally and displayed one by one.
5. After the interview, all answers are evaluated by Gemini AI.
6. Feedback is stored in MySQL and displayed on the dashboard.

## Environment Variables
Create a `.env.local` file:

```env
GEMINI_API_KEY=your_api_key

JWT_SECRET=your_secret

DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=mockmate
```

## Installation
```bash
git clone <repository-url>

cd mockmate-ai

npm install

npm run dev
```

## Future Improvements
- Voice-based interviews
- PDF interview reports
- Company-specific interview modes
- Live coding interviews
- Public deployment

## Author
Developed by **Sharmin Sayed**
