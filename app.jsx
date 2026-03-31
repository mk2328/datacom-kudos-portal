import React, { useState, useEffect } from 'react';
import { Heart, Trash2, EyeOff, ShieldCheck, User, Send } from 'lucide-react';

/**
 * App Component: Internal Kudos System
 * Features: Send Kudos, Public Feed, Admin Moderation
 */
export default function App() {
  const [kudos, setKudos] = useState([
    { id: 1, sender: "Muskan", receiver: "Ali", message: "Great job on the API integration!", timestamp: "2 mins ago", is_visible: true },
    { id: 2, sender: "Sara", receiver: "Zain", message: "Thanks for helping with the documentation.", timestamp: "1 hour ago", is_visible: true }
  ]);

  const [users] = useState(["Ali", "Sara", "Zain", "Ahmed", "Fatima"]);
  const [sender, setSender] = useState("Muskan");
  const [receiver, setReceiver] = useState("");
  const [message, setMessage] = useState("");
  const [isAdmin, setIsAdmin] = useState(false);

  // Function to submit new Kudos
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!receiver || !message) return;

    const newKudo = {
      id: Date.now(),
      sender,
      receiver,
      message,
      timestamp: "Just now",
      is_visible: true
    };

    setKudos([newKudo, ...kudos]);
    setMessage("");
    setReceiver("");
  };

  // Moderation Logic (Admin Only)
  const toggleVisibility = (id) => {
    setKudos(kudos.map(k => k.id === id ? { ...k, is_visible: !k.is_visible } : k));
  };

  const deleteKudo = (id) => {
    setKudos(kudos.filter(k => k.id !== id));
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-8 font-sans">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <header className="flex justify-between items-center mb-8 bg-white p-6 rounded-2xl shadow-sm">
          <div>
            <h1 className="text-3xl font-bold text-indigo-600 flex items-center gap-2">
              <Heart className="fill-indigo-600" /> Kudos Portal
            </h1>
            <p className="text-gray-500">Appreciate your colleagues today!</p>
          </div>
          <button 
            onClick={() => setIsAdmin(!isAdmin)}
            className={`flex items-center gap-2 px-4 py-2 rounded-full transition ${isAdmin ? 'bg-red-100 text-red-600' : 'bg-gray-100 text-gray-600'}`}
          >
            <ShieldCheck size={18} />
            {isAdmin ? "Admin Mode On" : "Switch to Admin"}
          </button>
        </header>

        <div className="grid md:grid-cols-3 gap-8">
          {/* Submission Form */}
          <section className="md:col-span-1">
            <div className="bg-white p-6 rounded-2xl shadow-sm sticky top-8">
              <h2 className="text-xl font-semibold mb-4">Send Kudos</h2>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">To Colleague</label>
                  <select 
                    value={receiver}
                    onChange={(e) => setReceiver(e.target.value)}
                    className="w-full border-gray-200 rounded-lg focus:ring-indigo-500 focus:border-indigo-500"
                  >
                    <option value="">Select a person...</option>
                    {users.map(u => <option key={u} value={u}>{u}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Message</label>
                  <textarea 
                    rows="3"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Write something nice..."
                    className="w-full border-gray-200 rounded-lg focus:ring-indigo-500 focus:border-indigo-500"
                  ></textarea>
                </div>
                <button 
                  type="submit"
                  className="w-full bg-indigo-600 text-white py-2 rounded-lg font-medium hover:bg-indigo-700 transition flex items-center justify-center gap-2"
                >
                  <Send size={18} /> Submit Kudos
                </button>
              </form>
            </div>
          </section>

          {/* Public Feed */}
          <section className="md:col-span-2">
            <h2 className="text-xl font-semibold mb-4">Kudos Feed</h2>
            <div className="space-y-4">
              {kudos.filter(k => isAdmin || k.is_visible).map(k => (
                <div key={k.id} className={`bg-white p-6 rounded-2xl shadow-sm border-l-4 ${k.is_visible ? 'border-indigo-500' : 'border-gray-300 opacity-60'}`}>
                  <div className="flex justify-between items-start mb-2">
                    <div className="flex items-center gap-2">
                      <div className="w-10 h-10 bg-indigo-100 rounded-full flex items-center justify-center text-indigo-600">
                        <User size={20} />
                      </div>
                      <div>
                        <p className="font-bold text-gray-900">{k.sender} → {k.receiver}</p>
                        <p className="text-xs text-gray-400">{k.timestamp}</p>
                      </div>
                    </div>
                    {isAdmin && (
                      <div className="flex gap-2">
                        <button onClick={() => toggleVisibility(k.id)} className="p-2 text-gray-400 hover:text-indigo-600" title="Hide/Show">
                          <EyeOff size={18} />
                        </button>
                        <button onClick={() => deleteKudo(k.id)} className="p-2 text-gray-400 hover:text-red-600" title="Delete">
                          <Trash2 size={18} />
                        </button>
                      </div>
                    )}
                  </div>
                  <p className="text-gray-700 italic">"{k.message}"</p>
                  {!k.is_visible && isAdmin && (
                    <span className="text-xs bg-gray-100 text-gray-500 px-2 py-1 rounded mt-2 inline-block">Hidden from public view</span>
                  )}
                </div>
              ))}
              {kudos.length === 0 && (
                <div className="text-center py-12 text-gray-400">No kudos yet. Be the first to send one!</div>
              )}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}