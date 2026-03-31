import React from "react";
import { Link } from "react-router-dom";

const Signup = () => {
  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center justify-center px-4">
      {/* Header */}
      <h1 className="text-3xl md:text-4xl font-semibold text-gray-800 mb-6 text-center">
        Make the most of your professional life
      </h1>

      {/* Card */}
      <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-8">
        <form className="flex flex-col gap-5">
          {/* Email */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Email
            </label>
            <input
              type="email"
              placeholder="Enter your email"
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-600"
            />
          </div>

          {/* Password */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Password (6+ characters)
            </label>
            <input
              type="password"
              placeholder="Create a password"
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-600"
            />
          </div>

          {/* Full Name */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Full Name
            </label>
            <input
              type="text"
              placeholder="Enter your full name"
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-600"
            />
          </div>

          {/* Terms */}
          <p className="text-xs text-gray-500 text-center">
            By clicking Agree & Join, you agree to the Terms, Privacy Policy, and
            Cookie Policy.
          </p>

          {/* Button */}
          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2.5 rounded-full transition"
          >
            Agree & Join
          </button>
        </form>
        <div className="flex items-center my-6">
          <div className="flex-grow border-t border-gray-300"></div>
          <span className="mx-3 text-sm text-gray-500">or</span>
          <div className="flex-grow border-t border-gray-300"></div>
        </div>

        {/* Google Signup */}
        <button className="w-full border border-gray-300 py-2.5 rounded-full hover:bg-gray-50 transition">
          Sign up with Google
        </button>

        {/* Footer */}
        <p className="text-sm text-center text-gray-600 mt-6">
          Already on LinkedIn?{' '}
          <Link to={'/signin'}><span className="text-blue-600 font-medium cursor-pointer hover:underline">
            Sign in
          </span></Link>
        </p>
      </div>
    </div>
  );
};

export default Signup;
