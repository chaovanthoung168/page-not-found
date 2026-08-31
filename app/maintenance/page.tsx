import Image from "next/image";

export default function MaintenancePage() {
  return (
    <div className="min-h-screen bg-white flex flex-col items-center justify-center p-4">
      
      <div className="relative z-10 flex flex-col items-center text-center max-w-lg w-full">
        
        {/* Maintenance Interactive Illustration */}
        <div className="mb-10 relative flex items-center justify-center">
          <svg
            width="260"
            height="180"
            viewBox="0 0 240 180"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-label="Site under maintenance illustration"
          >
            {/* Background Blob */}
            <path d="M40 145 C 10 145 20 85 50 75 C 80 65 140 55 180 65 C 220 75 240 135 190 145 C 150 155 70 145 40 145 Z" fill="#f3f4f6" />
            
            {/* Back Gear (Large, spins clockwise) */}
            <g transform="translate(135, 65)">
              <g className="animate-[spin_12s_linear_infinite]" style={{ transformOrigin: "0px 0px" }}>
                <g fill="#d1d5db">
                  <rect x="-8" y="-35" width="16" height="70" rx="2" />
                  <rect x="-8" y="-35" width="16" height="70" rx="2" transform="rotate(60)" />
                  <rect x="-8" y="-35" width="16" height="70" rx="2" transform="rotate(120)" />
                  <circle cx="0" cy="0" r="25" />
                </g>
                <circle cx="0" cy="0" r="12" fill="#ffffff" />
              </g>
            </g>

            {/* Right Gear (Small, spins counter-clockwise) */}
            <g transform="translate(185, 105)">
              <g className="animate-[spin_10s_linear_infinite_reverse]" style={{ transformOrigin: "0px 0px" }}>
                <g fill="#9ca3af">
                  <rect x="-6" y="-25" width="12" height="50" rx="2" />
                  <rect x="-6" y="-25" width="12" height="50" rx="2" transform="rotate(60)" />
                  <rect x="-6" y="-25" width="12" height="50" rx="2" transform="rotate(120)" />
                  <circle cx="0" cy="0" r="18" />
                </g>
                <circle cx="0" cy="0" r="8" fill="#ffffff" />
              </g>
            </g>

            {/* Browser Window */}
            <g transform="translate(45, 65)">
              <rect x="0" y="0" width="110" height="80" rx="6" fill="#ffffff" stroke="#6b7280" strokeWidth="4" />
              <line x1="0" y1="16" x2="110" y2="16" stroke="#6b7280" strokeWidth="4" />
              <circle cx="12" cy="8" r="2.5" fill="#9ca3af" />
              <circle cx="22" cy="8" r="2.5" fill="#9ca3af" />
              <circle cx="32" cy="8" r="2.5" fill="#9ca3af" />
              
              <rect x="12" y="30" width="60" height="5" rx="2.5" fill="#d1d5db" />
              <rect x="12" y="42" width="80" height="5" rx="2.5" fill="#d1d5db" />
              <rect x="12" y="54" width="50" height="5" rx="2.5" fill="#d1d5db" />
              <rect x="12" y="66" width="35" height="5" rx="2.5" fill="#d1d5db" />
            </g>

            {/* Red Triangle Warning (Now BEHIND the Wrench) */}
            <g transform="translate(95, 75)">
              {/* Rounded triangle using strokeLinejoin="round" trick */}
              <path d="M 40 15 L 75 75 L 5 75 Z" fill="#ff0000" stroke="#ff0000" strokeWidth="12" strokeLinejoin="round" />
              {/* Exclamation Mark (Larger) */}
              <rect x="34" y="24" width="12" height="28" rx="6" fill="#ffffff" />
              <circle cx="40" cy="63" r="6" fill="#ffffff" />
            </g>
          </svg>
        </div>

        {/* Title */}
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6 tracking-tight">
          Site is Under maintenance
        </h1>

        {/* Description */}
        <div className="text-center mb-6">
          <p className="text-sm sm:text-base text-gray-600 font-medium">
            Our service is currently undergoing scheduled maintenance.
          </p>
          <p className="text-sm sm:text-base text-gray-600 font-medium mt-1">
            We will be back online soon. Thank you for your patience!
          </p>
        </div>

       

        {/* Email */}
        {/* <div className="flex items-center gap-3">
          <span className="text-sm text-gray-600 font-medium">Send us an Email</span>
          <div className="border border-gray-300 rounded-md px-3 py-1.5 text-sm font-medium text-gray-800 bg-white">
            sales@mail.info
          </div>
        </div> */}
      </div>
    </div>
  );
}
