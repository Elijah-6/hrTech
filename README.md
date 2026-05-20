# AI Interview Question Generator ⚡️

A sleek, modern "Founder" aesthetic web application that generates high-signal, thoughtful behavioral interview questions for any role in seconds. Built for HRTech startups, recruiters, and hiring managers.

## 🌟 Features

- **Instant Question Generation**: Enter a job title and instantly receive 3 targeted behavioral interview questions.
- **AI-Powered (OpenRouter)**: Uses OpenRouter to generate questions, with a robust automatic multi-model fallback system built-in (Gemma, LLaMA 3, Qwen, Minimax, Nemotron).
- **Secure Architecture**: Serverless Vercel backend fully protects your AI API keys.
- **Beautiful UI**: Modern, glass-morphism aesthetic using Tailwind CSS and Lucide React icons.
- **Copy to Clipboard**: Quick-copy functionality for easy sharing and pasting into applicant tracking systems (ATS).

## 🚀 Tech Stack

- **Frontend**: React + Vite, Tailwind CSS, Lucide React (Icons).
- **Backend / API**: Vercel Serverless Functions (Node.js).
- **AI Integration**: OpenRouter API.

## 🛠️ Local Development

### Prerequisites
- Node.js (v18+)
- An [OpenRouter API Key](https://openrouter.ai/)
- Vercel CLI (`npm install -g vercel`)

### Setup Instructions

1. **Clone the repository:**
   ```bash
   git clone https://github.com/Elijah-6/hrTech.git
   cd hrTech
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Configure Environment Variables:**
   Create a `.env` file in the root directory and add your OpenRouter API key:
   ```env
   OPENROUTER_API_KEY=your_openrouter_api_key_here
   ```

4. **Run the local development server:**
   Because the project uses Vercel Serverless Functions (`api/generate.js`), you must run the app using the Vercel CLI to spin up both the React frontend and the backend API locally.
   ```bash
   vercel dev
   ```
   > *Note: Running standard `npm run dev` will only launch the frontend, and the API calls will fail.*

## 🌐 Deployment to Vercel

This application is optimized for zero-config deployment on Vercel.

1. **Deploy to Production:**
   ```bash
   vercel --prod
   ```
2. **Set your Environment Variables:**
   Go to your project dashboard on Vercel -> Settings -> Environment Variables, and add `OPENROUTER_API_KEY`.
3. **Redeploy:**
   Redeploy once to ensure Vercel injects the newly added API key into your serverless functions.

## 🔒 Security Note
This project was refactored to move the OpenRouter API requests from the client-side to a serverless backend function (`api/generate.js`). This heavily mitigates the risk of exposing your API keys, making it safe for public production hosting.
