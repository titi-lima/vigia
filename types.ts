export enum Screen {
  LOGIN = 'LOGIN',
  AGENT_MAP = 'AGENT_MAP',
  MY_RECORDS = 'MY_RECORDS',
  NEW_FOCUS = 'NEW_FOCUS',
  NEW_CASE = 'NEW_CASE',
  ANALYST_DASHBOARD = 'ANALYST_DASHBOARD',
  EXPORT_REPORT = 'EXPORT_REPORT',
}

export interface NavProps {
  navigate: (screen: Screen) => void;
  goBack?: () => void;
}

export interface StatCardProps {
  title: string;
  value: string;
  trend: string;
  trendUp: boolean;
  icon: string;
  iconColor: string;
  iconBg: string;
}
