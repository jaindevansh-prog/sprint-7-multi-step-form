import { useState } from "react";
import PersonalInfo from "./components/PersonalInfo";
import AccountDetails from "./components/AccountDetails";
import Review from "./components/Review";
import Success from "./components/Success";
import "./App.css";

function App() {

  const [step, setStep] = useState(1);

  const [submitted, setSubmitted] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    age: "",
    email: "",
    password: "",
  });

  function handleChange(e) {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  }

  function nextStep() {
    setStep(step + 1);
  }

  function prevStep() {
    setStep(step - 1);
  }

  function submitForm() {
    console.log(formData);
    console.log("[Analytics] User Submitted Form");
    setSubmitted(true);
  }

  return (
    <div className="container">

      <h1>Multi Step Registration Form</h1>

      {!submitted && (
        <>
          <div className="progress">
            <div
              className="progress-fill"
              style={{ width: `${(step / 3) * 100}%` }}
            ></div>
          </div>

          <p style={{ textAlign: "center", marginBottom: "20px" }}>
            Step {step} of 3
          </p>
        </>
      )}

      {submitted ? (
        <Success />
      ) : step === 1 ? (
        <PersonalInfo
          formData={formData}
          handleChange={handleChange}
          nextStep={nextStep}
        />
      ) : step === 2 ? (
        <AccountDetails
          formData={formData}
          handleChange={handleChange}
          nextStep={nextStep}
          prevStep={prevStep}
        />
      ) : (
        <Review
          formData={formData}
          prevStep={prevStep}
          submitForm={submitForm}
        />
      )}
    </div>
  );
}

export default App;