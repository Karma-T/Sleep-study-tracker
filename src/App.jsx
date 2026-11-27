import { useState, useEffect } from "react";
import Button from "./components/Button";
import Statistics from "./components/Statistics";
import "./App.css";

function App() {
  const [studying, setStudying] = useState(() => {
    return Number(localStorage.getItem("studying")) || 0;
  });

  const [sleeping, setSleeping] = useState(() => {
    return Number(localStorage.getItem("sleeping")) || 0;
  });

  const [procrastinating, setProcrastinating] = useState(() => {
    return Number(localStorage.getItem("procrastinating")) || 0;
  });

    const [goal, setGoal] = useState("study");
    useEffect(() => {
      localStorage.setItem("studying", studying);
      localStorage.setItem("sleeping", sleeping);
      localStorage.setItem("procrastinating", procrastinating);
    }, [studying, sleeping, procrastinating]);

    const addStudy = () => {
        setStudying(previous => previous + 1);
    };

    const addSleep = () => {
        setSleeping(previous => previous + 1);
    };

    const addProcrastination = () => {
        setProcrastinating(previous => previous + 1);
    };

    const resetTracker = () => {
      const confirmed = window.confirm(
        "Are you sure you want to reset all your sessions?"
      );
      
      if (confirmed) {
        setStudying(0);
        setSleeping(0);
        setProcrastinating(0);
      }
    };

    return (
        <div className="page">
          <header className="navbar">
            <div className="nav-inner">
              <a className="logo" href="#home">
                <span className="logo-icon">◫</span>
                The Student Log
              </a>
    
              <nav>
                <a href="#home">Tracker</a>
                <a href="#stats">Stats</a>
                <a href="#about">About</a>
              </nav>
            </div>
          </header>
    
          <main className="container" id="home">
            <section className="hero">
              <div className="hero-text">
                <p className="eyebrow">SLEEP VS. STUDY TRACKER</p>
                <h1>Where did your time go?</h1>
                <p>
                  Track how you spend your time between studying,
                  sleeping, and procrastinating.
                  Each click records one activity session.
                </p>
              </div>
    
              <div className="hero-decoration">
                <span>✦</span>
                <span>✳</span>
              </div>
            </section>
    
            <div className="dashboard">
              <div className="main-column">
                <section className="activity-grid">
                  <div className="activity-card study-card">
                    <span className="activity-icon">📖</span>
                    <h2>Studying</h2>
                    <p className="activity-count">{studying}</p>
                    <Button
                      text="+ Add Session"
                      handleClick={addStudy}
                      className="activity-button"
                    />
                  </div>
    
                  <div className="activity-card sleep-card">
                    <span className="activity-icon">☾</span>
                    <h2>Sleeping</h2>
                    <p className="activity-count">{sleeping}</p>
                    <Button
                      text="+ Add Session"
                      handleClick={addSleep}
                      className="activity-button"
                    />
                  </div>
    
                  <div className="activity-card scroll-card">
                    <span className="activity-icon">▣</span>
                    <h2>Procrastinating</h2>
                    <p className="activity-count">{procrastinating}</p>
                    <Button
                      text="+ Add Session"
                      handleClick={addProcrastination}
                      className="activity-button"
                    />
                  </div>
                </section>
    
                <Statistics
                  studying={studying}
                  sleeping={sleeping}
                  procrastinating={procrastinating}
                />
    
                <div className="reset-container">
                  <Button
                    text="↻ Reset Tracker"
                    handleClick={resetTracker}
                    className="reset-button"
                  />
                </div>
              </div>
    
              <aside className="sidebar">
                <section className="goal-panel">
                  <h2>◎ Today's Goal</h2>
                  <p>Set a focus for your day.</p>
    
                  <label className="goal-option">
                    <input
                      type="radio"
                      name="goal"
                      checked={goal === "study"}
                      onChange={() => setGoal("study")}
                    />
                    Study more
                  </label>
    
                  <label className="goal-option">
                    <input
                      type="radio"
                      name="goal"
                      checked={goal === "sleep"}
                      onChange={() => setGoal("sleep")}
                    />
                    Get more sleep
                  </label>
    
                  <label className="goal-option">
                    <input
                      type="radio"
                      name="goal"
                      checked={goal === "focus"}
                      onChange={() => setGoal("focus")}
                    />
                    Procrastinate less
                  </label>
                </section>
    
                <section className="tip-panel">
                  <h2>✦ A Little Tip</h2>
                  <p>
                    {goal === "study"
                      ? "Try a 25-minute study session to stay focused."
                      : goal === "sleep"
                      ? "Keep a consistent bedtime whenever possible."
                      : "Put your phone away for one focused session."}
                  </p>
                </section>
              </aside>
            </div>
    
            <footer id="about">
              <p>The Student Log — A simple tracker for student life.</p>
              <p>Built with React.</p>
            </footer>
          </main>
        </div>
      );
    }
    
    export default App;