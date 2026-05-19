const path = require("path");
const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.static(path.join(__dirname, "public")));
app.use("/dist", express.static(path.join(__dirname, "dist")));

const PORT = process.env.PORT || 5000;

/*
 API ENDPOINT
*/
app.get("/api/notice", (req, res) => {
  res.json({
    message: "📢 Lecture postponed to Friday 2PM. Please check updated timetable."
  });
});

app.use((req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

/*
 START SERVER
*/
app.listen(PORT, () => {
  console.log("Server running on port " + PORT);
});