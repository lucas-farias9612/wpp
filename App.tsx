
import React, { useState } from 'react';
import { LayoutDashboard, Kanban, MessageSquare, QrCode, FileText, Menu, X, Github } from 'lucide-react';
import DashboardHome from './components/DashboardHome';
import KanbanBoard from './components/KanbanBoard';
import QrConnector from './components/QrConnector';
import DocsSection from './components/DocsSection';
import ChatWindow from './components/ChatWindow';
import { Contact } from './types';

type View = 'dashboard' | 'kanban' | 'whatsapp' | 'docs';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<View>('kanban'); // Iniciando no Kanban para facilitar o teste
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeChat, setActiveChat] = useState<Contact | null>(null);

  const navItems = [
    { id: 'dashboard', label: 'Início', icon: LayoutDashboard },
    { id: 'kanban', label: 'Atendimento (Kanban)', icon: Kanban },
    { id: 'whatsapp', label: 'Conexão WPP', icon: QrCode },
    { id: 'docs', label: 'Arquitetura & API', icon: FileText },
  ];

  const handleOpenChat = (contact: Contact) => {
    setActiveChat(contact);
  };

  const renderView = () => {
    switch (currentView) {
      case 'dashboard': return <DashboardHome />;
      case 'kanban': return <KanbanBoard onOpenChat={handleOpenChat} />;
      case 'whatsapp': return <QrConnector />;
      case 'docs': return <DocsSection />;
      default: return <DashboardHome />;
    }
  };

  return (
    <div className="flex h-screen overflow-hidden bg-slate-50">
      {/* Sidebar - Desktop */}
      <aside className="hidden md:flex flex-col w-64 bg-slate-900 text-white flex-shrink-0">
        <div className="p-6 flex items-center gap-3">
          <div className="bg-emerald-500 p-2 rounded-lg">
            <MessageSquare className="w-6 h-6 text-white" />
          </div>
          <span className="font-bold text-xl tracking-tight">CRM WPP</span>
        </div>

        <nav className="flex-1 mt-6 px-4 space-y-2">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => {
                setCurrentView(item.id as View);
                setActiveChat(null); // Fecha chat ao trocar de aba
              }}
              className={`flex items-center gap-3 w-full px-4 py-3 rounded-xl transition-all ${
                currentView === item.id && !activeChat
                  ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-900/20' 
                  : 'text-slate-400 hover:text-white hover:bg-slate-800'
              }`}
            >
              <item.icon size={20} />
              <span className="font-medium">{item.label}</span>
            </button>
          ))}
        </nav>

        <div className="p-4 mt-auto border-t border-slate-800">
          <div className="flex items-center gap-3 px-2">
            <div className="w-8 h-8 rounded-full bg-slate-700 flex items-center justify-center text-xs font-bold">DV</div>
            <div>
              <p className="text-sm font-medium">Dev User</p>
              <p className="text-xs text-slate-500">Administrador</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Mobile Header */}
      <div className="md:hidden fixed top-0 left-0 right-0 bg-white border-b z-50 px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <MessageSquare className="text-emerald-500" />
          <span className="font-bold">CRM WPP</span>
        </div>
        <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
          {isMobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="hidden md:flex bg-white border-b px-8 py-4 items-center justify-between flex-shrink-0">
          <h1 className="text-xl font-semibold text-slate-800">
            {activeChat ? `Atendimento: ${activeChat.name}` : navItems.find(i => i.id === currentView)?.label}
          </h1>
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-2 text-sm font-medium text-emerald-600">
              <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
              WPP Online
            </span>
          </div>
        </header>

        <main className="flex-1 relative overflow-hidden">
          {activeChat ? (
            <ChatWindow contact={activeChat} onClose={() => setActiveChat(null)} />
          ) : (
            <div className="h-full overflow-y-auto p-4 md:p-8">
              <div className="max-w-7xl mx-auto">
                {renderView()}
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default App;
