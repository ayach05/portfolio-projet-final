import { useEffect, useState } from "react";
import { socket } from "../services/socket";

function ChatBox() {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("Visiteur");
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);
  const [users, setUsers] = useState(0);
  const [typing, setTyping] = useState("");

  useEffect(() => {
    socket.on("receive_message", (data) => {
      setMessages((old) => [...old, data]);
    });

    socket.on("users_count", (count) => {
      setUsers(count);
    });

    socket.on("user_typing", (username) => {
      setTyping(`${username} est en train d'écrire...`);
      setTimeout(() => setTyping(""), 1500);
    });

    return () => {
      socket.off("receive_message");
      socket.off("users_count");
      socket.off("user_typing");
    };
  }, []);

  const sendMessage = (e) => {
    e.preventDefault();

    if (message.trim() === "") return;

    const newMessage = {
      name,
      text: message,
      time: new Date().toLocaleTimeString("fr-CA", {
        hour: "2-digit",
        minute: "2-digit",
      }),
    };

    socket.emit("send_message", newMessage);
    setMessage("");
  };

  const handleTyping = (e) => {
    setMessage(e.target.value);
    socket.emit("typing", name);
  };

  return (
    <>
      <button
        onClick={() => setOpen(!open)}
        className="fixed bottom-6 right-6 z-50 rounded-full bg-purple-500 px-6 py-4 font-bold shadow-lg hover:bg-purple-600"
      >
        Chat
      </button>

      {open && (
        <div className="fixed bottom-24 right-6 z-50 w-80 rounded-3xl border border-white/10 bg-slate-950 p-4 shadow-2xl">
          <div className="mb-3 flex items-center justify-between">
            <h3 className="font-bold text-white">Chat en direct</h3>
            <span className="text-xs text-purple-300">{users} en ligne</span>
          </div>

          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="mb-3 w-full rounded-xl bg-slate-900 px-3 py-2 text-sm text-white outline-none"
            placeholder="Votre nom"
          />

          <div className="mb-3 h-64 overflow-y-auto rounded-xl bg-slate-900 p-3">
            {messages.map((msg, index) => (
              <div key={index} className="mb-3 rounded-xl bg-white/10 p-2">
                <div className="flex justify-between text-xs text-purple-300">
                  <span>{msg.name}</span>
                  <span>{msg.time}</span>
                </div>
                <p className="mt-1 text-sm text-white">{msg.text}</p>
              </div>
            ))}

            {typing && <p className="text-xs text-slate-400">{typing}</p>}
          </div>

          <form onSubmit={sendMessage} className="flex gap-2">
            <input
              value={message}
              onChange={handleTyping}
              className="flex-1 rounded-xl bg-slate-900 px-3 py-2 text-sm text-white outline-none"
              placeholder="Message..."
            />
            <button className="rounded-xl bg-purple-500 px-4 text-sm font-bold hover:bg-purple-600">
              Envoyer
            </button>
          </form>
        </div>
      )}
    </>
  );
}

export default ChatBox;