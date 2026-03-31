import { Link } from "react-router-dom";

export const LandingPage = () => {
  return (
    <div className="min-h-screen bg-white flex flex-col md:flex-row items-center justify-between px-6 md:px-20 py-5 gap-10">
      <div className="w-full md:w-1/2">
        <h1 className="text-4xl md:text-5xl font-light text-gray-700 leading-tight mb-8">
          Welcome to your professional community
        </h1>
        <button className="w-full max-w-md flex items-center justify-center gap-3 border border-gray-300 rounded-full py-3 mb-4 hover:bg-gray-50 transition">
          <img
            src="https://www.svgrepo.com/show/475656/google-color.svg"
            alt="google"
            className="w-5 h-5"
          />
          <span className="text-sm font-medium">Continue with Google</span>
        </button>
        <Link
          to="/signin"
          className="w-full max-w-md flex items-center justify-center border border-gray-400 rounded-full py-3 hover:bg-gray-100 transition"
        >
          Sign in with email
        </Link>
        <p className="text-xs text-gray-500 mt-6 max-w-md">
          By clicking Continue to join or sign in, you agree to the Terms,
          Privacy Policy, and Cookie Policy.
        </p>
        <p className="mt-6 text-sm">
          New to LinkedIn?{' '}
          <Link to="/signup" className="text-blue-600 hover:underline font-medium">
            Join now
          </Link>
        </p>
      </div>
      <div className="w-full md:w-1/2">
        <img
          src="https://media.licdn.com/media//AAYAAgSrAAgAAQAAAAAAAGM6w-NyPk-_SVikYiCJ6V3Z-Q.png"
          alt="landing"
          className="w-full h-auto object-contain"
        />
      </div>
    </div>
  );
};
