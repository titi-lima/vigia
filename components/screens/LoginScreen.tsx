import React from 'react';
import { Screen, NavProps } from '../../types';

const LoginScreen: React.FC<NavProps> = ({ navigate }) => {
  return (
    <div className="relative flex h-full min-h-screen w-full flex-col overflow-x-hidden bg-background-light dark:bg-background-dark">
      {/* Header Image & Branding */}
      <div className="w-full">
        <div className="relative w-full h-[35vh] min-h-[240px] flex flex-col justify-end overflow-hidden rounded-b-[2rem]">
          <div
            className="absolute inset-0 bg-center bg-no-repeat bg-cover z-0 transition-transform hover:scale-105 duration-1000"
            style={{
              backgroundImage:
                'url("https://lh3.googleusercontent.com/aida-public/AB6AXuDWGEBbPwM7txQqk92bDpbwTm-rv9XJxmrvPMARiBI0UvvvWKyRhRrFBLXA-3KOBJgKRzxSVgddtfdgRNAZGyiuNCkGUHcM_LI1ysK2JHA7PXAj3VzQ-EQEf5i_XWbs4lUdL3wEWYGLqrLxHf1UlUjpodqDDsv7ncqSQh2bpdW-6TmFdfVXibV7rPY2xYgajOFRzTzhV2dnvlCLpx3jmNg4xDJ3fxmRfw_qrcxAw39MSmOW4GUSfeHbTzT6Dw-oq3Tn9yl1n7tdrVvY")',
              opacity: 0.6,
            }}
          ></div>
          <div className="absolute inset-0 bg-gradient-to-t from-background-dark to-transparent z-10"></div>
          <div className="relative z-20 px-6 pb-6 text-center animate-fade-in-up">
            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-primary/20 backdrop-blur-md mb-4 border border-primary/30 shadow-lg shadow-primary/20">
              <span className="material-symbols-outlined text-primary text-5xl">medical_services</span>
            </div>
            <p className="text-secondary text-sm font-semibold tracking-widest uppercase">Vigilância Dengue</p>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="px-6 pb-6 pt-2 flex flex-col items-center">
        <h1 className="text-slate-900 dark:text-white tracking-tight text-[32px] font-bold leading-tight text-center">
          Login do Agente
        </h1>
        <p className="text-secondary text-center text-sm mt-2 max-w-xs mx-auto">
          Acesse sua conta para iniciar o monitoramento de campo.
        </p>
      </div>

      {/* Form */}
      <div className="flex flex-col gap-5 px-6 py-2 flex-1 w-full max-w-md mx-auto">
        <label className="flex flex-col flex-1 gap-2">
          <p className="text-slate-900 dark:text-white text-base font-medium leading-normal">E-mail ou Usuário</p>
          <div className="flex w-full items-stretch rounded-xl border border-[#324d67] bg-surface-dark focus-within:border-primary focus-within:ring-1 focus-within:ring-primary overflow-hidden transition-all duration-200 shadow-sm">
            <div className="flex items-center justify-center pl-[15px] pr-2 text-secondary">
              <span className="material-symbols-outlined text-[20px]">person</span>
            </div>
            <input
              className="flex w-full min-w-0 flex-1 bg-transparent text-white focus:outline-0 focus:ring-0 border-none h-14 placeholder:text-secondary p-[15px] pl-1 text-base font-normal leading-normal"
              placeholder="Digite seu e-mail ou matrícula"
            />
          </div>
        </label>

        <label className="flex flex-col flex-1 gap-2">
          <div className="flex justify-between items-baseline">
            <p className="text-slate-900 dark:text-white text-base font-medium leading-normal">Senha</p>
          </div>
          <div className="flex w-full items-stretch rounded-xl border border-[#324d67] bg-surface-dark focus-within:border-primary focus-within:ring-1 focus-within:ring-primary overflow-hidden transition-all duration-200 shadow-sm">
            <div className="flex items-center justify-center pl-[15px] pr-2 text-secondary">
              <span className="material-symbols-outlined text-[20px]">lock</span>
            </div>
            <input
              type="password"
              className="flex w-full min-w-0 flex-1 bg-transparent text-white focus:outline-0 focus:ring-0 border-none h-14 placeholder:text-secondary p-[15px] pl-1 text-base font-normal leading-normal"
              placeholder="Digite sua senha"
            />
            <button className="flex items-center justify-center pr-[15px] pl-2 text-secondary hover:text-white transition-colors">
              <span className="material-symbols-outlined text-[24px]">visibility</span>
            </button>
          </div>
          <div className="flex justify-end pt-1">
            <a href="#" className="text-primary hover:text-blue-400 text-sm font-medium transition-colors">Esqueceu a senha?</a>
          </div>
        </label>

        <div className="mt-4 space-y-4">
          <button
            onClick={() => navigate(Screen.AGENT_MAP)}
            className="w-full h-14 rounded-xl bg-primary hover:bg-blue-600 active:bg-blue-700 text-white text-base font-bold leading-normal transition-all duration-200 shadow-lg shadow-primary/30 flex items-center justify-center gap-2"
          >
            <span>ENTRAR</span>
            <span className="material-symbols-outlined text-[20px]">login</span>
          </button>

           <div className="flex justify-center items-center gap-4 mt-6">
                <button
                    onClick={() => navigate(Screen.ANALYST_DASHBOARD)}
                    className="text-xs text-secondary hover:text-white border-b border-secondary/30 hover:border-white transition-colors pb-0.5"
                >
                    Sou Analista (Demo)
                </button>
           </div>
        </div>

         <div className="flex justify-center mt-2 pb-8">
            <button className="flex items-center justify-center h-12 w-12 rounded-full bg-surface-dark border border-[#324d67] text-primary hover:bg-[#233546] hover:scale-110 transition-all">
            <span className="material-symbols-outlined text-[28px]">fingerprint</span>
            </button>
        </div>

      </div>
    </div>
  );
};

export default LoginScreen;
