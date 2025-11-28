import React, { useState } from "react";

export default function StudentFeedbackForm() {
  const [name, setName] = useState("");
  const [course, setCourse] = useState("");
  const [rating, setRating] = useState("");
  const [components, setComponents] = useState("");
  const [file, setFile] = useState(null);

  const [errors, setErrors] = useState({});
  const [successMessage, setSuccessMessage] = useState("");

  function validate() {
    const e = {};
    if (!name.trim()) e.name = "Name is required.";
    if (!course.trim()) e.course = "Course is required.";
    if (!rating) e.rating = "Rating is required.";
    if (!components.trim()) e.components = "Please give feedback on components.";
    if (!file) e.file = "Please upload a file (image/pdf).";
    else {
      // optional: restrict file size to 5MB and types
      const allowed = ["image/png", "image/jpeg", "application/pdf", "image/jpg"];
      if (!allowed.includes(file.type)) e.file = "Only PNG/JPG/PDF files allowed.";
      if (file.size > 5 * 1024 * 1024) e.file = "File must be smaller than 5 MB.";
    }
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  function handleFileChange(e) {
    const f = e.target.files && e.target.files[0];
    setFile(f || null);
    // clear file error when user selects a file
    setErrors((prev) => ({ ...prev, file: undefined }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    setSuccessMessage("");
    if (!validate()) return;

    // Build a summary object to log
    const formDataSummary = {
      name,
      course,
      rating,
      components,
      fileName: file ? file.name : null,
      fileSizeBytes: file ? file.size : null,
      submittedAt: new Date().toISOString(),
    };

    // Log to console as requested
    console.log("Student feedback submitted:", formDataSummary);

    // Show a success message to the user
    setSuccessMessage("Feedback submitted successfully — thank you!");

    // Optionally clear the form
    setName("");
    setCourse("");
    setRating("");
    setComponents("");
    setFile(null);

    // reset file input value (target the input by id)
    const fileInput = document.getElementById("feedback-file-input");
    if (fileInput) fileInput.value = "";
  }

  return (
    <div className="max-w-xl mx-auto p-6 bg-white rounded-2xl shadow-lg">
      <h2 className="text-2xl font-semibold mb-4">Student Feedback Form</h2>
      <form onSubmit={handleSubmit} noValidate>
        <div className="mb-4">
          <label className="block mb-1">Name</label>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full border rounded p-2"
            placeholder="Your full name"
          />
          {errors.name && <p className="text-sm text-red-600 mt-1">{errors.name}</p>}
        </div>

        <div className="mb-4">
          <label className="block mb-1">Course</label>
          <input
            value={course}
            onChange={(e) => setCourse(e.target.value)}
            className="w-full border rounded p-2"
            placeholder="Course name (e.g. Data Structures)"
          />
          {errors.course && <p className="text-sm text-red-600 mt-1">{errors.course}</p>}
        </div>

        <div className="mb-4">
          <label className="block mb-1">Rating</label>
          <select
            value={rating}
            onChange={(e) => setRating(e.target.value)}
            className="w-full border rounded p-2"
          >
            <option value="">-- select rating --</option>
            <option value="1">1 - Poor</option>
            <option value="2">2 - Fair</option>
            <option value="3">3 - Good</option>
            <option value="4">4 - Very Good</option>
            <option value="5">5 - Excellent</option>
          </select>
          {errors.rating && <p className="text-sm text-red-600 mt-1">{errors.rating}</p>}
        </div>

        <div className="mb-4">
          <label className="block mb-1">Components Feedback</label>
          <textarea
            value={components}
            onChange={(e) => setComponents(e.target.value)}
            rows={4}
            className="w-full border rounded p-2"
            placeholder="Tell us what you thought about the course components, labs, assignments..."
          />
          {errors.components && <p className="text-sm text-red-600 mt-1">{errors.components}</p>}
        </div>

        <div className="mb-4">
          <label className="block mb-1">Upload File (optional: screenshot / assignment / notes)</label>
          <input
            id="feedback-file-input"
            type="file"
            onChange={handleFileChange}
            accept="image/png, image/jpeg, application/pdf"
            className="w-full"
          />
          {errors.file && <p className="text-sm text-red-600 mt-1">{errors.file}</p>}
          {file && (
            <p className="text-sm mt-2">Selected: {file.name} ({Math.round(file.size / 1024)} KB)</p>
          )}
        </div>

        <div className="flex items-center gap-3">
          <button
            type="submit"
            className="px-4 py-2 rounded-xl bg-sky-600 text-white hover:opacity-90"
          >
            Submit Feedback
          </button>
          <button
            type="button"
            onClick={() => {
              setName("");
              setCourse("");
              setRating("");
              setComponents("");
              setFile(null);
              setErrors({});
              setSuccessMessage("");
              const fileInput = document.getElementById("feedback-file-input");
              if (fileInput) fileInput.value = "";
            }}
            className="px-3 py-2 rounded-xl border"
          >
            Reset
          </button>
        </div>

        {successMessage && (
          <div className="mt-4 p-3 rounded bg-green-50 border border-green-200 text-green-800">
            {successMessage}
          </div>
        )}
      </form>
    </div>
  );
}
