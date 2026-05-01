const express = require("express");
const cors = require("cors");
require("dotenv").config();

const pricesRouter = require("./routes/prices");

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    message: "Market API is running",
    status: "ok",
  });
});

app.use("/api/prices", pricesRouter);

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});