import React from 'react';
import { NavProps, Screen } from '../../types';
import { LineChart, Line, XAxis, Tooltip, ResponsiveContainer, Area, AreaChart } from 'recharts';
import { BottomNavigation } from '../ui/BottomNavigation';

const AnalystDashboardScreen: React.FC<NavProps> = ({ navigate }) => {
  const data = [
    { name: 'SE 12', cases: 30, prev: 40 },
    { name: 'SE 13', cases: 80, prev: 50 },
    { name: 'SE 14', cases: 45, prev: 60 },
    { name: 'SE 15', cases: 120, prev: 55 },
    { name: 'SE 16', cases: 90, prev: 65 },
  ];

  return (
    <div className="relative flex h-[100dvh] w-full flex-col bg-background-light dark:bg-background-dark text-slate-900 dark:text-white overflow-hidden">
      {/* Fixed Header Section */}
      <div className="shrink-0 z-20 bg-background-light/95 dark:bg-background-dark/95 backdrop-blur-md border-b border-gray-200 dark:border-white/5 pt-6">
        {/* Top Bar */}
        <div className="flex items-center p-4 justify-between">
          <div className="flex flex-col">
            <span className="text-xs font-medium text-primary uppercase tracking-wider">Vigilância Epidemiológica</span>
            <h2 className="text-lg font-bold leading-tight tracking-tight">Painel Dengue</h2>
          </div>
          <div className="flex items-center gap-3">
             <button onClick={() => navigate(Screen.LOGIN)} className="flex items-center justify-center w-10 h-10 rounded-full bg-red-500/10 text-red-500 hover:bg-red-500/20 transition-colors">
              <span className="material-symbols-outlined text-[20px]">logout</span>
            </button>
            <button onClick={() => navigate(Screen.EXPORT_REPORT)} className="flex items-center justify-center w-10 h-10 rounded-full bg-primary/10 text-primary dark:bg-primary/20 hover:bg-primary/20 transition-colors">
              <span className="material-symbols-outlined text-[24px]">ios_share</span>
            </button>
          </div>
        </div>

        {/* Filters - Now inside the fixed header so they don't scroll away or glitch */}
        <div className="flex gap-3 px-4 py-3 overflow-x-auto hide-scrollbar">
          <button className="flex h-9 shrink-0 items-center justify-center gap-x-2 rounded-full bg-primary text-white pl-4 pr-3 shadow-lg shadow-primary/20">
            <span className="material-symbols-outlined text-[18px]">calendar_month</span>
            <span className="text-sm font-medium">Últimos 30 dias</span>
          </button>
          <button className="flex h-9 shrink-0 items-center justify-center gap-x-2 rounded-full bg-white dark:bg-surface-dark border border-gray-200 dark:border-transparent pl-4 pr-3 text-slate-700 dark:text-white hover:bg-gray-50 dark:hover:bg-white/5 transition-colors">
            <span className="material-symbols-outlined text-[18px]">location_on</span>
            <span className="text-sm font-medium">Zona Norte</span>
          </button>
        </div>
      </div>

      {/* Main Content - Scrollable */}
      <main className="flex-1 overflow-y-auto p-4 flex flex-col gap-6 pb-28">
        {/* KPI Stats */}
        <div className="grid grid-cols-2 gap-3">
            {[
                { title: 'Notificações', val: '1,240', trend: '+12%', icon: 'assignment_late', color: 'text-primary', trendColor: 'text-warning' },
                { title: 'Confirmados', val: '450', trend: '+5%', icon: 'coronavirus', color: 'text-warning', trendColor: 'text-warning' },
                { title: 'Incidência/100k', val: '320', trend: '-2%', icon: 'analytics', color: 'text-primary', trendColor: 'text-success' },
                { title: 'Óbitos', val: '2', trend: 'Estável', icon: 'deceased', color: 'text-slate-400', trendColor: 'text-slate-400' },
            ].map((stat, i) => (
                <div key={i} className="flex flex-col gap-1 rounded-xl p-4 bg-white dark:bg-surface-dark shadow-sm border border-gray-100 dark:border-white/5">
                    <div className="flex items-start justify-between">
                    <span className="text-slate-500 dark:text-secondary text-xs font-semibold uppercase tracking-wide">{stat.title}</span>
                    <span className={`material-symbols-outlined ${stat.color} text-[20px]`}>{stat.icon}</span>
                    </div>
                    <div className="mt-2 flex items-baseline gap-2">
                    <span className="text-2xl font-bold text-slate-900 dark:text-white">{stat.val}</span>
                    </div>
                    <div className={`flex items-center gap-1 ${stat.trendColor} text-xs font-medium`}>
                    <span className="material-symbols-outlined text-[14px]">trending_up</span>
                    <span>{stat.trend}</span>
                    </div>
                </div>
            ))}
        </div>

        {/* Chart Section */}
        <section className="flex flex-col gap-4 rounded-xl bg-white dark:bg-surface-dark p-5 shadow-sm border border-gray-100 dark:border-white/5">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-base font-bold leading-tight">Curva Epidêmica</h3>
              <p className="text-slate-500 dark:text-secondary text-xs mt-1">Casos por Semana Epidemiológica (SE)</p>
            </div>
            <button className="p-1 rounded hover:bg-gray-100 dark:hover:bg-white/10">
              <span className="material-symbols-outlined text-slate-400">more_horiz</span>
            </button>
          </div>
          <div className="flex items-end gap-2 mb-2">
            <span className="text-3xl font-bold tracking-tight text-warning">Tendência de Alta</span>
          </div>
          
          <div className="h-48 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data}>
                <defs>
                  <linearGradient id="colorCases" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#137fec" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#137fec" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <XAxis dataKey="name" stroke="#92adc9" fontSize={10} tickLine={false} axisLine={false} />
                <Tooltip 
                    contentStyle={{ backgroundColor: '#1d2936', borderColor: '#334155', borderRadius: '8px', color: '#fff' }}
                    itemStyle={{ color: '#fff' }}
                />
                <Area type="monotone" dataKey="cases" stroke="#137fec" strokeWidth={3} fillOpacity={1} fill="url(#colorCases)" />
                <Line type="monotone" dataKey="prev" stroke="#92adc9" strokeWidth={2} strokeDasharray="5 5" dot={false} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
          
          <div className="flex gap-4 justify-center mt-2 border-t border-gray-100 dark:border-white/5 pt-3">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-primary"></div>
              <span className="text-xs text-slate-500 dark:text-secondary">2024</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full border-2 border-secondary border-dashed"></div>
              <span className="text-xs text-slate-500 dark:text-secondary">2023 (Comp.)</span>
            </div>
          </div>
        </section>

        {/* Detailed Case List */}
        <section>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-bold">Casos em Investigação</h3>
            <button className="text-primary text-sm font-semibold hover:underline">Ver todos</button>
          </div>
          <div className="flex flex-col gap-3">
            {/* Expanded Card */}
            <div className="flex flex-col rounded-xl bg-white dark:bg-surface-dark border border-primary/30 shadow-md overflow-hidden">
              <div className="flex items-center justify-between p-4 bg-primary/5 cursor-pointer">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center text-primary">
                    <span className="material-symbols-outlined">person</span>
                  </div>
                  <div>
                    <p className="text-sm font-bold text-slate-900 dark:text-white">Maria da Silva</p>
                    <p className="text-xs text-slate-500 dark:text-secondary">Notificação #89201 • Há 2 horas</p>
                  </div>
                </div>
                <span className="material-symbols-outlined text-primary">expand_less</span>
              </div>
              <div className="p-4 pt-0">
                <div className="grid grid-cols-2 gap-4 my-4">
                  <div>
                    <p className="text-[10px] uppercase tracking-wider text-slate-400 dark:text-secondary font-semibold">Bairro</p>
                    <p className="text-sm font-medium">Jardim das Flores</p>
                  </div>
                  <div>
                    <p className="text-[10px] uppercase tracking-wider text-slate-400 dark:text-secondary font-semibold">Classificação</p>
                    <span className="inline-flex items-center rounded-md bg-warning/10 px-2 py-1 text-xs font-medium text-warning ring-1 ring-inset ring-warning/20 mt-1">Suspeito Dengue</span>
                  </div>
                </div>
                <div className="flex gap-2 pt-2 border-t border-gray-100 dark:border-white/5">
                  <button className="flex-1 h-9 rounded-lg bg-primary text-white text-sm font-medium hover:bg-primary/90 transition-colors">Ver Ficha</button>
                  <button className="h-9 px-3 rounded-lg bg-surface-dark border border-white/10 text-white hover:bg-white/5 transition-colors">
                    <span className="material-symbols-outlined text-[18px]">map</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Collapsed Items */}
            {[
                { name: 'Carlos Andrade', id: '#89199', time: 'Há 4 horas', status: 'Descartado', statusColor: 'success' },
                { name: 'Fernanda Lima', id: '#89184', time: 'Ontem', status: 'Confirmado', statusColor: 'primary' }
            ].map((item, i) => (
                 <div key={i} className="flex items-center justify-between p-4 rounded-xl bg-white dark:bg-surface-dark border border-gray-100 dark:border-white/5 cursor-pointer hover:bg-gray-50 dark:hover:bg-white/5 transition-colors">
                    <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-slate-100 dark:bg-white/5 flex items-center justify-center text-slate-400 dark:text-secondary">
                        <span className="material-symbols-outlined">person</span>
                    </div>
                    <div>
                        <p className="text-sm font-bold text-slate-900 dark:text-white">{item.name}</p>
                        <p className="text-xs text-slate-500 dark:text-secondary">Notificação {item.id} • {item.time}</p>
                    </div>
                    </div>
                    <div className="flex items-center gap-2">
                        <span className={`inline-flex items-center rounded-md bg-${item.statusColor}/10 px-2 py-1 text-xs font-medium text-${item.statusColor} ring-1 ring-inset ring-${item.statusColor}/20`}>
                            {item.status}
                        </span>
                        <span className="material-symbols-outlined text-slate-400">expand_more</span>
                    </div>
                </div>
            ))}
          </div>
        </section>
      </main>

       {/* Floating Action Button */}
       <button onClick={() => navigate(Screen.NEW_CASE)} className="fixed bottom-24 right-4 z-30 flex h-14 w-14 items-center justify-center rounded-full bg-primary text-white shadow-lg shadow-primary/40 transition-transform active:scale-90 hover:bg-blue-600">
            <span className="material-symbols-outlined text-3xl">add</span>
        </button>

       {/* Bottom Navigation */}
       <BottomNavigation currentScreen={Screen.ANALYST_DASHBOARD} navigate={navigate} />
    </div>
  );
};

export default AnalystDashboardScreen;