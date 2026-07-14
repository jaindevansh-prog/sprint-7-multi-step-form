function PersonalInfo({ formData, handleChange, nextStep }) {

  const valid =
    formData.name.trim() !== "" &&
    formData.age.trim() !== "";

  return (
    <>

      <input
        type="text"
        name="name"
        placeholder="Full Name"
        value={formData.name}
        onChange={handleChange}
        className="input"
      />

      <input
        type="number"
        name="age"
        placeholder="Age"
        value={formData.age}
        onChange={handleChange}
        className="input"
      />

      <button
        onClick={nextStep}
        disabled={!valid}
        className="button"
      >
        Next
      </button>

    </>
  );
}

export default PersonalInfo;