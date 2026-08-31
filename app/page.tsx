import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-4">
      <div className="bg-white p-10 rounded-2xl shadow-sm border border-gray-100 max-w-md w-full text-center">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">Page Directory</h1>
        <p className="text-gray-500 mb-8 text-sm">Select a page to preview its design.</p>
        
        <div className="flex flex-col gap-4">
          <Link 
            href="/maintenance"
            className="w-full px-6 py-3.5 bg-gray-900 text-white font-semibold rounded-xl hover:bg-gray-800 transition-all shadow-sm shadow-gray-200"
          >
            Maintenance Page
          </Link>
          
          <Link 
            href="/not-found"
            className="w-full px-6 py-3.5 bg-[#e60000] text-white font-semibold rounded-xl hover:bg-red-700 transition-all shadow-sm shadow-red-200"
          >
            404 Not Found Page
          </Link>
        </div>
      </div>
    </div>
  );
}
