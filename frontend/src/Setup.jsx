
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { ArrowLeft, ArrowRight } from "lucide-react";
import "./Setup.css";

function Setup() {
  const navigate = useNavigate();

  const [role, setRole] = useState("Data Analyst");
  const [difficulty, setDifficulty] = useState("Medium");
  const [count, setCount] = useState("5");
  const [topics, setTopics] = useState(["Python"]);
  const [loading, setLoading] = useState(false);

  const availableTopics = [
    "Python",
    "SQL",
    "DSA",
    "React",
    "JavaScript",
    "DBMS",
    "HR",
    "Projects"
  ];

  const toggleTopic = (topic) => {
    setTopics((prev) =>
      prev.includes(topic)
        ? prev.filter((item) => item !== topic)
        : [...prev, topic]
    );
  };

  const startInterview = async () => {
    if (topics.length === 0) {
      alert("Please select at least one topic.");
      return;
    }

    setLoading(true);

    try {
      const response = await axios.post(
        "https://prepai-ai-voice-mock-interview.onrender.com/api/questions",
        {
          role: role,
          topics: topics,
          difficulty: difficulty,
          count: Number(count)
        }
      );

      const questions = response.data.questions;

      if (!questions || questions.length === 0) {
        alert("No questions found. Please select another topic.");
        return;
      }

      navigate("/interview", {
        state: {
          role,
          difficulty,
          count,
          topics,
          questions
        }
      });

    } catch (error) {
      console.error("Question API error:", error);
      alert(
        "Could not connect to the backend. Make sure FastAPI is running."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="setup-page">

      <button className="back-btn" onClick={() => navigate("/")}>
        <ArrowLeft size={18} /> Back to Dashboard
      </button>

      <div className="setup-heading">
        <span>LET'S GET YOU READY</span>
        <h1>Set up your interview.</h1>
        <p>
          Customize your practice session before meeting your AI interviewer.
        </p>
      </div>

      <div className="setup-card">

        <label>Target Role</label>
        <select
          value={role}
          onChange={(e) => setRole(e.target.value)}
        >
          <option>Data Analyst</option>
          <option>Full Stack Developer</option>
          <option>Python Developer</option>
          <option>Software Engineer</option>
          <option>Data Scientist</option>
        </select>

        <label>Select Interview Topics</label>
        <div className="topic-options">
          {availableTopics.map((topic) => (
            <button
              type="button"
              key={topic}
              className={topics.includes(topic) ? "selected" : ""}
              onClick={() => toggleTopic(topic)}
            >
              {topic}
            </button>
          ))}
        </div>

        <label>Difficulty Level</label>
        <div className="difficulty-options">
          {["Easy", "Medium", "Hard"].map((level) => (
            <button
              type="button"
              key={level}
              className={difficulty === level ? "selected" : ""}
              onClick={() => setDifficulty(level)}
            >
              {level}
            </button>
          ))}
        </div>

        <label>Number of Questions</label>
        <select
          value={count}
          onChange={(e) => setCount(e.target.value)}
        >
          <option value="5">5 Questions</option>
          <option value="10">10 Questions</option>
          <option value="15">15 Questions</option>
        </select>

        <div className="summary">
          <h3>Interview Summary</h3>
          <p>Role: {role}</p>
          <p>Topics: {topics.join(", ") || "None selected"}</p>
          <p>Difficulty: {difficulty}</p>
          <p>Questions: {count}</p>
        </div>

        <button
          className="begin-btn"
          onClick={startInterview}
          disabled={loading}
        >
          {loading ? "Generating Questions..." : "Start Interview"}
          {!loading && <ArrowRight size={18} />}
        </button>

      </div>
    </div>
  );
}

export default Setup;
