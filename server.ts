import express from "express";
import cors from "cors";
import { getArtworks } from "./controllers/getArtworks.js";

const PORT = 3000;
const app = express();
const API = "https://api.artic.edu/api/v1/artworks";

app.use(cors());
app.use(express.json());

app.get("/", async (req:any, res:any) => {
  res.send("Server is successfully running");
});

app.get("/api/artworks", getArtworks);

app.listen(PORT, () => {
  console.log("Server is running on http://localhost:3000");
});

