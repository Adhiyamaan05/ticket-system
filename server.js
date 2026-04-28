const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

// =======================
// MIDDLEWARE
// =======================
app.use(cors());
app.use(express.json());

// =======================
// TEST ROUTES
// =======================
app.get("/", (req, res) => {
  res.send("Server Running");
});

app.get("/test", (req, res) => {
  res.json({ message: "Test route working fine" });
});

// =======================
// MONGODB CONNECTION (FIXED - NON SRV)
// =======================
mongoose.connect(
  "mongodb://adhiyamanp870_db_user:Adhi%402005@ac-jv3many-shard-00-00.jjgxpf6.mongodb.net:27017,ac-jv3many-shard-00-01.jjgxpf6.mongodb.net:27017,ac-jv3many-shard-00-02.jjgxpf6.mongodb.net:27017/ticketDB?ssl=true&replicaSet=atlas-v7ipzv-shard-0&authSource=admin&retryWrites=true&w=majority"
)
.then(() => {
  console.log("MongoDB Connected");
  console.log("API ROUTES LOADED");
})
.catch(err => {
  console.log("DB Error:", err);
});

// =======================
// MODEL
// =======================
const Ticket = require("./models/Ticket");

// =======================
// CREATE TICKET API
// =======================
app.post("/tickets", async (req, res) => {
  try {
    const count = await Ticket.countDocuments();

    const ticket = new Ticket({
      token: "TCK-" + (count + 1),
      title: req.body.title,
      description: req.body.description,
      category: req.body.category,
      priority: req.body.priority
    });

    await ticket.save();
    res.status(201).json(ticket);

  } catch (err) {
    console.log("POST Error:", err);
    res.status(500).json({ error: err.message });
  }
});

// =======================
// GET ALL TICKETS API
// =======================
app.get("/tickets", async (req, res) => {
  try {
    const tickets = await Ticket.find();
    res.json(tickets);
  } catch (err) {
    console.log("GET Error:", err);
    res.status(500).json({ error: err.message });
  }
});

// =======================
// START SERVER
// =======================
app.listen(5000, () => {
  console.log("Server started on port 5000");
});