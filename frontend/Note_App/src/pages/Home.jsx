import { Link } from "react-router-dom";
import "./Home.css";

export default function Home() {
  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero">
        <h1>Welcome to <span>NoteApp 📝</span></h1>
        <p className="subtitle">
          Organize your notes easily and keep everything in one place.
        </p>
        <img
          className="hero-img"
          src="https://img.freepik.com/free-vector/vector-notebook-silhouette-design_779267-1820.jpg?semt=ais_hybrid&w=740&q=80"
          alt="Notebook"
        />
        <div className="hero-buttons">
          <Link to="/notes" className="btn primary">View Notes</Link>
          <Link to="/create" className="btn secondary">Create Note</Link>
        </div>
      </section>

      {/* Features Section */}
      <section className="features">
        <h2>Why Use NoteApp?</h2>
        <div className="feature-list">
          <div className="feature-card">
            <img
              src="https://cdn-icons-png.flaticon.com/512/2921/2921222.png"
              alt="Easy"
            />
            <h3>Simple & Easy</h3>
            <p>Quickly create, edit, and delete notes without any hassle.</p>
          </div>
          <div className="feature-card">
            <img
              src="https://cdn-icons-png.flaticon.com/512/1828/1828640.png"
              alt="Organize"
            />
            <h3>Stay Organized</h3>
            <p>Categorize and manage your notes effectively in one place.</p>
          </div>
          <div className="feature-card">
            <img
              src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
              alt="Accessible"
            />
            <h3>Accessible Anywhere</h3>
            <p>Access your notes from any device, anytime you want.</p>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="cta">
        <h2>Start Taking Notes Today!</h2>
        <p>
          Boost your productivity by keeping your thoughts, tasks, and reminders
          in one place.
        </p>
        <Link to="/create" className="btn primary">Create Your First Note</Link>
      </section>
    </div>
  );
}
