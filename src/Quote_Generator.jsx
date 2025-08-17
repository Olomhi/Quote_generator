import React, { useEffect, useState } from "react";
import "./Quote_Generator.css";

const Quote_Generator = () => {
  const quotes = [
    "Success is not final, failure is not fatal: It is the courage to continue that counts.",
    "Do something today that your future self will thank you for.",
    "Dream big and dare to fail.",
    "The harder you work for something, the greater you’ll feel when you achieve it.",
    "Don’t watch the clock; do what it does. Keep going.",
    "No pain, No gain!!!",
    "Trust the process",
  ];

  const [currentQuote, setCurrentQuote] = useState("");
  const [prevIndex, setPrevIndex] = useState(null);

  useEffect(() => {
    setCurrentQuote(quotes[0]);
    setPrevIndex(0);
  }, []);

  const getRandomQuote = () => {
    let randomIndex;
    do {
      randomIndex = Math.floor(Math.random() * quotes.length);
    } while (randomIndex === prevIndex);

    setCurrentQuote(quotes[randomIndex]);
    setPrevIndex(randomIndex);
  };
  return (
    <div className="Quote-container">
      <h1>Quote Generator</h1>
      <p className="Quote">"{currentQuote}"</p>
      <button onClick={getRandomQuote}>New Quote</button>
      <p className="Count">Total Quotes: {quotes.length}</p>
    </div>
  );
};

export default Quote_Generator;
