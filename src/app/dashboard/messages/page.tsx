'use client';

import { useState, useEffect } from 'react';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';

interface Message {
  id: string;
  content: string;
  fromUser: {
    name: string;
  };
  toUser: {
    name: string;
  };
  createdAt: string;
}

export default function MessagesPage() {
  const { data: session } = useSession();
  const router = useRouter();
  const [messages, setMessages] = useState<Message[]>([]);
  const [content, setContent] = useState('');
  const [recipientId, setRecipientId] = useState('');
  const [recipients, setRecipients] = useState<{ id: string; name: string }[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!session || !session.user) return;

    fetchMessages();
    if (session.user.role === 'teacher') {
      fetchRecipients();
    } else {
      fetchTeacher();
    }
  }, [session]);

  const fetchTeacher = async () => {
    const res = await fetch('/api/teacher');
    if (res.ok) {
      const data = await res.json();
      setRecipients([data]);
    }
  };

  const fetchMessages = async () => {
    const res = await fetch('/api/messages');
    if (res.ok) {
      const data = await res.json();
      setMessages(data);
    }
  };

  const fetchRecipients = async () => {
    const res = await fetch('/api/recipients');
    if (res.ok) {
      const data = await res.json();
      setRecipients(data);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!content.trim()) return;

    setLoading(true);

    const res = await fetch('/api/messages', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        content,
        toUserId: session?.user.role === 'student' ? recipients[0]?.id : recipientId,
      }),
    });

    if (res.ok) {
      setContent('');
      setRecipientId('');
      fetchMessages();
    } else {
      alert('Erro ao enviar mensagem');
    }
    setLoading(false);
  };

  if (!session) {
    return <div>Carregando...</div>;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <h1 className="text-2xl font-bold text-gray-900">Mensagens</h1>
        </div>
      </header>
      <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        <div className="px-4 py-6 sm:px-0">
          <div className="bg-white p-6 rounded-lg shadow mb-6">
            <h2 className="text-xl font-semibold mb-4">Enviar Mensagem</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              {session.user.role === 'teacher' && (
                <div>
                  <label className="block text-sm font-medium text-gray-700">Destinatário</label>
                  <select
                    value={recipientId}
                    onChange={(e) => setRecipientId(e.target.value)}
                    required
                    className="mt-1 block w-full border-gray-300 rounded-md shadow-sm"
                  >
                    <option value="">Selecione um aluno</option>
                    {recipients.map((rec) => (
                      <option key={rec.id} value={rec.id}>
                        {rec.name}
                      </option>
                    ))}
                  </select>
                </div>
              )}
              <div>
                <label className="block text-sm font-medium text-gray-700">Mensagem</label>
                <textarea
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  required
                  rows={4}
                  className="mt-1 block w-full border-gray-300 rounded-md shadow-sm"
                />
              </div>
              <button
                type="submit"
                disabled={loading}
                className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 disabled:opacity-50"
              >
                {loading ? 'Enviando...' : 'Enviar'}
              </button>
            </form>
          </div>
          <div className="bg-white p-6 rounded-lg shadow">
            <h2 className="text-xl font-semibold mb-4">Mensagens</h2>
            <ul className="space-y-4">
              {messages.map((msg) => (
                <li key={msg.id} className="p-4 border rounded">
                  <div className="flex justify-between">
                    <p className="font-medium">
                      De: {msg.fromUser.name} Para: {msg.toUser.name}
                    </p>
                    <p className="text-sm text-gray-500">
                      {new Date(msg.createdAt).toLocaleString()}
                    </p>
                  </div>
                  <p className="mt-2">{msg.content}</p>
                </li>
              ))}
            </ul>
            {messages.length === 0 && (
              <p className="text-center text-gray-500">Nenhuma mensagem.</p>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}