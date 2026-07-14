import { useState } from "react";

function AccountDetails({
  formData,
  handleChange,
  nextStep,
  prevStep,
}) {

  const [show, setShow] = useState(false);

  const emailValid = formData.email.includes("@");
  const passwordValid = formData.password.length >= 8;

  return (
    <>

      <input
        type="email"
        name="email"
        placeholder="Email"
        value={formData.email}
        onChange={handleChange}
        className="input"
      />

      <input
        type={show ? "text" : "password"}
        name="password"
        placeholder="Password"
        value={formData.password}
        onChange={handleChange}
        className="input"
      />

      <button
        className="button"
        onClick={() => setShow(!show)}
      >
        {show ? "Hide Password" : "Show Password"}
      </button>

      <button
        className="button"
        onClick={prevStep}
      >
        Back
      </button>

      <button
        className="button"
        onClick={nextStep}
        disabled={!(emailValid && passwordValid)}
      >
        Next
      </button>

    </>
  );
}

export default AccountDetails;