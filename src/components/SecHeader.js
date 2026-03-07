import React from "react";
import { Link } from "react-router-dom";

function SecHeader() {
  return (
    <div className="w-full h-full flex items-center transition-all duration-500 backdrop-blur-md">
      <div className="absolute ml-5 flex items-center">
        <Link
          to="/Instructions"
          className="text-cyan-300 text-sm font-medium tracking-wide hover:text-cyan-200 transition duration-200"
        >
          <i>Instructions about this Application</i>.....
        </Link>
      </div>
    </div>
  );
}

export default SecHeader;
