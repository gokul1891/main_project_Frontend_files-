import { useState, useEffect } from "react";
import { fetchMessages, deleteMessage } from "../../services/adminApi";
import { Trash2, Mail, User, Clock } from "lucide-react";

export default function MessagesList() {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadMessages();
  }, []);

  const loadMessages = async () => {
    try {
      const { data } = await fetchMessages();
      setMessages(data);
    } catch {
      console.error("Failed to load messages");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this message?")) {
      try {
        await deleteMessage(id);
        setMessages(messages.filter(m => m._id !== id));
      } catch {
        console.error("Failed to delete message");
      }
    }
  };

  if (loading) return <div className="p-8 text-center">Loading messages...</div>;

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
      <div className="p-6 border-b border-gray-100 flex justify-between items-center">
        <h2 className="text-xl font-bold text-gray-800">Contact Messages</h2>
        <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-xs font-medium">
          {messages.length} Messages
        </span>
      </div>
      
      <div className="divide-y divide-gray-100">
        {messages.length === 0 ? (
          <div className="p-8 text-center text-gray-500">No messages found.</div>
        ) : (
          messages.map((msg) => (
            <div key={msg._id} className="p-6 hover:bg-gray-50 transition-colors">
              <div className="flex justify-between items-start mb-2">
                <div className="flex items-center gap-2 text-gray-900 font-semibold">
                  <User size={16} className="text-gray-400" />
                  {msg.name}
                </div>
                <div className="flex items-center gap-2 text-xs text-gray-400">
                  <Clock size={14} />
                  {new Date(msg.createdAt).toLocaleString()}
                </div>
              </div>
              
              <div className="flex items-center gap-2 text-sm text-gray-600 mb-2">
                <Mail size={14} />
                <a href={`mailto:${msg.email}`} className="hover:text-blue-600">{msg.email}</a>
              </div>

              <h4 className="font-medium text-gray-800 mb-1">{msg.subject}</h4>
              <p className="text-gray-600 text-sm bg-gray-50 p-3 rounded-lg border border-gray-100">
                {msg.message}
              </p>

              <div className="mt-3 flex justify-end">
                <button
                  onClick={() => handleDelete(msg._id)}
                  className="flex items-center gap-1 text-red-500 hover:text-red-700 text-sm font-medium transition-colors"
                >
                  <Trash2 size={16} /> Delete
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
