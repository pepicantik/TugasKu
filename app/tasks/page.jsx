import TaskList from "../../components/TaskList"

export const metadata = {
    title: "Tasks",
    description: "Tugas di TugasKu!"
}

export default function TasksPage() {
    return(
        <main className="min-h-screen bg-gray-50 p-8">
            <div className="mx-auto max-w-5xl">
                <h1 className="text-3xl font-bold text-gray-800">
                    Daftar Tugas
                </h1>

                <p className="mt-2 text-gray-600">
                    Kelola semua tugasmu disini.
                </p>

                <TaskList />
            </div>
        </main>
    )
}