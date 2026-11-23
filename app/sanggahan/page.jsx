import Link from "next/link";
export default function SanggahanPage() {
  return (
    <div className="container mx-auto p-6 max-w-2xl">
      <div className="bg-white rounded-lg shadow-md border border-gray-200 p-8">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold text-gray-800">Sanggahan</h1>
          <span className="text-sm bg-yellow-100 text-yellow-800 px-3 py-1 rounded-full">
            Under Construction
          </span>
        </div>

        <div className="flex flex-col items-center justify-center text-center">
          <div className="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center mb-4">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-8 w-8 text-yellow-500"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M13 10V3L4 14h7v7l9-11h-7z"
              />
            </svg>
          </div>

          <p className="text-gray-600 mb-6">
            Fitur Sanggahan sedang dalam pengembangan.
          </p>

          <p className="text-gray-500 mb-6">
            Silakan kembali nanti untuk menggunakan fitur lengkap.
          </p>

          <Link
            href="/settings"
            className="px-6 py-2 bg-gray-200 text-gray-700 rounded-md hover:bg-gray-300 transition-colors"
          >
            Kembali ke Pengaturan
          </Link>
        </div>
      </div>
    </div>
  );
}