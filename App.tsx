import React, { useState, useCallback } from 'react';
import { Screen } from './types';
import LoginScreen from './components/screens/LoginScreen';
import AgentMapScreen from './components/screens/AgentMapScreen';
import MyRecordsScreen from './components/screens/MyRecordsScreen';
import NewFocusScreen from './components/screens/NewFocusScreen';
import NewCaseScreen from './components/screens/NewCaseScreen';
import AnalystDashboardScreen from './components/screens/AnalystDashboardScreen';
import ExportReportScreen from './components/screens/ExportReportScreen';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>(Screen.LOGIN);
  const [history, setHistory] = useState<Screen[]>([Screen.LOGIN]);

  const navigate = useCallback((screen: Screen) => {
    setHistory((prev) => [...prev, screen]);
    setCurrentScreen(screen);
  }, []);

  const goBack = useCallback(() => {
    if (history.length > 1) {
      const newHistory = [...history];
      newHistory.pop(); // Remove current
      const previousScreen = newHistory[newHistory.length - 1];
      setHistory(newHistory);
      setCurrentScreen(previousScreen);
    } else {
      // Default fallback
      setCurrentScreen(Screen.LOGIN);
    }
  }, [history]);

  const renderScreen = () => {
    switch (currentScreen) {
      case Screen.LOGIN:
        return <LoginScreen navigate={navigate} />;
      case Screen.AGENT_MAP:
        return <AgentMapScreen navigate={navigate} />;
      case Screen.MY_RECORDS:
        return <MyRecordsScreen navigate={navigate} />;
      case Screen.NEW_FOCUS:
        return <NewFocusScreen navigate={navigate} goBack={goBack} />;
      case Screen.NEW_CASE:
        return <NewCaseScreen navigate={navigate} goBack={goBack} />;
      case Screen.ANALYST_DASHBOARD:
        return <AnalystDashboardScreen navigate={navigate} />;
      case Screen.EXPORT_REPORT:
        return <ExportReportScreen navigate={navigate} goBack={goBack} />;
      default:
        return <LoginScreen navigate={navigate} />;
    }
  };

  return (
    <div className="relative w-full h-full min-h-screen bg-background-light dark:bg-background-dark text-slate-900 dark:text-white font-display selection:bg-primary selection:text-white">
      {renderScreen()}
    </div>
  );
}