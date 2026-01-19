
import React, { useState } from 'react';
import { KanbanStatus, Contact } from '../types';
import { MoreHorizontal, MessageCircle, Phone, Tag, Search, Plus } from 'lucide-react';

const INITIAL_CONTACTS: Contact[] = [
  { id: '1', name: 'João Silva', phoneNumber: '5511999999999', status: KanbanStatus.NEW, lastMessage: 'Gostaria de saber o preço do plano Gold', tags: ['Interesse', 'Urgente'], avatar: 'https://picsum.photos/seed/1/100/100' },
  { id: '2', name: 'Maria Souza', phoneNumber: '5511988888888', status: KanbanStatus.IN_PROGRESS, lastMessage: 'Estou enviando o comprovante de pagamento', tags: ['Pagamento'], avatar: 'https://picsum.photos/seed/2/100/100' },
  { id: '3', name: 'Pedro Santos', phoneNumber: '5511977777777', status: KanbanStatus.WAITING, lastMessage: 'Pode me enviar o contrato em PDF?', tags: ['Documentação'], avatar: 'https://picsum.photos/seed/3/100/100' },
  { id: '4', name: 'Ana Oliveira', phoneNumber: '5511966666666', status: KanbanStatus.RESOLVED, lastMessage: 'Obrigada pelo atendimento!', tags: ['Feedback'], avatar: 'https://picsum.photos/seed/4/100/100' },
  { id: '5', name: 'Roberto Lima', phoneNumber: '5511955555555', status: KanbanStatus.NEW, lastMessage: 'Olá, sou novo por aqui.', tags: ['Lead'], avatar: 'https://picsum.photos/seed/5/100/100' },
];

interface KanbanProps {
  onOpenChat: (contact: Contact) => void;
}

const KanbanBoard: React.FC<KanbanProps> = ({ onOpenChat }) => {
  const [contacts, setContacts] = useState<Contact[]>(INITIAL_CONTACTS);
  const [draggedItem, setDraggedItem] = useState<string | null>(null);

  const handleDragStart = (id: string) => {
    setDraggedItem(id);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleDrop = (status: KanbanStatus) => {
    if (!draggedItem) return;
    setContacts(prev => prev.map(c => c.id === draggedItem ? { ...c, status } : c));
    setDraggedItem(null);
  };

  const getStatusColor = (status: KanbanStatus) => {
    switch (status) {
      case KanbanStatus.NEW: return 'bg-sky-500';
      case KanbanStatus.IN_PROGRESS: return 'bg-amber-500';
      case KanbanStatus.WAITING: return 'bg-purple-500';
      case KanbanStatus.RESOLVED: return 'bg-emerald-500';
      default: return 'bg-slate-500';
    }
  };

  const columns = Object.values(KanbanStatus);

  return (
    <div className="flex flex-col gap-6 h-full">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <input 
            type="text" 
            placeholder="Buscar por nome ou telefone..." 
            className="w-full pl-10 pr-4 py-2 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all outline-none"
          />
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-emerald-600 text-white rounded-xl hover:bg-emerald-700 transition-colors shadow-sm font-medium">
          <Plus size={18} />
          Novo Contato
        </button>
      </div>

      <div className="flex gap-6 overflow-x-auto pb-6 scrollbar-hide h-[calc(100vh-220px)]">
        {columns.map(status => (
          <div 
            key={status}
            onDragOver={handleDragOver}
            onDrop={() => handleDrop(status)}
            className="flex-shrink-0 w-80 flex flex-col gap-4"
          >
            <div className="flex items-center justify-between px-2">
              <div className="flex items-center gap-2">
                <div className={`w-2.5 h-2.5 rounded-full ${getStatusColor(status)}`}></div>
                <h3 className="font-bold text-slate-700">{status}</h3>
                <span className="bg-slate-200 text-slate-600 text-xs px-2 py-0.5 rounded-full font-bold">
                  {contacts.filter(c => c.status === status).length}
                </span>
              </div>
            </div>

            <div className="flex-1 bg-slate-100/50 rounded-2xl p-3 border-2 border-dashed border-transparent hover:border-slate-200 transition-colors flex flex-col gap-3 overflow-y-auto">
              {contacts.filter(c => c.status === status).map(contact => (
                <div 
                  key={contact.id}
                  draggable
                  onDragStart={() => handleDragStart(contact.id)}
                  className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm hover:shadow-md cursor-grab active:cursor-grabbing transition-all group"
                >
                  <div className="flex items-start gap-3 mb-3">
                    <img src={contact.avatar} alt={contact.name} className="w-10 h-10 rounded-full bg-slate-100 border-2 border-white shadow-sm" />
                    <div className="flex-1 min-w-0">
                      <h4 className="font-bold text-slate-800 text-sm truncate">{contact.name}</h4>
                      <p className="text-xs text-slate-500 flex items-center gap-1">
                        <Phone size={10} /> {contact.phoneNumber}
                      </p>
                    </div>
                  </div>
                  
                  <p className="text-sm text-slate-600 mb-3 line-clamp-2 italic">
                    "{contact.lastMessage}"
                  </p>

                  <div className="flex flex-wrap gap-1.5">
                    {contact.tags.map(tag => (
                      <span key={tag} className="text-[10px] font-bold uppercase tracking-wider bg-slate-100 text-slate-500 px-2 py-0.5 rounded flex items-center gap-1">
                        <Tag size={8} />
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="mt-4 pt-3 border-t border-slate-50 flex items-center justify-between">
                    <span className="text-[10px] text-slate-400 font-medium">Hace 10 min</span>
                    <button 
                      onClick={() => onOpenChat(contact)}
                      className="text-emerald-500 hover:bg-emerald-50 p-2 rounded-lg transition-colors border border-emerald-100 bg-emerald-50/30"
                      title="Abrir Chat"
                    >
                      <MessageCircle size={18} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default KanbanBoard;
