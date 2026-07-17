import { useState } from "react";

// Backend API URL
const API_URL = "http://127.0.0.1:5000/predict";

export default function BankChurnFrontend() {
 const [formData, setFormData] = useState({
  CreditScore: "",
  Age: "",
  Balance: "",
  EstimatedSalary: "",
  Geography: "0",
  Gender: "1",
  HasCrCard: "1",
  IsActiveMember: "1"
});

  const [prediction, setPrediction] = useState(
    "Fill customer details and click Predict Churn"
  );

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [serverStatus, setServerStatus] = useState("Preview Mode Active");

  // Handle form input changes
  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  // Validate required fields
  const validateInputs = () => {
    const requiredFields = [
      "CreditScore",
      "Age",
      "Balance",
      "EstimatedSalary"
    ];

    for (const field of requiredFields) {
      if (!formData[field]) {
        setError(`Please enter ${field}`);
        return false;
      }
    }

    return true;
  };

  // Main prediction function
  const handlePrediction = async () => {
    setError("");
    setLoading(true);

    if (!validateInputs()) {
      setLoading(false);
      return;
    }

    // Convert form values into backend payload
    const payload = {
      CreditScore: Number(formData.CreditScore),
      Geography: Number(formData.Geography),
      Gender: Number(formData.Gender),
      Age: Number(formData.Age),
      Tenure: 5,
      Balance: Number(formData.Balance),
      NumOfProducts: 2,
      HasCrCard: Number(formData.HasCrCard),
      IsActiveMember: Number(formData.IsActiveMember),
      EstimatedSalary: Number(formData.EstimatedSalary)
    };

    try {
      // Try real Flask backend first
      const response = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(payload)
      });

      if (!response.ok) {
        throw new Error("Backend request failed");
      }

      const data = await response.json();

      setPrediction(data.prediction || "No prediction received");
      setServerStatus("Connected To Flask Backend");
    } catch (backendError) {
      console.warn("Backend unavailable. Using local preview prediction.");

      // Local fallback prediction logic
      let localPrediction = "Customer Will Stay";

      if (
        payload.Age > 50 ||
        payload.Balance < 1000 ||
        payload.CreditScore < 400
      ) {
        localPrediction = "Customer May Leave";
      }

      setPrediction(localPrediction);
      setServerStatus("Using Local Preview Prediction");

      // No hard error shown in preview mode
      setError("");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="bg-blue-700 text-white rounded-3xl p-6 shadow-xl mb-6">
          <h1 className="text-4xl font-bold mb-2">
            Bank Customer Churn Prediction
          </h1>

          <p className="text-lg opacity-90">
            Machine Learning system for predicting customer churn.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Left Form Section */}
          <div className="bg-white rounded-3xl shadow-lg p-6">
            <h2 className="text-2xl font-semibold mb-4">
              Customer Details
            </h2>

            <div className="space-y-4">
              <input
                type="number"
                name="CreditScore"
                value={formData.CreditScore}
                onChange={handleChange}
                placeholder="Credit Score"
                className="w-full border rounded-xl p-3"
              />

              <input
                type="number"
                name="Age"
                value={formData.Age}
                onChange={handleChange}
                placeholder="Age"
                className="w-full border rounded-xl p-3"
              />

              <input
                type="number"
                name="Balance"
                value={formData.Balance}
                onChange={handleChange}
                placeholder="Balance"
                className="w-full border rounded-xl p-3"
              />

              <input
                type="number"
                name="EstimatedSalary"
                value={formData.EstimatedSalary}
                onChange={handleChange}
                placeholder="Estimated Salary"
                className="w-full border rounded-xl p-3"
              />

              <select
                name="Geography"
                value={formData.Geography}
                onChange={handleChange}
                className="w-full border rounded-xl p-3"
              >
                <option value="0">Tamil Nadu</option>
<option value="1">Karnataka</option>
<option value="2">Andhra Pradesh</option>
<option value="3">Kerala</option>
<option value="4">Delhi</option>
              </select>

              <select
                name="Gender"
                value={formData.Gender}
                onChange={handleChange}
                className="w-full border rounded-xl p-3"
              >
                <option value="1">Male</option>
                <option value="0">Female</option>
              </select>

              <select
                name="HasCrCard"
                value={formData.HasCrCard}
                onChange={handleChange}
                className="w-full border rounded-xl p-3"
              >
                <option value="1">Has Credit Card</option>
                <option value="0">No Credit Card</option>
              </select>

              <select
                name="IsActiveMember"
                value={formData.IsActiveMember}
                onChange={handleChange}
                className="w-full border rounded-xl p-3"
              >
                <option value="1">Active Member</option>
                <option value="0">Inactive Member</option>
              </select>

              <button
                onClick={handlePrediction}
                disabled={loading}
                className="w-full bg-blue-700 hover:bg-blue-800 text-white rounded-2xl py-3 text-lg font-semibold transition"
              >
                {loading ? "Predicting..." : "Predict Churn"}
              </button>

              {error && (
                <div className="bg-red-100 border border-red-400 text-red-700 p-3 rounded-xl">
                  {error}
                </div>
              )}
            </div>
          </div>

          {/* Right Side Dashboard */}
          <div className="space-y-6">
            <div className="bg-white rounded-3xl shadow-lg p-6">
              <h2 className="text-2xl font-semibold mb-4">
                Prediction Result
              </h2>

              <div className="bg-green-100 border border-green-300 rounded-2xl p-5 text-center">
                <h3 className="text-3xl font-bold text-green-700">
                  {prediction}
                </h3>

                <p className="mt-2 text-gray-700">
                  AI prediction result.
                </p>
              </div>
            </div>

            <div className="bg-white rounded-3xl shadow-lg p-6">
              <h2 className="text-2xl font-semibold mb-4">
                Backend Status
              </h2>

              <div className="bg-blue-100 border border-blue-300 rounded-2xl p-5 text-center">
                <h3 className="text-2xl font-bold text-blue-700">
                  {serverStatus}
                </h3>
              </div>
            </div>

            <div className="bg-white rounded-3xl shadow-lg p-6">
              <h2 className="text-2xl font-semibold mb-4">
                How Prediction Works
              </h2>

              <ul className="space-y-3 text-gray-700 list-disc pl-5">
                <li>User enters customer data</li>
                <li>Frontend sends data to AI system</li>
                <li>Backend predicts churn risk</li>
                <li>Prediction displayed instantly</li>
                <li>Preview mode works without backend</li>
              </ul>
            </div>

            <div className="bg-white rounded-3xl shadow-lg p-6">
              <h2 className="text-2xl font-semibold mb-4">
                Flask Backend Setup
              </h2>

              <div className="bg-gray-100 rounded-xl p-4 text-sm overflow-auto">
                <pre>
{`pip install flask flask-cors

python app.py`}
                </pre>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
