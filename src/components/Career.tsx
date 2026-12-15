import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          My career <span>&</span>
          <br /> experience
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>

          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Account Manager</h4>
                <h5>3R Waste Management</h5>
              </div>
              <h3>2019 - 2020</h3>
            </div>
            <p>
              Managed accounts, salary distribution, company expenses, and analyzed financial data for operational flow.
            </p>
          </div>

          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Supervisor & Enumerator</h4>
                <h5>SDPI</h5>
              </div>
              <h3>2020 - 2022</h3>
            </div>
            <p>
              Started as an Enumerator for the NSER survey before being promoted to Supervisor, managing data collection and field teams.
            </p>
          </div>

          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Frontend & Full Stack Dev</h4>
                <h5>NexusesDev</h5>
              </div>
              <h3>2023 - 2025</h3>
            </div>
            <p>
              Progressed from Frontend to Full Stack Developer. Led development teams and coordinated projects focusing on responsive design and modern web architectures.
            </p>
          </div>

          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>IT Support Specialist</h4>
                <h5>PLRA</h5>
              </div>
              <h3>2024 - 2025</h3>
            </div>
            <p>
              Ensured continuous technical operations, resolving issues, and providing application support for Punjab's Board of Revenue.
            </p>
          </div>

          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>IT Support Specialist</h4>
                <h5>Punjab Socio-Economic Registry</h5>
              </div>
              <h3>2025 (6 Mos)</h3>
            </div>
            <p>
              Managed technical operations and IT support services to ensure seamless application and workflow activities.
            </p>
          </div>

          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Full Stack Developer</h4>
                <h5>DevDigit</h5>
              </div>
              <h3>Present</h3>
            </div>
            <p>
              Building immersive Full-Stack applications using Next.js. Architecting highly scalable systems for remote clients with a strong UX focus.
            </p>
          </div>

          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Full Stack Developer</h4>
                <h5>Toptal Agency</h5>
              </div>
              <h3>Present</h3>
            </div>
            <p>
              Delivering high-impact full-stack web and software solutions for global clients through Toptal Agency, focusing on scalable architectures, modern UI/UX, and end-to-end product delivery.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
