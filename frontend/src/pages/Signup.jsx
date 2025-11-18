import React, { useState } from "react";
import { User, Mail, MapPin, Lock, UserCog } from "lucide-react";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import { useAuthStore } from "../Store/useAuthStore";
import toast from "react-hot-toast";


export default function SignupPage() {
  const [showPassword,setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    address: "",
    password: "",
    role: "NORMAL_USER",
  });

 
  const { signup,isSigningUp } = useAuthStore(); 


  const validateForm = () => {
    if (!formData.name.trim()) return toast.error("Full name is required");
    if (!formData.email.trim()) return toast.error("Email is required");
    if (!/\S+@\S+\.\S+/.test(formData.email)) return toast.error("Invalid email format");
    if (!formData.password) return toast.error("Password is required");
    if (formData.password.length < 6) return toast.error("Password must be at least 6 characters");

    return true;
  };

  const handleSubmit = async(e) => {
    e.preventDefault();

    const sucess = validateForm();
    if(sucess === true) signup(formData)
   
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-pink-100 via-purple-100 to-blue-100 p-4">
      <form
        onSubmit={handleSubmit}
        className="bg-white/80 backdrop-blur-lg w-full max-w-xl p-8 rounded-2xl shadow-2xl border border-white"
      >
        <h2 className="text-3xl font-bold text-center mb-6 bg-gradient-to-r from-indigo-500 to-pink-500 bg-clip-text text-transparent">
          Create an Account
        </h2>

        {/* Name + Email */}
        <div className="grid grid-cols-2 gap-4 mb-4">
          {/* Name */}
          <div>
            <label className="block mb-1 font-medium">Name</label>
            <div className="relative">
              <User className="absolute left-3 top-1/2 -translate-y-1/2 text-pink-500 w-5 h-5" />
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full p-3 pl-10 rounded-xl border border-gray-300 focus:ring-2 focus:ring-pink-400 outline-none"
                placeholder="Enter your name"
                required
              />
            </div>
          </div>

          {/* Email */}
          <div>
            <label className="block mb-1 font-medium">Email</label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-purple-500 w-5 h-5" />
              <input
                type="email"
                name="email"
                value={formData.email}
                 onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full p-3 pl-10 rounded-xl border border-gray-300 focus:ring-2 focus:ring-purple-400 outline-none"
                placeholder="Enter your email"
                required
              />
            </div>
          </div>
        </div>

        {/* Address + Password */}
        <div className="grid grid-cols-2 gap-4 mb-4">
          {/* Address */}
          <div>
            <label className="block mb-1 font-medium">Address</label>
            <div className="relative">
              <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 text-blue-500 w-5 h-5" />
              <input
                type="text"
                name="address"
                value={formData.address}
                 onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                className="w-full p-3 pl-10 rounded-xl border border-gray-300 focus:ring-2 focus:ring-blue-400 outline-none"
                placeholder="Enter your address"
                required
              />
            </div>
          </div>

          {/* Password */}
          <div>
            <label className="block mb-1 font-medium">Password</label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-indigo-500 w-5 h-5" />
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                className="w-full p-3 pl-10 rounded-xl border border-gray-300 focus:ring-2 focus:ring-indigo-400 outline-none"
                placeholder="Enter your password"
                required
              />
            </div>
          </div>
        </div>

        {/* Role */}
        <div className="mb-4">
          <label className="block mb-1 font-medium">Role</label>
          <div className="relative">
            <UserCog className="absolute left-3 top-1/2 -translate-y-1/2 text-pink-500 w-5 h-5" />
            <select
              name="role"
              value={formData.role}
               onChange={(e) => setFormData({ ...formData, role: e.target.value })}
              className="w-full p-3 pl-10 rounded-xl border border-gray-300 focus:ring-2 focus:ring-pink-500 outline-none"
            >
              <option value="NORMAL_USER">Normal User</option>
              <option value="STORE_OWNER">Store Owner</option>
              <option value="SYSTEM_ADMIN">System Admin</option>
            </select>
          </div>
        </div>

        {/* Submit */}
        <button
          type="submit"
          className="w-full py-3 mt-4 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold rounded-xl shadow-lg hover:opacity-90 transition"
        >
          Sign Up
        </button>
         <span className="block text-center mt-4 text-sm text-gray-700">
          Already have an account?{" "}
          <Link
            to="/login"
            className="font-semibold text-purple-600 hover:underline"
          >
            Login
          </Link>
        </span>
      </form>
    </div>
  );
}
