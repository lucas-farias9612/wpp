
import React, { useState, useRef, useEffect } from 'react';
import { Send, Phone, Video, MoreVertical, Paperclip, Smile, ArrowLeft, Check, CheckCheck } from 'lucide-react';
import { Contact, Message } from '../types';

interface ChatWindowProps {
  contact: Contact;
  onClose: () => void;
}

const ChatWindow: React.FC<ChatWindowProps> = ({ contact, onClose }) => {
  const [messages, setMessages] = useState<Message[]>([
    { id: '1', text: 'Olá!', sender: 'client', timestamp: new Date(Date.now() - 3600000) },
    { id: '2', text: contact.lastMessage || 'Preciso de ajuda com meu pedido.', sender: 'client', timestamp: new Date(Date.now() - 3500000) },
    { id: '3', text: 'Olá, em que posso ajudar?', sender: 'agent', timestamp: new Date(Date.now() - 3400000) },
  ]);
  const [inputValue, setInputValue] = useState('');
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = () => {
    if (!inputValue.trim()) return;

    const newMessage: Message = {
      id: Date.now().toString(),
      text: inputValue,
      sender: 'agent',
      timestamp: new Date(),
    };

    setMessages([...messages, newMessage]);
    setInputValue('');

    // Simulando resposta automática do WPPConnect Worker
    setTimeout(() => {
      const autoReply: Message = {
        id: (Date.now() + 1).toString(),
        text: 'Certo, estou processando sua solicitação...',
        sender: 'client',
        timestamp: new Date(),
      };
      setMessages(prev => [...prev, autoReply]);
    }, 2000);
  };

  return (
    <div className="flex flex-col h-full bg-slate-50 border-l border-slate-200">
      {/* Chat Header */}
      <div className="bg-white border-b border-slate-200 p-4 flex items-center justify-between flex-shrink-0">
        <div className="flex items-center gap-3">
          <button onClick={onClose} className="md:hidden p-2 -ml-2 text-slate-500">
            <ArrowLeft size={20} />
          </button>
          <div className="relative">
            <img src={contact.avatar} alt={contact.name} className="w-10 h-10 rounded-full border border-slate-200" />
            <div className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-500 border-2 border-white rounded-full"></div>
          </div>
          <div>
            <h3 className="font-bold text-slate-800 text-sm leading-tight">{contact.name}</h3>
            <p className="text-xs text-emerald-600 font-medium">Online</p>
          </div>
        </div>
        <div className="flex items-center gap-1">
          <button className="p-2 text-slate-400 hover:bg-slate-100 rounded-lg transition-colors"><Phone size={20} /></button>
          <button className="p-2 text-slate-400 hover:bg-slate-100 rounded-lg transition-colors"><Video size={20} /></button>
          <div className="w-px h-6 bg-slate-200 mx-2"></div>
          <button className="p-2 text-slate-400 hover:bg-slate-100 rounded-lg transition-colors"><MoreVertical size={20} /></button>
        </div>
      </div>

      {/* Messages Area */}
      <div 
        ref={scrollRef}
        className="flex-1 overflow-y-auto p-4 md:p-6 space-y-4 bg-[url('https://user-images.githubusercontent.com/15075759/28719144-86dc0f70-73b1-11e7-911d-60d70fcded21.png')] bg-repeat opacity-90"
      >
        <div className="flex justify-center mb-6">
          <span className="bg-blue-100 text-blue-700 text-[10px] px-3 py-1 rounded-full font-bold uppercase tracking-wider">
            Sessão iniciada via WPPConnect Worker
          </span>
        </div>

        {messages.map((msg) => (
          <div 
            key={msg.id} 
            className={`flex ${msg.sender === 'agent' ? 'justify-end' : 'justify-start'}`}
          >
            <div 
              className={`max-w-[80%] md:max-w-[60%] p-3 rounded-2xl shadow-sm relative group ${
                msg.sender === 'agent' 
                  ? 'bg-emerald-500 text-white rounded-tr-none' 
                  : 'bg-white text-slate-800 border border-slate-100 rounded-tl-none'
              }`}
            >
              <p className="text-sm leading-relaxed whitespace-pre-wrap">{msg.text}</p>
              <div className={`flex items-center justify-end gap-1 mt-1 ${msg.sender === 'agent' ? 'text-emerald-100' : 'text-slate-400'}`}>
                <span className="text-[10px]">
                  {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </span>
                {msg.sender === 'agent' && <CheckCheck size={12} />}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Input Area */}
      <div className="bg-white border-t border-slate-200 p-4 flex-shrink-0">
        <div className="max-w-4xl mx-auto flex items-end gap-3">
          <div className="flex items-center gap-1 mb-1">
            <button className="p-2 text-slate-400 hover:bg-slate-100 rounded-full transition-colors">
              <Smile size={22} />
            </button>
            <button className="p-2 text-slate-400 hover:bg-slate-100 rounded-full transition-colors">
              <Paperclip size={22} />
            </button>
          </div>
          
          <div className="flex-1 bg-slate-100 rounded-2xl px-4 py-2 flex items-center min-h-[44px]">
            <textarea
              rows={1}
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  handleSend();
                }
              }}
              placeholder="Digite uma mensagem..."
              className="w-full bg-transparent border-none focus:ring-0 outline-none text-sm resize-none py-1 max-h-32 scrollbar-hide"
            />
          </div>

          <button 
            onClick={handleSend}
            disabled={!inputValue.trim()}
            className={`p-3 rounded-xl transition-all shadow-lg shadow-emerald-900/10 mb-0.5 ${
              inputValue.trim() 
                ? 'bg-emerald-500 text-white hover:bg-emerald-600 active:scale-95' 
                : 'bg-slate-200 text-slate-400'
            }`}
          >
            <Send size={20} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ChatWindow;
