const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const taskRoutes = require("./routes/taskRoutes");
const documentRoutes = require("./routes/documentRoutes"); 


const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use("/api/cases", require("./routes/caseRoutes"));
app.use("/api/users", require("./routes/userRoutes"));
app.use("/api/requirements", require("./routes/requirementRoutes"));
app.use("/api/testcases", require("./routes/testCaseRoutes"));
app.use("/api/tasks", taskRoutes);
app.use("/api/documents", documentRoutes); 

// MongoDB Connection
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.log(err));

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});