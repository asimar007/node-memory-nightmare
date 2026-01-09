import express from "express";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

// Wrong way

app.get("/download-wrong", (req, res) => {
  const filePath = path.join(__dirname, "large-size.mp4");
  fs.readFile(filePath, (err, data) => {
    if (err) {
      return res.status(500).send("Error reading file");
    }
    res.setHeader("Content-Type", "video/mp4");
    res.send(data);
  });
});

// Right Way

app.get("/download-right", (req, res) => {
  const filePath = path.join(__dirname, "large-size.mp4");
  // check if file exist
  if (!fs.existsSync(filePath)) {
    return res.status(404).send("File not Found");
  }

  res.setHeader("Content-Type", "video/mp4");
  res.setHeader("Content-Disposition", 'attachment; filename="video.mp4"');
  const fileStream = fs.createReadStream(filePath);
  fileStream.pipe(res);

  fileStream.on("error", (err) => {
    res.status(500).send("Error Streaming file");
  });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
