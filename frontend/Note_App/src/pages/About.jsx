import "./About.css";

export default function About() {
  return (
    <div className="about-page">
      {/* Header */}
      <section className="about-header">
        <h2>About <span>NoteApp</span></h2>
        <img
          className="about-logo"
          src="https://img.freepik.com/premium-vector/book-education-logo-template-vector-illustration-design_677077-4724.jpg"
          alt="About NoteApp"
        />
        <p>
          NoteApp is a simple yet powerful note-taking application built using{" "}
          <strong>React</strong>, <strong>Express</strong>, and{" "}
          <strong>MongoDB</strong>.  
          It allows you to <em>create</em>, <em>view</em>, <em>update</em>, and{" "}
          <em>delete</em> notes seamlessly.
        </p>
      </section>

      {/* Mission & Vision */}
      <section className="mission">
        <h3>🎯 Our Mission</h3>
        <p>
          To make note-taking simple, organized, and accessible for everyone.
          Whether you’re a student, professional, or just someone who loves
          organizing ideas, NoteApp is designed to help you.
        </p>

        <h3>🚀 Our Vision</h3>
        <p>
          To become the most user-friendly, lightweight, and secure note-taking
          solution that can be accessed anytime, anywhere.
        </p>
      </section>

      {/* Key Features */}
      <section className="features">
        <h3>✨ Key Features</h3>
        <ul>
          <li>✅ Create, edit, and delete notes instantly</li>
          <li>✅ Simple and clean user interface</li>
          <li>✅ Built on the MERN stack for speed and scalability</li>
          <li>✅ Responsive design for mobile and desktop</li>
          <li>✅ Secure storage with MongoDB</li>
        </ul>
      </section>

      {/* Technologies */}
      <section className="technologies">
        <h3>🛠️ Technologies Used</h3>
        <div className="tech-list">
          <div className="tech-card">
            <img src="https://cdn-icons-png.flaticon.com/512/919/919851.png" alt="React" />
            <p>React</p>
          </div>
          <div className="tech-card">
            <img src="https://cdn-icons-png.flaticon.com/512/919/919825.png" alt="Node.js" />
            <p>Node.js</p>
          </div>
          <div className="tech-card">
            <img src="https://cdn-icons-png.flaticon.com/512/919/919828.png" alt="Express" />
            <p>Express</p>
          </div>
          <div className="tech-card">
            <img src="https://cdn-icons-png.flaticon.com/512/919/919836.png" alt="MongoDB" />
            <p>MongoDB</p>
          </div>
        </div>
      </section>
    </div>
  );
}
