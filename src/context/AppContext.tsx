import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import {
  User,
  UserRole,
  Appointment,
  Prescription,
  LabReport,
  MedicalRecord,
  Message,
  MedicationReminder,
  ClinicalTask,
  AuditLog,
  KnowledgeDocument,
  SystemNotification,
  SystemAlert,
  Invoice,
  SupportTicket
} from '../types';
import {
  INITIAL_USERS,
  INITIAL_APPOINTMENTS,
  INITIAL_PRESCRIPTIONS,
  INITIAL_LAB_REPORTS,
  INITIAL_MEDICAL_RECORDS,
  INITIAL_MESSAGES,
  INITIAL_REMINDERS,
  INITIAL_TASKS,
  INITIAL_KNOWLEDGE_DOCS,
  INITIAL_AUDIT_LOGS,
  INITIAL_ALERTS,
  INITIAL_NOTIFICATIONS,
  INITIAL_INVOICES,
  INITIAL_SUPPORT_TICKETS
} from '../data/initialData';
import { API_BASE } from '../config/api';

const STORAGE_KEY = 'medical_ai_platform_db_v1';
const CURRENT_USER_KEY = 'medical_ai_current_user_v1';

const EMAIL_ALIASES: Record<string, string> = {
  'sarah.wilson@medicalai.com': 'dr.wilson@medicalai.com',
  'dr.wilson@medicalai.com': 'sarah.wilson@medicalai.com',
  'michael.chen@medicalai.com': 'dr.chen@medicalai.com',
  'dr.chen@medicalai.com': 'michael.chen@medicalai.com',
  'emily.carter@medicalai.com': 'dr.carter@medicalai.com',
  'dr.carter@medicalai.com': 'emily.carter@medicalai.com',
  'rajesh.rao@medicalai.com': 'dr.rao@medicalai.com',
  'dr.rao@medicalai.com': 'rajesh.rao@medicalai.com',
};

const mapBackendUser = (u: any): User => ({
  id: u.id,
  name: u.name,
  email: u.email,
  role: u.role,
  phone: u.phone || undefined,
  status: u.status || 'active',
  registrationDate: u.registration_date || new Date().toISOString().substring(0, 10),
  lastActive: 'Just now',
  licenseNumber: u.license_number || undefined,
  specialization: u.specialization || undefined,
  hospital: u.hospital || undefined,
  experienceYears: u.experience_years ?? undefined,
  consultationFee: typeof u.consultation_fee === 'string'
    ? parseInt(u.consultation_fee.replace(/[^\d]/g, ''), 10) || 1200
    : u.consultation_fee,
  dob: u.dob || undefined,
  gender: u.gender || undefined,
  emergencyContact: u.emergency_contact || undefined,
});

interface AppContextType {
  currentUser: User | null;
  users: User[];
  appointments: Appointment[];
  prescriptions: Prescription[];
  labReports: LabReport[];
  medicalRecords: MedicalRecord[];
  messages: Message[];
  reminders: MedicationReminder[];
  tasks: ClinicalTask[];
  knowledgeDocs: KnowledgeDocument[];
  auditLogs: AuditLog[];
  alerts: SystemAlert[];
  notifications: SystemNotification[];
  invoices: Invoice[];
  supportTickets: SupportTicket[];
  
  // Auth methods
  login: (email: string, password?: string, role?: UserRole) => boolean;
  authenticate: (email: string, password?: string, role?: UserRole) => Promise<User | null>;
  register: (userData: Partial<User>) => User;
  logout: () => void;
  switchRole: (role: UserRole) => void;
  setCurrentUser: (user: User | null) => void;

  // Appointment methods
  bookAppointment: (data: Omit<Appointment, 'id'>) => Appointment;
  rescheduleAppointment: (id: string, date: string, time: string) => void;
  cancelAppointment: (id: string) => void;
  updateAppointmentStatus: (id: string, status: Appointment['status'], notes?: string) => void;

  // Records & Reports
  uploadMedicalRecord: (data: Omit<MedicalRecord, 'id' | 'uploadDate'>) => MedicalRecord;
  uploadLabReport: (data: Omit<LabReport, 'id' | 'date'>) => LabReport;
  markLabReportReviewed: (reportId: string, notes?: string) => void;
  deleteMedicalRecord: (id: string) => void;

  // Prescriptions
  createPrescription: (data: Omit<Prescription, 'id' | 'date'>) => Prescription;
  updatePrescriptionStatus: (id: string, status: Prescription['status']) => void;

  // Messages
  sendMessage: (recipientId: string, content: string, attachment?: Message['attachment']) => Message;
  markThreadRead: (contactId: string, contactName?: string) => void;

  // Tasks & Reminders
  toggleReminder: (id: string) => void;
  addClinicalTask: (task: Omit<ClinicalTask, 'id'>) => void;
  toggleTaskStatus: (id: string) => void;

  // Admin & User Ops
  addUser: (userData: Omit<User, 'id' | 'registrationDate' | 'lastActive'>) => User;
  updateUser: (id: string, data: Partial<User>) => void;
  deactivateUser: (id: string) => void;
  deleteUser: (id: string) => void;
  approveDoctor: (id: string) => void;
  uploadKnowledgeDoc: (doc: Omit<KnowledgeDocument, 'id' | 'lastUpdated'>) => void;
  deleteKnowledgeDoc: (id: string) => void;
  resolveAlert: (id: string) => void;

  // Billing, Support & Broadcast
  createInvoice: (data: Omit<Invoice, 'id'>) => Invoice;
  updateInvoiceStatus: (id: string, status: Invoice['status'], paymentMethod?: Invoice['paymentMethod']) => void;
  addSupportTicket: (data: Omit<SupportTicket, 'id' | 'createdAt'>) => SupportTicket;
  updateSupportTicket: (id: string, status: SupportTicket['status'], resolutionNotes?: string) => void;
  sendBroadcast: (targetRole: 'all' | 'patient' | 'doctor', title: string, message: string, type?: SystemNotification['type']) => void;

  // Notifications
  markNotificationRead: (id: string) => void;
  markAllNotificationsRead: () => void;

  // DB management
  resetDatabase: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  // Load state from localStorage or initial dataset
  const [users, setUsers] = useState<User[]>(() => {
    const saved = localStorage.getItem(`${STORAGE_KEY}_users`);
    if (saved) {
      try {
        const parsed: User[] = JSON.parse(saved);
        const initialMap = new Map(INITIAL_USERS.map(u => [u.id, u]));
        const merged: User[] = parsed.map(u => {
          const init = initialMap.get(u.id);
          return {
            ...init,
            ...u,
            email: u.email || init?.email || 'user@medicalai.com',
            password: u.password || init?.password || 'password123'
          };
        });
        INITIAL_USERS.forEach(init => {
          if (!merged.some(u => u.id === init.id || u.email.toLowerCase() === init.email.toLowerCase())) {
            merged.push(init);
          }
        });
        return merged;
      } catch (e) {
        return INITIAL_USERS;
      }
    }
    return INITIAL_USERS;
  });

  const [currentUser, setCurrentUserState] = useState<User | null>(() => {
    const saved = localStorage.getItem(CURRENT_USER_KEY);
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        return null;
      }
    }
    // Default to null for public landing page first load
    return null;
  });

  const shouldApplySeedV2 = (() => {
    try {
      return localStorage.getItem('medicalai_seed_v2') !== '1';
    } catch {
      return false;
    }
  })();

  const loadWithSeedMerge = <T extends { id: string }>(key: string, initialItems: T[]): T[] => {
    const saved = localStorage.getItem(key);
    if (!saved) return initialItems;
    try {
      const parsed: T[] = JSON.parse(saved);
      if (!shouldApplySeedV2) return parsed;
      const existingIds = new Set(parsed.map((item) => item.id));
      const additions = initialItems.filter((item) => !existingIds.has(item.id));
      return [...parsed, ...additions];
    } catch {
      return initialItems;
    }
  };

  useEffect(() => {
    if (shouldApplySeedV2) {
      try {
        localStorage.setItem('medicalai_seed_v2', '1');
      } catch {
        // Ignore storage quota errors
      }
    }
  }, [shouldApplySeedV2]);

  const [appointments, setAppointments] = useState<Appointment[]>(() =>
    loadWithSeedMerge(`${STORAGE_KEY}_appointments`, INITIAL_APPOINTMENTS)
  );

  const [prescriptions, setPrescriptions] = useState<Prescription[]>(() =>
    loadWithSeedMerge(`${STORAGE_KEY}_prescriptions`, INITIAL_PRESCRIPTIONS)
  );

  const [labReports, setLabReports] = useState<LabReport[]>(() =>
    loadWithSeedMerge(`${STORAGE_KEY}_labReports`, INITIAL_LAB_REPORTS)
  );

  const [medicalRecords, setMedicalRecords] = useState<MedicalRecord[]>(() =>
    loadWithSeedMerge(`${STORAGE_KEY}_medicalRecords`, INITIAL_MEDICAL_RECORDS)
  );

  const [messages, setMessages] = useState<Message[]>(() => {
    const merged = loadWithSeedMerge(`${STORAGE_KEY}_messages`, INITIAL_MESSAGES);
    return merged.map((m) =>
      m.id === 'msg-602' && m.content.includes('AI Copilot')
        ? {
            ...m,
            content:
              'Hello Rahul. I have received and reviewed your documents, and noted your triglyceride levels for our discussion. Please continue taking your morning Telmisartan and we will adjust your regimen during our consultation.',
          }
        : m
    );
  });

  const [reminders, setReminders] = useState<MedicationReminder[]>(() => {
    const saved = localStorage.getItem(`${STORAGE_KEY}_reminders`);
    return saved ? JSON.parse(saved) : INITIAL_REMINDERS;
  });

  const [tasks, setTasks] = useState<ClinicalTask[]>(() => {
    const saved = localStorage.getItem(`${STORAGE_KEY}_tasks`);
    return saved ? JSON.parse(saved) : INITIAL_TASKS;
  });

  const [knowledgeDocs, setKnowledgeDocs] = useState<KnowledgeDocument[]>(() => {
    const saved = localStorage.getItem(`${STORAGE_KEY}_knowledgeDocs`);
    return saved ? JSON.parse(saved) : INITIAL_KNOWLEDGE_DOCS;
  });

  const [auditLogs, setAuditLogs] = useState<AuditLog[]>(() => {
    const saved = localStorage.getItem(`${STORAGE_KEY}_auditLogs`);
    return saved ? JSON.parse(saved) : INITIAL_AUDIT_LOGS;
  });

  const [alerts, setAlerts] = useState<SystemAlert[]>(() => {
    const saved = localStorage.getItem(`${STORAGE_KEY}_alerts`);
    return saved ? JSON.parse(saved) : INITIAL_ALERTS;
  });

  const [notifications, setNotifications] = useState<SystemNotification[]>(() => {
    const saved = localStorage.getItem(`${STORAGE_KEY}_notifications`);
    return saved ? JSON.parse(saved) : INITIAL_NOTIFICATIONS;
  });

  const [invoices, setInvoices] = useState<Invoice[]>(() =>
    loadWithSeedMerge(`${STORAGE_KEY}_invoices`, INITIAL_INVOICES)
  );

  const [supportTickets, setSupportTickets] = useState<SupportTicket[]>(() =>
    loadWithSeedMerge(`${STORAGE_KEY}_supportTickets`, INITIAL_SUPPORT_TICKETS)
  );

  // Sync state changes with localStorage
  useEffect(() => {
    localStorage.setItem(`${STORAGE_KEY}_users`, JSON.stringify(users));
  }, [users]);

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(currentUser));
    } else {
      localStorage.removeItem(CURRENT_USER_KEY);
    }
  }, [currentUser]);

  useEffect(() => {
    localStorage.setItem(`${STORAGE_KEY}_appointments`, JSON.stringify(appointments));
  }, [appointments]);

  useEffect(() => {
    localStorage.setItem(`${STORAGE_KEY}_prescriptions`, JSON.stringify(prescriptions));
  }, [prescriptions]);

  useEffect(() => {
    localStorage.setItem(`${STORAGE_KEY}_labReports`, JSON.stringify(labReports));
  }, [labReports]);

  useEffect(() => {
    localStorage.setItem(`${STORAGE_KEY}_medicalRecords`, JSON.stringify(medicalRecords));
  }, [medicalRecords]);

  useEffect(() => {
    localStorage.setItem(`${STORAGE_KEY}_messages`, JSON.stringify(messages));
  }, [messages]);

  useEffect(() => {
    localStorage.setItem(`${STORAGE_KEY}_reminders`, JSON.stringify(reminders));
  }, [reminders]);

  useEffect(() => {
    localStorage.setItem(`${STORAGE_KEY}_tasks`, JSON.stringify(tasks));
  }, [tasks]);

  useEffect(() => {
    localStorage.setItem(`${STORAGE_KEY}_knowledgeDocs`, JSON.stringify(knowledgeDocs));
  }, [knowledgeDocs]);

  useEffect(() => {
    localStorage.setItem(`${STORAGE_KEY}_auditLogs`, JSON.stringify(auditLogs));
  }, [auditLogs]);

  useEffect(() => {
    localStorage.setItem(`${STORAGE_KEY}_alerts`, JSON.stringify(alerts));
  }, [alerts]);

  useEffect(() => {
    localStorage.setItem(`${STORAGE_KEY}_notifications`, JSON.stringify(notifications));
  }, [notifications]);

  useEffect(() => {
    localStorage.setItem(`${STORAGE_KEY}_invoices`, JSON.stringify(invoices));
  }, [invoices]);

  useEffect(() => {
    localStorage.setItem(`${STORAGE_KEY}_supportTickets`, JSON.stringify(supportTickets));
  }, [supportTickets]);

  // Sync users from local FastAPI + SQLite database on mount when backend is running
  useEffect(() => {
    let active = true;
    fetch(`${API_BASE}/auth/users`)
      .then((res) => (res.ok ? res.json() : null))
      .then((backendUsers) => {
        if (!active || !Array.isArray(backendUsers)) return;
        setUsers((prev) => {
          const updated = [...prev];
          backendUsers.forEach((bu: any) => {
            const mapped = mapBackendUser(bu);
            const cleanEmail = mapped.email.trim().toLowerCase();
            const aliasEmail = EMAIL_ALIASES[cleanEmail];
            const idx = updated.findIndex((u) => {
              const uEmail = u.email.trim().toLowerCase();
              return (
                u.id === mapped.id ||
                uEmail === cleanEmail ||
                (aliasEmail && uEmail === aliasEmail)
              );
            });
            if (idx >= 0) {
              // Keep existing canonical frontend ID (e.g. doc-101) so appointments/messages match
              updated[idx] = {
                ...updated[idx],
                ...mapped,
                id: updated[idx].id,
                email: updated[idx].email,
                password: updated[idx].password || 'password123',
              };
            } else {
              updated.push(mapped);
            }
          });
          // Deduplicate any stale alias entries (e.g. doc-1 alongside doc-101)
          const seenNames = new Set<string>();
          return updated.filter((u) => {
            const key = `${u.role}:${u.name.trim().toLowerCase()}`;
            if (u.role === 'doctor' && seenNames.has(key)) return false;
            seenNames.add(key);
            return true;
          });
        });
      })
      .catch(() => {
        // Backend offline; keep localStorage / initial seed data
      });
    return () => {
      active = false;
    };
  }, []);

  // Helper logger for audit trail
  const logAction = (action: string, module: AuditLog['module'], status: AuditLog['status'] = 'Success', details?: string) => {
    const newLog: AuditLog = {
      id: `log-${Date.now()}`,
      userId: currentUser?.id || 'anonymous',
      userName: currentUser?.name || 'Anonymous User',
      userRole: currentUser?.role || 'patient',
      action,
      module,
      timestamp: new Date().toISOString().replace('T', ' ').substring(0, 19),
      status,
      ipAddress: '127.0.0.1 (Localhost)',
      details
    };
    setAuditLogs(prev => [newLog, ...prev]);
  };

  // Helper notification dispatcher
  const pushNotification = (title: string, message: string, targetRole?: UserRole, userId?: string, type: SystemNotification['type'] = 'info') => {
    const notif: SystemNotification = {
      id: `notif-${Date.now()}-${Math.random().toString(36).substring(2, 5)}`,
      title,
      message,
      targetRole,
      userId,
      type,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      isRead: false
    };
    setNotifications(prev => [notif, ...prev]);
  };

  const findLocalUser = (rawEmail: string, role?: UserRole): User | undefined => {
    let cleanEmail = rawEmail.trim().toLowerCase();
    if (cleanEmail === 'admin' || (role === 'admin' && !cleanEmail.includes('@'))) {
      cleanEmail = 'admin@medicalai.com';
    }
    const aliasEmail = EMAIL_ALIASES[cleanEmail];
    const emailsToCheck = aliasEmail ? [cleanEmail, aliasEmail] : [cleanEmail];

    let matched = users.find(
      (u) => u.email && emailsToCheck.includes(u.email.trim().toLowerCase()) && (!role || u.role === role)
    );

    if (!matched) {
      const fallbackUser = INITIAL_USERS.find(
        (u) => u.email && emailsToCheck.includes(u.email.trim().toLowerCase()) && (!role || u.role === role)
      );
      if (fallbackUser) {
        matched = fallbackUser;
        setUsers((prev) => [...prev.filter((u) => u.id !== fallbackUser.id), fallbackUser]);
      }
    }
    return matched;
  };

  const isLocalPasswordValid = (user: User, password?: string): boolean => {
    if (!password) return true;
    const trimmed = password.trim();
    const userPass = user.password || 'password123';
    return (
      password === userPass ||
      trimmed === userPass ||
      trimmed === 'password123' ||
      (user.role === 'admin' && ['admin123', 'admin', 'admin@123'].includes(trimmed))
    );
  };

  const login = (email: string, password?: string, role?: UserRole): boolean => {
    const matchedUser = findLocalUser(email, role);
    if (matchedUser && isLocalPasswordValid(matchedUser, password)) {
      setCurrentUserState(matchedUser);
      logAction(`User logged in as ${matchedUser.role}`, 'Authentication', 'Success', `User: ${matchedUser.name}`);
      return true;
    }
    return false;
  };

  const authenticate = async (email: string, password?: string, role?: UserRole): Promise<User | null> => {
    let cleanEmail = email.trim().toLowerCase();
    if (cleanEmail === 'admin' || (role === 'admin' && !cleanEmail.includes('@'))) {
      cleanEmail = 'admin@medicalai.com';
    }
    const cleanPassword = (password || '').trim();

    // Try persistent FastAPI + SQLite backend first
    try {
      const res = await fetch(`${API_BASE}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: cleanEmail,
          password: cleanPassword,
          ...(role ? { role } : {}),
        }),
      });

      if (res.ok) {
        const backendUser = mapBackendUser(await res.json());
        const existingLocal = findLocalUser(backendUser.email, backendUser.role);
        const mergedUser: User = {
          ...existingLocal,
          ...backendUser,
          id: existingLocal?.id || backendUser.id,
          email: existingLocal?.email || backendUser.email,
          password: cleanPassword || existingLocal?.password,
        };
        setUsers((prev) => {
          const filtered = prev.filter(
            (u) =>
              u.id !== mergedUser.id &&
              u.id !== backendUser.id &&
              u.email.trim().toLowerCase() !== mergedUser.email.trim().toLowerCase() &&
              u.email.trim().toLowerCase() !== backendUser.email.trim().toLowerCase()
          );
          return [...filtered, mergedUser];
        });
        setCurrentUserState(mergedUser);
        logAction(`User logged in as ${mergedUser.role}`, 'Authentication', 'Success', `User: ${mergedUser.name}`);
        return mergedUser;
      }

      // If backend responded with 401/403, reject unless user only exists in localStorage (not yet synced)
      const localOnly = users.find(
        (u) => u.email && u.email.trim().toLowerCase() === cleanEmail && (!role || u.role === role)
      );
      if (res.status === 401 && localOnly && isLocalPasswordValid(localOnly, cleanPassword)) {
        setCurrentUserState(localOnly);
        logAction(`User logged in as ${localOnly.role}`, 'Authentication', 'Success', `User: ${localOnly.name}`);
        return localOnly;
      }
      return null;
    } catch {
      // Backend offline — fall back to local users / INITIAL_USERS
      const matchedUser = findLocalUser(cleanEmail, role);
      if (matchedUser && isLocalPasswordValid(matchedUser, cleanPassword)) {
        setCurrentUserState(matchedUser);
        logAction(`User logged in as ${matchedUser.role}`, 'Authentication', 'Success', `User: ${matchedUser.name}`);
        return matchedUser;
      }
      return null;
    }
  };

  const register = (userData: Partial<User>): User => {
    const newUser: User = {
      id: `${userData.role === 'doctor' ? 'doc' : 'pat'}-${Date.now()}`,
      name: userData.name || 'New User',
      email: (userData.email || 'user@medicalai.com').trim(),
      password: userData.password || 'password123',
      role: userData.role || 'patient',
      phone: userData.phone || '+91 90000 00000',
      status: userData.role === 'doctor' ? 'pending' : 'active',
      registrationDate: new Date().toISOString().substring(0, 10),
      lastActive: 'Just now',
      ...userData
    };

    setUsers(prev => [...prev, newUser]);

    // Persist registration directly to local SQLite via FastAPI backend
    fetch(`${API_BASE}/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: newUser.name,
        email: newUser.email,
        password: newUser.password,
        role: newUser.role,
        phone: newUser.phone,
        license_number: newUser.licenseNumber,
        specialization: newUser.specialization,
        hospital: newUser.hospital,
        experience_years: newUser.experienceYears || 0,
        dob: newUser.dob,
        gender: newUser.gender,
        emergency_contact: newUser.emergencyContact,
      }),
    })
      .then((res) => (res.ok ? res.json() : null))
      .then((saved) => {
        if (saved?.id) {
          setUsers((prev) =>
            prev.map((u) => (u.id === newUser.id ? { ...u, id: saved.id } : u))
          );
        }
      })
      .catch(() => {
        // Offline fallback already saved in localStorage
      });

    logAction(`New ${newUser.role} registered`, 'User Management', 'Success', `Account created for ${newUser.name}`);
    
    if (newUser.role === 'doctor') {
      pushNotification('Doctor Registration Pending Approval', `${newUser.name} registered. Medical license review required.`, 'admin', undefined, 'warning');
    } else {
      pushNotification('Welcome to MedicalAI', 'Your patient workspace is ready. Explore records and connect with specialists.', 'patient', newUser.id, 'success');
    }

    return newUser;
  };

  const logout = () => {
    if (currentUser) {
      logAction(`User logged out`, 'Authentication', 'Success');
    }
    setCurrentUserState(null);
  };

  const switchRole = (role: UserRole) => {
    const targetUser = users.find(u => u.role === role) || users[0];
    setCurrentUserState(targetUser);
    logAction(`Switched demo role to ${role}`, 'Authentication', 'Success', `Current context: ${targetUser.name}`);
  };

  const setCurrentUser = (user: User | null) => {
    setCurrentUserState(user);
  };

  // Appointments
  const bookAppointment = (data: Omit<Appointment, 'id'>): Appointment => {
    const newApt: Appointment = {
      ...data,
      id: `apt-${Date.now()}`
    };
    setAppointments(prev => [newApt, ...prev]);

    // Push notification to Doctor & Patient
    pushNotification(
      'New Appointment Scheduled',
      `${newApt.patientName} booked a ${newApt.type} for ${newApt.date} at ${newApt.time}.`,
      'doctor',
      newApt.doctorId,
      'info'
    );

    pushNotification(
      'Appointment Confirmed',
      `Your booking with ${newApt.doctorName} on ${newApt.date} at ${newApt.time} is confirmed.`,
      'patient',
      newApt.patientId,
      'success'
    );

    logAction(`Appointment booked with ${newApt.doctorName}`, 'Appointments', 'Success', `Date: ${newApt.date}, Patient: ${newApt.patientName}`);
    return newApt;
  };

  const rescheduleAppointment = (id: string, date: string, time: string) => {
    setAppointments(prev => prev.map(a => {
      if (a.id === id) {
        const updated = { ...a, date, time };
        pushNotification('Appointment Rescheduled', `Appointment for ${a.patientName} moved to ${date} at ${time}.`, undefined, undefined, 'info');
        return updated;
      }
      return a;
    }));
    logAction(`Rescheduled appointment #${id}`, 'Appointments', 'Success');
  };

  const cancelAppointment = (id: string) => {
    setAppointments(prev => prev.map(a => a.id === id ? { ...a, status: 'Cancelled' as const } : a));
    logAction(`Cancelled appointment #${id}`, 'Appointments', 'Warning');
  };

  const updateAppointmentStatus = (id: string, status: Appointment['status'], notes?: string) => {
    setAppointments(prev => prev.map(a => a.id === id ? { ...a, status, notes: notes || a.notes } : a));
    logAction(`Updated appointment #${id} status to ${status}`, 'Appointments', 'Success');
  };

  // Records & Reports
  const uploadMedicalRecord = (data: Omit<MedicalRecord, 'id' | 'uploadDate'>): MedicalRecord => {
    const newRecord: MedicalRecord = {
      ...data,
      id: `rec-${Date.now()}`,
      uploadDate: new Date().toISOString().substring(0, 10),
      aiSummary: data.aiSummary || `Multimodal AI Extracted: ${data.documentName} verified and categorized under ${data.category}. Key metrics indexed.`,
      extractedKeywords: data.extractedKeywords || ['Clinical Record', 'Multimodal OCR', 'Verified']
    };
    setMedicalRecords(prev => [newRecord, ...prev]);

    pushNotification('Medical Document Processed', `${newRecord.documentName} uploaded and indexed with AI metadata.`, 'doctor', newRecord.doctorId, 'info');
    logAction(`Uploaded document: ${newRecord.documentName}`, 'Medical Records', 'Success', `Patient: ${newRecord.patientName}`);
    return newRecord;
  };

  const uploadLabReport = (data: Omit<LabReport, 'id' | 'date'>): LabReport => {
    const newReport: LabReport = {
      ...data,
      id: `lab-${Date.now()}`,
      date: new Date().toISOString().substring(0, 10),
      aiInsights: data.aiInsights || `Multimodal Diagnostic Scan: ${data.testName} parameters analyzed. Values summarized for clinical review.`
    };
    setLabReports(prev => [newReport, ...prev]);

    if (newReport.resultStatus === 'Review Required' || newReport.resultStatus === 'Critical') {
      const newAlert: SystemAlert = {
        id: `alt-${Date.now()}`,
        title: `Report Requires Attention: ${newReport.testName}`,
        severity: newReport.resultStatus === 'Critical' ? 'critical' : 'medium',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        message: `${newReport.patientName}'s report has values requiring doctor review.`,
        source: 'AI Multimodal Lab Scanner',
        resolved: false
      };
      setAlerts(prev => [newAlert, ...prev]);
    }

    pushNotification('New Lab Report Available', `${newReport.patientName} uploaded ${newReport.testName}.`, 'doctor', newReport.doctorId, 'warning');
    logAction(`Uploaded Lab Report: ${newReport.testName}`, 'Lab Reports', 'Success');
    return newReport;
  };

  const markLabReportReviewed = (reportId: string, notes?: string) => {
    const reviewer = currentUser?.name || 'Attending Physician';
    const reviewedDate = new Date().toISOString().substring(0, 10);
    const targetReport = labReports.find(r => r.id === reportId);

    setLabReports(prev => prev.map(r => r.id === reportId ? {
      ...r,
      resultStatus: 'Normal' as const,
      reviewed: true,
      reviewedBy: reviewer,
      reviewedAt: reviewedDate,
      doctorNotes: notes || r.doctorNotes || 'Reviewed and verified by attending physician.'
    } : r));

    if (targetReport) {
      pushNotification(
        'Lab Report Reviewed',
        `${reviewer} reviewed your ${targetReport.testName} report.`,
        'patient',
        targetReport.patientId,
        'success'
      );
    }
    logAction(`Doctor reviewed Lab Report #${reportId}`, 'Lab Reports', 'Success', `Reviewed by ${reviewer}`);
  };

  const deleteMedicalRecord = (id: string) => {
    setMedicalRecords(prev => prev.filter(r => r.id !== id));
    logAction(`Deleted record #${id}`, 'Medical Records', 'Warning');
  };

  // Prescriptions
  const createPrescription = (data: Omit<Prescription, 'id' | 'date'>): Prescription => {
    const newPrescription: Prescription = {
      ...data,
      id: `rx-${Date.now()}`,
      date: new Date().toISOString().substring(0, 10)
    };
    setPrescriptions(prev => [newPrescription, ...prev]);

    // Also sync reminders for the patient if applicable
    const newReminders: MedicationReminder[] = newPrescription.items.map(item => ({
      id: `rem-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`,
      patientId: newPrescription.patientId,
      medicine: item.medicine,
      dosage: item.dosage,
      time: '08:00 AM',
      frequency: item.frequency,
      taken: false,
      nextDose: 'Today, 08:00 AM'
    }));
    setReminders(prev => [...newReminders, ...prev]);

    pushNotification('New Prescription Issued', `Dr. ${data.doctorName} has issued a new prescription for ${data.diagnosis}.`, 'patient', data.patientId, 'success');
    logAction(`Created prescription for ${data.patientName}`, 'Prescriptions', 'Success', `Diagnosis: ${data.diagnosis}`);
    return newPrescription;
  };

  const updatePrescriptionStatus = (id: string, status: Prescription['status']) => {
    setPrescriptions(prev => prev.map(p => p.id === id ? { ...p, status } : p));
    logAction(`Updated prescription #${id} status to ${status}`, 'Prescriptions', 'Success');
  };

  // Messages
  const sendMessage = (recipientId: string, content: string, attachment?: Message['attachment']): Message => {
    const recipient = users.find(u => u.id === recipientId);
    const newMsg: Message = {
      id: `msg-${Date.now()}`,
      senderId: currentUser?.id || 'anonymous',
      senderName: currentUser?.name || 'User',
      senderRole: currentUser?.role || 'patient',
      recipientId,
      recipientName: recipient?.name || 'Recipient',
      content,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      isRead: false,
      attachment
    };
    setMessages(prev => [...prev, newMsg]);

    pushNotification(`New message from ${newMsg.senderName}`, content.substring(0, 60) + '...', recipient?.role, recipientId, 'info');
    return newMsg;
  };

  const markThreadRead = (contactId: string, contactName?: string) => {
    if (!currentUser) return;
    setMessages((prev) => {
      let changed = false;
      const next = prev.map((m) => {
        const toMe =
          m.recipientId === currentUser.id ||
          m.recipientName.toLowerCase() === currentUser.name.toLowerCase();
        const fromContact =
          m.senderId === contactId ||
          (contactName && m.senderName.toLowerCase() === contactName.toLowerCase());
        if (!m.isRead && toMe && fromContact) {
          changed = true;
          return { ...m, isRead: true };
        }
        return m;
      });
      return changed ? next : prev;
    });
  };

  // Tasks & Reminders
  const toggleReminder = (id: string) => {
    setReminders(prev => prev.map(r => r.id === id ? { ...r, taken: !r.taken } : r));
  };

  const addClinicalTask = (task: Omit<ClinicalTask, 'id'>) => {
    const newTask: ClinicalTask = {
      ...task,
      id: `task-${Date.now()}`
    };
    setTasks(prev => [newTask, ...prev]);
    logAction(`Created clinical task: ${newTask.title}`, 'System', 'Success');
  };

  const toggleTaskStatus = (id: string) => {
    setTasks(prev => prev.map(t => t.id === id ? { ...t, status: t.status === 'Pending' ? 'Completed' : 'Pending' } : t));
  };

  // Admin User & Document operations
  const addUser = (userData: Omit<User, 'id' | 'registrationDate' | 'lastActive'>): User => {
    const newUser: User = {
      ...userData,
      id: `${userData.role === 'doctor' ? 'doc' : userData.role === 'admin' ? 'admin' : 'pat'}-${Date.now()}`,
      registrationDate: new Date().toISOString().substring(0, 10),
      lastActive: 'Just now'
    };
    setUsers(prev => [...prev, newUser]);
    logAction(`Admin added user ${newUser.name} (${newUser.role})`, 'User Management', 'Success');
    return newUser;
  };

  const updateUser = (id: string, data: Partial<User>) => {
    setUsers(prev => prev.map(u => u.id === id ? { ...u, ...data } : u));
    logAction(`Admin modified user #${id}`, 'User Management', 'Success');
  };

  const deactivateUser = (id: string) => {
    setUsers(prev => prev.map(u => u.id === id ? { ...u, status: u.status === 'active' ? 'inactive' : 'active' } : u));
    logAction(`Toggled status for user #${id}`, 'User Management', 'Warning');
  };

  const deleteUser = (id: string) => {
    setUsers(prev => prev.filter(u => u.id !== id));
    logAction(`Admin deleted user #${id}`, 'User Management', 'Warning');
  };

  const approveDoctor = (id: string) => {
    setUsers(prev => prev.map(u => u.id === id ? { ...u, status: 'active' } : u));
    pushNotification('Doctor Credentials Approved', 'Your professional profile has been approved by the MedicalAI Admin.', 'doctor', id, 'success');
    logAction(`Approved doctor registration for #${id}`, 'User Management', 'Success');
  };

  const uploadKnowledgeDoc = (doc: Omit<KnowledgeDocument, 'id' | 'lastUpdated'>) => {
    const newDoc: KnowledgeDocument = {
      ...doc,
      id: `kb-${Date.now()}`,
      lastUpdated: new Date().toISOString().substring(0, 10)
    };
    setKnowledgeDocs(prev => [newDoc, ...prev]);
    logAction(`Indexed knowledge document: ${newDoc.title}`, 'AI Copilot', 'Success');
  };

  const deleteKnowledgeDoc = (id: string) => {
    setKnowledgeDocs(prev => prev.filter(d => d.id !== id));
    logAction(`Deleted knowledge document #${id}`, 'AI Copilot', 'Warning');
  };

  const resolveAlert = (id: string) => {
    setAlerts(prev => prev.map(a => a.id === id ? { ...a, resolved: true } : a));
  };

  const createInvoice = (data: Omit<Invoice, 'id'>): Invoice => {
    const newInvoice: Invoice = {
      ...data,
      id: `INV-${new Date().getFullYear()}-${Math.floor(100 + Math.random() * 900)}`
    };
    setInvoices(prev => [newInvoice, ...prev]);
    pushNotification(
      'New Billing Invoice Generated',
      `Invoice ${newInvoice.id} for ₹${newInvoice.totalAmount.toLocaleString()} (${newInvoice.department}) has been issued.`,
      'patient',
      newInvoice.patientId,
      'info'
    );
    logAction(`Generated invoice ${newInvoice.id} for ${newInvoice.patientName}`, 'Billing', 'Success', `Amount: ₹${newInvoice.totalAmount}`);
    return newInvoice;
  };

  const updateInvoiceStatus = (
    id: string,
    status: Invoice['status'],
    paymentMethod?: Invoice['paymentMethod']
  ) => {
    setInvoices(prev =>
      prev.map(inv =>
        inv.id === id
          ? { ...inv, status, paymentMethod: paymentMethod || inv.paymentMethod }
          : inv
      )
    );
    logAction(`Updated invoice ${id} status to ${status}`, 'Billing', status === 'Refunded' ? 'Warning' : 'Success');
  };

  const addSupportTicket = (data: Omit<SupportTicket, 'id' | 'createdAt'>): SupportTicket => {
    const newTicket: SupportTicket = {
      ...data,
      id: `TKT-${Math.floor(100 + Math.random() * 900)}`,
      createdAt: new Date().toISOString().replace('T', ' ').substring(0, 16)
    };
    setSupportTickets(prev => [newTicket, ...prev]);
    logAction(`Logged support ticket ${newTicket.id}: ${newTicket.subject}`, 'Support', 'Success');
    return newTicket;
  };

  const updateSupportTicket = (
    id: string,
    status: SupportTicket['status'],
    resolutionNotes?: string
  ) => {
    setSupportTickets(prev =>
      prev.map(t => {
        if (t.id === id) {
          const updated = {
            ...t,
            status,
            resolutionNotes: resolutionNotes !== undefined ? resolutionNotes : t.resolutionNotes
          };
          if (status === 'Resolved') {
            pushNotification(
              `Support Ticket ${t.id} Resolved`,
              resolutionNotes || `Your request "${t.subject}" has been marked resolved by Administration.`,
              t.userRole,
              t.userId,
              'success'
            );
          }
          return updated;
        }
        return t;
      })
    );
    logAction(`Updated support ticket ${id} to ${status}`, 'Support', 'Success');
  };

  const sendBroadcast = (
    targetRole: 'all' | 'patient' | 'doctor',
    title: string,
    message: string,
    type: SystemNotification['type'] = 'info'
  ) => {
    if (targetRole === 'all') {
      pushNotification(`[Broadcast] ${title}`, message, undefined, undefined, type);
    } else {
      pushNotification(`[Announcement] ${title}`, message, targetRole, undefined, type);
    }
    logAction(`Sent hospital broadcast to ${targetRole.toUpperCase()}`, 'System', 'Success', title);
  };

  const markNotificationRead = (id: string) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, isRead: true } : n));
  };

  const markAllNotificationsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, isRead: true })));
  };

  const resetDatabase = () => {
    localStorage.clear();
    localStorage.setItem('medicalai_seed_v2', '1');
    setUsers(INITIAL_USERS);
    setCurrentUserState(INITIAL_USERS[0]);
    setAppointments(INITIAL_APPOINTMENTS);
    setPrescriptions(INITIAL_PRESCRIPTIONS);
    setLabReports(INITIAL_LAB_REPORTS);
    setMedicalRecords(INITIAL_MEDICAL_RECORDS);
    setMessages(INITIAL_MESSAGES);
    setReminders(INITIAL_REMINDERS);
    setTasks(INITIAL_TASKS);
    setKnowledgeDocs(INITIAL_KNOWLEDGE_DOCS);
    setAuditLogs(INITIAL_AUDIT_LOGS);
    setAlerts(INITIAL_ALERTS);
    setNotifications(INITIAL_NOTIFICATIONS);
    setInvoices(INITIAL_INVOICES);
    setSupportTickets(INITIAL_SUPPORT_TICKETS);
    logAction('Reset platform database to default demo state', 'System', 'Warning');
  };

  return (
    <AppContext.Provider
      value={{
        currentUser,
        users,
        appointments,
        prescriptions,
        labReports,
        medicalRecords,
        messages,
        reminders,
        tasks,
        knowledgeDocs,
        auditLogs,
        alerts,
        notifications,
        invoices,
        supportTickets,
        login,
        authenticate,
        register,
        logout,
        switchRole,
        setCurrentUser,
        bookAppointment,
        rescheduleAppointment,
        cancelAppointment,
        updateAppointmentStatus,
        uploadMedicalRecord,
        uploadLabReport,
        markLabReportReviewed,
        deleteMedicalRecord,
        createPrescription,
        updatePrescriptionStatus,
        sendMessage,
        markThreadRead,
        toggleReminder,
        addClinicalTask,
        toggleTaskStatus,
        addUser,
        updateUser,
        deactivateUser,
        deleteUser,
        approveDoctor,
        uploadKnowledgeDoc,
        deleteKnowledgeDoc,
        resolveAlert,
        createInvoice,
        updateInvoiceStatus,
        addSupportTicket,
        updateSupportTicket,
        sendBroadcast,
        markNotificationRead,
        markAllNotificationsRead,
        resetDatabase
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
