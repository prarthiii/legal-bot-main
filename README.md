# Legal AI Assistant 

An AI-powered legal assistant designed to provide **instant legal guidance on Indian laws**.
Built using **React, TypeScript, and OpenRouter API**, this project delivers a modern, responsive UI with intelligent legal responses.

---

##  Features

*  **AI Legal Chat**

  * Ask questions related to Indian laws (IPC, Constitution, GST, etc.)
  * Get instant, AI-generated responses

*  **Case Law & Legal Knowledge**

  * Covers multiple legal domains:

    * Criminal Law
    * Civil Law
    * Family Law
    * Corporate Law

*  **Multi-language Support**

  * Supports English, Hindi, and regional languages

*  **Smart Response System**

  * Context-aware conversation
  * Clean and readable formatted answers

*  **Notes System**

  * Save important responses for later reference

*  **Modern UI/UX**

  * Animated landing page (GSAP)
  * Smooth transitions (Framer Motion)
  * Responsive design

*  **Privacy First**

  * No data stored permanently
  * Secure API communication

---

##  Tech Stack

* **Frontend**

  * React + TypeScript
  * Tailwind CSS
  * GSAP (animations)
  * Framer Motion

* **Backend (API)**

  * OpenRouter AI API

* **Tools**

  * Vite
  * VS Code

---

##  Installation

1. Clone the repository:

```bash
git clone https://github.com/your-username/legal-ai-assistant.git
cd legal-ai-assistant
```

2. Install dependencies:

```bash
npm install
```

3. Add your API key:

Create a `.env` file in the root:

```env
VITE_OPENROUTER_API_KEY=your_api_key_here
```

4. Run the project:

```bash
npm run dev
```

---

##  Project Structure

```
src/
│── App.tsx          # Main UI & logic
│── services/
│     └── gemini.ts  # API handling (OpenRouter)
│── components/      # Reusable UI components
│── styles/          # CSS / Tailwind config
```

---

##  How It Works

1. User enters a legal query
2. Request is sent to OpenRouter API
3. AI processes the query
4. Response is displayed in chat UI

Additional:

* Throttling prevents API spam
* Loading states improve UX

---

##  Limitations

* Not a substitute for professional legal advice
* Depends on API availability and rate limits
* Responses may require verification

---

##  Future Improvements

*  Document upload & analysis
*  Case law search integration
*  Legal document generator
*  Lawyer connect feature
*  Admin dashboard

---

##  Demo

> Add screenshots or screen recording here

---

##  Acknowledgements

* OpenRouter API
* React & Tailwind community
* Legal datasets and public resources

---

##  License

This project is for **educational purposes only**.

---

##  Author

Developed by Prarthita
Computer Engineering Student | AI & Web Developer

---

 If you like this project, consider giving it a star!
