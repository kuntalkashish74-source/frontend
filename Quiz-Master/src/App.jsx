

import { useState } from "react";
import "./App.css";

function App() {
  const [selectedCategory, setSelectedCategory] =
    useState("DBMS");

  const categories = [
    {
      name: "DBMS",
      icon: "🌍",
      description: "Test your general awareness",
      questions: 10
    },
    {
      name: "Science",
      icon: "🔬",
      description: "Explore science and technology",
      questions: 10
    },
    {
      name: "Computer",
      icon: "💻",
      description: "Challenge your computer skills",
      questions: 10
    },
    {
      name: "Mathematics",
      icon: "📐",
      description: "Test your logical thinking",
      questions: 10
    }
  ];

  return (
    <div className="app">
      <nav className="navbar">
        <h2>🧠 QuizMaster</h2>
        <span>Learn • Play • Improve</span>
      </nav>

      <section className="hero">
        <h1>Challenge Your Knowledge!</h1>
        <p>
          Learn something new every day.
          Test your knowledge with fun quizzes.
        </p>
      </section>

      <main className="main-content">
        <h2>Choose Your Quiz Category</h2>
        <p className="description">
          Select a category to begin your challenge.
        </p>

        <div className="category-container">
          {categories.map((category) => (
            <div
              key={category.name}
              className={
                selectedCategory === category.name
                  ? "category-card selected"
                  : "category-card"
              }
              onClick={() =>
                setSelectedCategory(category.name)
              }
            >
              <div className="category-icon">
                {category.icon}
              </div>

              <h3>{category.name}</h3>

              <p>{category.description}</p>

              <small>
                {category.questions} Questions
              </small>
            </div>
          ))}
        </div>

        <div className="start-section">
          <h3>Ready to test yourself?</h3>
          <p>Selected Category: {selectedCategory}</p>
          <button className="start-btn">
            Start Quiz →
          </button>
        </div>
      </main>

      <footer>
        © 2026 QuizMaster | All Rights Reserved
      </footer>
    </div>
  );
}

export default App;
