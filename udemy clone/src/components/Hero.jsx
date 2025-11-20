import "./Hero.css";

function Hero() {
  return (
    <section className="hero">
      <div className="hero-container">
        <div className="hero-content">
          <div className="hero-card">
            <h1 className="hero-title">Jump into learning — for less</h1>
            <p className="hero-subtitle">
              If you're new to Udemy, we've got good news: For a limited time,
              courses start at just £259.99 for new learners!
            </p>
            <button className="hero-btn">Sign up now</button>
          </div>
        </div>
        <div className="hero-image">
          <img
            src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&h=450&fit=crop"
            alt="Learning illustration"
            onError={(e) => {
              e.target.style.display = "none";
              e.target.parentElement.style.background =
                "linear-gradient(135deg, #667eea 0%, #764ba2 100%)";
            }}
          />
        </div>
      </div>
    </section>
  );
}

export default Hero;
