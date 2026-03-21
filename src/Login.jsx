import { useState } from "react";

export default function Login({ setView, setUser }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState(false);

const handleRegister = async (e) => {
  e.preventDefault();

  try {
    const res = await fetch("http://localhost:5000/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password }),
    });

    const data = await res.json();

    // ✅ FIRST check error
    if (!res.ok) {
      console.error(data);
      alert(data.msg);
      return;
    }

    // ✅ THEN store correct user
    localStorage.setItem("user", JSON.stringify({
      _id: data.user._id,
      username: data.user.username
    }));

    // ✅ success
    setSuccess(true);

    // ✅ small delay is fine
    setTimeout(() => setView("chat"), 1000);

  } catch (err) {
    console.error(err);
    alert("Server error");
  }
};

  return (
    <div className="flex h-screen flex-col justify-center px-6 py-12 lg:px-8 bg-gray-900">
      {/* Heading */}
      <div className="sm:mx-auto sm:w-full sm:max-w-sm">
        <h2 className="mt-10 text-center text-2xl font-bold tracking-tight text-white">
          Sign in to Your Account
        </h2>
      </div>

      {/* Form */}
      <div className="mt-10 sm:mx-auto sm:w-full sm:max-w-sm">
        <form onSubmit={handleRegister} className="space-y-6">
          {/* USERNAME */}
          <div>
            <label htmlFor="username" className="block text-sm font-medium text-gray-100">
              Username
            </label>
            <div className="mt-2">
              <input
                id="username"
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
                placeholder="Enter your username"
                className="block w-full rounded-md bg-white/5 px-3 py-1.5 text-base text-white outline-1 -outline-offset-1 outline-white/10 placeholder:text-gray-500 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-500"
              />
            </div>
          </div>

          {/* PASSWORD */}
          <div>
            <div className="flex items-center justify-between">
              <label htmlFor="password" className="block text-sm font-medium text-gray-100">
                Password
              </label>
              <div className="text-sm">
                <button
                  type="button"
                  className="font-semibold text-indigo-400 hover:text-indigo-300"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>
            </div>
            <div className="mt-2">
              <input
                id="password"
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                placeholder="Enter your password"
                className="block w-full rounded-md bg-white/5 px-3 py-1.5 text-base text-white outline-1 -outline-offset-1 outline-white/10 placeholder:text-gray-500 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-500"
              />
            </div>
          </div>

          {/* SUBMIT */}
          <div>
            <button
              type="submit"
              className="flex w-full justify-center rounded-md bg-indigo-500 px-3 py-1.5 text-sm font-semibold text-white hover:bg-indigo-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500"
            >
              Login
            </button>
          </div>
        </form>

        {/* LOGIN LINK */}
        <p className="mt-10 text-center text-sm text-gray-400">
          New to LawSage?{" "}
          <span
            onClick={() => setView("register")}
            className="font-semibold text-indigo-400 hover:text-indigo-300 cursor-pointer"
          >
            Register Yourself
          </span>
        </p>
      </div>

      {/* SUCCESS MODAL */}
      {success && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/50 z-50">
          <div className="bg-gray-800 w-80 p-5 rounded-lg text-center shadow-lg">
            <h2 className="text-xl font-bold text-white">Login Successful</h2>
            <p className="text-gray-200">Redirecting...</p>
          </div>
        </div>
      )}

      {/* ERROR MODAL */}
      {error && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/50 z-50">
          <div className="bg-gray-800 w-80 p-5 rounded-lg text-center shadow-lg">
            <h2 className="text-xl font-bold text-white">Registration Failed</h2>
            <p className="text-gray-200">Username may already exist or invalid data</p>
            <button
              onClick={() => setError(false)}
              className="mt-4 rounded-md bg-indigo-500 px-4 py-2 text-white hover:bg-indigo-400"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}