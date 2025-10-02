const express = require("express");
const app = express();
const cors = require("cors");

app.use(cors());
app.use(express.json());

// Endpoint tes
app.get("/", (req, res) => {
  res.json({ message: "API Desa Cikande berjalan!" });
});

// Jalankan server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
