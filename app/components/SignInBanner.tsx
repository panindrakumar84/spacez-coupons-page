"use client";

import toast from "react-hot-toast";

interface SignInBannerProps {
  onSignIn: () => void;
}

export default function SignInBanner({ onSignIn }: SignInBannerProps) {
  const handleSignIn = () => {
    onSignIn();
    toast.success("Sign in successful!");
  };

  return (
    <div className="bg-white px-4 py-3 -mt-8">
      <div className="max-w-md mx-auto">
        <p className="text-sm text-gray-700 mb-3">
          Sign in to unlock exclusive additional rewards
        </p>
        <button
          onClick={handleSignIn}
          className="w-full max-w-md bg-spacez-orange text-white font-medium py-2.5 px-4 hover:bg-opacity-90 transition-colors"
        >
          Sign In
        </button>
      </div>
    </div>
  );
}
