# Designer's Quality Checklist

A principled quality framework across every design discipline. Tap an item to check it off — each one tells you *why* it matters, or upload an image and have AI check it for you automatically.

## Features
- **AI-Powered Review:** Upload a screenshot or design image to be automatically evaluated against the checklist using the Google Gemini 1.5 Flash Vision model.
- **Product:** Clarity, Usability, Consistency, Intentionality.
- **Brand:** Identity, System, Voice & Tone, Application.
- **Print:** Production, Typography, Layout.
- **Motion:** Timing & Rhythm, Communication, Craft.
- **Web / UI:** Accessibility, Performance, Responsiveness.
- **Packaging:** Shelf Impact, Information, Material & Production.

## Usage
Simply open the `index.html` file in your web browser! The AI analysis, checklist progress, dark/light theme, and interactions all function completely local-first right from the downloaded file, but connecting the AI requires a secure backend deployment.

## Deployment (Secure Vercel Setup)
To securely process images without leaking your API key to the public, this project includes a serverless backend (`api/analyze.js`). The easiest and recommended way to deploy this is using **Vercel**, which handles the frontend and backend automatically for free.

To put this live on the internet safely:
1. Go to your GitHub account and create a new **empty repository** (do not initialize with a README or gitignore).
2. Upload all the files from this folder (`index.html`, `README.md`, `package.json`, `api/`, etc.) to your new repository.
3. Go to [Vercel](https://vercel.com/) and create a free account.
4. Click **Add New Project**, connect your GitHub account, and select the repository you just created.
5. In the  **Environment Variables**  section, add a new variable:
   - **Key:** `GEMINI_API_KEY`
   - **Value:** *(paste your Google AI Studio API key here)*
6. Click **Deploy**.

Vercel will build everything automatically and provide you with a live URL where your AI-powered checklist is ready to securely analyze user images!
