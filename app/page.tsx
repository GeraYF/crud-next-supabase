"use client";
import { useState, useEffect } from "react";
import { supabase } from "../utils/supabase";

type Student = {
  id: number;
  name: string;
  age: number;
  email: string;
  phone: string;
  academic: string;
  notes: string;
};

export default function StudentsPage() {
  const [students, setStudents] = useState<Student[]>([]);
  const [newName, setNewName] = useState<string>("");
  const [newAge, setNewAge] = useState<number>(0);
  const [newEmail, setNewEmail] = useState<string>("");
  const [newPhone, setNewPhone] = useState<string>("");
  const [newAcademic, setNewAcademic] = useState<string>("Licenciatura");
  const [newNotes, setNewNotes] = useState<string>("");

  useEffect(() => {
    fetchStudents();
  }, []);

  const fetchStudents = async () => {
    const { data, error } = await supabase.from("students").select("*");
    if (error) {
      console.error("Error fetching students:", error);
    } else if (data) {
      setStudents(data as Student[]);
    }
  };

  const addStudent = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const { error } = await supabase.from("students").insert([
      {
        name: newName,
        age: newAge,
        email: newEmail,
        phone: newPhone,
        academic: newAcademic,
        notes: newNotes,
      },
    ]);

    if (error) {
      console.error("Error adding student:", JSON.stringify(error, null, 2));
    } else {
      setNewName("");
      setNewAge(0);
      setNewEmail("");
      setNewPhone("");
      setNewAcademic("Licenciatura");
      setNewNotes("");
      fetchStudents();
    }
  };

  const updateStudent = async (student: Student) => {
    const { error } = await supabase
      .from("students")
      .update({
        name: prompt("Nuevo nombre", student.name) || student.name,
        age: Number(prompt("Nueva edad", String(student.age))) || student.age,
        email: prompt("Nuevo correo", student.email) || student.email,
        phone: prompt("Nuevo teléfono", student.phone) || student.phone,
        academic:
          prompt(
            "Nuevo dato académico (Licenciatura, Máster, Doctorado)",
            student.academic
          ) || student.academic,
        notes: prompt("Nuevas observaciones", student.notes) || student.notes,
      })
      .eq("id", student.id);

    if (error) {
      console.error("Error updating student:", error);
    } else {
      fetchStudents();
    }
  };

  const deleteStudent = async (id: number) => {
    const { error } = await supabase.from("students").delete().eq("id", id);
    if (error) {
      console.error("Error deleting student:", error);
    } else {
      fetchStudents();
    }
  };

  return (
    <main className="flex min-h-screen flex-col items-center p-12 bg-gray-100 text-gray-800">
      <h1 className="text-4xl font-bold mb-8 text-blue-700">📚 Estudiantes</h1>

      {/* Card Formulario */}
      <div className="bg-white p-6 rounded-xl shadow-md w-full max-w-3xl mb-8">
        <h2 className="text-xl font-semibold mb-4 text-gray-800">
          Nuevo Estudiante
        </h2>
        <form
          onSubmit={addStudent}
          className="grid grid-cols-1 md:grid-cols-2 gap-4"
        >
          <input
            type="text"
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
            placeholder="Nombre"
            className="p-2 border rounded text-gray-800"
            required
          />
          <input
            type="number"
            value={newAge}
            onChange={(e) => setNewAge(Number(e.target.value))}
            placeholder="Edad"
            className="p-2 border rounded text-gray-800"
            required
          />
          <input
            type="email"
            value={newEmail}
            onChange={(e) => setNewEmail(e.target.value)}
            placeholder="Correo"
            className="p-2 border rounded text-gray-800"
            required
          />
          <input
            type="text"
            value={newPhone}
            onChange={(e) => setNewPhone(e.target.value)}
            placeholder="Teléfono"
            className="p-2 border rounded text-gray-800"
          />
          <select
            value={newAcademic}
            onChange={(e) => setNewAcademic(e.target.value)}
            className="p-2 border rounded text-gray-800"
          >
            <option value="Licenciatura">Licenciatura</option>
            <option value="Máster">Máster</option>
            <option value="Doctorado">Doctorado</option>
          </select>
          <input
            type="text"
            value={newNotes}
            onChange={(e) => setNewNotes(e.target.value)}
            placeholder="Observaciones"
            className="p-2 border rounded text-gray-800"
          />
          <button
            type="submit"
            className="col-span-1 md:col-span-2 bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
          >
            Agregar
          </button>
        </form>
      </div>

      {/* Tabla */}
      <div className="w-full max-w-5xl bg-white rounded-xl shadow-md overflow-hidden">
        <table className="min-w-full border-collapse">
          <thead className="bg-blue-100 text-gray-800">
            <tr>
              <th className="p-3 border">Nombre</th>
              <th className="p-3 border">Edad</th>
              <th className="p-3 border">Correo</th>
              <th className="p-3 border">Teléfono</th>
              <th className="p-3 border">Académico</th>
              <th className="p-3 border">Notas</th>
              <th className="p-3 border text-center">Acciones</th>
            </tr>
          </thead>
          <tbody className="text-gray-800">
            {students.map((student) => (
              <tr key={student.id} className="hover:bg-gray-50">
                <td className="p-3 border">{student.name}</td>
                <td className="p-3 border">{student.age}</td>
                <td className="p-3 border">{student.email}</td>
                <td className="p-3 border">{student.phone}</td>
                <td className="p-3 border">{student.academic}</td>
                <td className="p-3 border">{student.notes}</td>
                <td className="p-3 border text-sm font-medium">
                  <div className="flex gap-2">
                    <button
                      onClick={() => updateStudent(student)}
                      className="px-3 py-1 bg-yellow-400 text-white rounded hover:bg-yellow-500"
                    >
                      Editar
                    </button>
                    <button
                      onClick={() => deleteStudent(student.id)}
                      className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600"
                    >
                      Eliminar
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </main>
  );
}
