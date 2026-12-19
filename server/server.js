import express from "express";
import "dotenv/config";
import cors from "cors";
import cookieParser from "cookie-parser";
import { initDB } from "./config/db.js";
import authRouter from "./routes/authRoutes.js";
import folderRouter from "./routes/folderRoutes.js";
import fileRouter from "./routes/fileRoutes.js";
import trashRouter from "./routes/trashRoutes.js";
import shareRouter from "./routes/shareRoutes.js";

const app = express()

// CORS configuration
const allowedOrigins = process.env.ORIGINS.split(",");
app.use(cors({ origin: allowedOrigins, credentials: true }))

// Middlewares
app.use(cookieParser())
app.use(express.json({ limit: "100mb" }))

// Root API
app.get("/", (_req, res) => res.send("Server is Running"))

// App API routes
app.use("/api/auth", authRouter)
app.use("/api/folders", folderRouter)
app.use("/api/files", fileRouter)
app.use("/api/trash", trashRouter)
app.use("/api/shares", shareRouter)

// Error Handling Middleware
app.use((err, _req, res, _next) => {
    res.status(err.status || 500).json({ error: err.message || "Something went wrong!" })
})

const port = process.env.PORT || 3000;

let dbInitPromise;

function initializeDB() {
    dbInitPromise ??= initDB()
    return dbInitPromise
}

// Vercel runs this function for each request.
export default async function handler(req, res) {
    await initializeDB()
    return app(req, res)
}

if (!process.env.VERCEL) {
    // Local development uses a normal Node.js server.
    initializeDB().then(() => {
        app.listen(port, () => {
            console.log(`Server running at http://localhost:${port}`)
        })
    })
}

