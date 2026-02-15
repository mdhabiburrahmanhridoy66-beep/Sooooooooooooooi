
import React, { useState, useRef, useEffect, useCallback } from 'react';
import { Message, Role } from './types';
import { geminiService } from './services/geminiService';
import TerminalMessage from './components/TerminalMessage';
import StatusBoard from './components/StatusBoard';

const App: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'init',
      role: Role.SYSTEM,
      text: 'CONNECTION ESTABLISHED. HANDSHAKE SUCCESSFUL. NODE REDIRECTED THROUGH 4 PROXIES.',
      timestamp: Date.now()
    },
    {
      id: 'welcome',
      role: Role.AI,
      text: 'Greetings, operator. I am NEO_CYPHER. The network is quiet today. What do you need to decrypt?',
      timestamp: Date.now()
    }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    // Auto focus the input on mount and clicks
    inputRef.current?.focus();
    const handleGlobalClick = () => inputRef.current?.focus();
    window.addEventListener('click', handleGlobalClick);
    return () => window.removeEventListener('click', handleGlobalClick);
  }, []);

  const handleSend = async (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!input.trim() || isTyping) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: Role.USER,
      text: input,
      timestamp: Date.now()
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsTyping(true);

    try {
      const aiMessageId = (Date.now() + 1).toString();
      let aiText = '';
      
      const stream = geminiService.sendMessageStream(messages, input);
      
      setMessages(prev => [...prev, {
        id: aiMessageId,
        role: Role.AI,
        text: '',
        timestamp: Date.now()
      }]);

      for await (const chunk of stream) {
        aiText += chunk;
        setMessages(prev => 
          prev.map(m => m.id === aiMessageId ? { ...m, text: aiText } : m)
        );
      }
    } catch (error) {
      setMessages(prev => [...prev, {
        id: Date.now().toString(),
        role: Role.SYSTEM,
        text: 'ERROR: UPLINK FAILED. PACKET LOSS DETECTED.',
        timestamp: Date.now()
      }]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="flex h-screen w-full bg-black text-green-500 overflow-hidden relative">
      {/* Main Terminal Area */}
      <main className="flex-1 flex flex-col min-w-0 relative z-10">
        {/* Header */}
        <header className="h-12 border-b border-green-900/50 flex items-center px-4 bg-black/80 backdrop-blur-sm">
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 rounded-full bg-red-500/50" />
            <div className="w-3 h-3 rounded-full bg-yellow-500/50" />
            <div className="w-3 h-3 rounded-full bg-green-500/50" />
          </div>
          <div className="ml-4 text-[10px] font-bold tracking-widest text-green-700 flex-1 text-center">
            SESSION: <span className="text-green-400">NEO_CYPHER_PRIVATE_NODE</span> // ENCRYPTION: <span className="text-green-400">AES-256-GCM</span>
          </div>
        </header>

        {/* Messages List */}
        <div className="flex-1 overflow-y-auto p-4 md:p-8 space-y-2">
          {messages.map((msg) => (
            <TerminalMessage key={msg.id} message={msg} />
          ))}
          {isTyping && (
            <div className="flex items-center space-x-1 text-green-500/50 text-xs animate-pulse">
              <span>NEO_CYPHER is decrypting</span>
              <span className="dot-flashing" />
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input Area */}
        <div className="p-4 border-t border-green-900/30 bg-black">
          <form onSubmit={handleSend} className="flex items-center group">
            <span className="text-cyan-400 text-sm mr-2 shrink-0 group-focus-within:animate-pulse">
              user@darknet:~$
            </span>
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              disabled={isTyping}
              className="bg-transparent border-none outline-none flex-1 text-green-400 text-sm font-mono placeholder:text-green-900 focus:ring-0"
              placeholder="Enter command..."
              autoFocus
            />
            {input.trim() && !isTyping && (
              <button 
                type="submit"
                className="ml-2 px-3 py-1 bg-green-900/20 border border-green-800 text-[10px] uppercase hover:bg-green-700 hover:text-black transition-colors"
              >
                Execute
              </button>
            )}
          </form>
        </div>
      </main>

      {/* Side Status Board */}
      <StatusBoard />

      {/* Decorative Overlays */}
      <div className="absolute top-0 right-0 p-2 pointer-events-none opacity-20">
        <pre className="text-[8px] leading-[8px] text-green-500">
          {`
   _   _ _____ ___  
  | \\ | | ____/ _ \\ 
  |  \\| |  _|| | | |
  | |\\  | |__| |_| |
  |_| \\_|_____\\___/ 
          `}
        </pre>
      </div>
    </div>
  );
};

export default App;
