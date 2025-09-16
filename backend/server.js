import express from 'express';
import cors from 'cors';
import { connectDB } from './config/db.js';
import foodRouter from './routes/foodRoute.js';
import userRouter from './routes/userRoute.js';
import 'dotenv/config.js';
import cartRouter from './routes/cartRoute.js';

const app = express();
const port = 4000;

// Enable CORS with proper settings
app.use(cors({
    origin: " http://localhost:5173",  // Allow frontend requests
    methods: ["GET", "POST", "PUT", "DELETE"],  // Allowed HTTP methods
    credentials: true  // Allow cookies & authentication headers
}));

app.use(express.json());

// Database connection
connectDB();

// API endpoints
app.use("/api/food", foodRouter);
app.use("/images", express.static('uploads'));
app.use("/api/user", userRouter);
app.use("/api/cart", cartRouter);

app.get("/", (req, res) => {
    res.send("API WORKING");
});

app.listen(port, () => {
    console.log(`Server started on http://localhost:${port}`);
});
