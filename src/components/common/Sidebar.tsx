import React from 'react';
import { useApp } from '../../context/AppContext';
import {
  LayoutDashboard,
  Calendar,
  PlusCircle,
  Users,
  FileText,
  Activity,
  Pill,
  Bot,
  MessageSquare,
  Bell,
  Clock,
  HeartPulse,
  UserCheck,
  BarChart3,
  CheckSquare,
  Shield,
  ShieldAlert,
  FileSpreadsheet,
  Database,
  Lock,
  History,
  Settings,
  ChevronLeft,
  ChevronRight,
  Stethoscope,
  Sparkles,
  Layers,
  Building2,
  FolderOpen,
  Receipt,
  MessageSquareHeart
} from 'lucide-react';

interface NavItem {
  id: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  badge?: number;
  highlight?: boolean;
  isAi?: boolean;
}

interface SidebarProps {
  currentTab: string;
  onNavigate: (tab: string) => void;
  isCollapsed: boolean;
  setIsCollapsed: (collapsed: boolean) => void;
  isMobileOpen: boolean;
  setIsMobileOpen: (open: boolean) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  currentTab,
  onNavigate,
  isCollapsed,
  setIsCollapsed,
  isMobileOpen,
  setIsMobileOpen
}) => {
  const { currentUser, appointments, labReports, tasks, messages, supportTickets } = useApp();
  const role = currentUser?.role || 'patient';

  const matchesActor = (id?: string, name?: string) =>
    Boolean(
      currentUser &&
        (id === currentUser.id ||
          (name && currentUser.name && name.trim().toLowerCase() === currentUser.name.trim().toLowerCase()))
    );

  // Role- and user-scoped badge calculations
  const pendingAppointmentsCount =
    role === 'patient'
      ? appointments.filter(a => matchesActor(a.patientId, a.patientName) && a.status === 'Scheduled').length
      : role === 'doctor'
      ? appointments.filter(
          a =>
            (a.doctorId === currentUser?.id ||
              (a.doctorName && currentUser?.name && a.doctorName.toLowerCase().includes(currentUser.name.toLowerCase()))) &&
            a.status === 'Scheduled'
        ).length
      : appointments.filter(a => a.status === 'Scheduled').length;

  const reviewReportsCount =
    role === 'patient'
      ? labReports.filter(
          r =>
            matchesActor(r.patientId, r.patientName) &&
            !r.reviewed &&
            (r.resultStatus === 'Review Required' || r.resultStatus === 'Pending' || r.resultStatus === 'Critical')
        ).length
      : labReports.filter(
          r => !r.reviewed && (r.resultStatus === 'Review Required' || r.resultStatus === 'Pending' || r.resultStatus === 'Critical')
        ).length;

  const pendingTasksCount = tasks.filter(t => t.status === 'Pending').length;
  const unreadMessagesCount = messages.filter(m => !m.isRead && matchesActor(m.recipientId, m.recipientName)).length;
  const openTicketsCount = supportTickets.filter(t => t.status !== 'Resolved').length;

  const patientNavItems: NavItem[] = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'emergency', label: 'Emergency Help', icon: ShieldAlert, highlight: true },
    { id: 'appointments', label: 'My Appointments', icon: Calendar, badge: pendingAppointmentsCount > 0 ? pendingAppointmentsCount : undefined },
    { id: 'book-appointment', label: 'Book Appointment', icon: PlusCircle },
    { id: 'doctors', label: 'My Doctors', icon: Stethoscope },
    { id: 'records', label: 'Medical Records', icon: FolderOpen },
    { id: 'lab-reports', label: 'Lab Reports', icon: Activity, badge: reviewReportsCount > 0 ? reviewReportsCount : undefined },
    { id: 'prescriptions', label: 'Prescriptions', icon: Pill },
    { id: 'ai-assistant', label: 'AI Health Assistant', icon: Bot, isAi: true },
    { id: 'messages', label: 'Messages', icon: MessageSquare, badge: unreadMessagesCount > 0 ? unreadMessagesCount : undefined },
    { id: 'reminders', label: 'Reminders', icon: Clock },
    { id: 'health-overview', label: 'Health Overview', icon: HeartPulse },
    { id: 'profile', label: 'Profile', icon: UserCheck },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  const doctorNavItems: NavItem[] = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'patients', label: 'Patients', icon: Users },
    { id: 'appointments', label: 'Appointments', icon: Calendar, badge: pendingAppointmentsCount > 0 ? pendingAppointmentsCount : undefined },
    { id: 'prescriptions', label: 'Prescriptions', icon: Pill },
    { id: 'lab-reports', label: 'Lab Reports', icon: Activity, badge: reviewReportsCount > 0 ? reviewReportsCount : undefined },
    { id: 'records', label: 'Medical Records', icon: FolderOpen },
    { id: 'messages', label: 'Messages', icon: MessageSquare, badge: unreadMessagesCount > 0 ? unreadMessagesCount : undefined },
    { id: 'ai-copilot', label: 'AI Copilot', icon: Sparkles, isAi: true },
    { id: 'tasks', label: 'Tasks', icon: CheckSquare, badge: pendingTasksCount > 0 ? pendingTasksCount : undefined },
    { id: 'reminders', label: 'Reminders', icon: Clock },
    { id: 'analytics', label: 'Analytics', icon: BarChart3 },
    { id: 'profile', label: 'Profile', icon: UserCheck },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  const adminNavItems: NavItem[] = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'users', label: 'User Management', icon: Users },
    { id: 'doctors', label: 'Doctors', icon: Stethoscope },
    { id: 'patients', label: 'Patients', icon: UserCheck },
    { id: 'appointments', label: 'Appointments', icon: Calendar, badge: pendingAppointmentsCount > 0 ? pendingAppointmentsCount : undefined },
    { id: 'billing', label: 'Billing & Invoices', icon: Receipt },
    { id: 'documents', label: 'Documents', icon: FolderOpen },
    { id: 'lab-reports', label: 'Lab Reports', icon: Activity },
    { id: 'prescriptions', label: 'Prescriptions', icon: Pill },
    { id: 'departments', label: 'Departments', icon: Building2 },
    { id: 'messages', label: 'Messages', icon: MessageSquare, badge: unreadMessagesCount > 0 ? unreadMessagesCount : undefined },
    { id: 'support', label: 'Support & Feedback', icon: MessageSquareHeart, badge: openTicketsCount > 0 ? openTicketsCount : undefined },
    { id: 'knowledge-base', label: 'AI Knowledge Base', icon: Database, isAi: true },
    { id: 'analytics', label: 'Analytics', icon: BarChart3 },
    { id: 'permissions', label: 'Roles & Permissions', icon: Lock },
    { id: 'audit-logs', label: 'Audit Logs', icon: History },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  const navItems = role === 'doctor' ? doctorNavItems : role === 'admin' ? adminNavItems : patientNavItems;

  const handleItemClick = (id: string) => {
    onNavigate(id);
    setIsMobileOpen(false);
  };

  return (
    <>
      {/* Mobile Backdrop */}
      {isMobileOpen && (
        <div
          onClick={() => setIsMobileOpen(false)}
          className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs z-40 lg:hidden"
        />
      )}

      {/* Sidebar Container */}
      <aside
        className={`fixed lg:sticky top-0 lg:top-[57px] left-0 h-screen lg:h-[calc(100vh-57px)] bg-white border-r border-slate-200/80 z-40 transition-all duration-300 flex flex-col justify-between ${
          isMobileOpen ? 'translate-x-0 w-64' : '-translate-x-full lg:translate-x-0'
        } ${isCollapsed ? 'lg:w-20' : 'lg:w-64'}`}
      >
        {/* Navigation List */}
        <div className="flex-1 overflow-y-auto py-4 px-3 space-y-1">
          
          {/* Workspace Tag / Switch Info */}
          {!isCollapsed && (
            <div className="px-3 mb-3 pb-2 border-b border-slate-100 flex items-center justify-between">
              <span className="text-[10px] font-bold tracking-wider uppercase text-slate-400">
                {role} Navigation
              </span>
              <span className="flex items-center gap-1 text-[10px] text-teal-700 bg-teal-50 px-1.5 py-0.5 rounded font-medium border border-teal-200/60">
                <Sparkles className="w-2.5 h-2.5 text-teal-600" />
                Active
              </span>
            </div>
          )}

          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentTab === item.id;

            return (
              <button
                key={item.id}
                onClick={() => handleItemClick(item.id)}
                title={isCollapsed ? item.label : undefined}
                className={`w-full flex items-center gap-3 px-3 py-2 rounded-xl text-xs font-medium transition-all group relative ${
                  isActive
                    ? 'bg-teal-600 text-white shadow-sm shadow-teal-600/30'
                    : item.highlight
                    ? 'bg-teal-50 text-teal-800 hover:bg-teal-100 border border-teal-200/70'
                    : item.isAi
                    ? 'text-slate-700 hover:bg-teal-50/60 hover:text-teal-900'
                    : 'text-slate-600 hover:bg-slate-100/80 hover:text-slate-900'
                }`}
              >
                <div className={`flex items-center justify-center ${isActive ? 'text-white' : item.isAi ? 'text-teal-600' : 'text-slate-500 group-hover:text-slate-700'}`}>
                  <Icon className="w-4 h-4 flex-shrink-0" />
                </div>

                {!isCollapsed && (
                  <div className="flex-1 text-left flex items-center justify-between min-w-0">
                    <span className="truncate">{item.label}</span>
                    <div className="flex items-center gap-1.5">
                      {item.isAi && (
                        <span className={`text-[9px] px-1.5 py-0.2 rounded font-semibold uppercase tracking-wider ${
                          isActive ? 'bg-white/20 text-white' : 'bg-teal-100 text-teal-800'
                        }`}>
                          AI
                        </span>
                      )}
                      {item.badge !== undefined && item.badge > 0 && (
                        <span className={`px-1.5 py-0.5 text-[10px] font-bold rounded-full ${
                          isActive ? 'bg-white text-teal-700' : 'bg-rose-100 text-rose-700'
                        }`}>
                          {item.badge}
                        </span>
                      )}
                    </div>
                  </div>
                )}

                {/* Tooltip on collapsed state */}
                {isCollapsed && (
                  <div className="hidden lg:group-hover:flex absolute left-full ml-3 px-2.5 py-1 bg-slate-900 text-white text-xs font-medium rounded-md shadow-lg whitespace-nowrap z-50 items-center gap-1.5 animate-in fade-in">
                    <span>{item.label}</span>
                    {item.isAi && <span className="text-[10px] text-teal-300 font-bold">AI</span>}
                  </div>
                )}
              </button>
            );
          })}
        </div>

        {/* Sidebar Footer: AI Engine Status & Collapse Toggle */}
        <div className="p-3 border-t border-slate-100 bg-slate-50/50 space-y-2">
          {!isCollapsed && (
            <div className="p-2.5 rounded-xl bg-gradient-to-r from-teal-50 to-emerald-50 border border-teal-200/50 text-[11px] text-slate-700">
              <div className="flex items-center gap-2 font-semibold text-teal-900">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                </span>
                <span>Clinical Multimodal AI</span>
              </div>
              <p className="text-[10px] text-slate-600 mt-1">RAG Knowledge Base & OCR Active</p>
            </div>
          )}

          <div className="flex items-center justify-between">
            <button
              onClick={() => setIsCollapsed(!isCollapsed)}
              className="hidden lg:flex w-full items-center justify-center p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-lg transition-colors text-xs font-medium gap-2"
              title={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            >
              {isCollapsed ? (
                <ChevronRight className="w-4 h-4" />
              ) : (
                <>
                  <ChevronLeft className="w-4 h-4" />
                  <span>Collapse Sidebar</span>
                </>
              )}
            </button>
          </div>
        </div>
      </aside>
    </>
  );
};
