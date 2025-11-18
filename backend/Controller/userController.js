import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { sql } from "../config/db.js";

const createToken = (payload) => {
  return jwt.sign(payload, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || "1d",
  });
};

const cookieOptions = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "Strict",
  maxAge: 24 * 60 * 60 * 1000, // 1 day (ms) — match JWT_EXPIRES_IN if you like
};

export const signup = async (req, res) => {
  const { name, email, address, password, role } = req.body;

  if (!name || !email || !address || !password || !role) {
    return res.status(400).json({ success: false, message: "All fields are required" });
  }

  try {
    // Check if user already exists
    const existingUser = await sql`
      SELECT * FROM user2 WHERE email = ${email}
    `;

    if (existingUser.length > 0) {
      return res.status(400).json({ success: false, message: "Email already exists" });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Insert new user
    const newUser = await sql`
      INSERT INTO user2 (name, email, address, password, role)
      VALUES (${name}, ${email}, ${address}, ${hashedPassword}, ${role})
      RETURNING id, name, email, address, role
    `;

    return res.status(201).json({
      success: true,
      message: "User registered successfully",
      user: newUser[0],
    });
  } catch (error) {
    console.error("Signup Error:", error);
    res.status(500).json({ success: false, message: "Server error", error });
  }
};

export const login = async(req,res) => {
    const { email, password } = req.body;
  if (!email || !password)
    return res.status(400).json({ success: false, message: "Email & password required" });

  try {
    // fetch user by email
    const users = await sql`SELECT id, name, email, password, role FROM user2 WHERE email = ${email}`;
    if (!users || users.length === 0) {
      return res.status(401).json({ success: false, message: "Invalid credentials" });
    }

    const user = users[0];

    // compare password
    const match = await bcrypt.compare(password, user.password);
    if (!match) {
      return res.status(401).json({ success: false, message: "Invalid credentials" });
    }

    // prepare token payload (don't include password)
    const payload = { id: user.id, email: user.email, role: user.role };

    const token = createToken(payload);

    // set cookie
    res.cookie("token", token, cookieOptions);

    // respond with minimal user info (optional)
    return res.status(200).json({
      success: true,
      message: "Logged in successfully",
      user: { id: user.id, name: user.name, email: user.email, role: user.role },
    });
  } catch (error) {
    console.error("Login error:", error);
    return res.status(500).json({ success: false, message: "Server error", error: error.message });
  }
}

export const logout = (req, res) => {
  // Clear cookie by setting past expiry
  res.cookie("token", "", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "Strict",
    expires: new Date(0),
  });
  return res.status(200).json({ success: true, message: "Logged out" });
};


