
import { useLocation, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";

import {
  ArrowLeft,
  CheckCircle,
  MessageSquare,
  Award,
  Home,
  Loader,
  AlertCircle,
  Download,
} from "lucide-react";

import "./Report.css";

function Report() {
  const navigate = useNavigate();
  const location = useLocation();

  const {
    role = "Data Analyst",
    difficulty = "Medium",
    topics = [],
    questions = [],
    answers = {},
  } = location.state || {};

  const candidateName = "Saksham";

  const [evaluations, setEvaluations] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const answeredCount = Object.values(answers).filter(
    (answer) => answer && answer.trim().length > 0
  ).length;

  useEffect(() => {
    const evaluateAnswers = async () => {
      setLoading(true);
      setError("");

      try {
        const results = await Promise.all(
          questions.map(async (question, index) => {
            const answer = answers[index] || "";

            if (!answer.trim()) {
              return { index, data: null };
            }

            try {
              const response = await axios.post(
                "https://prepai-ai-voice-mock-interview.onrender.com/api/evaluate",
                {
                  role,
                  difficulty,
                  question,
                  answer,
                }
              );

              return { index, data: response.data };
            } catch (err) {
              console.error("Evaluation failed:", err);
              return { index, data: null };
            }
          })
        );

        const evaluationData = {};

        results.forEach((result) => {
          evaluationData[result.index] = result.data;
        });

        setEvaluations(evaluationData);

        const failedCount = results.filter(
          (result) =>
            answers[result.index]?.trim() && !result.data
        ).length;

        if (failedCount > 0) {
          setError(
            `${failedCount} answer(s) could not be evaluated. Please check your backend.`
          );
        }
      } catch (err) {
        console.error(err);
        setError("Unable to evaluate your answers.");
      } finally {
        setLoading(false);
      }
    };

    evaluateAnswers();
  }, []);

  const evaluatedResults = Object.values(evaluations).filter(
    (item) => item !== null
  );

  const averageScore = evaluatedResults.length
    ? (
        evaluatedResults.reduce(
          (total, item) => total + item.total_score,
          0
        ) / evaluatedResults.length
      ).toFixed(1)
    : "0.0";

  const downloadPDF = () => {
    window.print();
  };

  return (
    <div className="report-page">

      <div className="report-header">
        <span>INTERVIEW COMPLETED</span>
        <h1>Your Interview Report</h1>
        <p>Here is a summary of your practice session.</p>
      </div>

      <div className="report-info">
        <p><strong>Candidate:</strong> {candidateName}</p>
        <p><strong>Role:</strong> {role}</p>
        <p><strong>Difficulty:</strong> {difficulty}</p>
        <p><strong>Topics:</strong> {topics.join(", ")}</p>
        <p><strong>Date:</strong> {new Date().toLocaleDateString()}</p>
      </div>

      <div className="report-stats">

        <div className="report-stat">
          <CheckCircle size={25} />
          <h2>{questions.length}</h2>
          <p>Total Questions</p>
        </div>

        <div className="report-stat">
          <MessageSquare size={25} />
          <h2>{answeredCount}</h2>
          <p>Answered Questions</p>
        </div>

        <div className="report-stat">
          <Award size={25} />
          <h2>
            {questions.length
              ? Math.round((answeredCount / questions.length) * 100)
              : 0}%
          </h2>
          <p>Completion</p>
        </div>

        <div className="report-stat">
          <Award size={25} />
          <h2>{averageScore}/10</h2>
          <p>Average Demo Score</p>
        </div>

      </div>

      <div className="report-evaluation-status">
        {loading && (
          <p>
            <Loader size={18} />
            Evaluating your answers. Please wait...
          </p>
        )}

        {!loading && !error && (
          <p>
            <CheckCircle size={18} />
            Evaluation completed successfully!
          </p>
        )}

        {error && (
          <p>
            <AlertCircle size={18} />
            {error}
          </p>
        )}
      </div>

      <div className="report-questions">

        <h2>Question-wise Answers and Evaluation</h2>

        {questions.map((question, index) => {
          const evaluation = evaluations[index];

          return (
            <div className="report-question" key={index}>

              <h3>
                Question {index + 1}: {question}
              </h3>

              <p>
                <strong>Your Answer:</strong>
                <br />
                {answers[index]?.trim()
                  ? answers[index]
                  : "No answer recorded."}
              </p>

              {loading && answers[index]?.trim() && (
                <p>Evaluating this answer...</p>
              )}

              {evaluation && (
                <div className="evaluation-result">

                  <h3>Score: {evaluation.total_score}/10</h3>

                  <h4>Performance Scores</h4>

                  {Object.entries(evaluation.scores || {}).map(
                    ([name, score]) => (
                      <p key={name}>
                        <strong>
                          {name.charAt(0).toUpperCase() + name.slice(1)}:
                        </strong>{" "}
                        {score}/10
                      </p>
                    )
                  )}

                  <h4>Feedback</h4>
                  <p>{evaluation.feedback}</p>

                  <h4>Strengths</h4>
                  <ul>
                    {(evaluation.strengths || []).map((item, i) => (
                      <li key={i}>{item}</li>
                    ))}
                  </ul>

                  <h4>Areas to Improve</h4>
                  <ul>
                    {(evaluation.improvements || []).map((item, i) => (
                      <li key={i}>{item}</li>
                    ))}
                  </ul>

                  <small>
                    Evaluation method: {evaluation.evaluation_method}
                  </small>

                </div>
              )}

              {!loading &&
                answers[index]?.trim() &&
                !evaluation && (
                  <p>Evaluation unavailable for this answer.</p>
                )}

            </div>
          );
        })}

      </div>

      <div className="report-note">
        <h3>What's next?</h3>
        <p>
          Review your performance, understand your strengths,
          and work on the improvement areas to prepare for
          your next interview.
        </p>
      </div>

      <div className="report-actions no-print">
        <button
          className="report-download-btn"
          onClick={downloadPDF}
          disabled={loading}
        >
          <Download size={18} />
          Download PDF Report
        </button>

        <button
          className="report-home-btn"
          onClick={() => navigate("/")}
        >
          <Home size={18} />
          Back to Dashboard
        </button>
      </div>

    </div>
  );
}

export default Report;
