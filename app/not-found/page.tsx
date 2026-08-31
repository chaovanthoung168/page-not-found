import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "404 — Page Not Found",
  description: "The page you are looking for doesn't exist or an error occurred. Go back, or head over to Home.",
};

export default function NotFound() {
  return (
    <div className="relative min-h-screen flex items-center justify-center bg-white px-4 overflow-hidden">
      
      {/* Decorative Background Elements */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-red-50 rounded-full blur-3xl opacity-50 -z-10" />

      <div className="relative z-10 flex flex-col items-center text-center max-w-lg w-full py-12">
        
        {/* ── Giant 404 Text with Radar '0' ── */}
        <div className="mb-10 flex flex-row items-center justify-center gap-3 sm:gap-6">
          {/* First "4" */}
          <div className="text-[clamp(8rem,22vw,13rem)] font-black text-[#e60000] leading-none tracking-tighter select-none drop-shadow-xl" style={{ fontFamily: "Arial, sans-serif" }}>
            4
          </div>
          
          {/* "0" as a 3D Mechanical Gear */}
          <div className="relative w-[clamp(7.5rem,19vw,11.5rem)] h-[clamp(7.5rem,19vw,11.5rem)] flex items-center justify-center shrink-0">
            <svg 
              viewBox="0 0 130 130" 
              fill="none" 
              xmlns="http://www.w3.org/2000/svg"
              className="w-full h-full drop-shadow-[0_15px_25px_rgba(230,0,0,0.25)]"
            >
              <defs>
                {/* Reusable Gear Shape for 3D Stacking */}
                <g id="gear-shape">
                  <rect x="57" y="5" width="16" height="120" rx="3" />
                  <rect x="57" y="5" width="16" height="120" rx="3" transform="rotate(45 65 65)" />
                  <rect x="57" y="5" width="16" height="120" rx="3" transform="rotate(90 65 65)" />
                  <rect x="57" y="5" width="16" height="120" rx="3" transform="rotate(135 65 65)" />
                  <circle cx="65" cy="65" r="48" />
                </g>
              </defs>

              {/* 3D Extrusion Layer 1 (Darkest Shadow) */}
              <g transform="translate(3, 6)">
                <g className="animate-[spin_15s_linear_infinite]" style={{ transformOrigin: "65px 65px" }}>
                  <use href="#gear-shape" fill="#7f1d1d" />
                  <circle cx="65" cy="65" r="28" fill="#ffffff" />
                </g>
              </g>
              
              {/* 3D Extrusion Layer 2 (Mid-tone Red) */}
              <g transform="translate(1.5, 3)">
                <g className="animate-[spin_15s_linear_infinite]" style={{ transformOrigin: "65px 65px" }}>
                  <use href="#gear-shape" fill="#b91c1c" />
                  <circle cx="65" cy="65" r="28" fill="#ffffff" />
                </g>
              </g>

              {/* Top Layer (Bright Red) */}
              <g className="animate-[spin_15s_linear_infinite]" style={{ transformOrigin: "65px 65px" }}>
                <use href="#gear-shape" fill="#e60000" />
                
                {/* Inner Cutout */}
                <circle cx="65" cy="65" r="28" fill="#ffffff" />
                
                {/* Inner Mechanical Hub */}
                <circle cx="65" cy="65" r="28" stroke="#991b1b" strokeWidth="2" />
                <circle cx="65" cy="65" r="16" fill="#f9fafb" stroke="#e60000" strokeWidth="5" />
                <circle cx="65" cy="65" r="6" fill="#991b1b" />
                
                {/* 4 Tiny Screws on the Hub */}
                <circle cx="65" cy="55" r="1.5" fill="#9ca3af" />
                <circle cx="65" cy="75" r="1.5" fill="#9ca3af" />
                <circle cx="55" cy="65" r="1.5" fill="#9ca3af" />
                <circle cx="75" cy="65" r="1.5" fill="#9ca3af" />
              </g>
            </svg>
          </div>
          
          {/* Second "4" */}
          <div className="text-[clamp(8rem,22vw,13rem)] font-black text-[#e60000] leading-none tracking-tighter select-none drop-shadow-xl" style={{ fontFamily: "Arial, sans-serif" }}>
            4
          </div>
        </div>

        {/* Heading */}
        <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-4 tracking-tight">
          Page not found
        </h1>

        {/* Description */}
        <p className="text-base sm:text-lg text-gray-500 mb-8 max-w-sm leading-relaxed mx-auto">
          The page you are looking for doesn't exist or has been moved. Let's get you back on track.
        </p>
        
        {/* Action Button */}
        {/* <Link 
          href="/" 
          className="inline-flex items-center justify-center px-8 py-3.5 text-base font-semibold text-white transition-all duration-200 bg-[#e60000] border border-transparent rounded-full hover:bg-red-700 hover:shadow-lg hover:shadow-red-500/30 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-600"
        >
          Back to Home
        </Link> */}
      </div>
    </div>
  );
}
