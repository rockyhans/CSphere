import React from "react";
import { Link } from "react-router-dom";

function Footer() {
  return (
    <div className="w-full h-full flex items-center justify-evenly font-bold bg-black/95">
      <div className="mt-[2px] px-3 py-[7px] rounded-[20px]">
        <Link
          to="/About"
          className="text-cyan-300 text-sm font-medium tracking-wide hover:text-cyan-200 transition duration-200"
        >
          <i>About The Application</i>.....
        </Link>
      </div>
      <div className="mt-[2px] px-3 py-[7px] rounded-[20px]">
        <Link
          to="/Connections"
          className="text-cyan-300 text-sm font-medium tracking-wide hover:text-cyan-200 transition duration-200"
        >
          <i>Connect With Us</i>.....
        </Link>
      </div>
    </div>
  );
}

export default Footer;
