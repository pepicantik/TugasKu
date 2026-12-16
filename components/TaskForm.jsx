"use client";

import { useEffect, useState } from "react";
import { createTask, updateTask } from "../services/task.service";

export default function TaskForm({ onTaskAdd, editTask, onTaskUpdate, onCancelEdit }) {
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [priority, setPriority] = useState("Low");
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if(editTask) {
            setTitle(editTask.title);
            setDescription(editTask.description);
            setPriority(editTask.priority);
        }
    }, [editTask]);

    //untuk button submit
    const handleSubmit = async (e) => {
        e.preventDefault();

        const data = {
            title,
            description,
            priority,
            completed: editTask ? editTask.completed : false
        };

        try {
            setLoading(true);
            
            if(editTask) {
                const response = await updateTask(editTask.id, data);
                onTaskUpdate(response.data);
            } else {
                const response = await createTask(data);
                onTaskAdd(response.data);
            }
             setTitle("");
             setDescription("");
             setPriority("Low");

        }catch(error) {
            console.log(error);
            alert("Gagal menambahkan tugas.");
        }finally {
            setLoading(false);
        }
    };

    //untuk button cancel
    const handleCancel = () => {
        setTitle("");
        setDescription("");
        setPriority("Low");
        onCancelEdit();
    }

    return (
        <form onSubmit={handleSubmit} className="mb-6 space-y-4 rounded-lg shadow-sm p-5 bg-white">
            <h2 className="text-xl font-bold">{editTask ? "Edit Tugas" : "Tambah Tugas"}</h2>
            <input
             type="text" 
             placeholder="Nama tugas"
             value={title}
             onChange={(e) => setTitle(e.target.value)}
             required
             className="w-full rounded-lg border border-gray-400 p-3"
             />

            <textarea 
             placeholder="Deskripsi tugas.."
             value={description}
             onChange={(e) => setDescription(e.target.value)}
             required
             className="w-full rounded-lg border border-gray-400 p-3"  
            ></textarea>

            <select 
             value={priority}
             onChange={(e) => setPriority(e.target.value)}
             className="w-full rounded-lg border border-gray-400 p-3"  
            >
             <option value="Low">Low</option>   
             <option value="Medium">Medium</option>   
             <option value="High">High</option>   
            </select>

            <button
             type="submit"
             disabled={loading}
             className="rounded-lg bg-blue-600 px-5 py-2 text-white hover:bg-blue-700 disabled:opacity-50" 
            >
             {loading ? "Menyimpan..." : editTask ? "Simpan Perubahan" : "Simpan Tugas"}
            </button>

            {editTask && (
                <button
                 type="button"
                 onClick={handleCancel}
                 className="ml-2 rounded-lg bg-gray-400 px-5 p-2 text-white"
                >
                Batal
                </button>
            )}
        </form>
    )
}