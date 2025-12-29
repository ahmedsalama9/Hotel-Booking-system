import React from "react";
import {
  SignedIn,
  SignedOut,
  UserButton,
  SignInButton,
} from "@clerk/clerk-react";
function Login() {
  return (
    <div>
      <p className="text-3xl mt-10 font-bold text-center mb-10 capitalize">
        Sigin in to process the payment{" "}
      </p>

      <SignInButton></SignInButton>
    </div>
  );
}

export default Login;
