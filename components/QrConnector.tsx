
import React, { useState, useEffect } from 'react';
// Added Clock to the imports from lucide-react
import { QrCode, Smartphone, RefreshCw, CheckCircle2, ShieldAlert, Wifi, Zap, Clock } from 'lucide-react';

const QrConnector: React.FC = () => {
  const [status, setStatus] = useState<'idle' | 'generating' | 'ready' | 'connected'>('idle');
  const [countdown, setCountdown] = useState(60);

  const startConnection = () => {
    setStatus('generating');
    setTimeout(() => setStatus('ready'), 2000);
  };

  useEffect(() => {
    let timer: any;
    if (status === 'ready' && countdown > 0) {
      timer = setInterval(() => setCountdown(c => c - 1), 1000);
    } else if (countdown === 0) {
      setStatus('idle');
      setCountdown(60);
    }
    return () => clearInterval(timer);
  }, [status, countdown]);

  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white rounded-3xl border border-slate-100 shadow-xl overflow-hidden">
        <div className="grid grid-cols-1 md:grid-cols-2">
          {/* Left: Instructions */}
          <div className="p-8 lg:p-12 space-y-8">
            <div>
              <h2 className="text-2xl font-bold text-slate-900 mb-2">Conectar WhatsApp</h2>
              <p className="text-slate-500">Siga os passos abaixo para vincular sua conta ao painel CRM.</p>
            </div>

            <div className="space-y-6">
              {[
                { step: 1, text: 'Abra o WhatsApp no seu celular.' },
                { step: 2, text: 'Toque em Mais opções ou Configurações e selecione Aparelhos conectados.' },
                { step: 3, text: 'Toque em Conectar um aparelho.' },
                { step: 4, text: 'Aponte seu celular para esta tela para capturar o QR Code.' },
              ].map((item) => (
                <div key={item.step} className="flex gap-4">
                  <div className="w-8 h-8 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center font-bold flex-shrink-0">
                    {item.step}
                  </div>
                  <p className="text-slate-700 leading-relaxed">{item.text}</p>
                </div>
              ))}
            </div>

            <div className="pt-4">
              <div className="bg-amber-50 border border-amber-100 p-4 rounded-2xl flex gap-3">
                <ShieldAlert className="text-amber-500 flex-shrink-0" size={20} />
                <p className="text-xs text-amber-800 leading-relaxed">
                  Para manter a conexão estável, certifique-se de que o aparelho tenha acesso à internet constante. Recomenda-se desativar a economia de bateria para o WhatsApp.
                </p>
              </div>
            </div>
          </div>

          {/* Right: QR Status */}
          <div className="bg-slate-50 p-8 lg:p-12 flex flex-col items-center justify-center border-l border-slate-100">
            {status === 'idle' && (
              <div className="text-center space-y-6">
                <div className="w-24 h-24 bg-white rounded-3xl shadow-sm border border-slate-200 flex items-center justify-center mx-auto">
                  {/* Fixed the variable name from स्मार्टफोन to Smartphone */}
                  <Smartphone className="text-slate-300 w-12 h-12" />
                </div>
                <div className="space-y-2">
                  <h3 className="font-bold text-slate-800">Pronto para conectar</h3>
                  <p className="text-sm text-slate-500">Clique no botão abaixo para gerar um novo QR Code de sessão.</p>
                </div>
                <button 
                  onClick={startConnection}
                  className="w-full py-3 bg-emerald-600 text-white rounded-xl font-bold hover:bg-emerald-700 transition-all flex items-center justify-center gap-2 shadow-lg shadow-emerald-900/10"
                >
                  <Zap size={18} />
                  Gerar QR Code
                </button>
              </div>
            )}

            {status === 'generating' && (
              <div className="text-center space-y-4">
                <RefreshCw className="w-12 h-12 text-emerald-500 animate-spin mx-auto" />
                <p className="text-slate-600 font-medium">Iniciando WPPConnect Worker...</p>
              </div>
            )}

            {status === 'ready' && (
              <div className="text-center space-y-6 w-full">
                <div className="relative group mx-auto">
                  <div className="bg-white p-4 rounded-3xl shadow-2xl border border-slate-200">
                    <img 
                      src={`https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=WPPCONNECT-MOCK-SESSION-${Date.now()}`} 
                      alt="QR Code" 
                      className="w-full aspect-square rounded-xl"
                    />
                  </div>
                  <div className="absolute inset-0 bg-emerald-500/10 rounded-3xl pointer-events-none border-2 border-emerald-500 animate-pulse"></div>
                </div>
                <div className="flex items-center justify-center gap-2 text-slate-600 text-sm font-medium">
                  {/* Now using Clock from lucide-react */}
                  <Clock size={16} />
                  O código expira em <span className="text-emerald-600 font-bold">{countdown}s</span>
                </div>
                <button 
                  onClick={() => setStatus('connected')}
                  className="text-xs text-slate-400 hover:text-slate-600 underline"
                >
                  Simular Escaneamento
                </button>
              </div>
            )}

            {status === 'connected' && (
              <div className="text-center space-y-6">
                <div className="w-24 h-24 bg-emerald-100 rounded-full flex items-center justify-center mx-auto">
                  <CheckCircle2 className="text-emerald-600 w-12 h-12" />
                </div>
                <div className="space-y-2">
                  <h3 className="font-bold text-slate-800">Sessão Conectada</h3>
                  <p className="text-sm text-slate-500">Aparelho: iPhone 13 Pro (Principal)</p>
                  <div className="flex items-center justify-center gap-4 mt-4">
                    <div className="flex flex-col items-center">
                      <Wifi size={16} className="text-emerald-500" />
                      <span className="text-[10px] text-slate-400 font-bold">ESTÁVEL</span>
                    </div>
                    <div className="flex flex-col items-center">
                      <Smartphone size={16} className="text-emerald-500" />
                      <span className="text-[10px] text-slate-400 font-bold">98% BATERIA</span>
                    </div>
                  </div>
                </div>
                <button 
                  onClick={() => setStatus('idle')}
                  className="w-full py-3 bg-red-50 text-red-600 border border-red-100 rounded-xl font-bold hover:bg-red-100 transition-all"
                >
                  Desconectar Sessão
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default QrConnector;
