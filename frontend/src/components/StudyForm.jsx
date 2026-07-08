function StudyForm({
  name,
  setName,
  subjects,
  setSubjects,
  hours,
  setHours,
  examDate,
  setExamDate,
  syllabus,
  setSyllabus,
  loading,
  handleGenerate,
}) {
  return (
    <section className="study-form" id="planner">

      <h2>Create Your AI Study Plan</h2>

      <input
        type="text"
        placeholder="👤 Your Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <input
        type="text"
        placeholder="📚 Subjects (Math, Physics...)"
        value={subjects}
        onChange={(e) => setSubjects(e.target.value)}
      />

      <input
        type="number"
        placeholder="⏰ Study Hours Per Day"
        value={hours}
        onChange={(e) => setHours(e.target.value)}
      />

      <input
        type="date"
        value={examDate}
        onChange={(e) => setExamDate(e.target.value)}
      />

      <label className="upload-label">
        📄 Upload Syllabus (PDF / TXT)
      </label>

      <input
        type="file"
        accept=".pdf,.txt"
        onChange={(e) => setSyllabus(e.target.files[0])}
      />

      {syllabus && (
        <p className="file-name">
          ✅ {syllabus.name}
        </p>
      )}

      <button
        onClick={handleGenerate}
        disabled={loading}
      >
        {loading
          ? "⏳ Generating..."
          : "✨ Generate AI Study Plan"}
      </button>

    </section>
  );
}

export default StudyForm;