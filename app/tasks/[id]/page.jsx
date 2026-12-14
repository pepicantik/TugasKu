export default async function DetailTasks(params) {
    const {id} = await params;

    return(
        <main className="min-h-screen bg-gray-50 p-8">
            <h1 className="text-3xl font-bold text-gray-800">
                Detail Tugas
            </h1>

            <p className="mt-4 text-gray-600">
                ID Tugas: {id}
            </p>
        </main>
    )
}
