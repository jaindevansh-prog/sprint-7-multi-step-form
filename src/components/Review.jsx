function Review({ formData, prevStep, submitForm }) {
  return (
    <>
      <h2>Review Details</h2>

      <p><strong>Name:</strong> {formData.name}</p>
      <p><strong>Age:</strong> {formData.age}</p>
      <p><strong>Email:</strong> {formData.email}</p>

      <button
        className="button"
        onClick={prevStep}
      >
        Back
      </button>

      <button
        className="button"
        onClick={submitForm}
      >
        Submit
      </button>
    </>
  );
}

export default Review;