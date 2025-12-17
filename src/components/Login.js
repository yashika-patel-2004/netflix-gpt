
import { useState } from "react";
import Header from "./Header";

const Login = () => {
    const [isSignInForm, setIsSignInForm] = useState(true);
    const toggleSignInForm = () => {
        setIsSignInForm(!isSignInForm);
    }
  return (
    <div>
      <Header />
      <div className="absolute">
        <img
          src="https://assets.nflxext.com/ffe/siteui/vlv3/29b665f6-0a62-4745-b9c2-f617fb7eadc6/web/IN-en-20251208-TRIFECTA-perspective_c78aea89-8f13-4e2c-ba7a-f9b40f53bf8c_small.jpg"
          alt="logo"
        />
      </div>
      <div className="min-h-screen flex items-center justify-center">
        <form
          className="relative z-10 w-[380px] p-12
                 bg-white/4 backdrop-blur-[20px]
                 rounded-2xl
                 border border-white/15
                 shadow-[0_30px_80px_rgba(0,0,0,0.7)]"
        >
          <h1
            className="font-bold text-3xl text-white mb-8 text-center
               py-2 px-4 rounded-lg
               border border-white/10
               shadow-[0_0_20px_rgba(255,255,255,0.05)]"
          >
            {isSignInForm ? "Sign In" : "Sign Up"}
          </h1>

          {!isSignInForm && <input
            type="text"
            placeholder="Full Name"
            className="w-full mb-6 p-3 rounded-md bg-gray-900 text-white placeholder-gray-400 
                 focus:outline-none focus:ring-2 focus:ring-red-600 focus:bg-gray-800 transition"
          />}

          <input
            type="text"
            placeholder="Email address"
            className="w-full mb-4 p-3 rounded-md bg-gray-900 text-white placeholder-gray-400 
                 focus:outline-none focus:ring-2 focus:ring-red-600 focus:bg-gray-800 transition"
          />

          <input
            type="password"
            placeholder="Password"
            className="w-full mb-6 p-3 rounded-md bg-gray-900 text-white placeholder-gray-400 
                 focus:outline-none focus:ring-2 focus:ring-red-600 focus:bg-gray-800 transition"
          />

         

          <button
            className="w-full py-3 bg-red-600 hover:bg-red-700 active:scale-[0.98]
                 transition-all rounded-md text-white font-semibold tracking-wide "
          >{isSignInForm ? "Sign In" : "Sign Up"}
          </button>

          <p className="text-gray-400 text-sm mt-6 text-center cursor-pointer"
          onClick={toggleSignInForm}>
           {isSignInForm ? "New to Netflix ? Sign Up Now" : "Already registered ? Sign In Now"}
            <span className="text-white hover:underline cursor-pointer">
              
            </span>
          </p>
        </form>
      </div>
    </div>
  );
};

export default Login;
