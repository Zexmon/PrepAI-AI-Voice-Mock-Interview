
import { useState, useEffect, useRef } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  Mic,
  MicOff,
  Volume2,
  SkipForward,
  ChevronLeft,
} from "lucide-react";
import "./Interview.css";

function Interview() {
  const navigate = useNavigate();
  const location = useLocation();

  const {
    role = "Data Analyst",
    difficulty = "Medium",
    topics = ["Python"],
    questions: receivedQuestions = [],
  } = location.state || {};

  const questions = receivedQuestions;
  const totalQuestions = questions.length;

  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState({});
  const [transcript, setTranscript] = useState("");
  const [status, setStatus] = useState("Ready");

  const recognitionRef = useRef(null);
  const transcriptRef = useRef("");

  useEffect(() => {
    return () => {
      recognitionRef.current?.stop();
      window.speechSynthesis?.cancel();
    };
  }, []);

  // Save the current answer
  const saveAnswer = (text) => {
    transcriptRef.current = text;

    setTranscript(text);

    setAnswers((previous) => ({
      ...previous,
      [current]: text,
    }));
  };

  // Read question aloud
  const speakQuestion = () => {
    if (!("speechSynthesis" in window)) {
      alert("Speech is not supported in this browser.");
      return;
    }

    window.speechSynthesis.cancel();

    const speech = new SpeechSynthesisUtterance(
      questions[current]
    );

    speech.rate = 0.95;

    speech.onstart = () => setStatus("Speaking");
    speech.onend = () => setStatus("Ready");
    speech.onerror = () => setStatus("Ready");

    window.speechSynthesis.speak(speech);
  };

  // Start microphone
  const startListening = () => {
    const SpeechRecognition =
      window.SpeechRecognition ||
      window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      alert("Please use Google Chrome for voice recognition.");
      return;
    }

    if (recognitionRef.current) {
      recognitionRef.current.stop();
    }

    const listener = new SpeechRecognition();

    listener.lang = "en-IN";
    listener.continuous = true;
    listener.interimResults = true;

    listener.onstart = () => {
      setStatus("Listening");
    };

    listener.onresult = (event) => {
      let result = "";

      for (let i = 0; i < event.results.length; i++) {
        result += event.results[i][0].transcript + " ";
      }

      saveAnswer(result.trim());
    };

    listener.onerror = (event) => {
      console.error("Speech recognition error:", event.error);
      setStatus("Ready");

      if (event.error === "not-allowed") {
        alert("Please allow microphone access in Chrome.");
      }
    };

    listener.onend = () => {
      setStatus("Ready");
    };

    recognitionRef.current = listener;
    listener.start();
  };

  // Stop microphone
  const stopListening = () => {
    if (recognitionRef.current) {
      recognitionRef.current.stop();
      recognitionRef.current = null;
    }

    setStatus("Ready");
  };

  // Go to another question
  const goToQuestion = (index) => {
    recognitionRef.current?.stop();
    recognitionRef.current = null;

    window.speechSynthesis.cancel();

    setCurrent(index);
    setTranscript(answers[index] || "");
    transcriptRef.current = answers[index] || "";
    setStatus("Ready");
  };

  // Next question or finish
  const nextQuestion = () => {
    recognitionRef.current?.stop();
    recognitionRef.current = null;

    window.speechSynthesis.cancel();

    if (current + 1 >= totalQuestions) {
      navigate("/report", {
        state: {
          role,
          difficulty,
          topics,
          questions,
          answers,
        },
      });

      return;
    }

    goToQuestion(current + 1);
  };

  // Missing questions
  if (totalQuestions === 0) {
    return (
      <div className="interview-page">
        <div className="question-card">
          <h2>No interview questions found.</h2>
          <p>Please go back and start a new interview.</p>

          <button
            className="next-btn"
            onClick={() => navigate("/setup")}
          >
            Back to Setup
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="interview-page">

      <button
        className="interview-back"
        onClick={() => navigate("/setup")}
      >
        <ArrowLeft size={18} /> Back to Setup
      </button>

      <div className="interview-header">
        <span>LIVE MOCK INTERVIEW</span>
        <h1>Your interview starts here.</h1>
        <p>
          Take your time. Listen carefully and answer confidently.
        </p>
      </div>

      <div className="interview-info">
        <span>Role: {role}</span>
        <span>Level: {difficulty}</span>
        <span>Topics: {topics.join(", ")}</span>
      </div>

      <div className="question-card">

        <div className="question-top">
          <span>
            QUESTION {current + 1} OF {totalQuestions}
          </span>

          <span className="status">{status}</span>
        </div>

        <h2>{questions[current]}</h2>

        <button
          className="speak-btn"
          onClick={speakQuestion}
        >
          <Volume2 size={18} />
          Read Question Aloud
        </button>

        <div className="answer-area">
          <h3>Your Answer</h3>

          <p className="answer-hint">
            Click the microphone and start speaking.
            Your recognised words will appear below.
          </p>

          <div className="transcript">
            {transcript ||
              "Your answer transcript will appear here..."}
          </div>

          <div className="voice-controls">
            <button
              className="mic-btn"
              onClick={startListening}
              disabled={status === "Listening"}
            >
              <Mic size={20} />
              Start Speaking
            </button>

            <button
              className="stop-btn"
              onClick={stopListening}
            >
              <MicOff size={20} />
              Stop
            </button>
          </div>
        </div>

        <div className="question-footer">
          <span>
            {current + 1} / {totalQuestions} Questions
          </span>

          <div>
            {current > 0 && (
              <button
                className="next-btn"
                onClick={() => goToQuestion(current - 1)}
              >
                <ChevronLeft size={18} />
                Previous
              </button>
            )}

            <button
              className="next-btn"
              onClick={nextQuestion}
            >
              {current + 1 === totalQuestions
                ? "Finish Interview"
                : "Next Question"}

              <SkipForward size={18} />
            </button>
          </div>
        </div>

      </div>

    </div>
  );
}

export default Interview;
