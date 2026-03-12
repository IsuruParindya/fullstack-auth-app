import { useState } from "react";

export default function SignIn({ onSwitch }: { onSwitch: () => void }) {
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");

  const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();

  const res = await fetch("http://localhost:3000/api/signin", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  });

  const data = await res.json();

  if (data.success) {
    alert("Signed in successfully!");
  } else {
    alert(data.message);
  }
};

  return (
    <div className="min-h-screen bg-gray-950 flex items-center justify-center">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-md p-10 bg-white/5 rounded-2xl border border-white/10"
      >
        <h1 className="text-3xl text-white mb-2">Welcome back</h1>
        <p className="text-gray-500 mb-8 text-sm">Sign in to your account</p>

        <div className="mb-5">
          <label className="block text-gray-400 text-sm mb-2">Email</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl 
                       text-white focus:outline-none focus:border-violet-500"
            placeholder="you@example.com"
          />
        </div>

        <div className="mb-8">
          <label className="block text-gray-400 text-sm mb-2">Password</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl 
                       text-white focus:outline-none focus:border-violet-500"
            placeholder="••••••••"
          />
        </div>

        <button
          type="submit"
          className="w-full py-3 bg-violet-600 hover:bg-violet-500 text-white 
                     rounded-xl transition-colors font-medium"
        >
          Sign in
        </button>

        <p className="text-center text-gray-500 text-sm mt-6">
          No account?{" "}
          <a onClick={onSwitch} className="text-violet-400 hover:underline cursor-pointer">
            Create one
          </a>
        </p>
      </form>
    </div>
  );
}