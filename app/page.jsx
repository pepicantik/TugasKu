export default function Home() {
  return(
    <main className="flex min-h-screen flex-col items-center justify-center bg-gray50 p-8">
      <h1 className="text-4xl font-bold text-gray-800">
        Selamat datang di TugasKu!
      </h1>

      <p className="mt-4 text-gray-600">
        Kelola tugas Anda dengan mudah dan tetap produktif.
      </p>

      <button className="mt-6 rounded-lg bg-blue-500 px-6 py-3 text-white hover:bg-blue-600">
        Mulai Sekarang
      </button>
    </main>
  );
}