import { useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  Mic,
  History,
  Settings,
  Bell,
  ArrowRight,
  Clock,
  Trophy,
  Target,
  PlayCircle,
  Code,
  Database,
  Brain
} from "lucide-react";

import "./App.css";

function App(){
  const navigate = useNavigate();
  return (
    <div className="app">
      <aside className="sidebar">
        <h2 className="logo">Prep<span>AI.</span></h2>

        <p className="menu-title">MENU</p>

        <nav>
          <a className="active"><LayoutDashboard /> Dashboard</a>
          <a><Mic /> Mock Interviews</a>
          <a><History /> Interview History</a>
          <a><Settings /> Settings</a>
        </nav>

        <div className="sidebar-bottom">
          <div className="profile">
            <div className="avatar">M</div>
            <div>
              <strong>Saksham</strong>
              <small>Candidate</small>
            </div>
          </div>
        </div>
      </aside>

      <main className="main">
        <header className="topbar">
          <div>
            <h3>Dashboard</h3>
            <p>Your personal interview preparation space</p>
          </div>
          <button className="notification">
            <Bell size={20} />
          </button>
        </header>

        <section className="welcome">
          <div>
            <span className="tag">YOUR AI INTERVIEW PARTNER</span>
            <h1>Practice makes<br /> <span>perfect.</span></h1>
            <p>
              Build confidence, improve your answers and
              get interview-ready with your AI interviewer.
            </p>
           <button
  className="start-btn"
  onClick={() => navigate("/setup")}
>
  Start an Interview <ArrowRight size={18} />
</button>
          </div>
          <div className="welcome-icon">
            <Mic size={75} />
            <span>AI POWERED</span>
          </div>
        </section>

        <section className="stats">
          <div className="stat-card">
            <div className="stat-icon purple"><Mic /></div>
            <p>Total Interviews</p>
            <h2>0</h2>
            <small>Start your first session</small>
          </div>

          <div className="stat-card">
            <div className="stat-icon blue"><Clock /></div>
            <p>Practice Time</p>
            <h2>0 min</h2>
            <small>Time spent practising</small>
          </div>

          <div className="stat-card">
            <div className="stat-icon orange"><Trophy /></div>
            <p>Average Score</p>
            <h2>--</h2>
            <small>Complete an interview first</small>
          </div>
        </section>

        <section className="section">
          <div className="section-heading">
            <div>
              <h2>Start practising</h2>
              <p>Choose what you want to prepare for.</p>
            </div>
          </div>

          <div className="topic-grid">
            <div className="topic-card">
              <Code />
              <h3>Technical Interview</h3>
              <p>Python, JavaScript, DSA and more.</p>
              <span>Explore <ArrowRight size={15} /></span>
            </div>

            <div className="topic-card">
              <Database />
              <h3>Data & SQL</h3>
              <p>SQL, databases and data analytics.</p>
              <span>Explore <ArrowRight size={15} /></span>
            </div>

            <div className="topic-card">
              <Brain />
              <h3>HR Interview</h3>
              <p>Communication and behavioural questions.</p>
              <span>Explore <ArrowRight size={15} /></span>
            </div>
          </div>
        </section>

        <section className="empty-history">
          <div className="history-icon"><Target /></div>
          <h3>Your interview journey starts here!</h3>
          <p>You haven't completed any interviews yet.</p>
        </section>
      </main>
    </div>
  );
}

export default App;
