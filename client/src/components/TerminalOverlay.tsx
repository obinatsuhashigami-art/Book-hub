import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useLocation } from "wouter";
import { X } from "lucide-react";

interface TerminalOverlayProps {
  isOpen: boolean;
  onClose: () => void;
}

export function TerminalOverlay({ isOpen, onClose }: TerminalOverlayProps) {
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<string[]>([
    "Chinmaya Mission System v1.0.0",
    "Type '/admin' to access management portal.",
    "Type 'exit' to close terminal.",
  ]);
  const inputRef = useRef<HTMLInputElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const [, setLocation] = useLocation();

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [isOpen]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [history]);

  const handleCommand = (e: React.FormEvent) => {
    e.preventDefault();
    const command = input.trim();
    
    if (!command) return;

    const newHistory = [...history, `> ${command}`];

    if (command === "/admin") {
      newHistory.push("Access granted. Redirecting to Admin Panel...");
      setHistory(newHistory);
      setTimeout(() => {
        onClose();
        setLocation("/admin");
      }, 1000);
    } else if (command === "exit") {
      onClose();
    } else if (command === "help") {
      newHistory.push("Available commands: /admin, exit, help, clear");
      setHistory(newHistory);
    } else if (command === "clear") {
      setHistory([]);
    } else {
      newHistory.push(`Command not found: ${command}`);
      setHistory(newHistory);
    }
    
    setInput("");
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 bg-black/95 font-mono text-green-500 p-4 md:p-8 flex flex-col"
          onClick={() => inputRef.current?.focus()}
        >
          {/* Header */}
          <div className="flex justify-between items-center border-b border-green-500/30 pb-4 mb-4">
            <div className="text-sm opacity-70">TERMINAL ACCESS</div>
            <button 
              onClick={(e) => { e.stopPropagation(); onClose(); }}
              className="hover:text-green-400 p-2"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Terminal Output */}
          <div ref={scrollRef} className="flex-1 overflow-y-auto space-y-2 mb-4">
            {history.map((line, i) => (
              <div key={i} className="whitespace-pre-wrap">{line}</div>
            ))}
          </div>

          {/* Input Line */}
          <form onSubmit={handleCommand} className="flex items-center text-lg">
            <span className="mr-2">{">"}</span>
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              className="bg-transparent border-none outline-none flex-1 text-green-500 caret-transparent focus:ring-0 p-0"
              autoFocus
              autoComplete="off"
            />
            <span className="blinking-cursor"></span>
          </form>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
