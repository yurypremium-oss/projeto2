'use client';

import { useState, useEffect } from 'react';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';

interface Student {
  id: string;
  name: string;
}

interface Workout {
  id: string;
  name: string;
  student: Student;
  exercises: Exercise[];
}

interface Exercise {
  id: string;
  name: string;
  description?: string;
  youtubeUrl?: string;
}

export default function WorkoutsPage() {
  const { data: session } = useSession();
  const router = useRouter();
  const [students, setStudents] = useState<Student[]>([]);
  const [workouts, setWorkouts] = useState<Workout[]>([]);
  const [selectedStudent, setSelectedStudent] = useState('');
  const [workoutName, setWorkoutName] = useState('');
  const [exercises, setExercises] = useState<Exercise[]>([]);
  const [exerciseName, setExerciseName] = useState('');
  const [exerciseDesc, setExerciseDesc] = useState('');
  const [youtubeUrl, setYoutubeUrl] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (session?.user.role !== 'teacher') {
      router.push('/dashboard');
    } else {
      fetchStudents();
      fetchWorkouts();
    }
  }, [session, router]);

  const fetchStudents = async () => {
    const res = await fetch('/api/students');
    if (res.ok) {
      const data = await res.json();
      setStudents(data);
    }
  };

  const fetchWorkouts = async () => {
    const res = await fetch('/api/workouts');
    if (res.ok) {
      const data = await res.json();
      setWorkouts(data);
    }
  };

  const addExercise = () => {
    if (exerciseName.trim()) {
      const newExercise: Exercise = {
        id: Date.now().toString(),
        name: exerciseName,
        description: exerciseDesc,
        youtubeUrl,
      };
      setExercises([...exercises, newExercise]);
      setExerciseName('');
      setExerciseDesc('');
      setYoutubeUrl('');
    }
  };

  const removeExercise = (id: string) => {
    setExercises(exercises.filter((ex) => ex.id !== id));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedStudent || !workoutName || exercises.length === 0) return;

    setLoading(true);

    const res = await fetch('/api/workouts', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        studentId: selectedStudent,
        name: workoutName,
        exercises,
      }),
    });

    if (res.ok) {
      setSelectedStudent('');
      setWorkoutName('');
      setExercises([]);
      fetchWorkouts();
    } else {
      alert('Erro ao criar treino');
    }
    setLoading(false);
  };

  if (session?.user.role !== 'teacher') {
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <h1 className="text-2xl font-bold text-gray-900">Criar Treinos</h1>
        </div>
      </header>
      <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        <div className="px-4 py-6 sm:px-0">
          <div className="bg-white p-6 rounded-lg shadow mb-6">
            <h2 className="text-xl font-semibold mb-4">Criar Novo Treino</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">Selecionar Aluno</label>
                <select
                  value={selectedStudent}
                  onChange={(e) => setSelectedStudent(e.target.value)}
                  required
                  className="mt-1 block w-full border-gray-300 rounded-md shadow-sm"
                >
                  <option value="">Selecione um aluno</option>
                  {students.map((student) => (
                    <option key={student.id} value={student.id}>
                      {student.name}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Nome do Treino</label>
                <input
                  type="text"
                  value={workoutName}
                  onChange={(e) => setWorkoutName(e.target.value)}
                  required
                  className="mt-1 block w-full border-gray-300 rounded-md shadow-sm"
                />
              </div>
              <div>
                <h3 className="text-lg font-medium mb-2">Exercícios</h3>
                <div className="space-y-2">
                  <input
                    type="text"
                    placeholder="Nome do exercício"
                    value={exerciseName}
                    onChange={(e) => setExerciseName(e.target.value)}
                    className="block w-full border-gray-300 rounded-md shadow-sm"
                  />
                  <textarea
                    placeholder="Descrição"
                    value={exerciseDesc}
                    onChange={(e) => setExerciseDesc(e.target.value)}
                    className="block w-full border-gray-300 rounded-md shadow-sm"
                  />
                  <input
                    type="url"
                    placeholder="URL do YouTube"
                    value={youtubeUrl}
                    onChange={(e) => setYoutubeUrl(e.target.value)}
                    className="block w-full border-gray-300 rounded-md shadow-sm"
                  />
                  <button
                    type="button"
                    onClick={addExercise}
                    className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
                  >
                    Adicionar Exercício
                  </button>
                </div>
                <ul className="mt-4 space-y-2">
                  {exercises.map((ex) => (
                    <li key={ex.id} className="flex justify-between items-center p-2 border rounded">
                      <div>
                        <p className="font-medium">{ex.name}</p>
                        {ex.description && <p className="text-sm">{ex.description}</p>}
                        {ex.youtubeUrl && (
                          <a href={ex.youtubeUrl} target="_blank" rel="noopener noreferrer" className="text-blue-600">
                            Ver vídeo
                          </a>
                        )}
                      </div>
                      <button
                        onClick={() => removeExercise(ex.id)}
                        className="text-red-600 hover:text-red-800"
                      >
                        Remover
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
              <button
                type="submit"
                disabled={loading}
                className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 disabled:opacity-50"
              >
                {loading ? 'Criando...' : 'Criar Treino'}
              </button>
            </form>
          </div>
          <div className="bg-white p-6 rounded-lg shadow">
            <h2 className="text-xl font-semibold mb-4">Treinos Criados</h2>
            <ul className="space-y-4">
              {workouts.map((workout) => (
                <li key={workout.id} className="p-4 border rounded">
                  <h3 className="font-medium">{workout.name} - {workout.student.name}</h3>
                  <ul className="mt-2 space-y-1">
                    {workout.exercises.map((ex) => (
                      <li key={ex.id} className="text-sm">
                        {ex.name} {ex.youtubeUrl && <a href={ex.youtubeUrl} target="_blank" className="text-blue-600">Vídeo</a>}
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </main>
    </div>
  );
}