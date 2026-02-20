//BACKEND SERVER

//Load dependencies
import express from "express";
import cors from "cors";
import multer from "multer";
import dotenv from "dotenv";

// Environment variable for .env file
dotenv.config();

const app = express();

//Enabling CORS allows frontend to talk to backend
app.use(cors());

//Multer stores image in memory
const upload = multer({ storage: multer.memoryStorage() });

//Checks Server is Running
app.get("/", (req, res) => {
  res.json({ ok: true, message: "Server running" });
});

//Route handles image prediction using /predict
app.post("/predict", upload.single("image"), async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ error: "No image uploaded" });

    const url = process.env.PREDICTION_URL;
    const key = process.env.PREDICTION_KEY;

    if (!url || !key) {
      return res
        .status(500)
        .json({ error: "Missing PREDICTION_URL or PREDICTION_KEY" });
    }

    //Calls Azure Prediction API using fetch
    const azureRes = await fetch(url, {
      method: "POST",
      headers: {
        "Prediction-Key": key,
        "Content-Type": "application/octet-stream",
      },
      body: req.file.buffer,
    });

    const text = await azureRes.text();
    if (!azureRes.ok) {
      return res.status(azureRes.status).json({
        error: "Azure prediction failed",
        status: azureRes.status,
        details: text,
      });
    }

    const data = JSON.parse(text);

    //Sends JSON response back to frontend to render
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: "Server error", details: String(err) });
  }
});
// App Listener Starts Server
app.listen(process.env.PORT || 4000, () => {
  console.log(`API running on http://localhost:${process.env.PORT || 4000}`);
});
