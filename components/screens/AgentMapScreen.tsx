import React, { useState } from 'react';
import { Screen, NavProps } from '../../types';
import { BottomNavigation } from '../ui/BottomNavigation';

const AgentMapScreen: React.FC<NavProps> = ({ navigate }) => {
  const [showFabMenu, setShowFabMenu] = useState(false);

  return (
    <div className="relative w-full h-[100dvh] flex flex-col bg-background-dark overflow-hidden">
      {/* Map Layer */}
      <div
        className="absolute inset-0 z-0 bg-cover bg-center"
        style={{
          backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuDDSQ_DiS_XysSSx3Crv8ScMYLAod9L4Kr7_DET0fQCN9pA2KdZ0ZvQsyR42s0Udkmtpg6BUpLZBz3iL0yZKI7C7V3XOCqmg1-WNxyEpti_g00rQ0ixmfxYQQyunBxzXVPiTf37aR1IVx7EgvOfCMr_K3pw6C6gb-2ryj99NdZseFdrpupzQ3T7UkDHYhYrQ6gGfV8t9gveKYXuge928HtSYVz4EZDOPwASccgPI_DXl8N6NItSIpjp-5eLsyu5ZlWEwz2DCFMlz8F2')",
          filter: "grayscale(100%) brightness(0.4) contrast(1.1)",
        }}
      >
         <div className="absolute inset-0 bg-[#111a22]/40 mix-blend-multiply"></div>
      </div>

      {/* Map Markers (Simulated) */}
      <div className="absolute top-[35%] left-[25%] z-0 flex items-center justify-center pointer-events-none animate-pulse">
        <div className="w-16 h-16 rounded-full bg-red-600/20 flex items-center justify-center">
          <div className="w-12 h-12 rounded-full bg-red-600/40 flex items-center justify-center">
             <div className="w-8 h-8 rounded-full bg-red-600 border-2 border-[#111a22] text-white text-[11px] font-bold flex items-center justify-center shadow-lg relative">
                52
                <div className="absolute -bottom-1 -right-1 bg-white text-red-600 rounded-full p-[1px] flex items-center justify-center">
                    <span className="material-symbols-outlined text-[10px] font-bold">warning</span>
                </div>
             </div>
          </div>
        </div>
      </div>

      <div className="absolute top-[45%] left-[65%] pointer-events-none">
          <div className="w-10 h-10 rounded-full bg-yellow-500/20 flex items-center justify-center">
            <div className="w-4 h-4 rounded-full bg-yellow-500 border-2 border-[#111a22] shadow-[0_0_10px_rgba(234,179,8,0.5)]"></div>
          </div>
      </div>

      <div className="absolute top-[28%] left-[55%] pointer-events-none">
        <div className="w-8 h-8 rounded-full bg-primary/30 flex items-center justify-center">
          <div className="w-3 h-3 rounded-full bg-primary border border-white shadow-lg"></div>
        </div>
      </div>


      {/* UI Overlay */}
      <div className="relative z-10 flex flex-col h-full pointer-events-none w-full pb-[100px]"> 
         {/* Top Bar */}
        <div className="pointer-events-auto pt-8 bg-gradient-to-b from-[#111a22] via-[#111a22]/80 to-transparent pb-4">
            <div className="flex items-center p-4 pb-2 justify-between">
                <button className="bg-[#192633]/80 backdrop-blur-md rounded-lg p-2 text-white border border-[#233648] hover:bg-[#233648] transition-colors">
                    <span className="material-symbols-outlined block">menu</span>
                </button>
                <div className="flex flex-col items-center">
                    <h2 className="text-white text-lg font-bold leading-tight tracking-[-0.015em] drop-shadow-md">Vigilância Dengue</h2>
                    <span className="text-xs text-[#92adc9] font-medium flex items-center gap-1 bg-[#192633]/50 px-2 py-0.5 rounded-full mt-1">
                        <span className="material-symbols-outlined text-[12px]">location_on</span> São Paulo, SP
                    </span>
                </div>
                <button className="bg-[#192633]/80 backdrop-blur-md rounded-lg p-2 text-white relative border border-[#233648] hover:bg-[#233648] transition-colors">
                    <span className="material-symbols-outlined block">notifications</span>
                    <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border border-[#192633]"></span>
                </button>
            </div>

            {/* Search */}
             <div className="px-4 mt-2">
                <div className="flex w-full items-stretch rounded-xl h-12 shadow-lg backdrop-blur-md bg-[#192633]/90 border border-[#233648] group focus-within:ring-2 focus-within:ring-primary/50 transition-all">
                    <div className="text-[#92adc9] flex items-center justify-center pl-4 pr-2">
                        <span className="material-symbols-outlined">search</span>
                    </div>
                    <input className="w-full bg-transparent border-none text-white focus:ring-0 placeholder:text-[#92adc9] text-base font-normal h-full" placeholder="Buscar região, bairro ou UBS..." />
                </div>
            </div>

             {/* Filter Chips */}
            <div className="flex gap-2 px-4 mt-3 overflow-x-auto pb-2 no-scrollbar">
                <button className="flex h-8 shrink-0 items-center justify-center gap-x-2 rounded-lg bg-primary pl-3 pr-3 shadow-lg ring-1 ring-white/10 active:scale-95 transition-transform">
                    <span className="material-symbols-outlined text-[16px]">calendar_today</span>
                    <p className="text-white text-xs font-bold leading-normal">7 dias</p>
                </button>
                <button className="flex h-8 shrink-0 items-center justify-center gap-x-2 rounded-lg bg-[#233648]/90 backdrop-blur-sm pl-3 pr-3 shadow-lg border border-[#344d65] active:bg-[#233648] active:scale-95 transition-transform">
                    <span className="w-2 h-2 rounded-full bg-primary"></span>
                    <p className="text-white text-xs font-medium leading-normal">Casos</p>
                </button>
                <button className="flex h-8 shrink-0 items-center justify-center gap-x-2 rounded-lg bg-[#233648]/90 backdrop-blur-sm pl-3 pr-3 shadow-lg border border-[#344d65] active:bg-[#233648] active:scale-95 transition-transform">
                    <span className="w-2 h-2 rounded-full bg-yellow-500"></span>
                    <p className="text-white text-xs font-medium leading-normal">Focos</p>
                </button>
                <button className="flex h-8 shrink-0 items-center justify-center gap-x-2 rounded-lg bg-[#233648]/90 backdrop-blur-sm pl-3 pr-3 shadow-lg border border-[#344d65] active:bg-[#233648] active:scale-95 transition-transform">
                    <span className="w-2 h-2 rounded-full bg-red-600"></span>
                    <p className="text-white text-xs font-medium leading-normal">Zonas de Risco</p>
                </button>
            </div>
        </div>

        {/* Spacer */}
        <div className="flex-1 relative w-full">
            {/* Right Controls */}
            <div className="absolute right-4 top-4 flex flex-col gap-3 pointer-events-auto">
                 <button className="flex size-10 items-center justify-center rounded-lg bg-[#192633]/90 backdrop-blur-sm shadow-lg border border-[#233648] text-white hover:bg-[#233648] active:scale-95 transition-all">
                    <span className="material-symbols-outlined">my_location</span>
                </button>
                 <div className="flex flex-col rounded-lg bg-[#192633]/90 backdrop-blur-sm shadow-lg border border-[#233648] overflow-hidden">
                    <button className="flex size-10 items-center justify-center bg-transparent text-white border-b border-[#233648] hover:bg-[#233648] active:bg-[#233648]">
                        <span className="material-symbols-outlined">add</span>
                    </button>
                    <button className="flex size-10 items-center justify-center bg-transparent text-white hover:bg-[#233648] active:bg-[#233648]">
                        <span className="material-symbols-outlined">remove</span>
                    </button>
                </div>
            </div>

            {/* Left Legend */}
             <div className="absolute left-4 bottom-4 pointer-events-auto max-w-[160px]">
                <div className="bg-[#111a22]/85 backdrop-blur-md p-3 rounded-xl border border-[#233648] shadow-xl">
                    <p className="text-[#92adc9] text-[10px] font-bold uppercase tracking-wider mb-2">Legenda de Risco</p>
                    <div className="space-y-2">
                        <div className="flex items-center gap-2">
                            <span className="flex h-2.5 w-2.5 items-center justify-center rounded-full bg-red-600 shadow-[0_0_6px_rgba(220,38,38,0.6)]"></span>
                            <span className="text-white text-xs font-medium">Surtos Ativos</span>
                        </div>
                        <div className="flex items-center gap-2">
                             <span className="flex h-2.5 w-2.5 items-center justify-center rounded-full bg-primary shadow-[0_0_6px_rgba(19,127,236,0.6)]"></span>
                            <span className="text-white text-xs font-medium">Casos Humanos</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <span className="flex h-2.5 w-2.5 items-center justify-center rounded-full bg-yellow-500 shadow-[0_0_6px_rgba(234,179,8,0.6)]"></span>
                            <span className="text-white text-xs font-medium">Focos Larvários</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        {/* Bottom Stats Sheet - now sits above fixed nav */}
        <div className="pointer-events-auto bg-[#192633] rounded-t-3xl shadow-[0_-4px_24px_rgba(0,0,0,0.4)] border-t border-[#233648] flex flex-col shrink-0 relative pb-2 mx-2">
             {/* FAB Menu */}
            <div className="absolute -top-7 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-3">
                 {showFabMenu && (
                    <div className="flex gap-4 mb-2 animate-bounce-in">
                        <button onClick={() => navigate(Screen.NEW_FOCUS)} className="flex flex-col items-center gap-1 group">
                             <div className="w-12 h-12 rounded-full bg-yellow-500 flex items-center justify-center text-[#111a22] shadow-lg shadow-yellow-500/30 hover:scale-110 transition-transform">
                                <span className="material-symbols-outlined">pest_control</span>
                             </div>
                             <span className="text-[10px] font-bold text-yellow-500 bg-[#192633]/80 px-2 rounded-full backdrop-blur-sm">Foco</span>
                        </button>
                        <button onClick={() => navigate(Screen.NEW_CASE)} className="flex flex-col items-center gap-1 group">
                             <div className="w-12 h-12 rounded-full bg-blue-500 flex items-center justify-center text-white shadow-lg shadow-blue-500/30 hover:scale-110 transition-transform">
                                <span className="material-symbols-outlined">medical_services</span>
                             </div>
                             <span className="text-[10px] font-bold text-blue-500 bg-[#192633]/80 px-2 rounded-full backdrop-blur-sm">Caso</span>
                        </button>
                    </div>
                 )}
                 <button 
                    onClick={() => setShowFabMenu(!showFabMenu)}
                    className={`w-14 h-14 rounded-full bg-primary flex items-center justify-center text-white shadow-xl shadow-primary/40 border-4 border-[#192633] transition-transform duration-300 ${showFabMenu ? 'rotate-45' : ''}`}
                >
                    <span className="material-symbols-outlined text-3xl">add</span>
                 </button>
            </div>


            {/* Handle */}
            <div className="w-full flex justify-center pt-3 pb-1">
                <div className="w-10 h-1 bg-[#233648] rounded-full"></div>
            </div>

            {/* Stats */}
             <div className="p-4 pt-1">
                <div className="flex items-center justify-between mb-4">
                    <h3 className="text-white text-base font-bold">Resumo da Semana</h3>
                    <button className="text-primary text-xs font-bold uppercase tracking-wide hover:text-white transition-colors">Ver Detalhes</button>
                </div>
                <div className="flex gap-3">
                     <div className="flex flex-1 flex-col gap-1 rounded-xl p-3 bg-[#233648] border border-[#344d65] shadow-sm hover:border-primary/50 transition-colors cursor-pointer">
                        <div className="flex items-center gap-2 mb-1">
                            <div className="p-1 rounded bg-primary/20 text-primary">
                                <span className="material-symbols-outlined text-[16px] block">person_alert</span>
                            </div>
                            <p className="text-[#92adc9] text-xs font-medium leading-normal">Novos Casos</p>
                        </div>
                        <div className="flex items-end justify-between">
                            <p className="text-white tracking-tight text-xl font-bold leading-tight">342</p>
                            <p className="text-[#0bda5b] text-xs font-bold leading-normal flex items-center bg-[#0bda5b]/10 px-1.5 py-0.5 rounded">
                                <span className="material-symbols-outlined text-[12px] mr-0.5">trending_up</span>12%
                            </p>
                        </div>
                     </div>
                     <div className="flex flex-1 flex-col gap-1 rounded-xl p-3 bg-[#233648] border border-[#344d65] shadow-sm hover:border-yellow-500/50 transition-colors cursor-pointer">
                        <div className="flex items-center gap-2 mb-1">
                             <div className="p-1 rounded bg-yellow-500/20 text-yellow-500">
                                <span className="material-symbols-outlined text-[16px] block">pest_control</span>
                            </div>
                            <p className="text-[#92adc9] text-xs font-medium leading-normal">Focos Críticos</p>
                        </div>
                         <div className="flex items-end justify-between">
                            <p className="text-white tracking-tight text-xl font-bold leading-tight">5</p>
                            <p className="text-[#0bda5b] text-xs font-bold leading-normal flex items-center bg-[#0bda5b]/10 px-1.5 py-0.5 rounded">
                                <span className="material-symbols-outlined text-[12px] mr-0.5">arrow_upward</span>2%
                            </p>
                        </div>
                     </div>
                </div>
            </div>
        </div>

      </div>
      
      {/* Componentized Fixed Navigation */}
      <BottomNavigation currentScreen={Screen.AGENT_MAP} navigate={navigate} />

    </div>
  );
};

export default AgentMapScreen;