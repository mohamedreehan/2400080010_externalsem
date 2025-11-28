import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import StudentFeedbackForm from "./StudentFeedbackForm.jsx"; // <- exact filename

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <StudentFeedbackForm />
  </StrictMode>
);
