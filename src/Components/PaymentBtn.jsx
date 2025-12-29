import React from "react";
import { SignIn, useAuth, UserButton } from "@clerk/clerk-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function PaymentBtn() {
  const { isSignedIn } = useAuth();
  const [open, setOpen] = useState(false);



  if (!isSignedIn);
  return (
    <div>
      <UserButton />
      <button
        onClick={() => setOpen(!open)}
        className="bg-[var(--titles)] text-[var(--text)] px-10 py-3 rounded-lg mt-13 cursor-pointer hover:bg-[var(--subtitles)] hover:text-[var(--titles)] font-bold text-xl duration-300 transition-all"
      >
        Process To Payment
      </button>
      {open && (
        <div className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center">
          <div className="bg-white rounded-lg p-4">
            <button onClick={() => setOpen(false)} className="text-white px-2 py-1 bg-red-400 shadow-lg mb-5 rounded-full hover:scale-105 duration-500 transition-all">close</button>
            <SignIn redirectUrl="/Payment" className="payment" />
          </div>
        </div>
      )}
    </div>
  );
}

export default PaymentBtn;
