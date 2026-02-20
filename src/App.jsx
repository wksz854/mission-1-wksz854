import { useEffect, useState } from "react";
import "./App.css";

export default function App() {
  //Use States//
  const [file, setFile] = useState(null); // selects file from user
  const [previewUrl, setPreviewUrl] = useState(""); //shows image preview on page
  const [loading, setLoading] = useState(false); // shows "Predicting" while loading image
  const [result, setResult] = useState(null); //Azure response JSON
  const [error, setError] = useState(""); // error msg shows if backend/azure fails

  //useEffect removes previous URL so next image is "clean"
  useEffect(() => {
    return () => {
      if (previewUrl) URL.revokeObjectURL(previewUrl);
    };
  }, [previewUrl]);

  //Handles file selction and produces a preview image
  const handleFileChange = (e) => {
    const selected = e.target.files?.[0] || null;

    setFile(selected);
    setResult(null); //removes old predictions from previous images etc
    setError(""); // clear old errors from other images too

    if (selected) {
      const url = URL.createObjectURL(selected);
      setPreviewUrl(url);
    } else {
      setPreviewUrl("");
    }
  };
  // Sends image to backend
  const handlePredictClick = async () => {
    try {
      if (!file) return;
      setLoading(true);
      setResult(null);
      setError("");

      const formData = new FormData();
      formData.append("image", file); // must match upload.single("image") in Express

      const res = await fetch("http://localhost:4000/predict", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();

      //Error Handling from backend & Azure
      if (!res.ok) {
        setError(
          data?.details
            ? `${data.error} (status ${data.status})\n${data.details}`
            : data?.error || "Prediction failed",
        );
        setResult(data); // optional: keep the payload for debugging
      } else {
        setResult(data);
      }
      //Throws Server Error
    } catch (err) {
      console.error(err);
      setError("Could not reach server. Is it running on port 4000?");
    } finally {
      setLoading(false);
    }
  };

  // Azure Custom Vision returns predictions as array
  //Predictions sorted by probability to determine the top result
  const predictions = Array.isArray(result?.predictions)
    ? result.predictions
    : [];
  const sorted = [...predictions].sort((a, b) => b.probability - a.probability);
  const top = sorted[0] || null;

  return (
    <div className="page">
      <h1>Turners Vehicle Classifier</h1>
      <p>Select an image to predict vehicle type: Sedan / SUV / Truck / Van.</p>
      <p>Please use only jpeg, jpg, or png images files</p>

      <div className="panel">
        <input type="file" accept="image/*" onChange={handleFileChange} />

        {/* Preview image formatting */}
        {previewUrl && (
          <img
            src={previewUrl}
            alt="Preview"
            style={{
              maxWidth: "100%",
              marginTop: "10px",
              borderRadius: "8px",
              border: "1px solid #ddd",
            }}
          />
        )}
        {/* Predict Button */}
        <button onClick={handlePredictClick} disabled={!file || loading}>
          {loading ? "Predicting..." : "Predict"}
        </button>

        {!file && <p className="hint">Choose an image to enable Predict.</p>}

        {file && (
          <p className="hint">
            Selected: <strong>{file.name}</strong>
          </p>
        )}

        {error && (
          <pre style={{ color: "crimson", whiteSpace: "pre-wrap" }}>
            {error}
          </pre>
        )}

        {/* If we got a response but it has no predictions */}
        {result && !error && predictions.length === 0 && (
          <p className="hint">No predictions returned.</p>
        )}

        {/* Show top result */}
        {top && (
          <div className="result">
            <h2>Result</h2>
            <p>
              <strong>{top.tagName}</strong> (
              {Math.round(top.probability * 100)}%)
            </p>

            <details style={{ marginTop: 8 }}>
              <summary>See all predictions</summary>
              <ul>
                {sorted.map((p) => (
                  <li key={p.tagId}>
                    {p.tagName}: {Math.round(p.probability * 100)}%
                  </li>
                ))}
              </ul>
            </details>
          </div>
        )}
      </div>
    </div>
  );
}
