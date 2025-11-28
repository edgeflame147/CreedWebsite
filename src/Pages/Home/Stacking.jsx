// import React, { useState } from "react";

// function StackingOnExistingComponent() {
//   const [isOpen, setIsOpen] = useState(false);

//   const toggleOpen = () => setIsOpen((prev) => !prev);

//   return (
//     <div>
//       {/* Existing component acting as click target */}
//       <div
//         onClick={toggleOpen}
//         style={{
//           padding: "20px",
//           backgroundColor: "#a0c4ff",
//           cursor: "pointer",
//           width: "200px",
//           textAlign: "center",
//           userSelect: "none",
//           marginBottom: "1rem",
//         }}
//       >
//         Click Me to Open Stacked Content
//       </div>

//       {/* Stacked content shown on click */}
//       {isOpen && (
//         <>
//           {/* Overlay */}
//           <div
//             onClick={toggleOpen}
//             style={{
//               position: "fixed",
//               inset: 0,
//               backgroundColor: "rgba(0,0,0,0.5)",
//               zIndex: 1000,
//             }}
//           />
//           {/* Modal/Stacked box */}
//           <div
//             style={{
//               position: "fixed",
//               top: "50%",
//               left: "50%",
//               transform: "translate(-50%, -50%)",
//               background: "white",
//               padding: "2rem",
//               borderRadius: "8px",
//               zIndex: 1001,
//               boxShadow: "0 4px 10px rgba(0,0,0,0.3)",
//             }}
//           >
//             <p>This is your stacked modal content!</p>
//             <button onClick={toggleOpen}>Close</button>
//           </div>
//         </>
//       )}
//     </div>
//   );
// }

// export default StackingOnExistingComponent;