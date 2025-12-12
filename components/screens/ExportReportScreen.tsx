import React, { useState } from 'react';
import { NavProps, Screen } from '../../types';

const ExportReportScreen: React.FC<NavProps> = ({ navigate, goBack }) => {
  const [format, setFormat] = useState('pdf');

  return (
    <div className="flex flex-col h-[100dvh] w-full bg-background-light dark:bg-background-dark text-gray-900 dark:text-white overflow-hidden">
      {/* Top App Bar */}
      <header className="shrink-0 flex items-center justify-between p-4 bg-surface-light dark:bg-background-dark border-b border-gray-200 dark:border-gray-800 z-10 pt-8">
        <button onClick={goBack} className="flex items-center justify-center size-10 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
          <span className="material-symbols-outlined text-gray-900 dark:text-white">close</span>
        </button>
        <h1 className="text-lg font-bold leading-tight tracking-[-0.015em] flex-1 text-center">Exportar Relatório</h1>
        <button className="flex items-center justify-center px-2 py-1 rounded-md hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
          <span className="text-primary text-base font-bold leading-normal">Limpar</span>
        </button>
      </header>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto pb-32">
        <section>
          <h2 className="text-gray-900 dark:text-white text-lg font-bold leading-tight px-4 text-left pb-3 pt-6">Visualização Atual</h2>
          <div className="px-4">
            <div className="flex flex-col rounded-xl overflow-hidden shadow-sm bg-surface-light dark:bg-surface-dark border border-gray-200 dark:border-gray-700">
              <div
                className="relative w-full aspect-video bg-gray-200 dark:bg-gray-700 bg-center bg-cover"
                style={{
                  backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuDM3mSbatm2jJ5g-6ORADvTUUEE2M4oErdVptq_13eA-8dp5n7ZHGJw2hbT-Nxz_a7EJSgav5oSquSLaMgR27gkCaChDZYtwjUDWmPoWAob-rA42bwLbG4NGlRkox0vNJN6hRnkNSrKscFjOfN8LCptqkEWj1Lbjdcj4gW0TZDpY8_VyB0sLn-8S_fGubBTSIjwnXy0rHgJSl7_RlfxEvvmvkgKusLwYb9IsrIlGpARVKUAw8pgmCu4n_H_VEf8zNAxHAwx4HrFmD8_")',
                }}
              >
                <div className="absolute top-3 right-3 bg-black/60 backdrop-blur-sm text-white text-xs font-medium px-2 py-1 rounded">
                  Atualizado: 10 min atrás
                </div>
              </div>
              <div className="p-4 flex flex-col gap-3">
                <div>
                  <p className="text-gray-900 dark:text-white text-lg font-bold leading-tight">Mapa de Calor - Zona Norte</p>
                  <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">Dados epidemiológicos da semana 42</p>
                </div>
                <div className="flex flex-wrap gap-2">
                  <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-red-50 dark:bg-red-900/20 border border-red-100 dark:border-red-900/30">
                    <span className="material-symbols-outlined text-red-600 dark:text-red-400 text-[16px]">coronavirus</span>
                    <span className="text-xs font-semibold text-red-700 dark:text-red-300">Alta Incidência</span>
                  </div>
                  <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-blue-50 dark:bg-blue-900/20 border border-blue-100 dark:border-blue-900/30">
                    <span className="material-symbols-outlined text-blue-600 dark:text-blue-400 text-[16px]">groups</span>
                    <span className="text-xs font-semibold text-blue-700 dark:text-blue-300">1.240 Casos</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <div className="h-1 w-full border-b border-gray-200 dark:border-gray-800 my-6"></div>

        <section>
          <h2 className="text-gray-900 dark:text-white text-lg font-bold leading-tight px-4 pb-3">Formato do Arquivo</h2>
          <div className="px-4">
            <div className="flex p-1 rounded-lg bg-gray-200 dark:bg-surface-active">
              {['pdf', 'png', 'csv'].map((f) => (
                 <label key={f} className="flex-1 cursor-pointer">
                    <input
                        type="radio"
                        name="format"
                        value={f}
                        checked={format === f}
                        onChange={() => setFormat(f)}
                        className="peer sr-only"
                    />
                    <div className="flex items-center justify-center py-2 rounded-md text-sm font-medium transition-all text-gray-500 dark:text-gray-400 peer-checked:bg-white dark:peer-checked:bg-background-dark peer-checked:text-primary peer-checked:shadow-sm uppercase">
                        {f}
                    </div>
                </label>
              ))}
            </div>
          </div>
        </section>

        <div className="h-6"></div>

        <section className="px-4 space-y-1">
          <h2 className="text-gray-900 dark:text-white text-lg font-bold leading-tight pb-2">Configurações de Dados</h2>
          
          <div className="flex items-center justify-between py-3 border-b border-gray-100 dark:border-gray-800">
            <div className="flex flex-col">
              <span className="text-base font-medium text-gray-900 dark:text-white">Anonimizar Pacientes</span>
              <span className="text-xs text-gray-500 dark:text-gray-400">Remove nomes e endereços exatos (LGPD)</span>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input type="checkbox" className="sr-only peer" defaultChecked />
              <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-primary"></div>
            </label>
          </div>

          <div className="flex items-center justify-between py-3 border-b border-gray-100 dark:border-gray-800">
            <div className="flex flex-col">
              <span className="text-base font-medium text-gray-900 dark:text-white">Incluir Gráficos</span>
              <span className="text-xs text-gray-500 dark:text-gray-400">Adiciona estatísticas de evolução temporal</span>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input type="checkbox" className="sr-only peer" defaultChecked />
              <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-primary"></div>
            </label>
          </div>
        </section>

        <div className="h-6"></div>

        <section className="px-4">
          <div className="flex items-start gap-3 p-4 rounded-lg bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800/50">
            <span className="material-symbols-outlined text-amber-600 dark:text-amber-500 shrink-0">lock</span>
            <div className="flex flex-col gap-1">
              <span className="text-sm font-bold text-amber-800 dark:text-amber-400">Dados Sensíveis</span>
              <p className="text-xs text-amber-800/80 dark:text-amber-400/80 leading-relaxed">
                A exportação sem anonimização contém Informações Pessoais Identificáveis (PII). O compartilhamento externo é estritamente proibido.
              </p>
            </div>
          </div>
        </section>
      </main>

      {/* Bottom Action Bar */}
      <footer className="shrink-0 p-4 bg-surface-light dark:bg-background-dark border-t border-gray-200 dark:border-gray-800 z-10 pb-8">
        <button 
            onClick={goBack}
            className="w-full flex items-center justify-center gap-2 bg-primary hover:bg-blue-600 text-white font-bold py-3.5 rounded-xl shadow-lg shadow-primary/20 transition-all active:scale-[0.98]"
        >
          <span className="material-symbols-outlined">ios_share</span>
          <span>Gerar e Compartilhar</span>
        </button>
      </footer>
    </div>
  );
};

export default ExportReportScreen;