import { useState, useContext } from "react";
import { QuizContext } from "../context/QuizContext";
import { useNavigate } from "react-router-dom";

const Home = () => {
  const [name, setName] = useState("");
  const { dispatch } = useContext(QuizContext);
  const navigate = useNavigate();

  const startQuiz = () => {
    if (!name.trim()) return alert("please enter your name.");
    dispatch({ type: "SET_Name", payload: name });
    navigate("/quiz");
  };

  return (
    <div className="flex justify-center items-center">
      <div className="mt-10">
        <h1 className="bold">🚀 React Quiz Challenge</h1>
        <input
          type="text"
          placeholder="Enter your name"
          className="border-1 rounded text-center py-1 mt-9 border-orange-500"
          autoComplete="off"
          onChange={(e) => setName(e.target.value)}
        />{" "}
        <br />
        <button
          onClick={startQuiz}
          className="mt-5 ml-10 border-1 border-orange-500
              w-25 h-7 text-center rounded hover:scale-95 cursor-pointer "
        >
          Start Quiz
        </button>
      </div>
    </div>
  );
};

export default Home;
