import React, { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faFacebook,
  faXTwitter,
  faSquareInstagram,
  faTiktok,
} from "@fortawesome/free-brands-svg-icons";
import { faArrowRight } from "@fortawesome/free-solid-svg-icons";
import { motion, AnimatePresence } from "framer-motion";
import { NavLink, useNavigate } from "react-router-dom";

import {
  SignedIn,
  SignedOut,
  UserButton,
  SignInButton,
} from "@clerk/clerk-react";

function Header() {
  const [visible, setVisible] = useState(false);
  const hotelNavBtn = useNavigate();

  return (
    <header className="relative top-0 left-0 w-full z-50 bg-[var(--titles)]">
      {/* Top Header */}
      <div className="flex flex-row justify-around items-center h-20 text-2xl bg-transparent border-b border-white">
        {/* Logo */}
        <motion.div
          initial={{ y: "-100px", opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1, ease: "easeInOut" }}
          className="text-4xl"
        >
          <span className="text-white">
            <span className="text-[var(--button)] font-bold logo-font">
              Hotel
            </span>
            BS
          </span>
        </motion.div>

        {/* Social Media + Login */}
        <div className=" flex flex-row items-center gap-10 cursor-pointer">
          <div className="xl:flex lg:flex md:flex hidden flex-row gap-2 items-center">
            <FontAwesomeIcon
              icon={faFacebook}
              className="text-[18px] hover:scale-125 duration-300"
              color="#f5c9b0"
            />
            <FontAwesomeIcon
              icon={faXTwitter}
              className="text-[18px] hover:scale-125 duration-300"
              color="#f5c9b0"
            />
            <FontAwesomeIcon
              icon={faSquareInstagram}
              className="text-[18px] hover:scale-125 duration-300"
              color="#f5c9b0"
            />
            <FontAwesomeIcon
              icon={faTiktok}
              className="text-[18px] hover:scale-125 duration-300"
              color="#f5c9b0"
            />
          </div>

          <motion.div
            initial={{ y: "-100px", opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1, ease: "easeInOut" }}
          >
            <div className="flex flex-row-reverse gap-8">
              <SignedOut>
                <SignInButton>
                  <button className=" text-center bg-[var(--subtitles)] text-white px-5 py-2 rounded-lg cursor-pointer text-[18px] font-medium hover:scale-105 duration-200">
                    Join Now
                    <span className="hover:animate-pulse ">
                      <FontAwesomeIcon
                        icon={faArrowRight}
                        className="text-[16px]"
                      />
                    </span>
                  </button>
                </SignInButton>
              </SignedOut>

              <SignedIn>
                <UserButton />
                <button
                  onClick={() => hotelNavBtn("/AddHotel")}
                  className="bg-[var(--text)] text-[var(--titles)] px-4 py-1 rounded-lg cursor-pointer text-[18px] font-medium hover:scale-103 duration-300 transition-easeInOut"
                >
                  List your Hotel
                </button>
              </SignedIn>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Navbar */}
      <motion.nav
        initial={{ y: "-400px", opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1, ease: "easeInOut" }}
        className="w-[80%] mx-auto flex flex-row justify-around items-center gap-15 
        md:mt-5 bg-[var(--titles)] bg-opacity-70 backdrop-blur-md text-white p-6 text-xl md:rounded-[20px] cursor-pointer"
      >
        <div>
          <button
            onClick={() => {
              hotelNavBtn("/HotelLists");
              scrollTo(0, 0);
            }}
            className="bg-[var(--subtitles)] px-5 py-2 rounded-lg text-[var(--text)] font-bold cursor-pointer hover:scale-105 transition duration-300"
          >
            Book Now
          </button>
        </div>

        <ul className="xl:flex lg:flex md:hidden hidden flex-row items-center justify-center gap-5 hidden">
          <NavLink
            to="/"
            className="hover:bg-[var(--text)] hover:text-[var(--titles)] p-1 rounded-lg transition-all duration-300"
          >
            Home
          </NavLink>
          <NavLink
            to="/HotelLists"
            className="hover:bg-[var(--text)] hover:text-[var(--titles)] p-1 rounded-lg transition-all duration-300"
          >
            Hotel Lists
          </NavLink>

          <NavLink
            to="/Services"
            className="hover:bg-[var(--text)] hover:text-[var(--titles)] p-1 rounded-lg transition-all duration-300"
          >
            Our Services
          </NavLink>
          <NavLink
            to="/contact"
            className="hover:bg-[var(--text)] hover:text-[var(--titles)] p-1 rounded-lg transition-all duration-300"
          >
            Contact Us
          </NavLink>
          <NavLink
            to="/news"
            className="hover:bg-[var(--text)] hover:text-[var(--titles)] p-1 rounded-lg transition-all duration-300"
          >
            News
          </NavLink>
        </ul>

        {/* Mobile menu button */}
        <div
          onClick={() => setVisible(!visible)}
          className="xl:hidden lg:hidden md:flex flex flex-col items-end cursor-pointer "
        >
          <span className="bg-[#F9F6F3] w-8 h-1 rounded-full mt-1"></span>
          <span className="bg-[#F9F6F3] w-5 h-1 rounded-full mt-1"></span>
          <span className="bg-[#F9F6F3] w-6 h-1 rounded-full mt-1"></span>
          <span className="bg-[#F9F6F3] w-5 h-1 rounded-full mt-1"></span>
        </div>
      </motion.nav>

      {/* Mobile nav */}
      <AnimatePresence>
        {visible && (
          <motion.ul
            key="mobile-nav"
            initial={{ x: "100vw", opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 1, ease: "easeInOut" }}
            exit={{ opacity: 0 }}
            className="xl:hidden lg:hidden md:flex flex flex-col gap-5 px-10 text-[var(--text)] bg-[var(--titles)] bg-opacity-90 backdrop-blur-md text-xl font-bold mt-5  w-[80%] mx-auto rounded-xl p-5"
          >
            <NavLink
              to="/"
              className="hover:bg-[var(--text)] hover:text-[var(--titles)] p-1 rounded-lg"
            >
              Home
            </NavLink>
            <NavLink
              to="/HotelLists"
              className="hover:bg-[var(--text)] hover:text-[var(--titles)] p-1 rounded-lg"
            >
              Hotel Lists
            </NavLink>
            <NavLink
              to="/Services"
              className="hover:bg-[var(--text)] hover:text-[var(--titles)] p-1 rounded-lg"
            >
              Our Services
            </NavLink>
            <NavLink
              to="/contact"
              className="hover:bg-[var(--text)] hover:text-[var(--titles)] p-1 rounded-lg"
            >
              Contact Us
            </NavLink>
            <NavLink
              to="/news"
              className="hover:bg-[var(--text)] hover:text-[var(--titles)] p-1 rounded-lg"
            >
              News
            </NavLink>
          </motion.ul>
        )}
      </AnimatePresence>
    </header>
  );
}

export default Header;
