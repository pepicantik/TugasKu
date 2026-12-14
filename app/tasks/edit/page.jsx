import Link from "next/link";

export default function TasksPage() {
    const tasks = [
        {id: 1, title: "Belajar Next.js"},
        {id: 2, title: "Mengerjakan tugas"},
        {id: 3, title: "Membaca materi"},
    ];

    return(
        <main className="min-h-screen bg-gray-50 p-8">
            <div className="mx-auto max-w-5xl">
                <h1 className="text-3xl font-bold text-gray-800">
                    Daftar Tugas
                </h1>

                <div className="mt-6 space-y-4">
                    {tasks.map((tasks) => (
                        <div
                         key={tasks.id}
                         className="rounded-lg shadow-sm bg-white p-4"
                        >
                        <h2 className="font-semibold">
                         {tasks.title}
                        </h2>

                        <Link
                         href={`/tasks/${tasks.id}`}
                         className="mt-2 inline-block text-blue-600 hover:underline"
                        >
                         Lihat Detail
                        </Link>
                        </div>
                    ))}
                </div>
            </div>
        </main>
    )
}