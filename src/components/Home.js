// import React, { useState, useEffect } from "react";
// import { Link } from "react-router-dom";
// import "../CssComponents/home.css";
// import Footer from "./Footer";
// import SecHeader from "./SecHeader";
// import FixHeader from "./Header/FixHeader";
// import GradeUp from "../assets/GradeUp.png";
// import CodeAI from "../assets/CodeAI.png";
// import AcadMe from "../assets/AcadMe.png";
// import ConvoX from "../assets/ConvoX.jpg";
// import DayLog from "../assets/DayLog.jpg";

// function Home() {
//   const [isPopupVisible, setPopupVisible] = useState(false);
//   const [isLoaded, setIsLoaded] = useState(false);

//   useEffect(() => {
//     setTimeout(() => {
//       setIsLoaded(true);
//     }, 100);
//   }, []);

//   const showPopup = () => {
//     setPopupVisible(true);
//   };
//   const hidePopup = () => {
//     setPopupVisible(false);
//   };

//   const [showInstructions, setShowInstructions] = useState(false);

//   useEffect(() => {
//     const token = localStorage.getItem("token"); // Or however you store login info
//     const hasSeen = localStorage.getItem("hasSeenInstructions");

//     if (token && hasSeen !== "true") {
//       setShowInstructions(true);
//     }
//   }, []);

//   const handleOkay = () => {
//     localStorage.setItem("hasSeenInstructions", "true");
//     setShowInstructions(false);
//   };

//   return (
//     <>
//       <FixHeader />

//       {showInstructions && (
//         <div className="loginPop">
//           <div className="loginPop2nd">
//             <h1>Sign In Successful...!</h1>
//             <ul className="list-disc ml-6 text-sm text-gray-700">
//               <li>Good job! You have successfully signed in.</li>
//               <li>
//                 Now, explore the available components in the application and
//                 click on the one you want to use.
//               </li>
//               <li>
//                 Fill in the required details to proceed with that component.
//               </li>
//             </ul>
//             <button onClick={handleOkay}>Okay</button>
//           </div>
//         </div>
//       )}
//       <div className={`home-container ${isLoaded ? "visible" : ""}`}>
//         {/* <FixHeader /> */}
//         <div className="middlePage">
//           <div className="secHeaderM">
//             <SecHeader />
//           </div>
//           <div className="ownPage">
//             <div className="googleSearchP">
//               <div className="googleSearch">
//                 <form
//                   action="https://www.google.com/search"
//                   method="GET"
//                   className="google"
//                 >
//                   <input
//                     type="text"
//                     name="q"
//                     placeholder="Google"
//                     className="input"
//                     style={{ border: "none", color: "snow" }}
//                   />
//                 </form>
//               </div>
//             </div>
//             <div className="ownUpper">
//               <div
//                 className={`divP fade-in`}
//                 style={{ animationDelay: "0.3s" }}
//               >
//                 <div className="vsCode">
//                   <div className="imgDiv">
//                     <img src={CodeAI} alt="CodeAI" className="codeAiImg" />
//                   </div>
//                   <Link to="/codeAi">
//                     <button>CodeAI</button>
//                   </Link>
//                 </div>
//               </div>
//               <div
//                 className={`divP fade-in`}
//                 style={{ animationDelay: "0.4s" }}
//               >
//                 {" "}
//                 <div className="vsCode">
//                   <div className="imgDiv">
//                     <img src={AcadMe} alt="CodeAI" className="codeAiImg" />
//                   </div>
//                   <Link to="/acadMe">
//                     <button>AcadMe</button>
//                   </Link>
//                 </div>
//               </div>
//               <div
//                 className={`divP fade-in`}
//                 style={{ animationDelay: "0.5s" }}
//               >
//                 {" "}
//                 <div className="vsCode">
//                   <div className="imgDiv">
//                     <img src={GradeUp} alt="CodeAI" className="codeAiImg" />
//                   </div>
//                   <Link to="/gardeUp">
//                     <button>GradeUp</button>
//                   </Link>
//                 </div>
//               </div>
//             </div>
//             <div className="ownUpper">
//               <div
//                 className={`divP fade-in`}
//                 style={{ animationDelay: "0.6s" }}
//               >
//                 {" "}
//                 <div className="vsCode">
//                   <div className="imgDiv">
//                     <img src={ConvoX} alt="CodeAI" className="codeAiImg" />
//                   </div>
//                   <Link to="/conVox">
//                     <button>ConvoX</button>
//                   </Link>
//                 </div>
//               </div>

//               <div
//                 className={`divP fade-in`}
//                 style={{ animationDelay: "0.7s" }}
//               >
//                 {" "}
//                 <div className="vsCode">
//                   <div className="imgDiv">
//                     <img src={DayLog} alt="CodeAI" className="codeAiImg" />
//                   </div>
//                   <Link to="/dayLog">
//                     <button>DayLog</button>
//                   </Link>
//                 </div>
//               </div>
//               <div
//                 className={`divP fade-in`}
//                 style={{ animationDelay: "0.5s" }}
//               >
//                 <div
//                   className="vsCode"
//                   style={{ background: "none", animation: "none" }}
//                 >
//                   <div className="plus" onClick={showPopup}>
//                     <p>+</p>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           </div>
//           {/* <div className="pageFooter">
//             <Footer />
//           </div> */}
//         </div>

//         {isPopupVisible && (
//           <div className="popup" onClick={hidePopup}>
//             <div className="popup-content" onClick={(e) => e.stopPropagation()}>
//               <span className="close" onClick={hidePopup}>
//                 &times;
//               </span>
//               <p>Restricted Content...!</p>
//             </div>
//           </div>
//         )}
//       </div>

//       <Footer />
//     </>
//   );
// }

// export default Home;

import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import Footer from "./Footer";
import SecHeader from "./SecHeader";
import FixHeader from "./Header/FixHeader";
import GradeUp from "../assets/GradeUp.png";
import CodeAI from "../assets/CodeAI.png";
import AcadMe from "../assets/AcadMe.png";
import ConvoX from "../assets/ConvoX.jpg";
import DayLog from "../assets/DayLog.jpg";
import bgImage from "../assets/backgroundImage.jpg";

const apps = [
  { img: CodeAI, label: "CodeAI", to: "/codeAi", delay: "0.3s" },
  { img: AcadMe, label: "AcadMe", to: "/acadMe", delay: "0.4s" },
  { img: GradeUp, label: "GradeUp", to: "/gardeUp", delay: "0.5s" },
  { img: ConvoX, label: "ConvoX", to: "/conVox", delay: "0.6s" },
  { img: DayLog, label: "DayLog", to: "/dayLog", delay: "0.7s" },
];

function AppCard({ img, label, to, delay, index }) {
  return (
    <div
      className="opacity-0 translate-y-5 animate-fadeInUp"
      style={{ animationDelay: delay, animationFillMode: "forwards" }}
    >
      <div className="group relative w-[190px] h-[210px] bg-[#001d24] rounded-2xl flex flex-col items-center justify-evenly transition-all duration-300 hover:scale-[1.04] cursor-pointer ">
        {/* Glow ring on hover */}
        <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none ring-1 ring-sky-400/30" />
        <div className="h-[108px] w-[160px] bg-[#013441] rounded-xl overflow-hidden shadow-inner">
          <img
            src={img}
            alt={label}
            className="h-full w-full object-cover rounded-xl transition-transform duration-500 group-hover:scale-105"
          />
        </div>

        <Link to={to} className="w-full flex justify-center">
          <button className="min-w-[160px] px-4 py-2 font-bold bg-[#013441] rounded-xl text-white text-base transition-all duration-300 hover:shadow-[0_0_14px_2px_skyblue] hover:bg-[#01485a] tracking-wide flex items-center justify-center">
            {label}
          </button>
        </Link>
      </div>
    </div>
  );
}

function PlusCard({ onClick }) {
  return (
    <div
      className="opacity-0 translate-y-5 animate-fadeInUp"
      style={{ animationDelay: "0.8s", animationFillMode: "forwards" }}
    >
      <div className="w-[190px] h-[210px] flex items-center justify-center rounded-2xl bg-transparent">
        <div
          onClick={onClick}
          className="group relative w-[80px] h-[80px] rounded-full bg-[#001d2484] backdrop-blur-sm flex items-center justify-center cursor-pointer transition-all duration-400 hover:scale-110 hover:shadow-[0_0_20px_4px_rgba(0,255,255,0.3)]"
        >
          <span className="text-[2.8rem] font-bold text-[#001d24] group-hover:text-cyan-400 transition-colors duration-500 select-none leading-none pb-1">
            +
          </span>
        </div>
      </div>
    </div>
  );
}

export default function Home() {
  const [isPopupVisible, setPopupVisible] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);
  const [showInstructions, setShowInstructions] = useState(false);

  useEffect(() => {
    setTimeout(() => setIsLoaded(true), 100);
  }, []);

  useEffect(() => {
    const token = localStorage.getItem("token");
    const hasSeen = localStorage.getItem("hasSeenInstructions");
    if (token && hasSeen !== "true") setShowInstructions(true);
  }, []);

  const handleOkay = () => {
    localStorage.setItem("hasSeenInstructions", "true");
    setShowInstructions(false);
  };

  return (
    <>
      <FixHeader />

      {/* Sign-in success modal */}
      {showInstructions && (
        <div className="fixed inset-0 z-50 flex items-center justify-center backdrop-blur-md bg-black/30 animate-fadeIn">
          <div className="w-[500px] max-w-[95vw] bg-[#001d24] rounded-2xl p-6 border border-green-900/50 shadow-[0_0_40px_rgba(0,255,80,0.1)] text-center flex flex-col gap-4">
            <h1 className="text-[1.4rem] font-bold text-green-400 tracking-wide">
              ✅ Sign In Successful!
            </h1>
            <ul className="text-left text-sm text-green-300 space-y-2 px-2">
              <li className="flex items-start gap-2">
                <span className="mt-0.5 text-green-500">•</span>
                Good job! You have successfully signed in.
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-0.5 text-green-500">•</span>
                Explore the available components and click the one you want to
                use.
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-0.5 text-green-500">•</span>
                Fill in the required details to proceed with that component.
              </li>
            </ul>
            <button
              onClick={handleOkay}
              className="mx-auto w-[160px] h-[38px] bg-[#013441] text-white font-bold rounded-xl text-lg transition-all duration-300 hover:shadow-[0_0_14px_2px_skyblue] hover:bg-[#01485a]"
            >
              Okay
            </button>
          </div>
        </div>
      )}

      {/* Main container with blur-in load animation */}
      <div
        className={`transition-all duration-1000 ease-out ${
          isLoaded ? "opacity-100 blur-0" : "opacity-0 blur-[10px]"
        }`}
      >
        {/* Background page */}
        <div
          className="min-h-screen w-full bg-cover bg-center bg-no-repeat flex flex-col items-center"
          style={{ backgroundImage: `url(${bgImage})` }}
        >
          {/* Secondary header bar */}
          <div className="h-[45px] w-full bg-black/30 backdrop-blur-xl">
            <SecHeader />
          </div>

          {/* Content area */}
          <div className="flex flex-col items-center justify-evenly w-[70%] flex-1 py-6 gap-6">
            {/* Google Search bar */}
            <div className="w-full flex justify-center">
              <form
                action="https://www.google.com/search"
                method="GET"
                className="h-[54px] w-1/2 min-w-[280px] rounded-full bg-[#001d24] backdrop-blur-2xl flex items-center px-5 transition-all duration-300 hover:w-[53%] hover:shadow-[0_0_20px_rgba(135,206,235,0.2)] group"
              >
                <span className="text-gray-500 mr-2 text-lg">🔍</span>
                <input
                  type="text"
                  name="q"
                  placeholder="Search Google..."
                  className="flex-1 bg-transparent text-white text-center text-[1.15rem] font-semibold placeholder-gray-500 focus:outline-none tracking-wide"
                />
              </form>
            </div>

            {/* Row 1: CodeAI, AcadMe, GradeUp */}
            <div className="flex flex-wrap items-center justify-evenly w-full gap-6">
              {apps.slice(0, 3).map((app) => (
                <AppCard key={app.label} {...app} />
              ))}
            </div>

            {/* Row 2: ConvoX, DayLog, Plus */}
            <div className="flex flex-wrap items-center justify-evenly w-full gap-6">
              {apps.slice(3).map((app) => (
                <AppCard key={app.label} {...app} />
              ))}
              <PlusCard onClick={() => setPopupVisible(true)} />
            </div>
          </div>
        </div>
      </div>

      {/* Restricted popup */}
      {isPopupVisible && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center backdrop-blur-md bg-black/30 animate-fadeIn"
          onClick={() => setPopupVisible(false)}
        >
          <div
            className="relative w-[440px] max-w-[95vw] h-[100px] bg-[#001d24] rounded-xl flex items-center justify-center border border-red-900/40 shadow-[0_0_30px_rgba(255,0,0,0.1)]"
            onClick={(e) => e.stopPropagation()}
          >
            <span
              className="absolute top-1 right-4 text-2xl cursor-pointer text-green-400 hover:text-green-300 transition-colors"
              onClick={() => setPopupVisible(false)}
            >
              &times;
            </span>
            <p className="text-red-500 text-2xl font-bold font-mono tracking-widest">
              Restricted Content...!
            </p>
          </div>
        </div>
      )}

      <Footer />

      {/* Tailwind keyframes via style tag */}
      <style>{`
        @keyframes fadeInUp {
          0% { opacity: 0; transform: translateY(20px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        .animate-fadeInUp {
          animation: fadeInUp 0.7s ease-out;
        }
        .animate-fadeIn {
          animation: fadeIn 0.3s ease-out forwards;
        }
      `}</style>
    </>
  );
}
