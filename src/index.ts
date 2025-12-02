import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import cookieParser from "cookie-parser";
import authRoutes from "./routes/auth";
import productRoutes from "./routes/products";
dotenv.config();


const app = express();
const PORT = process.env.PORT || 4000;

// middleware
app.use(express.json());
app.use(cookieParser());
app.use(
  cors({
    origin: [
      "http://localhost:3000",   // your frontend in dev
      // "https://your-frontend.vercel.app", // your deployed frontend
    ],
    credentials: true, // REQUIRED for cookies
  })
);



app.get("/", (req, res) => res.send("Product management backend is running successfully....!"));

// login api route 
app.use("/api/auth", authRoutes);
// product routes
app.use("/api/products", productRoutes);

//  SSE endpoint that streams product changes from Firestore to clients
app.get("/api/products/stream", async (req, res) => {
  res.set({
    "Content-Type": "text/event-stream",
    "Cache-Control": "no-cache",
    Connection: "keep-alive"
  });
  res.flushHeaders();

  const { db } = await import("./utils/firebaseAdmin");
  const col = db.collection("products");

  const unsubscribe = col.onSnapshot(snapshot => {
    snapshot.docChanges().forEach(change => {
      const payload = { type: change.type, id: change.doc.id, data: change.doc.data() };
      res.write(`data: ${JSON.stringify(payload)}\n\n`);
    });
  }, (err) => {
    console.error("SSE snapshot error:", err);
    res.write(`event: error\ndata: ${JSON.stringify({ message: "Stream error" })}\n\n`);
  });

  req.on("close", () => {
    unsubscribe();
    res.end();
  });
});


// port listening
app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});
