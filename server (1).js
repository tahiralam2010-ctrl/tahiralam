const express = require("express");
const cors = require("cors");
const fs = require("fs");

const app = express();
app.use(cors());
app.use(express.json());

app.post("/feedback", (req, res) => {
  const { name, rating, message } = req.body;

  const newFeedback = {
    name,
    rating,
    message,
    date: new Date().toISOString()
  };

  let data = [];
  if (fs.existsSync("feedback.json")) {
    data = JSON.parse(fs.readFileSync("feedback.json"));
  }

  data.push(newFeedback);
  fs.writeFileSync("feedback.json", JSON.stringify(data, null, 2));

  res.json({ message: "Thank you for your feedback! ⭐" });
});

app.listen(3000, () => {
  console.log("Backend running on http://localhost:3000");
});
