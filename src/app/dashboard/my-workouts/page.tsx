'use client';

import { useState, useEffect } from 'react';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';

interface Workout {
  id: string;
  name: string;
  exercises: Exercise[];
}

interface Exercise {
  id: string;
  name: string;
  description?: string;
  youtubeUrl?: string;
}

export default function MyWorkoutsPage() {
  const { data: session } = useSession();
  const router = useRouter();
  const [workouts, setWorkouts] = useState<Workout[]>([]);

  useEffect(() => {
    if (session?.user.role !== 'student') {
      router.push('/dashboard');
    } else {
      fetchWorkouts();
    }
  }, [session, router]);

  const fetchWorkouts = async () => {
    const res = await fetch('/api/my-workouts');
    if (res.ok) {
      const data = await res.json();
      setWorkouts(data);
    }
  };

  if (session?.user.role !== 'student') {
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <h1 className="text-2xl font-bold text-gray-900">Meus Treinos</h1>
        </div>
      </header>
      <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        <div className="px-4 py-6 sm:px-0">
          <div className="space-y-6">
            {workouts.map((workout) => (
              <div key={workout.id} className="bg-white p-6 rounded-lg shadow">
                <h2 className="text-xl font-semibold mb-4">{workout.name}</h2>
                <ul className="space-y-4">
                  {workout.exercises.map((ex) => (
                    <li key={ex.id} className="p-4 border rounded">
                      <h3 className="font-medium">{ex.name}</h3>
                      {ex.description && <p className="text-sm text-gray-600 mt-1">{ex.description}</p>}
                      {ex.youtubeUrl && (
                        <a
                          href={ex.youtubeUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-blue-600 hover:text-blue-800 mt-2 inline-block"
                        >
                          Ver vídeo no YouTube
                        </a>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            {workouts.length === 0 && (
              <div className="bg-white p-6 rounded-lg shadow text-center">
                <p>Nenhum treino encontrado.</p>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}