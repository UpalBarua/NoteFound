import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { BrowserRouter, Routes, Route } from "react-router";
import Signup from "./pages/Signup.jsx";
import { Toaster } from "react-hot-toast";
import Signin from "./pages/Signin.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />} />
        <Route path="/sign-up" element={<Signup></Signup>} />
        <Route path="/sign-in" element={<Signin></Signin>} />
      </Routes>
      <Toaster />
    </BrowserRouter>
  </StrictMode>,
);
