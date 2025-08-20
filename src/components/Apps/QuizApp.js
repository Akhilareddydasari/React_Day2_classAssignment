import React, { useState } from 'react'
import './Quizz.css'; 

const Question = ({question, options, onAnswer}) => {
    const [selected, setSelected] = useState('')

    const handleChange = (e) => {
        const value = e.target.value;
        setSelected(value);
        onAnswer(value);
    }

    return (
        <div className="question-container">
            <h3 className="question-text">{question}</h3>
            <div className="options-container">
                {options.map((opt, i) => (
                    <div key={i} className="option-item">
                        <input 
                            type='radio' 
                            id={`option-${i}`}
                            name='quiz' 
                            value={opt} 
                            checked={selected === opt}
                            onChange={handleChange} 
                            className="radio-input"
                        />
                        <label htmlFor={`option-${i}`} className="option-label">
                            {opt}
                        </label>
                    </div>
                ))}
            </div>
        </div>
    )
}

const QuizeApp = () => {
    const [answer, setAnswer] = useState('')
    
    return (
        <div className="quiz-app">
            <h1>Quiz App</h1>
            <Question 
                question={"What is the capital of India?"}
                options={["Mumbai", "Delhi", "Chennai"]}
                onAnswer={setAnswer}
            />
            {answer && (
                <div className="answer-display">
                    <p>Your Answer: <strong>{answer}</strong></p>
                    {answer === "Delhi" ? (
                        <p className="correct">✅ Correct!</p>
                    ) : (
                        <p className="incorrect">❌ Incorrect! The correct answer is Delhi</p>
                    )}
                </div>
            )}
        </div>
    )
}

export default QuizeApp;
