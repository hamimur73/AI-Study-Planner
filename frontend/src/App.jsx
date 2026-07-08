import { useState } from "react";
import "./App.css";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import StudyForm from "./components/StudyForm";
import Loader from "./components/Loader";
import ResultCard from "./components/ResultCard";
import Footer from "./components/Footer";

function App() {
  const [name, setName] = useState("");
  const [subjects, setSubjects] = useState("");
  const [hours, setHours] = useState("");
  const [examDate, setExamDate] = useState("");
  const [syllabus, setSyllabus] = useState(null);

  const [studyPlan, setStudyPlan] = useState("");
  const [loading, setLoading] = useState(false);

  const handleGenerate = async () => {
    if (!name || !subjects || !hours || !examDate) {
      alert("Please fill all fields.");
      return;
    }

    setLoading(true);
    setStudyPlan("");

    try {
      const formData = new FormData();

      formData.append("name", name);
      formData.append("subjects", subjects);
      formData.append("hours", hours);
      formData.append("examDate", examDate);

      if (syllabus) {
        formData.append("syllabus", syllabus);
      }

      const response = await fetch("https://ai-study-planner-backend-6hm6.onrender.com/generate", {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        throw new Error("Backend Error");
      }

      const data = await response.json();

      setStudyPlan(data.study_plan);
    } catch (error) {
      console.log(error);
      alert("Failed to connect to Backend.");
    }

    setLoading(false);
  };

  return (
    <>
      <Navbar />

      <Hero />

      <StudyForm
        name={name}
        setName={setName}
        subjects={subjects}
        setSubjects={setSubjects}
        hours={hours}
        setHours={setHours}
        examDate={examDate}
        setExamDate={setExamDate}
        syllabus={syllabus}
        setSyllabus={setSyllabus}
        loading={loading}
        handleGenerate={handleGenerate}
      />

      {loading ? (
        <Loader />
      ) : (
        <ResultCard studyPlan={studyPlan} />
      )}

      <Footer />
    </>
  );
}

export default App;