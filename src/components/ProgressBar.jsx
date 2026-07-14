function ProgressBar({ step }) {

  const width = (step / 3) * 100;

  return (
    <>
      <div className="progress">

        <div
          className="progress-fill"
          style={{ width: `${width}%` }}
        ></div>

      </div>

      <p className="step-text">
        Step {step} of 3
      </p>
    </>
  );

}

export default ProgressBar;