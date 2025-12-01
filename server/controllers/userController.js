import User from "../models/user.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";

const userController = {
  async register(req, res) {
    try {
      const {
        firstName,
        lastName,
        email,
        phoneNumber,
        password,
        confirmPassword,
      } = req.body;

      if (password != confirmPassword) {
        return res
          .status(501)
          .json({ message: "password and confirm password need to match" });
      }
      const hashedPassword = await bcrypt.hash(password, 10);
      const reg = await User.create({
        firstName,
        lastName,
        email,
        phoneNumber,
        password: hashedPassword,
      });

      res.status(201).json({ message: "user registered successfully" ,reg});
    } catch (error) {
      console.error("register error:", error);
      if (res.headersSent) return;
      return res.status(500).json({ message: "Server error" });
    }
  },

  async login(req, res) {
    try {
      const { email, password } = req.body;
      const user = await User.findOne({ email });

      if (!user || !(await bcrypt.compare(password, user.password))) {
        return res.status(401).json({ message: "Invalid credentials" });
      }

      const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET);
      res.status(200).json({ message: "Login Successful", token });
    } catch (error) {
      res.status(500).json({ message: "server error" });
    }
  },

  async changePassword(req, res) {
    try {
      const id = req.user.id;
      const user = await User.findById(req.user._id);
      if (!user) {
        return res.status(404).json({ message: "User not found" });
      }
      const isMatch = await bcrypt.compare(req.body.oldPassword, user.password);
      if (!isMatch) {
        return res.status(401).json({ message: "Invalid password" });
      }
      const salt = await bcrypt.genSalt(10);
      const newpassword = await bcrypt.hash(req.body.newPassword, salt);
      const updatedUser = await user.updateOne(
        { password: newpassword },
        { new: true }
      );
      res.status(200).json(updatedUser);
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  },
};
export default userController;


// controllers/userController.js



// import dotenv from "dotenv";
// dotenv.config();

// import User from "../models/user.js";
// import bcrypt from "bcryptjs";
// import jwt from "jsonwebtoken";

// const JWT_SECRET = process.env.JWT_SECRET;
// if (!JWT_SECRET) {
//   console.warn("Warning: JWT_SECRET is not set in environment. Set it for production!");
// }

// const userController = {
//   // Register a new user
//   async register(req, res) {
//     try {
//       const {
//         firstName,
//         lastName,
//         email,
//         phoneNumber,
//         password,
//         confirmPassword,
//       } = req.body;

//       // Basic validation
//       if (!firstName ||!lastName|| !email ||!phoneNumber|| !password || !confirmPassword) {
//         return res.status(400).json({ message: "Missing required fields" });
//       }

//       if (password !== confirmPassword) {
//         return res
//           .status(400)
//           .json({ message: "Password and confirm password must match" });
//       }

//       // Check for existing user
//       const existing = await User.findOne({ email });
//       if (existing) {
//         return res.status(409).json({ message: "Email already registered" });
//       }

//       const hashedPassword = await bcrypt.hash(password, 10);

//       const reg = await User.create({
//         firstName,
//         lastName,
//         email,
//         phoneNumber,
//         password: hashedPassword,
//       });

//       // Return created user summary (avoid returning password)
//       return res.status(201).json({
//         message: "User registered successfully",
//         user: { id: reg._id, email: reg.email, firstName: reg.firstName },
//       });
//     } catch (error) {
//       console.error("register error:", error);
//       // If headers already sent, don't try to send again
//       if (res.headersSent) return;
//       return res.status(500).json({ message: "Server error" });
//     }
//   },

//   // Login - returns JWT token
//   async login(req, res) {
//     try {
//       const { email, password } = req.body;
//       if (!email || !password) {
//         return res.status(400).json({ message: "Email and password required" });
//       }

//       const user = await User.findOne({ email });
//       if (!user) {
//         return res.status(401).json({ message: "Invalid credentials" });
//       }

//       const isMatch = await bcrypt.compare(password, user.password);
//       if (!isMatch) {
//         return res.status(401).json({ message: "Invalid credentials" });
//       }

//       if (!JWT_SECRET) {
//         // For dev only — still return token signed with fallback secret
//         console.warn("JWT_SECRET missing; signing token with fallback (dev only)");
//       }

//       const token = jwt.sign({ id: user._id }, JWT_SECRET || "dev-secret", {
//         expiresIn: "1d",
//       });

//       return res.status(200).json({
//         message: "Login successful",
//         token,
//         user: { id: user._id, email: user.email, firstName: user.firstName },
//       });
//     } catch (error) {
//       console.error("login error:", error);
//       if (res.headersSent) return;
//       return res.status(500).json({ message: "Server error" });
//     }
//   },

//   // Change password (requires authentication middleware that sets req.user)
//   async changePassword(req, res) {
//     try {
//       // Expect an authentication middleware to set req.user = { id: ... }
//       const id = req.user && (req.user.id || req.user._id);
//       if (!id) {
//         return res.status(401).json({ message: "Unauthorized" });
//       }

//       const user = await User.findById(id);
//       if (!user) {
//         return res.status(404).json({ message: "User not found" });
//       }

//       const { oldPassword, newPassword, confirmNewPassword } = req.body;
//       if (!oldPassword || !newPassword) {
//         return res.status(400).json({ message: "Both old and new passwords required" });
//       }

//       if (newPassword !== confirmNewPassword) {
//         return res.status(400).json({ message: "New passwords do not match" });
//       }

//       const isMatch = await bcrypt.compare(oldPassword, user.password);
//       if (!isMatch) {
//         return res.status(401).json({ message: "Invalid current password" });
//       }

//       const salt = await bcrypt.genSalt(10);
//       user.password = await bcrypt.hash(newPassword, salt);
//       await user.save();

//       return res.status(200).json({ message: "Password updated successfully" });
//     } catch (error) {
//       console.error("changePassword error:", error);
//       if (res.headersSent) return;
//       return res.status(500).json({ message: "Server error" });
//     }
//   },
// };

// export default userController;
