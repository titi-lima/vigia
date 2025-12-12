import React, { useState } from 'react';
import { NavProps, Screen } from '../../types';

const NewFocusScreen: React.FC<NavProps> = ({ navigate, goBack }) => {
  const [selectedType, setSelectedType] = useState('larva');

  return (
    <div className="relative flex h-[100dvh] w-full flex-col overflow-hidden bg-background-light dark:bg-background-dark font-display">
      {/* Header */}
      <header className="flex items-center justify-between bg-background-light dark:bg-background-dark px-4 py-3 border-b border-gray-200 dark:border-[#233140] z-20 shrink-0 pt-8">
        <button 
            onClick={goBack}
            className="flex items-center justify-center w-10 h-10 -ml-2 rounded-full hover:bg-gray-200 dark:hover:bg-[#233140] transition-colors group"
        >
          <span className="material-symbols-outlined text-[#111418] dark:text-white group-active:scale-90 transition-transform">close</span>
        </button>
        <h1 className="text-lg font-bold leading-tight text-slate-900 dark:text-white">Novo Foco</h1>
        <div className="flex items-center gap-1 bg-yellow-500/10 px-3 py-1.5 rounded-full border border-yellow-500/20">
          <span className="material-symbols-outlined text-yellow-500 text-[16px] leading-none">wifi_off</span>
          <span className="text-[10px] font-bold text-yellow-500 uppercase tracking-wide leading-none pt-0.5">Offline</span>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto pb-32">
        {/* Location */}
        <div className="px-4 py-5">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-[#111418] dark:text-white text-base font-bold">Localização</h3>
            <button className="text-primary text-sm font-bold flex items-center gap-1 hover:text-primary/80 transition-colors">
              <span className="material-symbols-outlined text-[18px]">my_location</span>
              Atualizar
            </button>
          </div>
          <div className="relative w-full aspect-[2/1] rounded-xl overflow-hidden bg-gray-800 border dark:border-[#233140] shadow-sm group cursor-pointer">
            <div
              className="absolute inset-0 bg-cover bg-center transition-transform group-hover:scale-105 duration-700"
              style={{
                backgroundImage:
                  "url('https://lh3.googleusercontent.com/aida-public/AB6AXuDDSQ_DiS_XysSSx3Crv8ScMYLAod9L4Kr7_DET0fQCN9pA2KdZ0ZvQsyR42s0Udkmtpg6BUpLZBz3iL0yZKI7C7V3XOCqmg1-WNxyEpti_g00rQ0ixmfxYQQyunBxzXVPiTf37aR1IVx7EgvOfCMr_K3pw6C6gb-2ryj99NdZseFdrpupzQ3T7UkDHYhYrQ6gGfV8t9gveKYXuge928HtSYVz4EZDOPwASccgPI_DXl8N6NItSIpjp-5eLsyu5ZlWEwz2DCFMlz8F2')",
              }}
            ></div>
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <div className="relative">
                <span className="material-symbols-outlined text-primary text-4xl drop-shadow-md pb-4 animate-bounce">location_on</span>
                <div className="w-2 h-1 bg-black/50 rounded-[100%] absolute bottom-5 left-1/2 -translate-x-1/2 blur-[1px]"></div>
              </div>
            </div>
            <div className="absolute bottom-2 left-2 bg-black/70 backdrop-blur-md px-2 py-1 rounded text-white text-[10px] font-mono border border-white/10">
              LAT: -23.5505 | LONG: -46.6333
            </div>
          </div>
          <div className="mt-3 flex items-start gap-2 bg-[#233140]/50 p-2 rounded-lg border border-transparent dark:border-[#233140]">
            <span className="material-symbols-outlined text-[18px] text-green-500 mt-0.5">check_circle</span>
            <p className="text-[#92adc9] text-sm font-normal leading-tight">
              Precisão do GPS: <span className="text-white font-medium">5 metros</span> (Ótima)
            </p>
          </div>
        </div>

        <div className="h-px bg-gray-200 dark:bg-[#233140] mx-4"></div>

        {/* Focus Type */}
        <div className="px-4 py-5">
          <h3 className="text-[#111418] dark:text-white text-base font-bold mb-3">Tipo de Foco</h3>
          <div className="grid grid-cols-2 gap-3">
             {[
                { id: 'larva', label: 'Larva', icon: 'pest_control' },
                { id: 'mosquito', label: 'Mosquito', icon: 'bug_report' },
                { id: 'egg', label: 'Ovo', icon: 'egg' },
                { id: 'water', label: 'Água Parada', icon: 'water_drop' }
             ].map((type) => (
                <button
                    key={type.id}
                    onClick={() => setSelectedType(type.id)}
                    className={`relative flex flex-col items-center justify-center gap-2 p-4 rounded-xl transition-all group ${selectedType === type.id 
                        ? 'bg-primary/20 border-2 border-primary shadow-[0_0_15px_rgba(19,127,236,0.15)]' 
                        : 'bg-background-light dark:bg-surface-dark border-2 border-transparent hover:border-gray-400 dark:hover:border-[#3e4f63]'}`}
                >
                    {selectedType === type.id && (
                        <div className="absolute top-2 right-2 w-4 h-4 bg-primary rounded-full flex items-center justify-center animate-scale-in">
                            <span className="material-symbols-outlined text-white text-[10px] font-bold">check</span>
                        </div>
                    )}
                    <span className={`material-symbols-outlined text-3xl group-active:scale-90 transition-transform ${selectedType === type.id ? 'text-primary' : 'text-[#92adc9]'}`}>{type.icon}</span>
                    <span className={`text-sm font-bold ${selectedType === type.id ? 'text-slate-900 dark:text-white' : 'text-[#92adc9]'}`}>{type.label}</span>
                </button>
             ))}
          </div>
        </div>

        {/* Date Time */}
        <div className="px-4 pb-5">
          <h3 className="text-[#111418] dark:text-white text-base font-bold mb-2">Data e Hora</h3>
          <div className="relative group">
            <input
              type="text"
              readOnly
              value="14 Out, 2023 - 09:41"
              className="w-full bg-background-light dark:bg-surface-dark border-none rounded-xl text-[#111418] dark:text-white h-12 pl-4 pr-12 font-medium focus:ring-2 focus:ring-primary cursor-pointer transition-colors group-hover:bg-gray-200 dark:group-hover:bg-[#2c3d4f]"
            />
            <span className="material-symbols-outlined absolute right-3 top-3 text-[#92adc9] pointer-events-none">calendar_month</span>
          </div>
        </div>

        {/* Photo */}
        <div className="px-4 pb-5">
            <h3 className="text-[#111418] dark:text-white text-base font-bold mb-2">Evidência Fotográfica</h3>
            <button className="w-full h-14 flex items-center justify-center gap-2 rounded-xl border-2 border-dashed border-[#92adc9]/50 text-[#92adc9] hover:bg-background-light dark:hover:bg-white/5 hover:text-primary hover:border-primary/50 active:bg-white/10 transition-all">
                <span className="material-symbols-outlined">add_a_photo</span>
                <span className="text-sm font-medium">Adicionar Foto do Local</span>
            </button>
        </div>

        {/* Notes */}
        <div className="px-4 pb-4">
            <h3 className="text-[#111418] dark:text-white text-base font-bold mb-2">Observações</h3>
            <textarea 
                className="w-full bg-background-light dark:bg-surface-dark border-none rounded-xl text-[#111418] dark:text-white p-4 h-24 resize-none font-normal placeholder-[#92adc9] focus:ring-2 focus:ring-primary focus:ring-opacity-50 transition-all"
                placeholder="Descreva o local (ex: vaso de planta, pneu)..."
            ></textarea>
        </div>
      </main>

      {/* Footer */}
      <footer className="fixed bottom-0 left-0 w-full bg-background-light dark:bg-background-dark border-t border-gray-200 dark:border-[#233140] p-4 z-20 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.1)]">
        <button 
            onClick={() => navigate(Screen.MY_RECORDS)}
            className="w-full h-14 bg-primary hover:bg-primary/90 active:scale-[0.98] rounded-xl text-white font-bold text-lg flex items-center justify-center gap-2 transition-all shadow-lg shadow-primary/30"
        >
          <span className="material-symbols-outlined">save</span>
          Registrar Foco
        </button>
      </footer>
    </div>
  );
};

export default NewFocusScreen;