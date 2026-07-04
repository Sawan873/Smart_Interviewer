import React from "react";
import robot from "../assets/robot.png";
import { motion } from "framer-motion";
import { FcGoogle } from "react-icons/fc";
import { auth, provider } from "../utils/utils";
import { signInWithPopup } from "firebase/auth";
import axios from "axios";

const Auth = () => {
  const handleGoogleAuth = async () => {
    try {
      // Google Login Popup
      const response = await signInWithPopup(auth, provider);

      console.log("Google authentication successful:", response);

      // User Data
      const user = response.user;

      // Send Data to Backend
      const res = await axios.post(
        "http://localhost:5000/auth/google",
        {
          name: user.displayName,
          email: user.email,
        },
        {
          withCredentials: true,
        },
      );

      console.log("Server response:", res.data);
    } catch (error) {
      console.error("Error during Google authentication:", error);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
      <motion.div
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        <div className="bg-white shadow-lg rounded-2xl p-10 flex flex-col items-center">
          <motion.img
            src={robot}
            alt="Robot"
            className="w-40 h-40 mb-4"
            animate={{ rotate: 360 }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "linear",
            }}
          />

          <h1 className="text-3xl font-bold text-center text-gray-800">
            Welcome to SMART AI Interview
          </h1>

          <p className="text-lg text-gray-600 mt-4">
            Please sign in to continue
          </p>

          <motion.button
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="mt-6 px-6 py-3 bg-blue-500 text-white rounded-xl shadow-md flex items-center"
            onClick={handleGoogleAuth}
          >
            <FcGoogle className="mr-2 text-xl" />
            Sign in with Google
          </motion.button>
        </div>
      </motion.div>
    </div>
  );
};

export default Auth;
