"use client"
import { Button } from "@/components/ui/button";
import Link from "next/link";
import './FrontPage.css'

export default function Home() {

  return (
    <div>
      <div className="hero min-h-screen flex flex-col items-center justify-center text-4xl font-bold">
      <h1 className="text-8xl text-white"> AI MOCK INTERVIEWER</h1>

      <h6 className="text-white py-10">Crack Your Dream Interview With AI Power</h6>
      <div className="flex justify-center mb-6">
        <Link href="/dashboard">
          <Button>Next</Button>
        </Link>
      </div>
    </div>
    </div>
  );
}










// "use client";

// import { Button } from "@/components/ui/button";
// import { useEffect, useRef } from "react";
// import WAVES from "vanta/dist/vanta.waves.min";
// import * as THREE from "three";
// import Link from "next/link";

// export default function Home() {
//   const heroRef = useRef(null);

//   useEffect(() => {
//     if (!heroRef.current) return;

//     const vanta = WAVES({
//   el: heroRef.current,
//   THREE,
//   mouseControls: true,
//   touchControls: true,
//   gyroControls: false,

//   color: 0x00ffff,          // wave color
//   shininess: 150,
//   waveHeight: 40,           // 🔥 increases motion
//   waveSpeed: 1.8,           // 🔥 faster animation
//   zoom: 0.65,               // 🔥 zooms out so you can SEE waves
//   backgroundColor: 0x000000
// });



//     return () => {
//       if (vanta) vanta.destroy();
//     };
//   }, []);

//   return (
//     <div
//       ref={heroRef}
//       style={{
//         height: "100vh",
//         width: "100%",
//         position: "relative",
//         overflow: "hidden"
//       }}
//     >
//       <h1
//         style={{
//           color: "white",
//           position: "relative",
//           zIndex: 10,
//           fontSize: "60px",
//           textAlign: "center",
//           marginTop: "200px"
//         }}
//       >
//         AI MOCK INTERVIEWER
//       </h1>

//       <h3
//         style={{
//           color: "white",
//           position: "relative",
//           zIndex: 10,
//           textAlign: "center"
//         }}
//       >
//         Crack Your Dream Interview With AI Power
//       </h3>

//       <div
//         style={{
//           position: "relative",
//           zIndex: 10,
//           display: "flex",
//           justifyContent: "center",
//           marginTop: "20px"
//         }}
//       >
//         <Link href="/dashboard">
//           <Button>Next</Button>
//         </Link>
//       </div>
//     </div>
//   );
// }


