'use client';

import { useSession, signOut } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import Link from 'next/link';

export default function Dashboard() {
  const { data: session, status } = useSession();
  const router = useRouter();

  useEffect(() => {
    if (status === 'loading') return;
    if (!session) {
      router.push('/login');
    }
  }, [session, status, router]);

  if (status === 'loading') {
    return <div>Carregando...</div>;
  }

  if (!session) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div className="flex items-center">
              <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
            </div>
            <div className="flex items-center space-x-4">
              <span>Olá, {session.user.name}</span>
              <button
                onClick={() => signOut()}
                className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700"
              >
                Sair
              </button>
            </div>
          </div>
        </div>
      </header>
      <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        <div className="px-4 py-6 sm:px-0">
          {session.user.role === 'teacher' ? (
            <div>
              <h2 className="text-xl font-semibold mb-4">Área do Professor</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <Link href="/dashboard/students" className="block">
                  <div className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition">
                    <h3 className="text-lg font-medium">Gerenciar Alunos</h3>
                    <p>Cadastrar e gerenciar alunos</p>
                  </div>
                </Link>
                <Link href="/dashboard/workouts" className="block">
                  <div className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition">
                    <h3 className="text-lg font-medium">Criar Treinos</h3>
                    <p>Montar treinos para alunos</p>
                  </div>
                </Link>
                <Link href="/dashboard/messages" className="block">
                  <div className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition">
                    <h3 className="text-lg font-medium">Mensagens</h3>
                    <p>Ver mensagens dos alunos</p>
                  </div>
                </Link>
              </div>
            </div>
          ) : (
            <div>
              <h2 className="text-xl font-semibold mb-4">Área do Aluno</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <Link href="/dashboard/my-workouts" className="block">
                  <div className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition">
                    <h3 className="text-lg font-medium">Meus Treinos</h3>
                    <p>Ver meus treinos</p>
                  </div>
                </Link>
                <Link href="/dashboard/messages" className="block">
                  <div className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition">
                    <h3 className="text-lg font-medium">Mensagens</h3>
                    <p>Enviar mensagens ao professor</p>
                  </div>
                </Link>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}