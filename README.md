# 🚀 ATS Scan Pro — AI Resume Evaluator

An intelligent ATS (Applicant Tracking System) resume analyzer that evaluates resumes against a target job role using AI.
Built with React, TypeScript, and Google Gemini.

---

## ✨ Features

* 📄 Upload resume (PDF/DOC)
* 🎯 Role-based ATS scoring
* 🧠 AI-powered resume analysis
* 📊 Detailed score breakdown
* ⚡ Modern glassmorphism UI
* 📱 Responsive design

---

## 🛠️ Tech Stack

* React + TypeScript
* Vite
* Tailwind CSS
* Google Gemini API
* Recharts

---

## 📦 Project Structure

```
ats-scan-pro/
├── components/
├── services/
├── App.tsx
├── index.tsx
├── index.html
├── types.ts
├── package.json
└── vite.config.ts
```

---

## 🚀 Run Locally

### 1️⃣ Clone the repo

```bash
git clone https://github.com/YOUR_USERNAME/ats-scan-pro.git
cd ats-scan-pro
```

---

### 2️⃣ Install dependencies

```bash
npm install
```

---

### 3️⃣ Add your Gemini API key

Create a file named:

```
.env.local
```

Add:

```env
API_KEY=your_gemini_api_key_here
```

⚠️ **Never commit your API key**

---

### 4️⃣ Start development server

```bash
npm run dev
```

App will run at:

```
http://localhost:5173
```

---

## 📊 How It Works

1. User uploads resume
2. Resume is converted to base64
3. Gemini analyzes resume against target role
4. ATS score + feedback is generated
5. Results visualized in dashboard

---

## 🎯 Scoring Criteria

* Keyword match — 30
* Resume structure — 20
* Skills relevance — 20
* Formatting — 15
* Experience impact — 15

**Total: 100**

---

## 🔒 Environment Variables

| Variable  | Description           |
| --------- | --------------------- |
| `API_KEY` | Google Gemini API key |

---

## 🚧 Future Improvements

* 🔍 Real ATS keyword database
* 📈 Resume comparison mode
* 🌐 Deploy to cloud
* 🧪 Consistent scoring model
* 🎨 UI polish

---

## 👩‍💻 Author

**Guneet Kaur**
3rd Year CSE Student

---

