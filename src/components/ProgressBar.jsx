const ProgressBar = ({ current, total }) => {
  const progress = (current + 1) / total;
  return (
    <div className="flex justify-center items-center">
      <progress
        className="progress progress-secondary w-60 mt-5"
        value={progress}
      >
        {Math.round(progress * 100)}%
      </progress>
    </div>
  );
};

export default ProgressBar;
