const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();

/* ===============================
   CONFIG
=============================== */
const PORT = process.env.PORT || 5000;

/* ===============================
   MIDDLEWARE
=============================== */
app.use(cors());
app.use(express.json());

/* ===============================
   HEALTH CHECK
=============================== */
app.get("/", (req, res) => {
  res.send("Backend is running 🚀");
});

/* ===============================
   ROUTES
=============================== */
app.use("/api/auth", require("./routes/auth"));
app.use("/api/orders", require("./routes/orders"));
app.use("/api/reservations", require("./routes/reservations"));
app.use("/api/reviews", require("./routes/reviews"));
app.use("/api/messages", require("./routes/messages"));
app.use("/api/menu", require("./routes/menu"));
app.use("/api/bills", require("./routes/bills")); // ✅ ADDED BILL ROUTE

/* ===============================
   DATABASE CONNECTION
=============================== */
mongoose
  .connect(process.env.MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true
  })
  .then(() => {
    console.log("MongoDB connected ✅");
    console.log("Database:", mongoose.connection.name);

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT} 🚀`);
    });
  })
  .catch((err) => {
    console.error("MongoDB connection failed ❌");
    console.error(err.message);
    process.exit(1);
  });

/* ===============================
   GLOBAL ERROR HANDLER
=============================== */
process.on("unhandledRejection", (err) => {
  console.error("Unhandled Promise Rejection ❌", err);
  process.exit(1);
});