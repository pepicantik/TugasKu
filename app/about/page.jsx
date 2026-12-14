export const metadata = {
    title: "About",
    description: "Tentang aplikasi TugasKu!"
}

export default function About() {
    return(
        <main className="flex min-h-screen flex-col items-center justify-center bg-gray-50">
            <h1 className="text-3xl font-bold text-gray-800">
                Tentang TugasKu!
            </h1>

            <p className="mt-4 text-gray-600">
                TugasKu! adalah aplikasi untuk mengelola tugas.
            </p>
        </main>
    )
}