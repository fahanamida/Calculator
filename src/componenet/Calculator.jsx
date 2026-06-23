import { useState } from "react";

function Calculator() {
  const [input, setInput] = useState("");

  const handleClick = (value) => {
    setInput((prev) => prev + value);
  };

  const calculate = () => {
    try {
      setInput(eval(input).toString());
    } catch {
      setInput("Error");
    }
  };

  const clear = () => {
    setInput("");
  };

  return (
    <div
  className="d-flex justify-content-center align-items-center"
  style={{
    minHeight: "100vh",
    background: "#000",
  }}
>
      <div className="w-100">
    <div
      className="card border border-secondary shadow-lg h-100"
      style={{
        background: "#111",
        borderRadius: "20px",
      }}
    >
              <div className="card-body p-3 p-md-4">
                <h2 className="text-center text-white fw-bold mb-4">
                  Calculator
                </h2>

                <input
                  type="text"
                  className="form-control bg-dark text-white border-secondary text-end fs-4 mb-4"
                  value={input}
                  readOnly
                  style={{
                    height: "60px",
                    borderRadius: "12px",
                  }}
                />

                <div className="row g-2">

                  <div className="col-3">
                    <button
                      className="btn btn-danger text-white fw-bold"
                      onClick={clear}
                    >
                      AC
                    </button>
                  </div>

                  <div className="col-3">
                    <button
                      className="btn btn-secondary w-100"
                      onClick={() => handleClick("/")}
                    >
                      ÷
                    </button>
                  </div>

                  <div className="col-3">
                    <button
                      className="btn btn-secondary w-100"
                      onClick={() => handleClick("*")}
                    >
                      ×
                    </button>
                  </div>

                  <div className="col-3">
                    <button
                      className="btn btn-secondary w-100"
                      onClick={() => handleClick("-")}
                    >
                      −
                    </button>
                  </div>

                  {[7, 8, 9].map((num) => (
                    <div className="col-3" key={num}>
                      <button
                        className="btn btn-dark border border-secondary text-white w-100"
                        onClick={() => handleClick(num)}
                      >
                        {num}
                      </button>
                    </div>
                  ))}

                  <div className="col-3">
                    <button
                      className="btn btn-secondary w-100"
                      onClick={() => handleClick("+")}
                    >
                      +
                    </button>
                  </div>

                  {[4, 5, 6].map((num) => (
                    <div className="col-3" key={num}>
                      <button
                        className="btn btn-dark border border-secondary text-white w-100"
                        onClick={() => handleClick(num)}
                      >
                        {num}
                      </button>
                    </div>
                  ))}

                  <div className="col-3"></div>

                  {[1, 2, 3].map((num) => (
                    <div className="col-3" key={num}>
                      <button
                        className="btn btn-dark border border-secondary text-white w-100"
                        onClick={() => handleClick(num)}
                      >
                        {num}
                      </button>
                    </div>
                  ))}

                  <div className="col-3"></div>

                  <div className="col-6">
                    <button
                      className="btn btn-dark border border-secondary text-white w-100"
                      onClick={() => handleClick("0")}
                    >
                      0
                    </button>
                  </div>

                  <div className="col-3">
                    <button
                      className="btn btn-dark border border-secondary text-white w-100"
                      onClick={() => handleClick(".")}
                    >
                      .
                    </button>
                  </div>

                  <div className="col-3">
                    <button
                      className="btn btn-light w-100 fw-bold"
                      onClick={calculate}
                    >
                      =
                    </button>
                  </div>

                </div>
              </div>
            </div>
          </div>
        </div>
     
  );
}

export default Calculator;