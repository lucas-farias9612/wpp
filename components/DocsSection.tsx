
import React from 'react';
import { Server, Layout, Database, Terminal, AlertTriangle, Code2, Globe, Cpu } from 'lucide-react';

const DocsSection: React.FC = () => {
  return (
    <div className="space-y-12">
      {/* Overview */}
      <div className="prose prose-slate max-w-none">
        <h2 className="text-3xl font-bold text-slate-900 mb-6 flex items-center gap-3">
          <Terminal className="text-emerald-600" />
          Arquitetura do Sistema
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 not-prose">
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <div className="p-3 bg-blue-50 text-blue-600 rounded-xl w-fit mb-4"><Globe size={24} /></div>
            <h3 className="font-bold text-slate-800 mb-2">Frontend (GH Pages)</h3>
            <p className="text-sm text-slate-500 leading-relaxed">Estático, puro JS, sem lógica de negócio. Apenas UI para renderizar estados recebidos via Socket.io.</p>
          </div>
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <div className="p-3 bg-purple-50 text-purple-600 rounded-xl w-fit mb-4"><Server size={24} /></div>
            <h3 className="font-bold text-slate-800 mb-2">Backend (API/Socket)</h3>
            <p className="text-sm text-slate-500 leading-relaxed">Orquestrador Node.js. Gerencia autenticação (JWT), persistência em BD e roteamento de eventos real-time.</p>
          </div>
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <div className="p-3 bg-amber-50 text-amber-600 rounded-xl w-fit mb-4"><Cpu size={24} /></div>
            <h3 className="font-bold text-slate-800 mb-2">Worker (WPPConnect)</h3>
            <p className="text-sm text-slate-500 leading-relaxed">Instância isolada rodando Chromium. Mantém as sessões ativas e faz o bridge com o WhatsApp Web.</p>
          </div>
        </div>
      </div>

      {/* Code Snippets */}
      <div className="space-y-8">
        <div>
          <h3 className="text-xl font-bold text-slate-900 mb-4 flex items-center gap-2">
            <Code2 size={20} className="text-emerald-500" />
            Backend: Listener do WPPConnect (WPPConnect Worker)
          </h3>
          <pre className="bg-slate-900 text-slate-300 p-6 rounded-2xl overflow-x-auto text-sm font-mono border border-slate-800 shadow-2xl">
{`const wppconnect = require('@wppconnect-team/wppconnect');

async function createWppSession(sessionId) {
  const client = await wppconnect.create({
    session: sessionId,
    catchQR: (base64Qr, asciiQR, attempts, urlCode) => {
      // Envia o QR Code para a API Principal via Webhook ou Redis
      // para que a API repasse ao Frontend via Socket.io
      io.emit('qr_code', { sessionId, qrcode: base64Qr });
    },
    statusFind: (statusSession, session) => {
      console.log('Status Session: ', statusSession);
      io.emit('session_status', { sessionId, status: statusSession });
    }
  });

  // Listener de Mensagens Recebidas
  client.onMessage((message) => {
    if (message.isGroupMsg === false) {
      // Persistir no BD via API e notificar Dashboard
      processReceivedMessage(message);
    }
  });
}`}
          </pre>
        </div>

        <div>
          <h3 className="text-xl font-bold text-slate-900 mb-4 flex items-center gap-2">
            <Code2 size={20} className="text-blue-500" />
            Frontend: WebSocket Listener (JS Puro)
          </h3>
          <pre className="bg-slate-900 text-slate-300 p-6 rounded-2xl overflow-x-auto text-sm font-mono border border-slate-800 shadow-2xl">
{`// Configuração do Socket.io no Frontend (GitHub Pages)
const socket = io('https://sua-api-backend.com', {
  auth: { token: localStorage.getItem('jwt_token') }
});

socket.on('qr_code', (data) => {
  const qrImg = document.getElementById('qr-image');
  qrImg.src = data.qrcode; // Base64 do WPPConnect
  updateStatus('Aguardando leitura...');
});

socket.on('new_message', (msg) => {
  // Atualiza o Kanban em tempo real sem refresh
  renderMessage(msg);
  updateKanbanCard(msg.chatId, msg.text);
});`}
          </pre>
        </div>
      </div>

      {/* Important Considerations */}
      <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm space-y-6">
        <h3 className="text-xl font-bold text-slate-900 flex items-center gap-2">
          <AlertTriangle className="text-amber-500" />
          Notas Técnicas Cruciais
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-4">
            <h4 className="font-bold text-slate-800 border-b pb-2">Por que GitHub Pages?</h4>
            <ul className="text-sm text-slate-600 space-y-2 list-disc pl-4">
              <li><strong>Custo Zero:</strong> Hosting estático gratuito.</li>
              <li><strong>Segurança:</strong> Zero código sensível no cliente.</li>
              <li><strong>Performance:</strong> O carregamento é instantâneo (HTML/CSS puros).</li>
              <li><strong>Limitação:</strong> GH Pages não roda Node.js, por isso a necessidade do Backend separado (Render, Fly.io, AWS).</li>
            </ul>
          </div>
          <div className="space-y-4">
            <h4 className="font-bold text-slate-800 border-b pb-2">Segurança & LGPD</h4>
            <ul className="text-sm text-slate-600 space-y-2 list-disc pl-4">
              <li><strong>JWT:</strong> Todas as rotas do backend devem ser protegidas.</li>
              <li><strong>Isolation:</strong> O Worker do WPPConnect deve estar em rede privada ou protegida por chave de API.</li>
              <li><strong>Persistência:</strong> Nunca salve mensagens sensíveis no log do servidor.</li>
              <li><strong>Session Storage:</strong> Utilize Redis ou MongoDB para gerenciar tokens de sessão do WhatsApp.</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DocsSection;
