import React from 'react';
import { NavProps, Screen } from '../../types';
import { BottomNavigation } from '../ui/BottomNavigation';

const MyRecordsScreen: React.FC<NavProps> = ({ navigate }) => {
  return (
    <div className="relative flex h-[100dvh] w-full flex-col bg-background-light dark:bg-background-dark text-slate-900 dark:text-white overflow-hidden">
      {/* Fixed Header Section */}
      <div className="shrink-0 z-20 bg-background-light/95 dark:bg-background-dark/95 backdrop-blur-sm border-b border-gray-200 dark:border-gray-800/50 pt-6">
        {/* Top App Bar */}
        <div className="flex items-center justify-between px-4 py-4">
            <button onClick={() => navigate(Screen.AGENT_MAP)} className="flex size-10 shrink-0 items-center justify-center rounded-full hover:bg-gray-200 dark:hover:bg-gray-800 transition-colors cursor-pointer">
            <span className="material-symbols-outlined text-2xl">arrow_back</span>
            </button>
            <h2 className="text-lg font-bold leading-tight flex-1 text-center pr-10">Meus Registros</h2>
            <div className="flex items-center justify-end absolute right-4">
            <button className="flex items-center justify-center rounded-full size-10 text-primary hover:bg-primary/10 transition-colors">
                <span className="material-symbols-outlined text-2xl">filter_list</span>
            </button>
            </div>
        </div>

        {/* Search Bar */}
        <div className="px-4 py-3">
            <div className="flex w-full items-center rounded-xl bg-surface-light dark:bg-surface-dark shadow-sm border border-gray-200 dark:border-gray-700/50 h-12 transition-all focus-within:ring-2 focus-within:ring-primary focus-within:border-primary">
            <div className="flex items-center justify-center pl-4 pr-2 text-slate-400 dark:text-slate-500">
                <span className="material-symbols-outlined text-2xl">search</span>
            </div>
            <input
                className="flex w-full flex-1 bg-transparent text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 text-base font-normal leading-normal border-none focus:ring-0 px-0"
                placeholder="Buscar por endereço..."
                type="text"
            />
            </div>
        </div>

        {/* Filter Chips */}
        <div className="flex gap-3 px-4 pb-4 overflow-x-auto no-scrollbar">
            <button className="flex h-9 shrink-0 items-center justify-center gap-x-2 rounded-full bg-slate-900 dark:bg-white px-5 shadow-sm transition-transform active:scale-95">
            <span className="text-white dark:text-background-dark text-sm font-bold">Todos</span>
            </button>
            <button className="flex h-9 shrink-0 items-center justify-center gap-x-2 rounded-full bg-surface-light dark:bg-surface-dark border border-gray-200 dark:border-gray-700 px-5 shadow-sm transition-transform active:scale-95">
            <span className="text-slate-700 dark:text-slate-300 text-sm font-medium">Focos</span>
            </button>
            <button className="flex h-9 shrink-0 items-center justify-center gap-x-2 rounded-full bg-surface-light dark:bg-surface-dark border border-gray-200 dark:border-gray-700 px-5 shadow-sm transition-transform active:scale-95">
            <span className="text-slate-700 dark:text-slate-300 text-sm font-medium">Casos Suspeitos</span>
            </button>
        </div>
      </div>

      {/* Main Content - Scrollable */}
      <main className="flex-1 overflow-y-auto p-4 flex flex-col gap-4 pb-28">
        {/* Item 1 */}
        <div onClick={() => navigate(Screen.EXPORT_REPORT)} className="flex flex-col gap-3 rounded-xl bg-surface-light dark:bg-surface-dark p-4 shadow-sm border-l-4 border-amber-500 relative overflow-hidden group active:bg-gray-50 dark:active:bg-[#233648] transition-colors cursor-pointer shrink-0">
          <div className="flex justify-between items-start">
            <div className="flex items-start gap-4">
              <div className="flex items-center justify-center rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 shrink-0 size-12">
                <span className="material-symbols-outlined text-2xl">medical_services</span>
              </div>
              <div className="flex flex-col">
                <h3 className="text-base font-bold leading-tight mb-1">Rua Augusta, 50</h3>
                <div className="flex items-center gap-1.5 mb-1">
                  <span className="material-symbols-outlined text-amber-500 text-sm filled">warning</span>
                  <p className="text-amber-600 dark:text-amber-400 text-sm font-bold">Correção Solicitada</p>
                </div>
                <p className="text-slate-500 dark:text-slate-400 text-sm">Caso Suspeito • Ontem, 14:15</p>
              </div>
            </div>
            <span className="material-symbols-outlined text-slate-400 dark:text-slate-600">chevron_right</span>
          </div>
        </div>

        {/* Item 2 */}
        <div className="flex flex-col gap-3 rounded-xl bg-surface-light dark:bg-surface-dark p-4 shadow-sm border border-gray-100 dark:border-gray-800 group active:bg-gray-50 dark:active:bg-[#233648] transition-colors cursor-pointer shrink-0">
          <div className="flex justify-between items-start">
            <div className="flex items-start gap-4">
              <div className="flex items-center justify-center rounded-full bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400 shrink-0 size-12">
                <span className="material-symbols-outlined text-2xl">pest_control</span>
              </div>
              <div className="flex flex-col">
                <h3 className="text-base font-bold leading-tight mb-1">Av. Paulista, 1000</h3>
                <div className="flex items-center gap-1.5 mb-1">
                  <span className="material-symbols-outlined text-green-500 text-sm filled">check_circle</span>
                  <p className="text-slate-500 dark:text-slate-400 text-sm font-medium">Enviado</p>
                </div>
                <p className="text-slate-500 dark:text-slate-400 text-sm">Foco Positivo • Hoje, 09:30</p>
              </div>
            </div>
            <span className="material-symbols-outlined text-slate-400 dark:text-slate-600">chevron_right</span>
          </div>
        </div>

        {/* Spacer for FAB */}
        <div className="h-12"></div>
      </main>

       {/* Floating Action Button */}
        <button onClick={() => navigate(Screen.NEW_FOCUS)} className="fixed bottom-24 right-4 z-30 flex h-14 w-14 items-center justify-center rounded-full bg-primary text-white shadow-lg shadow-primary/40 transition-transform active:scale-90 hover:bg-blue-600">
            <span className="material-symbols-outlined text-3xl">add</span>
        </button>

        {/* Bottom Navigation */}
        <BottomNavigation currentScreen={Screen.MY_RECORDS} navigate={navigate} />
    </div>
  );
};

export default MyRecordsScreen;