import { useState } from "react";
import SignIn from "./components/SignIn";
import SignUp from "./components/SignUp";

export default function App() {
  const [page, setPage] = useState<"signin" | "signup">("signin");

  return page === "signin" 
    ? <SignIn onSwitch={() => setPage("signup")} />
    : <SignUp onSwitch={() => setPage("signin")} />;
}