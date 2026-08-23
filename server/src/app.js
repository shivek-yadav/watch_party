import express from "express";
import cors from "cors";

import roomRoutes from "./routes/room.routes.js";

const app = express();

app.use(
  cors({
    origin: process.env.CLIENT_URL,
  })
);

// Parse JSON request body
app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    message: "YouTube Watch Party API is running",
  });
});

app.use("/api/rooms", roomRoutes);

export default app;
