import Calculator from './componenet/Calculator';
import BMI from './componenet/BMI';

function Home() {
    return (
        <div
            style={{
                minHeight: "100vh",
                background: "#000",
                overflowX: "hidden"
            }}
        >
            <div className="container-fluid py-2 py-md-3">

                <h1 className="text-center text-white fw-bold mb-2 mb-md-3">
                    Health & Utility Calculator
                </h1>

                <div className="row g-4 justify-content-center">

                    {/* Calculator */}
                    <div className="col-12 col-md-10 col-lg-6 col-xl-5">
                        <Calculator />
                    </div>

                    {/* BMI */}
                    <div className="col-12 col-md-10 col-lg-6 col-xl-5">
                        <BMI />
                    </div>

                </div>

            </div>
        </div>
    );
}

export default Home;