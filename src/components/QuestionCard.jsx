const QuestionCard = ({ question, options, onSelect }) => {
  return (
    <div className="flex justify-center items-center">
      <div className="ml-10 mt-5 w-100 h-70 border-1 border-pink-500 rounded bg-gray-00 shadow-lg">
        <h4 className="text-center mt-3">{question}</h4>
        <div className="text-center mt-3  ">
          {options.map((opt, i) => (
            <button
              className="btn btn-wide  border-orange-500   hover:scale-95 cursor-pointer mt-3"
              key={i}
              onClick={() => onSelect(opt)}
            >
              {opt}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default QuestionCard;
