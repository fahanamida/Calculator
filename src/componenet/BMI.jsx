import { useState } from "react";

function BMI() {
  const [weight, setWeight] = useState("");
  const [height, setHeight] = useState("");
  const [bmi, setBmi] = useState("");
  const [status, setStatus] = useState("");

  const calculateBMI = () => {
    if (!weight || !height) {
      alert("Please enter weight and height");
      return;
    }

    const bmiValue = (
      Number(weight) /
      Math.pow(Number(height) / 100, 2)
    ).toFixed(1);

    setBmi(bmiValue);

    if (bmiValue < 18.5) {
      setStatus("Underweight");
    } else if (bmiValue < 25) {
      setStatus("Normal Weight");
    } else if (bmiValue < 30) {
      setStatus("Overweight");
    } else {
      setStatus("Obese");
    }
  };

  const resetForm = () => {
    setWeight("");
    setHeight("");
    setBmi("");
    setStatus("");
  };

  return (
    <div
      className="d-flex justify-content-center align-items-center"
      style={{
        minHeight: "100vh",
        background: "#000",
      }}
    >
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-12 col-md-7 col-lg-5">
            <div
              className="card border border-secondary"
              style={{
                background: "#111",
                color: "#fff",
                borderRadius: "20px",
              }}
            >
              <div className="card-body p-4">
                <h2 className="text-center fw-bold mb-4">
                  BMI Calculator
                </h2>

                <div className="mb-3">
                  <label className="form-label">
                    Weight (kg)
                  </label>
                  <input
                    type="number"
                    className="form-control bg-dark text-white border-secondary"
                    placeholder="Enter weight"
                    value={weight}
                    onChange={(e) =>
                      setWeight(e.target.value)
                    }
                  />
                </div>

                <div className="mb-4">
                  <label className="form-label">
                    Height (cm)
                  </label>
                  <input
                    type="number"
                    className="form-control bg-dark text-white border-secondary"
                    placeholder="Enter height"
                    value={height}
                    onChange={(e) =>
                      setHeight(e.target.value)
                    }
                  />
                </div>

                <div className="d-flex gap-2">
                  <button
                    className="btn btn-light flex-fill fw-bold"
                    onClick={calculateBMI}
                  >
                    Calculate
                  </button>

                  <button
                    className="btn btn-outline-light"
                    onClick={resetForm}
                  >
                    Reset
                  </button>
                </div>

                {bmi && (
                  <div
                    className="mt-4 p-4 text-center"
                    style={{
                      background: "#1a1a1a",
                      borderRadius: "15px",
                      border: "1px solid #333",
                    }}
                  >
                    <h1 className="fw-bold mb-2">
                      {bmi}
                    </h1>

                    <p className="mb-0 fs-5">
                      {status}
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default BMI;