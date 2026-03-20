// Logic.jsx
import { useState, useEffect } from "react";
import Login from "./Login";
import Register from "./Register"; // assume you have a Register component
import Chat from "./Chat"; // assume your main chat component

export default function AppLogic() {
  const [view, setView] = useState("landing"); // landing | login | register | chat

  useEffect(() => {
    // Add event listeners for buttons only after DOM is ready
    const loginBtn = document.getElementById("loginBtn");
    const registerBtn = document.getElementById("registerBtn");

    loginBtn?.addEventListener("click", () => setView("login"));
    registerBtn?.addEventListener("click", () => setView("register"));

    return () => {
      loginBtn?.removeEventListener("click", () => setView("login"));
      registerBtn?.removeEventListener("click", () => setView("register"));
    };
  }, []);

  // Render view based on state
  if (view === "login") return <Login setView={setView} />;
  if (view === "register") return <Register setView={setView} />;
  if (view === "chat") return <Chat />;

  // Default landing page UI
  return (
    <div className="h-screen w-screen flex flex-col items-center justify-center bg-gradient-to-r from-blue-700 to-blue-500">
      <h1 className="text-4xl font-bold text-white mb-8">Welcome to LegalBot</h1>
      <div className="space-x-4">
        <button
          id="loginBtn"
          className="btn btn-primary px-6 py-3 rounded-full shadow-lg hover:scale-105 transition-all duration-200"
        >
          Login
        </button>
        <button
          id="registerBtn"
          className="btn btn-secondary px-6 py-3 rounded-full shadow-lg hover:scale-105 transition-all duration-200"
        >
          Register
        </button>
      </div>
    </div>
  );
}