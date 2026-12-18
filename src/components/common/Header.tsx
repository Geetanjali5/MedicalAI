import React, { useState, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import { UserRole } from '../../types';
import {
  Search,
  Bell,
  HelpCircle,
  LogOut,
  User,
  Settings,
  Shield,
  Activity,
  CheckCircle,
  AlertCircle,
  FileText,
  Calendar,
  Layers,
  Sparkles,
  ShieldAlert,
  ChevronDown
} from 'lucide-react';

interface HeaderProps {
  currentTab: string;
  onNavigate: (tab: string) => void;
  onOpenGlobalSearch?: () => void;
}

export const Header: React.FC<HeaderProps> = ({ currentTab, onNavigate }) => {
  const { currentUser, notifications, markNotificationRead, markAllNotificationsRead, logout, appointments, labReports, users } = useApp();
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [showSearchModal, setShowSearchModal] = useState(false);
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const unreadNotifications = notifications.filter(n => !n.isRead && (!n.targetRole || n.targetRole === currentUser?.role));

  // Global search filtering
  const filteredPatients = users.filter(u => u.role === 'patient' && u.name.toLowerCase().includes(searchQuery.toLowerCase()));
  const filteredDoctors = users.filter(u => u.role === 'doctor' && (u.name.toLowerCase().includes(searchQuery.toLowerCase()) || u.specialization?.toLowerCase().includes(searchQuery.toLowerCase())));
  const filteredAppointments = appointments.filter(a => a.patientName.toLowerCase().includes(searchQuery.toLowerCase()) || a.doctorName.toLowerCase().includes(searchQuery.toLowerCase()) || a.department.toLowerCase().includes(searchQuery.toLowerCase()));
  const filteredReports = labReports.filter(r => r.testName.toLowerCase().includes(searchQuery.toLowerCase()) || r.patientName.toLowerCase().includes(searchQuery.toLowerCase()));

  const handleSelectSearchResult = (type: string, id: string) => {
    setShowSearchModal(false);
    setSearchQuery('');
    if (currentUser?.role === 'doctor') {
      if (type === 'patient') onNavigate('patients');
      else if (type === 'appointment') onNavigate('appointments');
      else if (type === 'report') onNavigate('lab-reports');
    } else if (currentUser?.role === 'patient') {
      if (type === 'appointment') onNavigate('appointments');
      else if (type === 'report') onNavigate('lab-reports');
    } else if (currentUser?.role === 'admin') {
      if (type === 'patient') onNavigate('patients');
      else if (type === 'doctor') onNavigate('doctors');
      else if (type === 'appointment') onNavigate('appointments');
    }
  };

  return (
    <>
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur border-b border-slate-200/80 px-4 sm:px-6 py-2.5 transition-all shadow-soft-sm">
        <div className="flex items-center justify-between gap-4">
          
          {/* Left: Brand Logo & Workspace Tag */}
          <div className="flex items-center gap-3">
            <button 
              onClick={() => onNavigate('dashboard')}
              className="flex items-center gap-2.5 text-left group focus:outline-none"
            >
              <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-teal-600 to-emerald-500 flex items-center justify-center text-white shadow-sm shadow-teal-500/20 group-hover:scale-105 transition-transform">
                <Activity className="w-5 h-5" />
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <span className="font-bold text-slate-900 tracking-tight text-base leading-none">MedicalAI</span>
                  <span className="px-1.5 py-0.5 text-[10px] font-semibold bg-teal-50 text-teal-700 rounded border border-teal-200/60 uppercase tracking-wider">
                    {currentUser?.role || 'Portal'}
                  </span>
                </div>
                <span className="text-[11px] text-slate-600 hidden sm:inline-block font-medium">Clinical Workspace</span>
              </div>
            </button>
          </div>

          {/* Center: Global Search Trigger */}
          <div className="flex-1 max-w-md hidden md:block">
            <button
              onClick={() => setShowSearchModal(true)}
              className="w-full flex items-center justify-between px-3.5 py-1.5 bg-slate-100/90 hover:bg-slate-100 text-slate-500 rounded-lg text-xs border border-slate-200/70 transition-colors shadow-inner"
            >
              <span className="flex items-center gap-2">
                <Search className="w-3.5 h-3.5 text-slate-400" />
                <span>Search patients, appointments, lab reports, clinical notes...</span>
              </span>
              <kbd className="hidden lg:inline-flex items-center gap-0.5 font-mono text-[10px] font-medium bg-white px-1.5 py-0.5 rounded border border-slate-200 text-slate-400">
                ⌘K
              </kbd>
            </button>
          </div>

          {/* Right: Quick Role Switcher Pill + Notifications + Help + Profile */}
          <div className="flex items-center gap-2 sm:gap-3">
            
            {/* Real-time Digital Clock */}
            <div className="hidden xl:flex flex-col text-right pr-2 border-r border-slate-200">
              <span className="text-xs font-semibold text-slate-700">
                {currentTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
              </span>
              <span className="text-[10px] text-slate-600 font-medium">
                {currentTime.toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' })}
              </span>
            </div>

            {/* Emergency Assistance Action for Patients */}
            {currentUser?.role === 'patient' && (
              <button
                onClick={() => onNavigate('emergency')}
                className="flex items-center gap-1.5 px-2.5 py-1 text-xs font-bold bg-rose-50 hover:bg-rose-100 text-rose-700 rounded-lg border border-rose-200 transition-all shadow-xs animate-pulse hover:animate-none"
                title="Emergency Services, Nearby Hospitals & Medical ID"
              >
                <ShieldAlert className="w-3.5 h-3.5 text-rose-600" />
                <span className="hidden sm:inline">Emergency Help</span>
                <span className="sm:hidden">SOS</span>
              </button>
            )}

            {/* Notifications Dropdown */}
            <div className="relative">
              <button
                onClick={() => setShowNotifications(!showNotifications)}
                className="relative p-2 text-slate-500 hover:text-slate-800 hover:bg-slate-100 rounded-lg transition-colors"
                title="Notifications"
              >
                <Bell className="w-4 h-4" />
                {unreadNotifications.length > 0 && (
                  <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-rose-500 rounded-full ring-2 ring-white animate-pulse" />
                )}
              </button>

              {showNotifications && (
                <div 
                  className="absolute right-0 mt-2 w-80 sm:w-96 bg-white rounded-xl shadow-soft-lg border border-slate-200 py-2 z-50"
                  onMouseLeave={() => setShowNotifications(false)}
                >
                  <div className="flex items-center justify-between px-4 py-2 border-b border-slate-100">
                    <div className="flex items-center gap-2">
                      <span className="font-semibold text-xs text-slate-800">Notifications</span>
                      {unreadNotifications.length > 0 && (
                        <span className="px-1.5 py-0.5 text-[10px] font-bold bg-rose-50 text-rose-600 rounded-full">
                          {unreadNotifications.length} new
                        </span>
                      )}
                    </div>
                    <button
                      onClick={() => markAllNotificationsRead()}
                      className="text-[11px] text-teal-600 hover:text-teal-700 font-medium"
                    >
                      Mark all as read
                    </button>
                  </div>

                  <div className="max-h-72 overflow-y-auto divide-y divide-slate-100">
                    {notifications.length === 0 ? (
                      <div className="p-4 text-center text-xs text-slate-400">
                        No notifications yet.
                      </div>
                    ) : (
                      notifications.slice(0, 6).map((notif) => (
                        <div
                          key={notif.id}
                          onClick={() => markNotificationRead(notif.id)}
                          className={`p-3 text-left hover:bg-slate-50 transition-colors cursor-pointer flex gap-3 ${!notif.isRead ? 'bg-teal-50/30' : ''}`}
                        >
                          <div className="mt-0.5">
                            {notif.type === 'alert' || notif.type === 'warning' ? (
                              <AlertCircle className="w-4 h-4 text-amber-500" />
                            ) : notif.type === 'success' ? (
                              <CheckCircle className="w-4 h-4 text-emerald-500" />
                            ) : (
                              <Activity className="w-4 h-4 text-teal-500" />
                            )}
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="text-xs font-semibold text-slate-800">{notif.title}</p>
                            <p className="text-[11px] text-slate-500 mt-0.5 line-clamp-2">{notif.message}</p>
                            <span className="text-[10px] text-slate-400 mt-1 inline-block">{notif.timestamp}</span>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                  
                  <div className="p-2 border-t border-slate-100 text-center">
                    <button
                      onClick={() => { setShowNotifications(false); onNavigate('notifications'); }}
                      className="text-xs font-medium text-teal-600 hover:text-teal-700"
                    >
                      View all notification history →
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Profile Avatar & Menu */}
            <div className="relative">
              <button
                onClick={() => setShowProfileMenu(!showProfileMenu)}
                className="flex items-center gap-2 p-1 hover:bg-slate-100 rounded-lg transition-colors focus:outline-none"
              >
                <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-slate-700 to-slate-900 text-white flex items-center justify-center font-semibold text-xs border border-slate-200">
                  {currentUser?.name.split(' ').map(n => n[0]).join('').substring(0, 2) || 'U'}
                </div>
                <div className="hidden lg:block text-left">
                  <p className="text-xs font-semibold text-slate-800 leading-tight">{currentUser?.name}</p>
                  <p className="text-[10px] text-slate-500 capitalize">{currentUser?.role}</p>
                </div>
              </button>

              {showProfileMenu && (
                <div 
                  className="absolute right-0 mt-2 w-52 bg-white rounded-xl shadow-soft-lg border border-slate-200 py-1.5 z-50"
                  onMouseLeave={() => setShowProfileMenu(false)}
                >
                  <div className="px-3.5 py-2 border-b border-slate-100">
                    <p className="text-xs font-bold text-slate-900">{currentUser?.name}</p>
                    <p className="text-[11px] text-slate-500 truncate">{currentUser?.email}</p>
                  </div>

                  <button
                    onClick={() => { onNavigate('profile'); setShowProfileMenu(false); }}
                    className="w-full text-left px-3.5 py-2 text-xs text-slate-700 hover:bg-slate-50 flex items-center gap-2.5"
                  >
                    <User className="w-3.5 h-3.5 text-slate-400" />
                    <span>My Profile</span>
                  </button>

                  <button
                    onClick={() => { onNavigate('settings'); setShowProfileMenu(false); }}
                    className="w-full text-left px-3.5 py-2 text-xs text-slate-700 hover:bg-slate-50 flex items-center gap-2.5"
                  >
                    <Settings className="w-3.5 h-3.5 text-slate-400" />
                    <span>Account Settings</span>
                  </button>

                  <div className="my-1 border-t border-slate-100" />

                  <button
                    onClick={() => { logout(); setShowProfileMenu(false); onNavigate('login'); }}
                    className="w-full text-left px-3.5 py-2 text-xs text-rose-600 hover:bg-rose-50 flex items-center gap-2.5 font-medium"
                  >
                    <LogOut className="w-3.5 h-3.5 text-rose-500" />
                    <span>Log Out</span>
                  </button>
                </div>
              )}
            </div>

          </div>
        </div>
      </header>

      {/* Global Search Modal Overlay */}
      {showSearchModal && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-50 flex items-start justify-center pt-20 px-4 animate-in fade-in duration-150">
          <div className="w-full max-w-2xl bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden">
            <div className="p-4 border-b border-slate-200 flex items-center gap-3">
              <Search className="w-5 h-5 text-teal-600" />
              <input
                type="text"
                autoFocus
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search patients, doctors, appointments, medical records, ICD codes..."
                className="w-full text-sm bg-transparent border-none focus:outline-none text-slate-800 placeholder:text-slate-400"
              />
              <button
                onClick={() => setShowSearchModal(false)}
                className="px-2 py-1 text-xs text-slate-400 hover:text-slate-600 bg-slate-100 rounded"
              >
                ESC
              </button>
            </div>

            <div className="max-h-96 overflow-y-auto p-3 space-y-4">
              {searchQuery.trim() === '' ? (
                <div className="p-6 text-center text-xs text-slate-400 space-y-2">
                  <p className="font-medium text-slate-500">Quick suggestions</p>
                  <div className="flex flex-wrap gap-2 justify-center">
                    <button onClick={() => setSearchQuery('Rahul Sharma')} className="px-2.5 py-1 bg-slate-100 hover:bg-slate-200 rounded-full text-slate-700">Patient: Rahul Sharma</button>
                    <button onClick={() => setSearchQuery('Dr. Sarah Wilson')} className="px-2.5 py-1 bg-slate-100 hover:bg-slate-200 rounded-full text-slate-700">Doctor: Dr. Sarah Wilson</button>
                    <button onClick={() => setSearchQuery('Lipid Panel')} className="px-2.5 py-1 bg-slate-100 hover:bg-slate-200 rounded-full text-slate-700">Test: Lipid Panel</button>
                    <button onClick={() => setSearchQuery('Cardiology')} className="px-2.5 py-1 bg-slate-100 hover:bg-slate-200 rounded-full text-slate-700">Dept: Cardiology</button>
                  </div>
                </div>
              ) : (
                <>
                  {filteredPatients.length > 0 && (
                    <div>
                      <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider px-2">Patients</span>
                      <div className="mt-1 space-y-1">
                        {filteredPatients.map(p => (
                          <div
                            key={p.id}
                            onClick={() => handleSelectSearchResult('patient', p.id)}
                            className="p-2.5 rounded-lg hover:bg-slate-50 cursor-pointer flex items-center justify-between text-xs"
                          >
                            <div className="flex items-center gap-2.5">
                              <User className="w-4 h-4 text-teal-600" />
                              <div>
                                <p className="font-semibold text-slate-800">{p.name}</p>
                                <p className="text-[11px] text-slate-500">ID: {p.id} • {p.phone}</p>
                              </div>
                            </div>
                            <span className="text-[11px] text-teal-600 font-medium">View Patient →</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {filteredAppointments.length > 0 && (
                    <div>
                      <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider px-2">Appointments</span>
                      <div className="mt-1 space-y-1">
                        {filteredAppointments.map(a => (
                          <div
                            key={a.id}
                            onClick={() => handleSelectSearchResult('appointment', a.id)}
                            className="p-2.5 rounded-lg hover:bg-slate-50 cursor-pointer flex items-center justify-between text-xs"
                          >
                            <div className="flex items-center gap-2.5">
                              <Calendar className="w-4 h-4 text-blue-600" />
                              <div>
                                <p className="font-semibold text-slate-800">{a.patientName} with {a.doctorName}</p>
                                <p className="text-[11px] text-slate-500">{a.date} at {a.time} • {a.department}</p>
                              </div>
                            </div>
                            <span className="text-[11px] text-blue-600 font-medium">View Appointment →</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {filteredReports.length > 0 && (
                    <div>
                      <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider px-2">Lab Reports</span>
                      <div className="mt-1 space-y-1">
                        {filteredReports.map(r => (
                          <div
                            key={r.id}
                            onClick={() => handleSelectSearchResult('report', r.id)}
                            className="p-2.5 rounded-lg hover:bg-slate-50 cursor-pointer flex items-center justify-between text-xs"
                          >
                            <div className="flex items-center gap-2.5">
                              <FileText className="w-4 h-4 text-purple-600" />
                              <div>
                                <p className="font-semibold text-slate-800">{r.testName}</p>
                                <p className="text-[11px] text-slate-500">Patient: {r.patientName} • {r.date}</p>
                              </div>
                            </div>
                            <span className="text-[11px] text-purple-600 font-medium">Open Report →</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
};
