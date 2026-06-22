const Timer = ({ time }) => {
  return (
    <div className="flex justify-center" items-center>
      <div className="w-60 border-1 border-orange-500 mt-10 text-center rounded-sm py-2 bg-gray-700">
        ⏳ Time Left: {time}s
      </div>
    </div>
  );
};

export default Timer;
