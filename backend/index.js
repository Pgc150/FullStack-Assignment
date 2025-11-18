import express from 'express'
import dotenv from 'dotenv'
import cors from 'cors'
import cookieParser from 'cookie-parser'
import storeRoutes from './Routes/storeRoute.js'
import userRoute from './Routes/userRoute.js'
import { sql } from './config/db.js'

dotenv.config()

const app = express()

app.use(
  cors({
    origin: process.env.CLIENT_URL || "http://localhost:5173",
    credentials: true,
  })
);

const PORT = process.env.PORT || 3001;

app.use(express.json()) // reads data from body

app.use(cookieParser());

app.use("/api/store", storeRoutes)
app.use("/api/user", userRoute)

async function initDB() {
  try {
    await sql`
      CREATE TABLE IF NOT EXISTS products (
        id SERIAL PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        image VARCHAR(255) NOT NULL,
        price DECIMAL(10, 2) NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `;

    await sql`
     CREATE TABLE IF NOT EXISTS user2 (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(150) UNIQUE NOT NULL,
  address TEXT NOT NULL,
  password TEXT NOT NULL,
  role VARCHAR(50) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
)`;


await sql`
CREATE TABLE IF NOT EXISTS stores2 (
    id SERIAL PRIMARY KEY,
    store_name VARCHAR(150) NOT NULL,
    address TEXT NOT NULL,
    overall_rating DECIMAL(3,2) DEFAULT 0.00, 
    total_ratings INT DEFAULT 0,        
    rating_sum INT DEFAULT 0, 
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
`



    console.log("Database initialized successfully");
  } catch (error) {
    console.log("Error initDB", error);
  }
}

initDB().then(() => {
  app.listen(PORT, () => {
    console.log("Server is running on port " + PORT);
  });
});