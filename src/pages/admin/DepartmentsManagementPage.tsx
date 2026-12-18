import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { HospitalDepartment } from '../../types';
import {
  Building2,
  Stethoscope,
  Users,
  Calendar,
  Activity,
  Phone,
  MapPin,
  Clock,
  Plus,
  Search,
  Edit3,
  Trash2,
  CheckCircle2,
  AlertCircle,
  ChevronRight,
  ShieldCheck,
  Filter,
  Sparkles,
  Layers,
  HeartPulse,
  Brain,
  Pill,
  Wind,
  Baby,
  Bone,
  Eye
} from 'lucide-react';

const INITIAL_DEPARTMENTS: HospitalDepartment[] = [
  {
    id: 'dept-cardio',
    name: 'Cardiology & Vascular Medicine',
    code: 'CARD-01',
    headDoctor: 'Dr. Sarah Wilson',
    headDoctorId: 'doc-101',
    doctorCount: 4,
    activeAppointments: 12,
    floor: 'Floor 3',
    wing: 'West Wing - Tower A',
    contactExtension: 'Ext: 3010 / 3012',
    description: 'Specialized in non-invasive cardiology, interventional cardiology, electrophysiology, and vascular ultrasound.',
    specialties: ['Interventional Cardiology', 'Echocardiography', 'Heart Failure Clinic', 'Cardiac Rehab'],
    status: 'Active',
    operatingHours: '24/7 Emergency • OPD: 08:00 AM - 08:00 PM'
  },
  {
    id: 'dept-neuro',
    name: 'Neurology & Neurosciences',
    code: 'NEUR-02',
    headDoctor: 'Dr. Michael Chen',
    headDoctorId: 'doc-102',
    doctorCount: 3,
    activeAppointments: 8,
    floor: 'Floor 4',
    wing: 'East Wing - Tower B',
    contactExtension: 'Ext: 4020 / 4025',
    description: 'Comprehensive neurological diagnostic and therapeutic unit equipped with video EEG, EMG, and dedicated stroke ICU.',
    specialties: ['Stroke Management', 'Epilepsy Care', 'Movement Disorders', 'Neuromuscular'],
    status: 'Active',
    operatingHours: 'OPD: 09:00 AM - 07:00 PM • 24/7 Stroke Unit'
  },
  {
    id: 'dept-endo',
    name: 'Endocrinology & Diabetology',
    code: 'ENDO-03',
    headDoctor: 'Dr. Emily Carter',
    headDoctorId: 'doc-103',
    doctorCount: 3,
    activeAppointments: 15,
    floor: 'Floor 2',
    wing: 'North Wing - Tower A',
    contactExtension: 'Ext: 2015 / 2018',
    description: 'Dedicated center for metabolic health, continuous glucose monitoring, thyroid disorders, and hormonal wellness.',
    specialties: ['Type 1 & 2 Diabetes', 'Thyroid Disorders', 'Metabolic Syndrome', 'Pediatric Endocrinology'],
    status: 'Active',
    operatingHours: 'OPD: 08:30 AM - 06:30 PM'
  },
  {
    id: 'dept-pulmo',
    name: 'Pulmonology & Respiratory Care',
    code: 'PULM-04',
    headDoctor: 'Dr. Rajesh Rao',
    headDoctorId: 'doc-104',
    doctorCount: 2,
    activeAppointments: 6,
    floor: 'Floor 5',
    wing: 'South Wing - Tower B',
    contactExtension: 'Ext: 5040 / 5042',
    description: 'Advanced respiratory diagnostic suite featuring bronchoscopy, pulmonary function testing (PFT), and sleep lab.',
    specialties: ['Asthma & COPD', 'Sleep Apnea Clinic', 'Interstitial Lung Disease', 'Critical Care'],
    status: 'Active',
    operatingHours: 'OPD: 09:00 AM - 06:00 PM • 24/7 Respiratory Support'
  },
  {
    id: 'dept-ortho',
    name: 'Orthopedics & Joint Replacement',
    code: 'ORTH-05',
    headDoctor: 'Dr. Vikram Malhotra',
    doctorCount: 4,
    activeAppointments: 10,
    floor: 'Floor 1',
    wing: 'West Wing - Tower A',
    contactExtension: 'Ext: 1080 / 1085',
    description: 'Specializing in robotic joint replacement, sports injury rehabilitation, arthroscopy, and spine care.',
    specialties: ['Robotic Knee & Hip Replacement', 'Sports Medicine', 'Spine Surgery', 'Trauma Care'],
    status: 'Active',
    operatingHours: 'OPD: 08:00 AM - 07:00 PM • 24/7 Trauma Unit'
  },
  {
    id: 'dept-ped',
    name: 'Pediatrics & Neonatal Care (NICU)',
    code: 'PED-06',
    headDoctor: 'Dr. Anita Desai',
    doctorCount: 3,
    activeAppointments: 9,
    floor: 'Floor 2',
    wing: 'South Wing - Tower A',
    contactExtension: 'Ext: 2090 / 2095',
    description: 'Level III Neonatal Intensive Care Unit (NICU) and comprehensive pediatric outpatient wellness clinic.',
    specialties: ['General Pediatrics', 'Neonatology (NICU)', 'Pediatric Immunization', 'Developmental Pediatrics'],
    status: 'Active',
    operatingHours: '24/7 Emergency & NICU • OPD: 08:30 AM - 08:00 PM'
  },
  {
    id: 'dept-onco',
    name: 'Oncology & Hematology',
    code: 'ONCO-07',
    headDoctor: 'Dr. Arvind Swaminathan',
    doctorCount: 3,
    activeAppointments: 7,
    floor: 'Floor 6',
    wing: 'East Wing - Tower B',
    contactExtension: 'Ext: 6010 / 6015',
    description: 'Precision oncology department with day-care chemotherapy lounge, molecular diagnostics, and tumor board collaboration.',
    specialties: ['Medical Oncology', 'Hematology', 'Chemotherapy Unit', 'Immunotherapy'],
    status: 'Active',
    operatingHours: 'OPD: 09:00 AM - 06:00 PM • Day-Care: 07:00 AM - 09:00 PM'
  },
  {
    id: 'dept-gen',
    name: 'General Medicine & Preventive Health',
    code: 'GEN-08',
    headDoctor: 'Dr. Meera Iyer',
    doctorCount: 5,
    activeAppointments: 22,
    floor: 'Ground Floor',
    wing: 'Central Atrium',
    contactExtension: 'Ext: 1001 / 1005',
    description: 'First point of clinical intake, executive health checkup packages, acute infectious disease management, and family medicine.',
    specialties: ['Executive Health Checks', 'Infectious Diseases', 'Geriatric Care', 'Preventive Screening'],
    status: 'Active',
    operatingHours: '24/7 OPD & Urgent Care'
  }
];

export const DepartmentsManagementPage: React.FC = () => {
  const { users, appointments } = useApp();

  const [departments, setDepartments] = useState<HospitalDepartment[]>(() => {
    const saved = localStorage.getItem('medical_ai_departments_v1');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        return INITIAL_DEPARTMENTS;
      }
    }
    return INITIAL_DEPARTMENTS;
  });

  const [search, setSearch] = useState('');
  const [selectedWing, setSelectedWing] = useState('All');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [selectedDept, setSelectedDept] = useState<HospitalDepartment | null>(null);
  const [isDetailsModalOpen, setIsDetailsModalOpen] = useState(false);

  // Form State
  const [name, setName] = useState('');
  const [code, setCode] = useState('');
  const [headDoctor, setHeadDoctor] = useState('');
  const [floor, setFloor] = useState('Floor 1');
  const [wing, setWing] = useState('West Wing - Tower A');
  const [contactExtension, setContactExtension] = useState('');
  const [description, setDescription] = useState('');
  const [specialtiesText, setSpecialtiesText] = useState('');
  const [operatingHours, setOperatingHours] = useState('OPD: 09:00 AM - 06:00 PM');

  const saveDepartments = (newDepts: HospitalDepartment[]) => {
    setDepartments(newDepts);
    localStorage.setItem('medical_ai_departments_v1', JSON.stringify(newDepts));
  };

  const handleCreateDepartment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    const newDept: HospitalDepartment = {
      id: `dept-${Date.now()}`,
      name: name.trim(),
      code: code.trim() || `DEPT-${departments.length + 1}`,
      headDoctor: headDoctor.trim() || 'Dr. Assigned Specialist',
      doctorCount: 1,
      activeAppointments: 0,
      floor,
      wing,
      contactExtension: contactExtension.trim() || 'Ext: 1000',
      description: description.trim() || 'Comprehensive clinical department providing specialized outpatient and inpatient care.',
      specialties: specialtiesText ? specialtiesText.split(',').map(s => s.trim()).filter(Boolean) : ['Clinical Consultation'],
      status: 'Active',
      operatingHours: operatingHours.trim()
    };

    saveDepartments([newDept, ...departments]);
    setIsAddModalOpen(false);
    resetForm();
  };

  const resetForm = () => {
    setName('');
    setCode('');
    setHeadDoctor('');
    setFloor('Floor 1');
    setWing('West Wing - Tower A');
    setContactExtension('');
    setDescription('');
    setSpecialtiesText('');
    setOperatingHours('OPD: 09:00 AM - 06:00 PM');
  };

  const handleDeleteDepartment = (id: string) => {
    if (confirm('Are you sure you want to remove this department record?')) {
      const updated = departments.filter(d => d.id !== id);
      saveDepartments(updated);
      if (selectedDept?.id === id) {
        setIsDetailsModalOpen(false);
      }
    }
  };

  const filteredDepts = departments.filter(d => {
    const matchesSearch = d.name.toLowerCase().includes(search.toLowerCase()) ||
      d.headDoctor.toLowerCase().includes(search.toLowerCase()) ||
      d.code.toLowerCase().includes(search.toLowerCase()) ||
      d.description.toLowerCase().includes(search.toLowerCase());
    const matchesWing = selectedWing === 'All' || d.wing.includes(selectedWing) || d.floor.includes(selectedWing);
    return matchesSearch && matchesWing;
  });

  const doctors = users.filter(u => u.role === 'doctor');
  const totalAppointmentsCount = appointments.length;

  return (
    <div className="space-y-6 pb-12">
      
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-teal-900 via-slate-900 to-slate-950 p-6 sm:p-8 rounded-3xl text-white shadow-soft-md flex flex-col md:flex-row md:items-center justify-between gap-6 relative overflow-hidden">
        <div className="absolute right-0 top-0 w-80 h-80 bg-teal-500/10 rounded-full blur-3xl pointer-events-none" />
        
        <div className="space-y-2 relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-500/20 text-teal-300 text-xs font-semibold border border-teal-400/30">
            <Building2 className="w-3.5 h-3.5" />
            <span>Hospital Infrastructure & Clinical Wings</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            Clinical Departments Directory
          </h1>
          <p className="text-xs sm:text-sm text-slate-300 max-w-xl">
            Configure hospital faculties, specialized units, department heads, diagnostic extensions, and consultation load distribution.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 relative z-10">
          <button
            onClick={() => setIsAddModalOpen(true)}
            className="px-4 py-2.5 bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold rounded-xl text-xs shadow-md transition-all flex items-center gap-2"
          >
            <Plus className="w-4 h-4" />
            <span>Add Clinical Department</span>
          </button>
        </div>
      </div>

      {/* KPI Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-5 rounded-2xl bg-white border border-slate-200/80 shadow-soft-sm space-y-1">
          <div className="flex items-center justify-between text-slate-500">
            <span className="text-xs font-semibold text-slate-600">Active Departments</span>
            <Building2 className="w-4 h-4 text-teal-600" />
          </div>
          <p className="text-2xl font-bold text-slate-900">{departments.length}</p>
          <p className="text-[11px] text-teal-700 font-medium">100% Operational & Verified</p>
        </div>

        <div className="p-5 rounded-2xl bg-white border border-slate-200/80 shadow-soft-sm space-y-1">
          <div className="flex items-center justify-between text-slate-500">
            <span className="text-xs font-semibold text-slate-600">Specialist Faculty</span>
            <Stethoscope className="w-4 h-4 text-purple-600" />
          </div>
          <p className="text-2xl font-bold text-slate-900">{doctors.length} Doctors</p>
          <p className="text-[11px] text-purple-700 font-medium">Assigned across 8 specialties</p>
        </div>

        <div className="p-5 rounded-2xl bg-white border border-slate-200/80 shadow-soft-sm space-y-1">
          <div className="flex items-center justify-between text-slate-500">
            <span className="text-xs font-semibold text-slate-600">Active Consultations</span>
            <Calendar className="w-4 h-4 text-blue-600" />
          </div>
          <p className="text-2xl font-bold text-slate-900">{totalAppointmentsCount}</p>
          <p className="text-[11px] text-blue-700 font-medium">Cross-departmental schedule</p>
        </div>

        <div className="p-5 rounded-2xl bg-white border border-slate-200/80 shadow-soft-sm space-y-1">
          <div className="flex items-center justify-between text-slate-500">
            <span className="text-xs font-semibold text-slate-600">Infrastructure Health</span>
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
          </div>
          <p className="text-2xl font-bold text-emerald-700">Optimal</p>
          <p className="text-[11px] text-slate-500">Towers A & B Synchronized</p>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-soft-sm flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="relative w-full md:w-96">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search department, HOD, floor, or specialty..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 transition-all"
          />
        </div>

        <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto pb-1 md:pb-0 text-xs">
          <span className="font-semibold text-slate-500 text-xs flex items-center gap-1">
            <Filter className="w-3.5 h-3.5" />
            Filter:
          </span>
          {['All', 'Tower A', 'Tower B', 'Floor 1', 'Floor 2', 'Floor 3', 'Floor 4'].map((wingOption) => (
            <button
              key={wingOption}
              onClick={() => setSelectedWing(wingOption)}
              className={`px-3 py-1.5 rounded-xl font-semibold transition-all whitespace-nowrap text-xs ${
                selectedWing === wingOption
                  ? 'bg-teal-600 text-white shadow-sm'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {wingOption}
            </button>
          ))}
        </div>
      </div>

      {/* Departments Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredDepts.map((dept) => {
          // Find matching doctors in this department
          const matchingDocs = doctors.filter(d => 
            d.name === dept.headDoctor || 
            (d.specialization && d.specialization.toLowerCase().includes(dept.name.split(' ')[0].toLowerCase()))
          );

          // Find appointments in this department
          const deptAppointments = appointments.filter(a => 
            a.department?.toLowerCase() === dept.name.toLowerCase() ||
            a.department?.toLowerCase().includes(dept.name.split(' ')[0].toLowerCase())
          );

          return (
            <div
              key={dept.id}
              className="bg-white rounded-3xl border border-slate-200/80 shadow-soft-sm hover:shadow-soft-md transition-all duration-300 p-6 flex flex-col justify-between space-y-4 group border-t-4 border-t-teal-600"
            >
              <div className="space-y-3">
                
                {/* Top Badge & Code */}
                <div className="flex items-center justify-between">
                  <span className="px-2.5 py-0.5 rounded-md bg-teal-50 text-teal-800 text-[11px] font-mono font-bold border border-teal-200/60">
                    {dept.code}
                  </span>
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-[10px] font-bold border border-emerald-200">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                    {dept.status}
                  </span>
                </div>

                {/* Department Name & Description */}
                <div>
                  <h3 className="text-base font-bold text-slate-900 group-hover:text-teal-700 transition-colors">
                    {dept.name}
                  </h3>
                  <p className="text-xs text-slate-500 mt-1 line-clamp-2 leading-relaxed">
                    {dept.description}
                  </p>
                </div>

                {/* Head of Department */}
                <div className="p-3 bg-slate-50 rounded-2xl border border-slate-100 flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-purple-100 text-purple-800 flex items-center justify-center font-bold text-xs flex-shrink-0">
                    <Stethoscope className="w-4 h-4" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-[10px] uppercase font-bold tracking-wider text-slate-400">Head of Department (HOD)</p>
                    <p className="text-xs font-bold text-slate-800 truncate">{dept.headDoctor}</p>
                  </div>
                </div>

                {/* Specialties Tags */}
                <div className="space-y-1.5">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Key Clinical Specialties</p>
                  <div className="flex flex-wrap gap-1.5">
                    {dept.specialties.slice(0, 3).map((spec, idx) => (
                      <span
                        key={idx}
                        className="text-[10px] px-2 py-0.5 bg-slate-100 text-slate-700 rounded-md font-medium"
                      >
                        {spec}
                      </span>
                    ))}
                    {dept.specialties.length > 3 && (
                      <span className="text-[10px] px-1.5 py-0.5 bg-teal-50 text-teal-700 rounded-md font-bold">
                        +{dept.specialties.length - 3} more
                      </span>
                    )}
                  </div>
                </div>

                {/* Location & Contact Meta */}
                <div className="pt-2 border-t border-slate-100 space-y-1.5 text-xs text-slate-600">
                  <div className="flex items-center gap-2">
                    <MapPin className="w-3.5 h-3.5 text-teal-600 flex-shrink-0" />
                    <span className="truncate">{dept.floor} • {dept.wing}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Phone className="w-3.5 h-3.5 text-blue-600 flex-shrink-0" />
                    <span>{dept.contactExtension}</span>
                  </div>
                  <div className="flex items-center gap-2 text-[11px] text-slate-500">
                    <Clock className="w-3.5 h-3.5 text-purple-600 flex-shrink-0" />
                    <span className="truncate">{dept.operatingHours}</span>
                  </div>
                </div>

              </div>

              {/* Action Buttons */}
              <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setSelectedDept(dept);
                    setIsDetailsModalOpen(true);
                  }}
                  className="flex-1 py-2 bg-teal-50 hover:bg-teal-100 text-teal-800 font-bold rounded-xl text-xs transition-colors flex items-center justify-center gap-1.5"
                >
                  <span>View Details & Faculty</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => handleDeleteDepartment(dept.id)}
                  title="Remove Department"
                  className="p-2 hover:bg-rose-50 text-slate-400 hover:text-rose-600 rounded-xl transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>

            </div>
          );
        })}
      </div>

      {/* Add Department Modal */}
      {isAddModalOpen && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-3xl max-w-xl w-full p-6 sm:p-8 shadow-2xl border border-slate-100 space-y-5 max-h-[90vh] overflow-y-auto">
            
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 rounded-2xl bg-teal-100 text-teal-800 flex items-center justify-center font-bold">
                  <Building2 className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-900">Add Clinical Department</h3>
                  <p className="text-xs text-slate-500">Register a new hospital department or medical faculty</p>
                </div>
              </div>
              <button
                onClick={() => setIsAddModalOpen(false)}
                className="text-slate-400 hover:text-slate-600 text-lg font-bold p-1"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleCreateDepartment} className="space-y-4 text-xs">
              
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="sm:col-span-2 space-y-1">
                  <label className="font-semibold text-slate-700">Department Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Gastroenterology & Hepatology"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500"
                  />
                </div>
                <div className="space-y-1">
                  <label className="font-semibold text-slate-700">Department Code</label>
                  <input
                    type="text"
                    placeholder="e.g. GAST-09"
                    value={code}
                    onChange={(e) => setCode(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="font-semibold text-slate-700">Head of Department (HOD)</label>
                  <input
                    type="text"
                    placeholder="e.g. Dr. Ramesh Gupta"
                    value={headDoctor}
                    onChange={(e) => setHeadDoctor(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500"
                  />
                </div>
                <div className="space-y-1">
                  <label className="font-semibold text-slate-700">Contact / Extension Line</label>
                  <input
                    type="text"
                    placeholder="e.g. Ext: 3050 / 3052"
                    value={contactExtension}
                    onChange={(e) => setContactExtension(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="font-semibold text-slate-700">Floor Location</label>
                  <select
                    value={floor}
                    onChange={(e) => setFloor(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500"
                  >
                    <option value="Ground Floor">Ground Floor</option>
                    <option value="Floor 1">Floor 1</option>
                    <option value="Floor 2">Floor 2</option>
                    <option value="Floor 3">Floor 3</option>
                    <option value="Floor 4">Floor 4</option>
                    <option value="Floor 5">Floor 5</option>
                    <option value="Floor 6">Floor 6</option>
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="font-semibold text-slate-700">Hospital Wing / Building</label>
                  <select
                    value={wing}
                    onChange={(e) => setWing(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500"
                  >
                    <option value="West Wing - Tower A">West Wing - Tower A</option>
                    <option value="East Wing - Tower B">East Wing - Tower B</option>
                    <option value="North Wing - Tower A">North Wing - Tower A</option>
                    <option value="South Wing - Tower B">South Wing - Tower B</option>
                    <option value="Central Atrium">Central Atrium</option>
                  </select>
                </div>
              </div>

              <div className="space-y-1">
                <label className="font-semibold text-slate-700">Key Specialties (comma separated)</label>
                <input
                  type="text"
                  placeholder="e.g. Endoscopy, Liver Clinic, IBD Management, Pancreatology"
                  value={specialtiesText}
                  onChange={(e) => setSpecialtiesText(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500"
                />
              </div>

              <div className="space-y-1">
                <label className="font-semibold text-slate-700">Operating Hours & Schedule</label>
                <input
                  type="text"
                  placeholder="e.g. OPD: 08:30 AM - 07:00 PM • 24/7 Endoscopy Emergency"
                  value={operatingHours}
                  onChange={(e) => setOperatingHours(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500"
                />
              </div>

              <div className="space-y-1">
                <label className="font-semibold text-slate-700">Description & Clinical Scope</label>
                <textarea
                  rows={3}
                  placeholder="Enter details about facilities, lab equipment, and treatment capabilities..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500"
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold rounded-xl text-xs transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-teal-600 hover:bg-teal-700 text-white font-bold rounded-xl text-xs shadow-md shadow-teal-600/20 transition-all flex items-center gap-1.5"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Create Department</span>
                </button>
              </div>

            </form>

          </div>
        </div>
      )}

      {/* Details & Faculty Modal */}
      {isDetailsModalOpen && selectedDept && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl border border-slate-100 space-y-6 max-h-[90vh] overflow-y-auto">
            
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-teal-100 text-teal-800 flex items-center justify-center font-bold">
                  <Building2 className="w-6 h-6" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="text-lg font-bold text-slate-900">{selectedDept.name}</h3>
                    <span className="px-2 py-0.5 rounded bg-teal-50 text-teal-800 font-mono text-[10px] font-bold">
                      {selectedDept.code}
                    </span>
                  </div>
                  <p className="text-xs text-slate-500">{selectedDept.floor} • {selectedDept.wing}</p>
                </div>
              </div>
              <button
                onClick={() => setIsDetailsModalOpen(false)}
                className="text-slate-400 hover:text-slate-600 text-lg font-bold p-1"
              >
                ✕
              </button>
            </div>

            {/* Department Summary */}
            <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 space-y-2 text-xs">
              <p className="text-slate-700 leading-relaxed font-normal">{selectedDept.description}</p>
              <div className="grid grid-cols-2 gap-3 pt-2 text-slate-600 border-t border-slate-200/60 text-xs">
                <div>
                  <span className="text-slate-400 block text-[10px] font-bold uppercase">Extension & Hotline</span>
                  <span className="font-semibold text-slate-800">{selectedDept.contactExtension}</span>
                </div>
                <div>
                  <span className="text-slate-400 block text-[10px] font-bold uppercase">Working Hours</span>
                  <span className="font-semibold text-slate-800">{selectedDept.operatingHours}</span>
                </div>
              </div>
            </div>

            {/* Specialties */}
            <div className="space-y-2">
              <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider">Clinical Specializations & Services</h4>
              <div className="flex flex-wrap gap-2">
                {selectedDept.specialties.map((spec, i) => (
                  <span
                    key={i}
                    className="px-3 py-1 bg-teal-50 text-teal-800 border border-teal-200/70 rounded-xl text-xs font-semibold"
                  >
                    ✓ {spec}
                  </span>
                ))}
              </div>
            </div>

            {/* Assigned Doctors in Faculty */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider">Department Faculty & Specialists</h4>
                <span className="text-[11px] text-teal-700 font-semibold">
                  {doctors.filter(d => d.specialization && d.specialization.toLowerCase().includes(selectedDept.name.split(' ')[0].toLowerCase())).length || 1} Active Doctors
                </span>
              </div>

              <div className="divide-y divide-slate-100 border border-slate-100 rounded-2xl overflow-hidden text-xs">
                {doctors.map((doc) => (
                  <div key={doc.id} className="p-3.5 bg-white hover:bg-slate-50 flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-xl bg-teal-100 text-teal-800 flex items-center justify-center font-bold text-xs">
                        {doc.name.replace('Dr. ', '').split(' ').map(n => n[0]).join('')}
                      </div>
                      <div>
                        <p className="font-bold text-slate-900">{doc.name}</p>
                        <p className="text-[11px] text-teal-700 font-medium">{doc.specialization || 'Clinical Specialist'}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <span className="text-[11px] font-semibold text-slate-600">{doc.experienceYears || 12} Yrs Exp</span>
                      <p className="text-[10px] text-emerald-600 font-bold">★ {doc.rating || 4.9} Rating</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setIsDetailsModalOpen(false)}
                className="px-5 py-2.5 bg-teal-600 hover:bg-teal-700 text-white font-bold rounded-xl text-xs transition-colors"
              >
                Close Window
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
};
