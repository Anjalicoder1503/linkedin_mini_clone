import { Link } from "react-router-dom";

export const Signin = () => {
  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center justify-center px-4">
      <h1 className="text-3xl md:text-4xl font-semibold text-gray-800 mb-6 text-center">
        Sign in to your account
      </h1>
      <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-8">
        <form className="flex flex-col gap-5">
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
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Password
            </label>
            <input
              type="password"
              placeholder="Enter your password"
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-600"
            />
          </div>
          <div className="text-right">
            <span className="text-sm text-blue-600 cursor-pointer hover:underline">
              Forgot password?
            </span>
          </div>
          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2.5 rounded-full transition"
          >
            Sign in
          </button>
        </form>
        <div className="flex items-center my-6">
          <div className="flex-grow border-t border-gray-300"></div>
          <span className="mx-3 text-sm text-gray-500">or</span>
          <div className="flex-grow border-t border-gray-300"></div>
        </div>
        <button className="w-full border border-gray-300 py-2.5 rounded-full hover:bg-gray-50 transition">
          Sign in with Google
        </button>
        <p className="text-sm text-center text-gray-600 mt-6">
          New to LinkedIn?{' '}
          <Link to={'/signup'}><span className="text-blue-600 font-medium cursor-pointer hover:underline">
            Join now
          </span></Link>
        </p>
      </div>
    </div>
  );
};
