import React, { useState, useEffect } from "react";
import { Search, Printer, User, CreditCard, AlertCircle, Loader2, CheckCircle2 } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface Patient {
  patid: string;
  name: string;
  cpf: string;
  "birth-date": string;
  gender: string;
}

export default function App() {
  const [cpf, setCpf] = useState("");
  const [loading, setLoading] = useState(false);
  const [patient, setPatient] = useState<Patient | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isPrinting, setIsPrinting] = useState(false);

  // Simple CPF Mask
  const handleCpfChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value.replace(/\D/g, "");
    if (value.length > 11) value = value.slice(0, 11);
    
    // Format: xxx.xxx.xxx-xx
    if (value.length > 9) {
      value = value.replace(/(\d{3})(\d{3})(\d{3})(\d{2})/, "$1.$2.$3-$4");
    } else if (value.length > 6) {
      value = value.replace(/(\d{3})(\d{3})(\d{1,3})/, "$1.$2.$3");
    } else if (value.length > 3) {
      value = value.replace(/(\d{3})(\d{1,3})/, "$1.$2");
    }
    
    setCpf(value);
  };

  const searchPatient = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (cpf.length < 14) {
      setError("Por favor, insira um CPF válido (xxx.xxx.xxx-xx)");
      return;
    }

    setLoading(true);
    setError(null);
    setPatient(null);

    try {
      const response = await fetch(`/api/patients/${cpf}`);
      const data = await response.json();

      if (data.error) {
        if (data.error === "CLINICANDO_API_KEY_MISSING") {
          setError("Chave de API não configurada. Por favor, adicione CLINICANDO_API_KEY nos Secrets do AI Studio.");
        } else if (data.error.startsWith("AUTH_FAILED")) {
          setError("Falha na autenticação com o Clinicando. Verifique se sua chave de API está correta.");
        } else if (data.error.startsWith("API_ERROR")) {
          setError(`Erro na API do Clinicando: ${data.details || "Verifique os dados e tente novamente."}`);
        } else {
          setError(`Erro: ${data.error}`);
        }
      } else if (!data.data || data.data.length === 0) {
        setError("Paciente não encontrado para este CPF.");
      } else {
        setPatient(data.data[0]);
      }
    } catch (err) {
      setError("Erro de conexão com o servidor. Tente novamente em instantes.");
    } finally {
      setLoading(false);
    }
  };

  const handlePrint = () => {
    setIsPrinting(true);
    // Pequeno delay para garantir que o estado visual mude antes da caixa de diálogo abrir
    setTimeout(() => {
      try {
        window.print();
      } catch (err) {
        console.error("Erro ao abrir diálogo de impressão:", err);
        alert("Não foi possível abrir a janela de impressão. Tente abrir o aplicativo em uma nova aba clicando no ícone de seta no canto superior direito.");
      }
      setIsPrinting(false);
    }, 250);
  };

  return (
    <div className="min-h-screen bg-neutral-50 font-sans text-neutral-900">
      {/* Main UI (Hidden during print) */}
      <div className="no-print max-w-2xl mx-auto p-6 md:p-12">
        <header className="mb-12 text-center">
          <motion.div 
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="inline-flex items-center justify-center w-24 h-24 bg-white rounded-3xl mb-6 shadow-xl shadow-blue-100 border border-neutral-100 overflow-hidden p-2"
          >
            <img 
              src="/logo.png" 
              alt="Laboratório Bioklin Logo" 
              className="w-full h-full object-contain"
              referrerPolicy="no-referrer"
            />
          </motion.div>
          <h1 className="text-3xl font-bold tracking-tight text-neutral-900 mb-2">
            Laboratório Análises Clínicas Bioklin
          </h1>
          <p className="text-neutral-500 font-medium">
            Gerador de Cupons de Atendimento
          </p>
        </header>

        <main className="space-y-8">
          {/* Search Section */}
          <section className="bg-white rounded-3xl p-8 shadow-sm border border-neutral-200">
            <form onSubmit={searchPatient} className="space-y-6">
              <div>
                <label htmlFor="cpf" className="block text-xs font-bold uppercase tracking-widest text-neutral-400 mb-3 ml-1">
                  CPF do Paciente
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <CreditCard className="h-5 w-5 text-neutral-400" />
                  </div>
                  <input
                    type="text"
                    id="cpf"
                    value={cpf}
                    onChange={handleCpfChange}
                    placeholder="000.000.000-00"
                    className="block w-full pl-12 pr-4 py-4 bg-neutral-50 border border-neutral-200 rounded-2xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all text-lg font-mono"
                  />
                </div>
              </div>
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-blue-300 text-white py-4 rounded-2xl font-bold text-lg transition-all flex items-center justify-center gap-3 shadow-lg shadow-blue-100"
              >
                {loading ? (
                  <Loader2 className="w-6 h-6 animate-spin" />
                ) : (
                  <>
                    <Search className="w-6 h-6" />
                    Buscar Paciente
                  </>
                )}
              </button>
            </form>
          </section>

          {/* Results Section */}
          <AnimatePresence mode="wait">
            {error && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="bg-red-50 border border-red-100 text-red-600 p-6 rounded-3xl flex items-start gap-4"
              >
                <AlertCircle className="w-6 h-6 shrink-0" />
                <p className="font-medium">{error}</p>
              </motion.div>
            )}

            {patient && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-white rounded-3xl p-8 shadow-sm border border-neutral-200 space-y-8"
              >
                <div className="flex items-center gap-6">
                  <div className="w-16 h-16 bg-neutral-100 rounded-2xl flex items-center justify-center">
                    <User className="w-8 h-8 text-neutral-400" />
                  </div>
                  <div>
                    <h2 className="text-xl font-bold text-neutral-900">{patient.name}</h2>
                    <p className="text-neutral-500 font-mono">{patient.cpf}</p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-neutral-50 p-4 rounded-2xl">
                    <p className="text-[10px] font-bold uppercase tracking-wider text-neutral-400 mb-1">Nascimento</p>
                    <p className="font-medium">{patient["birth-date"]}</p>
                  </div>
                  <div className="bg-neutral-50 p-4 rounded-2xl">
                    <p className="text-[10px] font-bold uppercase tracking-wider text-neutral-400 mb-1">Gênero</p>
                    <p className="font-medium">{patient.gender}</p>
                  </div>
                </div>

                <div className="space-y-4">
                  <button
                    onClick={handlePrint}
                    disabled={isPrinting}
                    className="w-full bg-neutral-900 hover:bg-black disabled:bg-neutral-400 text-white py-4 rounded-2xl font-bold text-lg transition-all flex items-center justify-center gap-3"
                  >
                    {isPrinting ? (
                      <>
                        <Loader2 className="w-6 h-6 animate-spin" />
                        Preparando Impressão...
                      </>
                    ) : (
                      <>
                        <Printer className="w-6 h-6" />
                        Gerar e Imprimir Cupom
                      </>
                    )}
                  </button>
                  
                  <p className="text-center text-[10px] text-neutral-400">
                    Dica: Se a janela de impressão não abrir, clique no ícone de "Abrir em nova aba" no canto superior direito do navegador.
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </main>

        <footer className="mt-12 text-center space-y-2">
          <p className="text-neutral-400 text-sm">
            &copy; 2026 Laboratório Análises Clínicas Bioklin. Todos os direitos reservados.
          </p>
          <div className="pt-4 border-t border-neutral-200">
            <p className="text-xs font-bold text-neutral-500 uppercase tracking-widest">
              Desenvolvido por
            </p>
            <p className="text-blue-600 font-bold text-lg">
              Multivus Informática
            </p>
            <p className="text-neutral-400 text-sm font-medium">
              (34) 93300-5932
            </p>
          </div>
        </footer>
      </div>

      {/* Print-Only Coupon Template */}
      {patient && (
        <div className="print-only thermal-coupon">
          <div className="header flex flex-col items-center">
            <img 
              src="/logopreta.png" 
              alt="Logo Bioklin" 
              className="w-32 h-auto mb-2"
              referrerPolicy="no-referrer"
            />
            <h1 className="uppercase text-lg font-bold">Bioklin</h1>
            <p className="text-[10px]">Laboratório de Análises Clínicas</p>
          </div>
          
          <div className="divider"></div>
          
          <div className="patient-info">
            <p><strong>NOME:</strong> {patient.name.toUpperCase()}</p>
            <p><strong>CPF:</strong> {patient.cpf}</p>
            <p><strong>DATA:</strong> {new Date().toLocaleDateString('pt-BR')}</p>
            <p><strong>HORA:</strong> {new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}</p>
          </div>
          
          <div className="divider"></div>
          
          <div className="footer">
            <p>Atendimento com Qualidade e Precisão!</p>
            <p className="mt-2">Obrigado pela preferência.</p>
          </div>
          
          <div className="mt-6 pt-4 border-t border-dashed border-black">
            <p className="text-[7px] font-bold uppercase tracking-widest text-neutral-500">Desenvolvido por</p>
            <p className="text-[9px] font-bold uppercase tracking-tighter">Multivus Informática</p>
            <p className="text-[8px]">(34) 93300-5932</p>
          </div>
        </div>
      )}
    </div>
  );
}
