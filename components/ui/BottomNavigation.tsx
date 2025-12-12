import React from 'react';
import { Screen } from '../../types';

interface BottomNavigationProps {
  currentScreen: Screen;
  navigate: (screen: Screen) => void;
}

export const BottomNavigation: React.FC<BottomNavigationProps> = ({ currentScreen, navigate }) => {
  const navItems = [
    { label: 'Mapa', icon: 'map', screen: Screen.AGENT_MAP },
    { label: 'Registros', icon: 'assignment', screen: Screen.MY_RECORDS },
    { label: 'Painel', icon: 'dashboard', screen: Screen.ANALYST_DASHBOARD },
    { label: 'Sair', icon: 'logout', screen: Screen.LOGIN },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-[#192633] border-t border-[#233648] pb-8 pt-3 px-6 shadow-[0_-4px_20px_rgba(0,0,0,0.2)]">
      <div className="flex items-center justify-between max-w-lg mx-auto">
        {navItems.map((item) => {
          const isActive = item.screen === currentScreen;
          // For Analyst Dashboard, we might map multiple screens to "Painel" if needed, 
          // but strictly sticking to 1-to-1 for now.
          return (
            <button
              key={item.label}
              onClick={() => navigate(item.screen)}
              className={`flex flex-col items-center gap-1 min-w-[64px] transition-colors active:scale-95 ${
                isActive ? 'text-primary' : 'text-[#92adc9] hover:text-white'
              }`}
            >
              <span className={`material-symbols-outlined text-[26px] ${isActive ? 'filled' : ''}`}>
                {item.icon}
              </span>
              <span className={`text-[10px] font-bold tracking-wide ${isActive ? 'text-primary' : 'text-[#92adc9]'}`}>
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};