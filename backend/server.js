const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const path = require("path");
require("dotenv").config();

const taskRoutes = require("./routes/taskRoutes");
const documentRoutes = require("./routes/documentRoutes"); 
const leadTeamRoutes = require("./routes/leadTeamRoutes");
const systemSettingRoutes = require("./routes/systemSettingRoutes");
const adminRoutes = require("./routes/adminRoutes");


const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// Routes
app.use("/api/cases", require("./routes/caseRoutes"));
app.use("/api/users", require("./routes/userRoutes"));
app.use("/api/requirements", require("./routes/requirementRoutes"));
app.use("/api/testcases", require("./routes/testCaseRoutes"));
app.use("/api/tasks", taskRoutes);
app.use("/api/documents", documentRoutes); 
app.use("/api/lead-teams", leadTeamRoutes);
app.use("/api/settings", systemSettingRoutes);
app.use("/api/admin", adminRoutes);

// MongoDB Connection
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.log(err));

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
