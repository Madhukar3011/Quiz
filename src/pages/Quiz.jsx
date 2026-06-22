import { useEffect, useContext } from "react";
import { QuizContext } from "../context/QuizContext";
import { useNavigate } from "react-router-dom";
import ProgressBar from "../components/ProgressBar";
import Timer from "../components/Timer";
import QuestionsCard from "../components/QuestionCard";
import useTimer from "../hooks/useTimer";

const Quiz = () => {
  const { state, dispatch } = useContext(QuizContext);
  const { index, questions } = state;
  const navigate = useNavigate();
  const { time, reset } = useTimer(20);

  useEffect(() => {
    if (time === 0) {
      dispatch({ type: "ANSWER", payload: false });
      reset();
    }
  });

  if (!questions || questions.length === 0) {
    return (
      <button className="btn">
        <span className="loading loading-spinner  "></span>
        loading...
      </button>
    );
  }

  if (index >= questions.length) {
    dispatch({ type: "FINISH" });
    navigate("/result");
    return null;
  }

  const current = questions[index];

  const handleSelect = (option) => {
    dispatch({ type: "ANSWER", payload: option === current.answer });
    reset();
  };

  return (
    <div>
      <Timer time={time} />
      <ProgressBar current={index} total={questions.length} />
      <QuestionsCard
        question={current.question}
        options={current.options}
        onSelect={handleSelect}
      />
    </div>
  );
};

export default Quiz;
