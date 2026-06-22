import { Link } from "react-router-dom";
import { useContext, useEffect, useRef } from "react";
import { QuizContext } from "../context/QuizContext";

const Result = () => {
  const { state, dispatch } = useContext(QuizContext);
  // useRef helps prevent double-saving during React StrictMode development
  const hasSaved = useRef(false);

  const percentage = Math.round((state.score / state.questions.length) * 100);

  useEffect(() => {
    // If we already saved this session, don't do it again
    if (hasSaved.current) return;
    hasSaved.current = true;

    const entry = {
      name: state.username || "Anonymous",
      score: state.score,
      percentage,
      date: new Date().toLocaleString(),
    };

    // Defensively parse local storage to prevent future crashes
    let stored = [];
    try {
      const rawData = localStorage.getItem("leaderboard");
      if (rawData && rawData !== "undefined") {
        stored = JSON.parse(rawData);
      }
    } catch (e) {
      console.error("Error parsing leaderboard data", e);
    }

    const updated = [...stored, entry];
    updated.sort((a, b) => b.score - a.score);

    // Fixed: Passed 'updated' into JSON.stringify
    localStorage.setItem("leaderboard", JSON.stringify(updated));
  }, [percentage, state.score, state.username]); // Added proper dependencies

  return (
    <div className="flex justify-center items-center min-h-screen bg-base-200">
      <div className="card bg-neutral text-neutral-content w-96 mt-10 shadow-xl">
        <div className="card-body items-center text-center">
          <h2 className="card-title text-2xl font-bold mb-2">
            🎉 Quiz Completed !
          </h2>

          <h4 className="text-lg">
            <span className="font-semibold text-orange-400">
              {state.username || "Guest"}
            </span>
            , Your score is :
          </h4>

          <h1 className="text-5xl font-extrabold text-pink-500 my-4">
            {state.score}
          </h1>

          <div className="card-actions justify-end mt-4 gap-2">
            <Link
              to="/leaderboard"
              className="btn btn-outline border-orange-500 text-white hover:bg-orange-500 hover:scale-95 transition-all"
            >
              View leaderboard
            </Link>
            <Link
              to="/"
              onClick={() => dispatch({ type: "RESET" })}
              className="btn btn-outline border-orange-500 text-white hover:bg-orange-500 hover:scale-95 transition-all"
            >
              Home
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Result;

// import { Link } from "react-router-dom";
// import { useContext, useEffect } from "react";
// import { QuizContext } from "../context/QuizContext";

// const Result = () => {
//   const { state, dispatch } = useContext(QuizContext);

//     const percentage = Math.round((state.score / state.questions.length)* 100)

//     useEffect(() => {
//       const entry = {
//         name:state.username,
//         score:state.score,
//         percentage,
//         date: new Date().toLocaleString()
//       }
//             const stored = JSON.parse(localStorage.getItem('leaderboard')) || [];
//             const updated = [...stored, entry ]

//               updated.sort((a,b) => b.score - a.score)

//             localStorage.setItem("leaderboard", JSON.stringify())
//     }, [] )

//   return (
//     <div className="flex justify-center items-center min-h-screen bg-base-200">
//       <div className="card bg-neutral text-neutral-content w-96 mt-10 shadow-xl">
//         <div className="card-body items-center text-center">
//           <h2 className="card-title text-2xl font-bold mb-2">🎉 Quiz Completed !</h2>

//           {/* Fixed username rendering */}
//           <h4 className="text-lg">
//             <span className="font-semibold text-orange-400">{state.username}</span>, Your score is :
//           </h4>

//           {/* Ensured text size and color classes are properly applied */}
//           <h1 className="text-5xl font-extrabold text-pink-500 my-4">
//             {state.score}
//           </h1>

//           <div className="card-actions justify-end mt-4 gap-2">
//             <Link to="/leaderboard" className="btn btn-outline border-orange-500 text-white hover:bg-orange-500 hover:scale-95 transition-all">
//               View leaderboard
//             </Link>
//             <Link to="/"
//             onClick={() => dispatch({type: 'RESET'})}
//             className="btn btn-outline border-orange-500 text-white hover:bg-orange-500 hover:scale-95 transition-all">
//               Home
//             </Link>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Result;
