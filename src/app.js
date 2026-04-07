import express from "express"
import { config } from "dotenv"
import authRoutes from "./modules/auth/auth.routes.js"

config()

const app = express()

app.use(express.json())

app.get("/health", (req, res) => {
  res.json({ status: "ok", timestamp: new Date().toISOString() })
})

app.use("/auth", authRoutes)

export default app