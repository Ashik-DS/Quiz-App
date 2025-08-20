import React, { useRef, useState } from 'react';
import './Quiz.css';
import questions from "../assets/Data";
import { useEffect } from 'react';

const Quiz = () => {
  const [index, setIndex] = useState(0);
  const [lock, setLock] = useState(false);
  const [score, setScore] = useState(0);
  const [end, setEnd] = useState(false);
  const [timeLeft, setTimeLeft]=useState(300)

  const option1 = useRef(null);
  const option2 = useRef(null);
  const option3 = useRef(null);
  const option4 = useRef(null);

  const optionArray = [option1, option2, option3, option4];
  
  useEffect(()=>{
    if (timeLeft===0) {
      setEnd(true)
      return;
      
    }

     const timer = setTimeout(()=>{
    setTimeLeft(prev=> prev-1);

  },1000)
   return ()=> clearTimeout(timer);

  },[timeLeft])

 


  const checkAns = (e, ans) => {
    if (!lock) {
      
      if (questions[index].ans === ans) {
        e.target.classList.add("correct");
        setLock(true);
        setScore(prev => prev + 1);
      } else {
        e.target.classList.add("wrong");
        setLock(true);
        optionArray[questions[index].ans - 1].current.classList.add("correct");
      }
    }
  };

  const next = () => {
    
    if (!lock) {
      alert("Please Select The Answer")
      return;
    }
    if (lock) {
      if (index + 1 < questions.length) {
        optionArray.forEach(option => {
          option.current.classList.remove("wrong");
          option.current.classList.remove("correct");
        });
        setIndex(prev => prev + 1);
        setLock(false);
      } else {
        setEnd(true); // quiz finished
      }
    }
  };

  const resetQuiz = () => {
    setIndex(0);
    setScore(0);
    setLock(false);
    setEnd(false);
    setTimeLeft(300)
    optionArray.forEach(option => {
      option.current.classList.remove("wrong");
      option.current.classList.remove("correct");
    });
  };

  const formatTime=(time)=>{
    const minutes = Math.floor(time/60)
    const seconds= time % 60;
    return `${minutes}:${seconds<10? "0":""} ${seconds}`
  }

  return (
    <div>
      <div className="quiz-body">
        <h1>Quiz App</h1>
        <hr />

        {!end ? (
          <>
          <div className="timer">⏱️ Time Left: {formatTime(timeLeft)}</div>
            <h2>{index + 1}. {questions[index].question}</h2>
            <ul>
              <li ref={option1} onClick={(e) => checkAns(e, 1)}>{questions[index].option1}</li>
              <li ref={option2} onClick={(e) => checkAns(e, 2)}>{questions[index].option2}</li>
              <li ref={option3} onClick={(e) => checkAns(e, 3)}>{questions[index].option3}</li>
              <li ref={option4} onClick={(e) => checkAns(e, 4)}>{questions[index].option4}</li>
            </ul>
            <button onClick={next}>Next</button>
            <div className="index">{index + 1} of {questions.length} questions</div>
          </>
        ) : (
          <>
            <h2>🎉 Quiz Finished!</h2>
            <p>Your Score: {score} / {questions.length}</p>
            <button onClick={resetQuiz}>Reset Quiz</button>
          </>
        )}
      </div>
    </div>
  );
};

export default Quiz;
