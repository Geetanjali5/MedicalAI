export type UserRole = 'patient' | 'doctor' | 'admin';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
  phone?: string;
  status: 'active' | 'inactive' | 'pending';
  registrationDate: string;
  lastActive: string;
  password?: string; // added for mock authentication
  
  // Doctor specific fields
  licenseNumber?: string;
  specialization?: string;
  department?: string;
  hospital?: string;
  experienceYears?: number;
  rating?: number;
  availableDays?: string[];
  consultationFee?: number;
  shiftHours?: string;
  opdRoom?: string;
  
  // Patient specific fields
  dob?: string;
  gender?: string;
  bloodGroup?: string;
  emergencyContact?: string;
  address?: string;
  assignedDoctorId?: string;
  allergies?: string[];
  chronicConditions?: string[];
}

export interface Appointment {
  id: string;
  patientId: string;
  patientName: string;
  patientAge?: number;
  patientGender?: string;
  doctorId: string;
  doctorName: string;
  doctorSpecialization: string;
  department: string;
  date: string; // YYYY-MM-DD
  time: string; // e.g. "09:30 AM"
  type: 'In-Person Consultation' | 'Video Consultation' | 'Follow-up' | 'Emergency' | 'Routine Checkup';
  status: 'Scheduled' | 'In-Progress' | 'Completed' | 'Cancelled';
  symptoms?: string;
  notes?: string;
  meetingLink?: string;
  roomNumber?: string;
  priority?: 'Normal' | 'Urgent' | 'Follow-up';
}

export interface PrescriptionItem {
  id: string;
  medicine: string;
  dosage: string;
  frequency: string; // e.g. "Twice daily after meals"
  duration: string; // e.g. "14 Days"
  instructions: string;
}

export interface Prescription {
  id: string;
  patientId: string;
  patientName: string;
  doctorId: string;
  doctorName: string;
  doctorSpecialization: string;
  date: string;
  status: 'Active' | 'Completed' | 'Discontinued';
  diagnosis: string;
  items: PrescriptionItem[];
  additionalNotes?: string;
  refillCount?: number;
}

export interface LabReportParameter {
  name: string;
  value: string | number;
  unit: string;
  referenceRange: string;
  status: 'Normal' | 'High' | 'Low' | 'Abnormal';
}

export interface LabReport {
  id: string;
  patientId: string;
  patientName: string;
  doctorId: string;
  doctorName: string;
  testName: string;
  category: 'Hematology' | 'Biochemistry' | 'Radiology' | 'Cardiology' | 'Pathology' | 'Genomics';
  date: string;
  resultStatus: 'Normal' | 'Review Required' | 'Pending' | 'Critical';
  summary?: string;
  aiInsights?: string;
  parameters?: LabReportParameter[];
  doctorNotes?: string;
  reviewed?: boolean;
  reviewedBy?: string;
  reviewedAt?: string;
  fileSize?: string;
  fileName?: string;
  fileUrl?: string;
}

export interface MedicalRecord {
  id: string;
  patientId: string;
  patientName: string;
  doctorId: string;
  doctorName: string;
  documentName: string;
  uploadDate: string;
  category: 'Clinical Note' | 'Discharge Summary' | 'Prescription' | 'Lab Report' | 'Imaging / Scan' | 'Vaccination';
  type: 'PDF' | 'JPG' | 'PNG' | 'DICOM';
  status: 'Verified' | 'Pending Review' | 'Processed';
  fileSize: string;
  doctorNotes?: string;
  aiSummary?: string;
  extractedKeywords?: string[];
  fileUrl?: string;
}

export interface MessageAttachment {
  name: string;
  type: string;
  size: string;
}

export interface Message {
  id: string;
  senderId: string;
  senderName: string;
  senderRole: UserRole;
  recipientId: string;
  recipientName: string;
  content: string;
  timestamp: string;
  isRead: boolean;
  attachment?: MessageAttachment;
}

export interface MedicationReminder {
  id: string;
  patientId: string;
  medicine: string;
  dosage: string;
  time: string;
  frequency: string;
  taken: boolean;
  nextDose: string;
}

export interface ClinicalTask {
  id: string;
  doctorId: string;
  patientId?: string;
  patientName?: string;
  title: string;
  description: string;
  dueDate: string;
  priority: 'Low' | 'Medium' | 'High' | 'Urgent';
  status: 'Pending' | 'Completed';
  category: 'Follow-up' | 'Review' | 'Prescription Renewal' | 'Consultation' | 'Lab Order';
}

export interface AuditLog {
  id: string;
  userId: string;
  userName: string;
  userRole: UserRole;
  action: string;
  module: 'Authentication' | 'Appointments' | 'Medical Records' | 'Prescriptions' | 'Lab Reports' | 'User Management' | 'AI Copilot' | 'Billing' | 'Support' | 'System';
  timestamp: string;
  status: 'Success' | 'Warning' | 'Failed';
  ipAddress: string;
  details?: string;
}

export interface KnowledgeDocument {
  id: string;
  title: string;
  category: 'Clinical Reference' | 'Treatment Protocol' | 'Drug Formulary' | 'Diagnostic Guidelines' | 'Hospital Policy';
  status: 'Indexed' | 'Processing' | 'Failed';
  version: string;
  lastUpdated: string;
  fileSize: string;
  chunksCount: number;
  author: string;
  description: string;
}

export interface SystemNotification {
  id: string;
  userId?: string; // If undefined, broadcast or role-targeted
  targetRole?: UserRole;
  title: string;
  message: string;
  timestamp: string;
  type: 'info' | 'success' | 'warning' | 'alert';
  isRead: boolean;
  link?: string;
}

export interface SystemAlert {
  id: string;
  title: string;
  severity: 'low' | 'medium' | 'high' | 'critical';
  timestamp: string;
  message: string;
  source: string;
  resolved: boolean;
}

export interface HospitalDepartment {
  id: string;
  name: string;
  code: string;
  headDoctor: string;
  headDoctorId?: string;
  doctorCount: number;
  activeAppointments: number;
  floor: string;
  wing: string;
  contactExtension: string;
  description: string;
  specialties: string[];
  status: 'Active' | 'Under Maintenance';
  operatingHours: string;
}

export interface Invoice {
  id: string;
  appointmentId?: string;
  patientId: string;
  patientName: string;
  doctorId: string;
  doctorName: string;
  department: string;
  date: string;
  consultationFee: number;
  labCharges: number;
  discount: number;
  totalAmount: number;
  status: 'Paid' | 'Pending' | 'Refunded';
  paymentMethod?: 'UPI' | 'Card' | 'Cash' | 'Insurance';
  notes?: string;
}

export interface SupportTicket {
  id: string;
  userId: string;
  userName: string;
  userRole: UserRole;
  category: 'Appointment Issue' | 'Billing Query' | 'Doctor Feedback' | 'Technical Support' | 'General Grievance';
  subject: string;
  description: string;
  doctorName?: string;
  rating?: number;
  priority: 'Low' | 'Medium' | 'High';
  status: 'Open' | 'In Progress' | 'Resolved';
  createdAt: string;
  resolutionNotes?: string;
}
