import dotenv from "dotenv";
const env = process.env.NODE_ENV || "development";
dotenv.config({ path: `.env.${env}` });



import express, { Request, Response } from "express";
import cors from "cors";
import http from "http";
import https from "https";
import { router } from "./routes";
import { connectDB } from "./config/dbConfig";
import credentials from "./ssl"; // Should export { key, cert }
import { Server as SocketIOServer } from "socket.io";
import { socketHandler } from "./helper/socket";
import rateLimit from "express-rate-limit";

const { NODE_ENV } = process.env;

console.log("======>", NODE_ENV);

const app = express();
// Trust proxy - required when behind reverse proxy/load balancer (nginx, Apache, etc.)
// This is required for express-rate-limit to work correctly with X-Forwarded-For header
// Set to true to trust all proxies, or a number to trust N proxies
// Using true is safe when behind a reverse proxy
app.set("trust proxy", 1);
// ----- Rate Limiter -----
// Global limiter (all routes)
const globalLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 200, // limit each IP to 200 requests per windowMs
  message: {
    status: 429,
    error: "Too many requests, please try again later.",
  },

  standardHeaders: true,
  legacyHeaders: false,
});

// Middlewares

app.use(cors({ origin: "*" }));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use("/Uploads", express.static("./Uploads"));
app.use(globalLimiter);

// Routes
app.use("/api", router);

connectDB();

// Health check route
app.get("/", async (req: Request, res: Response): Promise<void> => {
  const message: string = `Typescript PetWarehouse Server Running on ${process.env.NODE_ENV} PORT ${process.env.PORT}, NODE_ENV: ${NODE_ENV}`;
  res.status(200).json({ message });
});

// Ports
const PORT = process.env.PORT || 5000;

var httpsServer;
// if (NODE_ENV === "development") httpsServer = http.createServer(app);
// else httpsServer = https.createServer(credentials, app);
if (NODE_ENV === "customdev") httpsServer = https.createServer(credentials, app);
else httpsServer = http.createServer(app);

const io = new SocketIOServer(httpsServer, {
  cors: {
    origin: "*",
    methods: ["GET", "POST"],
  },
});

socketHandler(io);

httpsServer.listen(PORT, () => {
  console.log(
    `Petware House Server is Running on ${PORT}, NODE_ENV: ${NODE_ENV} !`
  );
});
