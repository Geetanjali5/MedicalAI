import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  Calendar as CalendarIcon,
  Clock,
  User,
  Stethoscope,
  Building,
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
  Video,
  MapPin,
  Sparkles,
  FileText
} from 'lucide-react';

interface BookAppointmentPageProps {
  onNavigate: (tab: string) => void;
}

const DEPARTMENTS = [
  { id: 'Cardiology', name: 'Cardiology', icon: '❤️', desc: 'Heart and cardiovascular care' },
  { id: 'Neurology', name: 'Neurology & Neurosciences', icon: '🧠', desc: 'Brain, nerves and headache disorders' },
  { id: 'Endocrinology', name: 'Endocrinology & Diabetology', icon: '🩺', desc: 'Diabetes, thyroid & metabolic health' },
  { id: 'Pulmonology', name: 'Pulmonology & Respiratory', icon: '🫁', desc: 'Lungs, asthma & respiratory care' },
  { id: 'Orthopedics', name: 'Orthopedics & Sports Medicine', icon: '🦴', desc: 'Joints, spine & sports rehabilitation' },
  { id: 'General Medicine', name: 'General Internal Medicine', icon: '🏥', desc: 'Primary care & routine wellness' },
];

const TIME_SLOTS = [
  '09:00 AM', '09:30 AM', '10:00 AM', '10:30 AM', '11:15 AM', '11:45 AM',
  '02:00 PM', '02:30 PM', '03:15 PM', '04:00 PM', '04:45 PM', '05:30 PM'
];

export const BookAppointmentPage: React.FC<BookAppointmentPageProps> = ({ onNavigate }) => {
  const { users, bookAppointment, currentUser } = useApp();

  const [step, setStep] = useState(1);
  const [selectedDept, setSelectedDept] = useState('Cardiology');
  const [selectedDoctorId, setSelectedDoctorId] = useState('doc-101');
  const [selectedDate, setSelectedDate] = useState('2026-09-28');
  const [selectedTime, setSelectedTime] = useState('10:30 AM');
  const [appointmentType, setAppointmentType] = useState<'In-Person Consultation' | 'Video Consultation' | 'Follow-up'>('In-Person Consultation');
  const [symptoms, setSymptoms] = useState('');
  const [confirmedAppointment, setConfirmedAppointment] = useState<any | null>(null);

  // Doctors in selected department
  const doctors = users.filter(u => u.role === 'doctor');
  const filteredDoctors = doctors.filter(d => 
    !selectedDept || d.specialization?.toLowerCase().includes(selectedDept.toLowerCase()) || d.specialization?.toLowerCase().includes('internal medicine')
  );

  const selectedDoctor = users.find(u => u.id === selectedDoctorId) || doctors[0];

  const handleNext = () => setStep(prev => prev + 1);
  const handlePrev = () => setStep(prev => prev - 1);

  const handleConfirm = () => {
    const apt = bookAppointment({
      patientId: currentUser?.id || 'pat-1024',
      patientName: currentUser?.name || 'Rahul Sharma',
      patientAge: 36,
      patientGender: currentUser?.gender || 'Male',
      doctorId: selectedDoctor.id,
      doctorName: selectedDoctor.name,
      doctorSpecialization: selectedDoctor.specialization || selectedDept,
      department: selectedDept,
      date: selectedDate,
      time: selectedTime,
      type: appointmentType,
      status: 'Scheduled',
      symptoms: symptoms || 'Routine consultation and wellness review.',
      roomNumber: appointmentType === 'In-Person Consultation' ? 'Suite 302, OPD Block B' : undefined,
      meetingLink: appointmentType === 'Video Consultation' ? `https://telehealth.medicalai.com/room/${Date.now()}` : undefined
    });

    setConfirmedAppointment(apt);
    setStep(6);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 pb-12">
      
      {/* Title */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Book an Appointment</h1>
          <p className="text-xs text-slate-500">Schedule in-person or video consultations with verified medical specialists</p>
        </div>
        <button
          onClick={() => onNavigate('appointments')}
          className="text-xs font-semibold text-teal-600 hover:text-teal-700"
        >
          View My Appointments →
        </button>
      </div>

      {/* 6-Step Stepper Progress */}
      {step <= 5 && (
        <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-soft-sm">
          <div className="flex items-center justify-between relative">
            <div className="absolute left-0 top-1/2 -translate-y-1/2 w-full h-1 bg-slate-100 -z-0" />
            
            {[
              { num: 1, label: 'Department' },
              { num: 2, label: 'Doctor' },
              { num: 3, label: 'Date' },
              { num: 4, label: 'Time' },
              { num: 5, label: 'Summary' },
            ].map((s) => (
              <div key={s.num} className="relative z-10 flex flex-col items-center gap-1.5 bg-white px-2">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs transition-colors ${
                  step === s.num
                    ? 'bg-teal-600 text-white ring-4 ring-teal-100'
                    : step > s.num
                    ? 'bg-emerald-500 text-white'
                    : 'bg-slate-100 text-slate-400'
                }`}>
                  {step > s.num ? <CheckCircle2 className="w-4 h-4" /> : s.num}
                </div>
                <span className={`text-[11px] font-semibold hidden sm:inline ${
                  step === s.num ? 'text-teal-700' : 'text-slate-500'
                }`}>
                  {s.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Step Contents */}
      <div className="bg-white rounded-3xl border border-slate-200/80 shadow-soft p-6 sm:p-8">
        
        {/* STEP 1: Select Department */}
        {step === 1 && (
          <div className="space-y-6">
            <div className="space-y-1">
              <h3 className="text-lg font-bold text-slate-900">Step 1: Select Department</h3>
              <p className="text-xs text-slate-500">Choose the clinical specialty for your medical consultation</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {DEPARTMENTS.map((dept) => (
                <div
                  key={dept.id}
                  onClick={() => { setSelectedDept(dept.id); }}
                  className={`p-5 rounded-2xl border cursor-pointer transition-all flex items-start gap-4 ${
                    selectedDept === dept.id
                      ? 'border-teal-600 bg-teal-50/40 ring-2 ring-teal-500/20 shadow-soft-sm'
                      : 'border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  <span className="text-2xl">{dept.icon}</span>
                  <div>
                    <p className="font-bold text-sm text-slate-900">{dept.name}</p>
                    <p className="text-xs text-slate-500 mt-1">{dept.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex justify-end pt-4">
              <button
                onClick={handleNext}
                className="px-6 py-2.5 bg-teal-600 hover:bg-teal-700 text-white font-semibold rounded-xl text-xs flex items-center gap-2"
              >
                <span>Continue to Select Doctor</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* STEP 2: Select Doctor */}
        {step === 2 && (
          <div className="space-y-6">
            <div className="space-y-1">
              <h3 className="text-lg font-bold text-slate-900">Step 2: Choose Specialist in {selectedDept}</h3>
              <p className="text-xs text-slate-500">Verified doctors available for appointment</p>
            </div>

            <div className="space-y-3">
              {filteredDoctors.map((doc) => (
                <div
                  key={doc.id}
                  onClick={() => setSelectedDoctorId(doc.id)}
                  className={`p-4 sm:p-5 rounded-2xl border cursor-pointer transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
                    selectedDoctorId === doc.id
                      ? 'border-teal-600 bg-teal-50/40 ring-2 ring-teal-500/20 shadow-soft-sm'
                      : 'border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-teal-100 text-teal-800 flex items-center justify-center font-bold text-sm flex-shrink-0">
                      {doc.name.replace('Dr. ', '').split(' ').map(n => n[0]).join('')}
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <p className="font-bold text-sm text-slate-900">{doc.name}</p>
                        <span className="text-[10px] font-bold bg-emerald-50 text-emerald-700 px-2 py-0.5 rounded">
                          ★ {doc.rating || 4.9}
                        </span>
                      </div>
                      <p className="text-xs text-teal-700 font-medium">{doc.specialization}</p>
                      <p className="text-[11px] text-slate-500 mt-0.5">{doc.hospital} • {doc.experienceYears || 12} yrs exp</p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between sm:justify-end gap-4 border-t sm:border-t-0 pt-2 sm:pt-0">
                    <div className="text-right">
                      <p className="text-xs text-slate-500">Consultation Fee</p>
                      <p className="font-bold text-sm text-slate-900">₹{doc.consultationFee || 1200}</p>
                    </div>
                    <div className={`w-5 h-5 rounded-full flex items-center justify-center border ${
                      selectedDoctorId === doc.id ? 'bg-teal-600 border-teal-600 text-white' : 'border-slate-300'
                    }`}>
                      {selectedDoctorId === doc.id && <CheckCircle2 className="w-3.5 h-3.5" />}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-slate-100">
              <button
                onClick={handlePrev}
                className="px-4 py-2 text-xs font-semibold text-slate-600 hover:text-slate-900 flex items-center gap-1.5"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Back</span>
              </button>
              <button
                onClick={handleNext}
                className="px-6 py-2.5 bg-teal-600 hover:bg-teal-700 text-white font-semibold rounded-xl text-xs flex items-center gap-2"
              >
                <span>Continue to Date</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* STEP 3: Select Date */}
        {step === 3 && (
          <div className="space-y-6">
            <div className="space-y-1">
              <h3 className="text-lg font-bold text-slate-900">Step 3: Select Consultation Date</h3>
              <p className="text-xs text-slate-500">Choose a convenient date for your visit with {selectedDoctor.name}</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 items-center">
              <div className="space-y-2">
                <label className="text-xs font-semibold text-slate-700">Choose Date</label>
                <input
                  type="date"
                  min="2026-09-25"
                  value={selectedDate}
                  onChange={(e) => setSelectedDate(e.target.value)}
                  className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-800 focus:ring-2 focus:ring-teal-500/20 focus:border-teal-600"
                />
              </div>

              <div className="p-4 rounded-2xl bg-teal-50/50 border border-teal-100 space-y-2 text-xs">
                <p className="font-bold text-teal-900">Physician Working Days</p>
                <p className="text-slate-600">
                  {selectedDoctor.name} is available on {selectedDoctor.availableDays?.join(', ') || 'Monday through Friday'}.
                </p>
                <p className="text-teal-700 font-medium">Same-day slots are subject to triage priority.</p>
              </div>
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-slate-100">
              <button
                onClick={handlePrev}
                className="px-4 py-2 text-xs font-semibold text-slate-600 hover:text-slate-900 flex items-center gap-1.5"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Back</span>
              </button>
              <button
                onClick={handleNext}
                disabled={!selectedDate}
                className="px-6 py-2.5 bg-teal-600 hover:bg-teal-700 disabled:opacity-50 text-white font-semibold rounded-xl text-xs flex items-center gap-2"
              >
                <span>Select Time Slot</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* STEP 4: Select Time */}
        {step === 4 && (
          <div className="space-y-6">
            <div className="space-y-1">
              <h3 className="text-lg font-bold text-slate-900">Step 4: Select Time Slot</h3>
              <p className="text-xs text-slate-500">Available consultation intervals for {selectedDate}</p>
            </div>

            <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
              {TIME_SLOTS.map((slot) => (
                <button
                  key={slot}
                  type="button"
                  onClick={() => setSelectedTime(slot)}
                  className={`p-3 rounded-xl border text-xs font-semibold transition-all flex items-center justify-center gap-2 ${
                    selectedTime === slot
                      ? 'bg-teal-600 text-white border-teal-600 shadow-sm shadow-teal-600/30 ring-2 ring-teal-500/20'
                      : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  <Clock className="w-3.5 h-3.5" />
                  <span>{slot}</span>
                </button>
              ))}
            </div>

            <div className="space-y-3 pt-2">
              <label className="text-xs font-bold text-slate-700">Appointment Mode</label>
              <div className="grid grid-cols-3 gap-3">
                {[
                  { id: 'In-Person Consultation', icon: Building, desc: 'Clinic visit' },
                  { id: 'Video Consultation', icon: Video, desc: 'Telehealth call' },
                  { id: 'Follow-up', icon: Stethoscope, desc: 'Progress review' }
                ].map((mode) => (
                  <button
                    key={mode.id}
                    type="button"
                    onClick={() => setAppointmentType(mode.id as any)}
                    className={`p-3 rounded-xl border text-left text-xs transition-all ${
                      appointmentType === mode.id
                        ? 'border-teal-600 bg-teal-50/50 font-bold text-teal-900'
                        : 'border-slate-200 text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    <p className="font-semibold">{mode.id}</p>
                    <p className="text-[10px] text-slate-500 font-normal">{mode.desc}</p>
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-slate-100">
              <button
                onClick={handlePrev}
                className="px-4 py-2 text-xs font-semibold text-slate-600 hover:text-slate-900 flex items-center gap-1.5"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Back</span>
              </button>
              <button
                onClick={handleNext}
                className="px-6 py-2.5 bg-teal-600 hover:bg-teal-700 text-white font-semibold rounded-xl text-xs flex items-center gap-2"
              >
                <span>Review Summary</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* STEP 5: Summary */}
        {step === 5 && (
          <div className="space-y-6">
            <div className="space-y-1">
              <h3 className="text-lg font-bold text-slate-900">Step 5: Review & Confirm Appointment</h3>
              <p className="text-xs text-slate-500">Please verify your booking details before confirmation</p>
            </div>

            <div className="p-6 rounded-2xl bg-slate-50/80 border border-slate-200/80 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div>
                  <p className="text-slate-500 font-medium">Specialist</p>
                  <p className="text-sm font-bold text-slate-900 mt-0.5">{selectedDoctor.name}</p>
                  <p className="text-teal-700 font-medium">{selectedDoctor.specialization}</p>
                </div>
                <div>
                  <p className="text-slate-500 font-medium">Department</p>
                  <p className="text-sm font-bold text-slate-900 mt-0.5">{selectedDept}</p>
                  <p className="text-slate-500">{selectedDoctor.hospital}</p>
                </div>
                <div>
                  <p className="text-slate-500 font-medium">Date & Time</p>
                  <p className="text-sm font-bold text-slate-900 mt-0.5">{selectedDate} at {selectedTime}</p>
                </div>
                <div>
                  <p className="text-slate-500 font-medium">Mode</p>
                  <p className="text-sm font-bold text-teal-700 mt-0.5">{appointmentType}</p>
                </div>
              </div>

              <div className="space-y-1.5 pt-2 border-t border-slate-200">
                <label className="text-xs font-semibold text-slate-700">Reason for Visit / Symptoms (Optional)</label>
                <textarea
                  rows={2}
                  value={symptoms}
                  onChange={(e) => setSymptoms(e.target.value)}
                  placeholder="e.g. Follow-up on blood pressure and discussing latest lab results."
                  className="w-full p-3 bg-white border border-slate-200 rounded-xl text-xs text-slate-800 focus:ring-2 focus:ring-teal-500/20 focus:border-teal-600"
                />
              </div>
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-slate-100">
              <button
                onClick={handlePrev}
                className="px-4 py-2 text-xs font-semibold text-slate-600 hover:text-slate-900 flex items-center gap-1.5"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Back</span>
              </button>
              <button
                onClick={handleConfirm}
                className="px-8 py-3 bg-teal-600 hover:bg-teal-700 text-white font-bold rounded-xl text-xs shadow-md shadow-teal-600/30 flex items-center gap-2"
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>Confirm Appointment</span>
              </button>
            </div>
          </div>
        )}

        {/* STEP 6: Confirmation Screen */}
        {step === 6 && confirmedAppointment && (
          <div className="text-center py-8 space-y-6 animate-in zoom-in-95 duration-200">
            <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 mx-auto flex items-center justify-center shadow-lg shadow-emerald-500/10">
              <CheckCircle2 className="w-8 h-8" />
            </div>

            <div className="space-y-2">
              <span className="px-3 py-1 text-xs font-bold bg-emerald-50 text-emerald-700 rounded-full border border-emerald-200">
                Confirmed & Synchronized
              </span>
              <h2 className="text-2xl font-bold text-slate-900">
                Appointment Booked Successfully!
              </h2>
              <p className="text-xs text-slate-500 max-w-md mx-auto">
                Your consultation has been added to Dr. {confirmedAppointment.doctorName.replace('Dr. ', '')}'s schedule and saved directly to the database.
              </p>
            </div>

            <div className="max-w-md mx-auto p-5 rounded-2xl bg-slate-50 border border-slate-200 text-left text-xs space-y-2.5">
              <div className="flex justify-between">
                <span className="text-slate-500">Doctor:</span>
                <span className="font-bold text-slate-900">{confirmedAppointment.doctorName}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Department:</span>
                <span className="font-semibold text-slate-800">{confirmedAppointment.department}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Date & Slot:</span>
                <span className="font-bold text-slate-900">{confirmedAppointment.date} • {confirmedAppointment.time}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Appointment Type:</span>
                <span className="font-semibold text-teal-700">{confirmedAppointment.type}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Booking Ref:</span>
                <span className="font-mono text-slate-600">{confirmedAppointment.id}</span>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => {
                  const cleanDate = confirmedAppointment.date.replace(/-/g, '');
                  const ics = [
                    'BEGIN:VCALENDAR',
                    'VERSION:2.0',
                    'PRODID:-//MedicalAI//Appointment//EN',
                    'BEGIN:VEVENT',
                    `UID:${confirmedAppointment.id}@medicalai.com`,
                    `DTSTART;VALUE=DATE:${cleanDate}`,
                    `SUMMARY:Consultation with ${confirmedAppointment.doctorName}`,
                    `DESCRIPTION:${confirmedAppointment.department} - ${confirmedAppointment.type} at ${confirmedAppointment.time}`,
                    'END:VEVENT',
                    'END:VCALENDAR'
                  ].join('\r\n');
                  const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
                  const url = URL.createObjectURL(blob);
                  const a = document.createElement('a');
                  a.href = url;
                  a.download = `Appointment_${confirmedAppointment.id}.ics`;
                  document.body.appendChild(a);
                  a.click();
                  document.body.removeChild(a);
                  URL.revokeObjectURL(url);
                }}
                className="px-5 py-2.5 bg-white hover:bg-slate-100 text-slate-700 font-semibold rounded-xl text-xs border border-slate-200 shadow-soft-sm transition-colors"
              >
                Add to Calendar (.ics)
              </button>
              <button
                type="button"
                onClick={() => onNavigate('appointments')}
                className="px-6 py-2.5 bg-teal-600 hover:bg-teal-700 text-white font-semibold rounded-xl text-xs shadow-md transition-colors"
              >
                View Appointment & Slip
              </button>
            </div>
          </div>
        )}

      </div>

    </div>
  );
};
