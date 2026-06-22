import { useEffect, useState } from "react";

const LeaderBoard = () => {
  const [data, setData] = useState([]);

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("leaderboard")) || [];
    setData(stored);
  }, []);

  const clearBoard = () => {
    localStorage.removeItem("leaderboard");
    setData([]);
  };

  return (
    <div>
      <div className="overflow-x-auto rounded-box border border-base-content/5 bg-base-100 border-orange-500 mt-5 ml-5 mr-5">
        <h2 className="mt-3 text-center"> 🏆 Leaderboard !</h2>
        {data.length === 0 ? (
          <p className="text-center mt-5 mb-7">
            No Scores yet ! Paly the quiz .
          </p>
        ) : (
          <table className="table  mt-3">
            {/* head */}
            <thead>
              <tr>
                <th>#</th>
                <th>Name</th>
                <th>Score</th>
                <th>Percentage</th>
                <th>Date</th>
              </tr>
            </thead>
            <tbody>
              {data.map((entry, index) => (
                <tr key={index}>
                  <th>{index + 1}</th>
                  <td>{entry.name}</td>
                  <td>{entry.score}</td>
                  <td>{entry.percentage}</td>
                  <td>{entry.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
      <button
        onClick={clearBoard}
        className="btn btn-outline btn-error mt-10 ml-80"
      >
        ClearBoard
      </button>
    </div>
  );
};

export default LeaderBoard;
