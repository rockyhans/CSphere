// import React from "react";
// import styles from "./styles.module.css";
// import logo from "../../assets/appLogo.jpg";
// import userlogo from "../../assets/userImg.jpg";
// import { Link } from "react-router-dom";

// function FixHeader() {
//   return (
//     <>
//       <div className={styles.header}>
//         <div className={`${styles.headerL} ${styles.display}`}>
//           <div className={styles.logo}>
//             <img alt="logo" src={logo} className={styles.logoImg} />
//           </div>
//           <div className={styles.covert}>
//             <h1>CSphere</h1>
//           </div>
//         </div>
//         <div className={`${styles.headerR} ${styles.display}`}>
//           <div className={styles.headerR1}>
//             <Link to="/Ragister" className={styles.link}>
//               <i>Create Profile</i>.....
//             </Link>
//           </div>
//           <div className={styles.logoU}>
//             <img alt="logo" src={userlogo} className={styles.logoImgU} />
//           </div>
//         </div>
//       </div>
//     </>
//   );
// }

// export default FixHeader;

import React from "react";
import { Link } from "react-router-dom";
import logo from "../../assets/appLogo.jpg";
import userlogo from "../../assets/userImg.jpg";

function FixHeader() {
  return (
    <header className="z-50 bg-black/95 backdrop-blur-md border-b border-cyan-500/10 shadow-lg shadow-black/30">
      <div className="w-full px-6 h-[60px] flex items-center justify-between">
        <div className="flex items-center gap-4 group cursor-pointer">
          <div className="w-10 h-10 rounded-full bg-[#014a42] overflow-hidden border border-cyan-400/30 transition duration-300 group-hover:scale-105 group-hover:shadow-lg group-hover:shadow-cyan-500/20">
            <img
              src={logo}
              alt="logo"
              className="w-full h-full object-cover rounded-full"
            />
          </div>

          <h1 className="text-xl font-bold bg-gradient-to-r from-cyan-400 to-indigo-400 bg-clip-text text-transparent tracking-wide">
            CSphere
          </h1>
        </div>

        <div className="flex items-center gap-6">
          <Link
            to="/Ragister"
            className="text-cyan-300 text-sm font-medium tracking-wide hover:text-cyan-200 transition duration-200"
          >
            Create Profile
          </Link>

          <div className="w-10 h-10 rounded-full bg-[#014a42] overflow-hidden border border-cyan-400/30 hover:scale-105 hover:shadow-lg hover:shadow-cyan-500/20 transition duration-300 cursor-pointer">
            <img
              src={userlogo}
              alt="user"
              className="w-full h-full object-cover rounded-full"
            />
          </div>
        </div>
      </div>
    </header>
  );
}

export default FixHeader;
