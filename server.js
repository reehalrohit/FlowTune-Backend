import express from "express";
import cors from "cors";

const app = express();

app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 3001;

/* Health Check */
app.get("/", (req, res) => {
  res.json({
    status: "ok",
    name: "FlowTune Backend",
    message: "Server running"
  });
});

/* Stream Route */
app.get("/stream", async (req, res) => {
  try {
    const { id, quality } = req.query;

    if (!id) {
      return res.status(400).json({
        error: "Missing id"
      });
    }

    // Temporary demo stream
    let url =
      "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3";

    // Optional quality handling placeholder
    const selectedQuality = quality || "best";

    return res.json({
      success: true,
      id,
      quality: selectedQuality,
      url
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      error: "Server error"
    });
  }
});

app.listen(PORT, () => {
  console.log(`FlowTune backend running on port ${PORT}`);
});
