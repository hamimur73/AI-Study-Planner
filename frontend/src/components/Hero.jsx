function Hero() {
  return (
    <section className="hero">

      <h1>
        AI Powered Study Planner
      </h1>

      <p>
        Upload your syllabus, analyze your subjects,
        and generate a personalized study plan using
        Google Gemini AI.
      </p>

      <div className="hero-box">

        <div className="hero-card">
          📚
          <h3>AI Study Plan</h3>
        </div>

        <div className="hero-card">
          📄
          <h3>Syllabus Analysis</h3>
        </div>

        <div className="hero-card">
          ⏳
          <h3>Exam Countdown</h3>
        </div>

        <div className="hero-card">
          📈
          <h3>Progress Tracking</h3>
        </div>

      </div>

    </section>
  );
}

export default Hero;