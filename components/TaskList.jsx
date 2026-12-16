"use client";

import { useState, useEffect } from "react";
import { getTasks, updateTask, deleteTask } from "../services/task.service";
import TaskForm from "./TaskForm";

export default function TaskList() {
    const [tasks, setTasks] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [editTask, setEditTask] = useState(null);

    useEffect(() => {
        getTasks().then((response) => {
            setTasks(response.data);
        }).catch((error) => {
            console.log(error);
            setError("Gagal mengambil data tugas.");
        }).finally(() => {
            setLoading(false);
        })
    }, []);

    //untuk button edit
    const handleEdit = async (task) => {
        const newTitle = prompt("Masukkan judul tugas baru:", task.title);

        if (!newTitle) return;

        try {
            const response =await updateTask(task.id, {
                ...task,
                title: newTitle
            });

            setTasks((prevTasks) => 
             prevTasks.map((item) => item.id === task.id ? response.data : item)
            );
            alert("Tugas berhasil diperbarui!")
        }catch(error) {
            console.log(error);
            alert("Gagal mengedit tugas.")
        }
    };

    //untuk button delete
    const handleDelete = async (id) => {
        const confirmDelete = confirm("Yakin ingin menghapus tugas ini?")

        if (!confirmDelete) return;

        try {
            await deleteTask(id);

            setTasks((prevTasks) => 
                prevTasks.filter((task) => task.id !== id)
            );
            alert("Tugas berhasil dihapus!");
    }catch (error) {
        console.log(error);
        alert("Gagal menghapus tugas.");
    }
    };

    if (loading) {
        return <p className="items-center justify-center">Memuat data tugas...</p>
    }
    if (error) {
        return <p>{error}</p>
    }

    return (
    <>
    <div className="mt-6">
        <TaskForm
            onTaskAdd={(newTask) => {
                setTasks((prev) => [newTask, ...pregv]);
            }} 
            editTask={editTask}
            onTaskUpdate={(updateTask) => {
                setTasks((prev) => prev.map((task) => task.id === updateTask.id ? updateTask : task));
                setEditTask(null);
            }}
            onCancelEdit={() => setEditTask(null)}
        />

        <div className="mt-6 space-y-4">
         {tasks.map((task) => (
            <div
             key={task.id}
             className="rounded-lg shadow-sm bg-white p-4">

            <h2 className="text-xl font-semibold mt-2">
            {task.title}
            </h2>

            <p className="text-m mt-2">
            Status: {task.completed ? "Selesai" : "Belum Selesai"}
            </p>

            <div className="flex gap-3">
            <button 
             onClick={() => setEditTask(task)}
             className="mt-6 rounded-lg bg-yellow-400 px-6 py-2 text-white hover:bg-yellow-600">
            Edit
            </button>

            <button 
             onClick={() => handleDelete(task.id)}
             className="mt-6 rounded-lg bg-red-600 px-6 py-2 text-white hover:bg-red-700">
            Hapus
            </button>   
            </div>
            </div>
         ))}
        </div>
    </div>
    </>
    )
}