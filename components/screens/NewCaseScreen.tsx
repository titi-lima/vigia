import React, { useState } from 'react';
import { NavProps, Screen } from '../../types';

const NewCaseScreen: React.FC<NavProps> = ({ navigate, goBack }) => {
  const [symptoms, setSymptoms] = useState(['Febre Alta', 'Manchas vermelhas']);
  const allSymptoms = ['Febre Alta', 'Dor atrás dos olhos', 'Manchas vermelhas', 'Dor muscular', 'Náusea', 'Fadiga'];

  const toggleSymptom = (symptom: string) => {
    if (symptoms.includes(symptom)) {
        setSymptoms(symptoms.filter(s => s !== symptom));
    } else {
        setSymptoms([...symptoms, symptom]);
    }
  }

  return (
    <div className="relative flex h-[100dvh] w-full flex-col overflow-hidden mx-auto bg-background-light dark:bg-background-dark shadow-xl text-slate-900 dark:text-white">
      {/* Header */}
      <header className="shrink-0 z-20 bg-background-light/95 dark:bg-background-dark/95 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 pt-6">
        <div className="flex items-center p-4 justify-between h-16">
          <button onClick={goBack} className="flex size-10 items-center justify-center rounded-full hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors">
            <span className="material-symbols-outlined text-slate-900 dark:text-white">arrow_back_ios_new</span>
          </button>
          <h2 className="text-lg font-bold leading-tight tracking-tight text-center flex-1 truncate px-2">Novo Caso Suspeito</h2>
          <button onClick={goBack} className="flex items-center justify-end px-2">
            <p className="text-primary text-base font-bold">Cancelar</p>
          </button>
        </div>
        <div className="w-full h-1 bg-slate-200 dark:bg-slate-800">
          <div className="h-full w-2/3 bg-primary rounded-r-full"></div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto pb-24 no-scrollbar">
        {/* Clinical Data */}
        <div className="px-4 py-6">
          <div className="flex items-center gap-2 mb-4">
            <div className="bg-primary/20 p-2 rounded-lg text-primary">
              <span className="material-symbols-outlined text-xl">vital_signs</span>
            </div>
            <h3 className="text-lg font-bold">Dados Clínicos</h3>
          </div>
          <p className="text-sm text-slate-500 dark:text-slate-400 mb-3 px-1">Selecione os sintomas observados:</p>
          <div className="flex flex-wrap gap-2">
            {allSymptoms.map((symptom) => {
                const isActive = symptoms.includes(symptom);
                return (
                    <button
                        key={symptom}
                        onClick={() => toggleSymptom(symptom)}
                        className={`flex h-10 items-center justify-center gap-x-2 rounded-full pl-4 pr-4 transition-all active:scale-95 ${
                            isActive 
                            ? 'bg-primary shadow-lg shadow-primary/25 ring-2 ring-primary ring-offset-2 ring-offset-background-light dark:ring-offset-background-dark text-white' 
                            : 'bg-white dark:bg-surface-dark border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300'
                        }`}
                    >
                        <span className="text-sm font-bold">{symptom}</span>
                        {isActive && <span className="material-symbols-outlined text-lg">check</span>}
                    </button>
                )
            })}
          </div>
        </div>

        <hr className="border-slate-200 dark:border-slate-800 mx-4" />

        {/* Chronology */}
        <div className="px-4 py-6">
          <div className="flex items-center gap-2 mb-4">
            <div className="bg-primary/20 p-2 rounded-lg text-primary">
              <span className="material-symbols-outlined text-xl">calendar_month</span>
            </div>
            <h3 className="text-lg font-bold">Cronologia</h3>
          </div>
          <div className="flex flex-col gap-4">
            <label className="block">
              <span className="text-slate-600 dark:text-slate-400 text-sm font-medium mb-1 block">Início dos Sintomas</span>
              <div className="relative">
                <input
                  type="date"
                  className="form-input block w-full rounded-xl border-slate-300 dark:border-slate-700 bg-white dark:bg-surface-dark text-slate-900 dark:text-white focus:border-primary focus:ring-primary h-12 px-4 shadow-sm"
                  defaultValue="2023-10-27"
                />
              </div>
            </label>
          </div>
        </div>

        <hr className="border-slate-200 dark:border-slate-800 mx-4" />

        {/* Location */}
        <div className="px-4 py-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <div className="bg-primary/20 p-2 rounded-lg text-primary">
                <span className="material-symbols-outlined text-xl">location_on</span>
              </div>
              <h3 className="text-lg font-bold">Localização</h3>
            </div>
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400 border border-green-200 dark:border-green-800">
              <span className="material-symbols-outlined text-[14px]">lock</span>
              Privado
            </span>
          </div>

          <div className="relative w-full h-40 rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700 mb-4 bg-slate-100 dark:bg-slate-800 group">
             <div 
                className="absolute inset-0 bg-cover bg-center opacity-60 dark:opacity-40"
                style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuC812ttQuD6N7mbgO_tSXaeaPlJH4i7lIep-yf7k8rUlk2a4I5lpOOXDwp6kBOX6GKWv48DGSesIwFK1j5erSC2otITMvkR_3n6TG11t-T-lMS_0YSoodS1ZfrYGZ56ru2mq0VpSnu6kQmg1lnOxaTmJ09V7zqvJDAnc_4roCvNBi3vkoyLYGu2V0PO1z-4ZRGqqXzQNAu-9Us1flTz-UVRZo9Zf0N6YCyLt-W3fQfyVtFmhiVCddNZMJHf_smgVsTBwSMM6H0VXcWD')" }}
             ></div>
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="relative">
                <span className="material-symbols-outlined text-4xl text-primary drop-shadow-md animate-bounce">location_on</span>
                <div className="w-8 h-2 bg-black/20 rounded-[100%] absolute -bottom-1 left-1 blur-sm"></div>
              </div>
            </div>
            <div className="absolute bottom-2 right-2">
              <button className="bg-white dark:bg-surface-dark text-slate-900 dark:text-white p-2 rounded-lg shadow-lg border border-slate-200 dark:border-slate-700 flex items-center gap-2 text-xs font-bold active:scale-95 transition-transform">
                <span className="material-symbols-outlined text-primary text-base">my_location</span>
                GPS Atual
              </button>
            </div>
          </div>

          <div className="grid grid-cols-6 gap-4">
            <div className="col-span-6">
              <label className="block text-sm font-medium text-slate-600 dark:text-slate-400 mb-1">Rua</label>
              <input
                type="text"
                className="w-full rounded-xl border-slate-300 dark:border-slate-700 bg-white dark:bg-surface-dark text-slate-900 dark:text-white focus:border-primary focus:ring-primary h-12 shadow-sm"
                placeholder="Ex: Rua das Flores"
              />
            </div>
            <div className="col-span-2">
              <label className="block text-sm font-medium text-slate-600 dark:text-slate-400 mb-1">Número</label>
              <input
                type="text"
                className="w-full rounded-xl border-slate-300 dark:border-slate-700 bg-white dark:bg-surface-dark text-slate-900 dark:text-white focus:border-primary focus:ring-primary h-12 shadow-sm"
                placeholder="123"
              />
            </div>
            <div className="col-span-4">
              <label className="block text-sm font-medium text-slate-600 dark:text-slate-400 mb-1">Bairro</label>
              <input
                type="text"
                className="w-full rounded-xl border-slate-300 dark:border-slate-700 bg-white dark:bg-surface-dark text-slate-900 dark:text-white focus:border-primary focus:ring-primary h-12 shadow-sm"
                placeholder="Centro"
              />
            </div>
          </div>

          <div className="mt-4 flex items-start gap-2 p-3 bg-blue-50/50 dark:bg-blue-900/10 rounded-lg border border-blue-100 dark:border-blue-800">
            <span className="material-symbols-outlined text-primary text-sm mt-0.5">info</span>
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-snug">
              Os dados pessoais não serão exibidos no mapa público. Apenas a localização aproximada será utilizada para análise de calor.
            </p>
          </div>
        </div>
      </main>

      {/* FAB Area */}
      <div className="fixed bottom-24 left-0 right-0 px-4 max-w-md mx-auto z-10">
        <button onClick={() => navigate(Screen.MY_RECORDS)} className="w-full bg-primary hover:bg-blue-600 text-white font-bold py-4 px-6 rounded-2xl shadow-xl shadow-blue-500/20 active:scale-[0.98] transition-all flex items-center justify-center gap-3">
          <span className="material-symbols-outlined">send</span>
          Registrar Caso
        </button>
      </div>
    </div>
  );
};

export default NewCaseScreen;