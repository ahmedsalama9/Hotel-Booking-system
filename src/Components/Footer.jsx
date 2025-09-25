import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faFacebook, faInstagram, faTwitter } from "@fortawesome/free-brands-svg-icons";
import { faEnvelope, faPhone, faLocationDot } from "@fortawesome/free-solid-svg-icons";

function Footer() {
  return (
    <footer className="bg-[var(--titles)] text-white mt-16">
      <div className="w-[90%] mx-auto grid grid-cols-1 md:grid-cols-4 gap-8 py-12">
        
        {/* Brand / About */}
        <div>
        <span className="text-white">
            <span className="text-[var(--button)] font-bold logo-font text-6xl" >
              Hotel
            </span>
            BS
          </span>
          <p className="text-sm leading-6 opacity-80 mt-3">
            Discover unique stays around the world — from castles and villas to
            boats and igloos. Book your dream property today!
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
          <ul className="space-y-2 text-sm">
            <li><a href="#" className="hover:underline">Home</a></li>
            <li><a href="#" className="hover:underline">About Us</a></li>
            <li><a href="#" className="hover:underline">Properties</a></li>
            <li><a href="#" className="hover:underline">Contact</a></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h4 className="text-lg font-semibold mb-4">Contact Us</h4>
          <ul className="space-y-2 text-sm">
            <li className="flex items-center gap-2">
              <FontAwesomeIcon icon={faLocationDot} /> Cairo, Egypt
            </li>
            <li className="flex items-center gap-2">
              <FontAwesomeIcon icon={faPhone} /> +20 111 872 1288
            </li>
            <li className="flex items-center gap-2">
              <FontAwesomeIcon icon={faEnvelope} /> Ahmedmsalama9@gmail.com
            </li>
          </ul>
        </div>

        {/* Social Media */}
        <div>
          <h4 className="text-lg font-semibold mb-4">Follow Us</h4>
          <div className="flex gap-4">
            <a href="#" className="hover:text-blue-400">
              <FontAwesomeIcon icon={faFacebook} size="lg" />
            </a>
            <a href="#" className="hover:text-pink-400">
              <FontAwesomeIcon icon={faInstagram} size="lg" />
            </a>
            <a href="#" className="hover:text-sky-400">
              <FontAwesomeIcon icon={faTwitter} size="lg" />
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="bg-black/30 text-center py-4 text-sm">
        © {new Date().getFullYear()}  <span className="text-white">
            <span className="text-[var(--button)] font-bold logo-font text-sm" >
              Hotel
            </span>
            BS
          </span>. All Rights Reserved.
      </div>
    </footer>
  );
}

export default Footer;
