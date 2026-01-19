
export enum KanbanStatus {
  NEW = 'Novo',
  IN_PROGRESS = 'Em atendimento',
  WAITING = 'Aguardando',
  RESOLVED = 'Resolvido'
}

export interface Message {
  id: string;
  text: string;
  sender: 'client' | 'agent';
  timestamp: Date;
}

export interface Contact {
  id: string;
  name: string;
  phoneNumber: string;
  status: KanbanStatus;
  lastMessage?: string;
  avatar?: string;
  tags: string[];
}

export interface DashboardStats {
  totalChats: number;
  avgResponseTime: string;
  activeSessions: number;
  conversionRate: number;
}
