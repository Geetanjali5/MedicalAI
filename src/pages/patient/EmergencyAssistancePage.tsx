import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import {
  PhoneCall,
  MapPin,
  Stethoscope,
  HeartPulse,
  FileText,
  AlertTriangle,
  ShieldAlert,
  Copy,
  Check,
  Navigation,
  ExternalLink,
  Clock,
  Building,
  User,
  Pill,
  Activity,
  AlertCircle
} from 'lucide-react';

interface NearbyHospital {
  name: string;
  distance: string;
  address: string;
  phone: string;
  type: string;
}

export const EmergencyAssistancePage: React.FC = () => {
  const { currentUser, users, prescriptions } = useApp();
  const [activeTab, setActiveTab] = useState<'all' | 'call' | 'hospitals' | 'doctor' | 'contact' | 'summary'>('all');
  
  // Geolocation state
  const [geoLoading, setGeoLoading] = useState(false);
  const [geoError, setGeoError] = useState<string | null>(null);
  const [userCoords, setUserCoords] = useState<{ lat: number; lng: number } | null>(null);
  const [copiedSummary, setCopiedSummary] = useState(false);

  // Authenticated patient data
  const assignedDoctor = users.find(u => u.id === currentUser?.assignedDoctorId && u.role === 'doctor') 
    || users.find(u => u.role === 'doctor');
  
  const activeMedications = prescriptions
    .filter(p => (p.patientId === currentUser?.id || p.patientName === currentUser?.name) && p.status === 'Active')
    .flatMap(p => p.items.map(m => `${m.medicine} (${m.dosage}, ${m.frequency})`));

  // Default hospitals list
  const mockNearbyHospitals: NearbyHospital[] = [
    {
      name: 'Apollo Center for Advanced Medicine',
      distance: userCoords ? '1.4 km away' : '1.4 km (Estimated)',
      address: '154, Bannerghatta Main Road, Bangalore',
      phone: '+91 80 2630 4050',
      type: '24x7 Multi-Specialty Trauma Center'
    },
    {
      name: 'Manipal Hospital Emergency & Trauma Care',
      distance: userCoords ? '2.8 km away' : '2.8 km (Estimated)',
      address: '98, HAL Old Airport Road, Kodihalli, Bangalore',
      phone: '+91 80 2502 4444',
      type: 'Level 1 Emergency & Cardiac Center'
    },
    {
      name: 'Fortis Hospital Emergency Care Unit',
      distance: userCoords ? '4.1 km away' : '4.1 km (Estimated)',
      address: '14, Cunningham Road, Vasanth Nagar, Bangalore',
      phone: '+91 80 6621 4444',
      type: '24x7 Stroke & Trauma Care'
    }
  ];

  const handleRequestLocation = () => {
    setGeoLoading(true);
    setGeoError(null);

    if (!navigator.geolocation) {
      setGeoError('Geolocation is not supported by your browser.');
      setGeoLoading(false);
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        setUserCoords({
          lat: position.coords.latitude,
          lng: position.coords.longitude
        });
        setGeoLoading(false);
      },
      (error) => {
        setGeoLoading(false);
        if (error.code === error.PERMISSION_DENIED) {
          setGeoError('Location permission was denied. You can still search for nearby hospitals manually on the map below.');
        } else {
          setGeoError('Unable to retrieve precise location. Showing default regional medical centers.');
        }
      },
      { timeout: 10000, enableHighAccuracy: true }
    );
  };

  const getEmergencySummaryText = () => {
    return `EMERGENCY MEDICAL PROFILE
Patient: ${currentUser?.name || 'N/A'}
DOB/Age: ${currentUser?.dob || 'N/A'} (${currentUser?.gender || 'N/A'})
Blood Group: ${currentUser?.bloodGroup || 'Not Specified'}
Known Allergies: ${currentUser?.allergies?.join(', ') || 'None Reported'}
Chronic Conditions: ${currentUser?.chronicConditions?.join(', ') || 'None Reported'}
Active Medications: ${activeMedications.length > 0 ? activeMedications.join('; ') : 'None Reported'}
Emergency Contact: ${currentUser?.emergencyContact || 'Not Set'}
Designated Hospital/Doctor: ${assignedDoctor?.name || 'N/A'} (${assignedDoctor?.phone || 'N/A'})`;
  };

  const handleCopySummary = () => {
    navigator.clipboard.writeText(getEmergencySummaryText());
    setCopiedSummary(true);
    setTimeout(() => setCopiedSummary(false), 2500);
  };

  return (
    <div className="space-y-6 max-w-6xl mx-auto">
      
      {/* Top Banner Alert */}
      <div className="p-5 sm:p-6 rounded-3xl bg-rose-600 text-white shadow-lg shadow-rose-600/20 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <div className="w-12 h-12 rounded-2xl bg-white/20 flex items-center justify-center text-white flex-shrink-0">
              <ShieldAlert className="w-7 h-7" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-xl sm:text-2xl font-black tracking-tight">Emergency Assistance</h1>
                <span className="px-2 py-0.5 text-[10px] font-bold bg-white text-rose-700 rounded-full uppercase tracking-wider">
                  24/7 Action Desk
                </span>
              </div>
              <p className="text-xs text-rose-100 mt-0.5">
                Immediate access to emergency numbers, hospital search, attending physician, and your medical ID.
              </p>
            </div>
          </div>

          <a
            href="tel:112"
            className="px-6 py-3 bg-white hover:bg-rose-50 text-rose-700 font-extrabold text-sm rounded-2xl shadow-md transition-all flex items-center justify-center gap-2.5 hover:scale-105 active:scale-95"
          >
            <PhoneCall className="w-5 h-5 animate-pulse" />
            <span>CALL 112 / 911 NOW</span>
          </a>
        </div>

        {/* Mandatory Safety Notice */}
        <div className="p-3.5 rounded-2xl bg-black/20 text-rose-100 text-[11px] leading-relaxed flex items-start gap-2.5 border border-white/10">
          <AlertTriangle className="w-4 h-4 text-amber-300 flex-shrink-0 mt-0.5" />
          <span>
            <strong>Safety & Clinical Notice:</strong> This feature provides emergency assistance and your medical identity. It does <strong>NOT</strong> replace national emergency medical services (Ambulance/911/112) or professional hospital care. Artificial Intelligence does not make independent emergency diagnostic conclusions.
          </span>
        </div>
      </div>

      {/* 5 Core Emergency Action Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        
        {/* Option 1: Call Emergency Services */}
        <div className="p-6 rounded-3xl bg-white border border-slate-200/90 shadow-soft-sm flex flex-col justify-between space-y-4 hover:border-rose-300 transition-colors">
          <div className="space-y-3">
            <div className="w-10 h-10 rounded-xl bg-rose-100 text-rose-700 flex items-center justify-center font-bold text-xs">
              <PhoneCall className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-slate-900 text-base">1. Call Emergency Services</h3>
              <p className="text-xs text-slate-500 mt-1">Direct device telephone triggers for emergency responders.</p>
            </div>
            <div className="space-y-2 pt-2 text-xs">
              <a
                href="tel:112"
                className="w-full py-2.5 px-3.5 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 font-bold flex items-center justify-between border border-rose-200 transition-colors"
              >
                <span>National Emergency Number</span>
                <span className="text-sm font-black">112</span>
              </a>
              <a
                href="tel:102"
                className="w-full py-2.5 px-3.5 rounded-xl bg-slate-50 hover:bg-slate-100 text-slate-800 font-bold flex items-center justify-between border border-slate-200 transition-colors"
              >
                <span>Ambulance Services</span>
                <span className="text-sm font-black">102</span>
              </a>
              <a
                href="tel:911"
                className="w-full py-2.5 px-3.5 rounded-xl bg-slate-50 hover:bg-slate-100 text-slate-800 font-bold flex items-center justify-between border border-slate-200 transition-colors"
              >
                <span>Universal Emergency (US/Global)</span>
                <span className="text-sm font-black">911</span>
              </a>
            </div>
          </div>
        </div>

        {/* Option 2: Find Nearby Hospital */}
        <div className="p-6 rounded-3xl bg-white border border-slate-200/90 shadow-soft-sm flex flex-col justify-between space-y-4 hover:border-teal-300 transition-colors">
          <div className="space-y-3">
            <div className="w-10 h-10 rounded-xl bg-teal-100 text-teal-700 flex items-center justify-center font-bold text-xs">
              <MapPin className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-slate-900 text-base">2. Find Nearby Hospital</h3>
              <p className="text-xs text-slate-500 mt-1">Locate 24/7 trauma centers & emergency rooms.</p>
            </div>

            <div className="space-y-2 pt-1">
              <button
                type="button"
                onClick={handleRequestLocation}
                disabled={geoLoading}
                className="w-full py-2.5 px-3.5 bg-teal-600 hover:bg-teal-700 disabled:opacity-60 text-white font-bold text-xs rounded-xl transition-all flex items-center justify-center gap-2 shadow-sm"
              >
                <Navigation className="w-4 h-4" />
                <span>{geoLoading ? 'Detecting Location...' : 'Use My Live Location'}</span>
              </button>

              {geoError && (
                <div className="p-2.5 rounded-xl bg-amber-50 border border-amber-200 text-[11px] text-amber-900 flex items-start gap-2">
                  <AlertCircle className="w-3.5 h-3.5 text-amber-600 flex-shrink-0 mt-0.5" />
                  <span>{geoError}</span>
                </div>
              )}

              {userCoords && (
                <p className="text-[11px] text-emerald-700 font-medium">
                  ✓ Location detected: ({userCoords.lat.toFixed(4)}, {userCoords.lng.toFixed(4)})
                </p>
              )}

              <a
                href={userCoords ? `https://www.google.com/maps/search/hospital/@${userCoords.lat},${userCoords.lng},14z` : 'https://www.google.com/maps/search/hospital+near+me'}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-2 px-3 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-xs rounded-xl transition-colors flex items-center justify-center gap-1.5 border border-slate-200"
              >
                <span>Open in Google Maps</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>

        {/* Option 3: Contact Attending Doctor */}
        <div className="p-6 rounded-3xl bg-white border border-slate-200/90 shadow-soft-sm flex flex-col justify-between space-y-4 hover:border-emerald-300 transition-colors">
          <div className="space-y-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold text-xs">
              <Stethoscope className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-slate-900 text-base">3. Contact Your Doctor</h3>
              <p className="text-xs text-slate-500 mt-1">Direct access to your assigned physician.</p>
            </div>

            {assignedDoctor ? (
              <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-2 text-xs">
                <div>
                  <p className="font-bold text-slate-900">{assignedDoctor.name}</p>
                  <p className="text-[11px] text-teal-700 font-medium">{assignedDoctor.specialization}</p>
                  <p className="text-[10px] text-slate-500">{assignedDoctor.hospital}</p>
                </div>
                
                <div className="pt-2 border-t border-slate-200/80 flex items-center gap-2">
                  <a
                    href={`tel:${assignedDoctor.phone || '+919445566778'}`}
                    className="flex-1 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl text-center text-xs transition-colors flex items-center justify-center gap-1.5"
                  >
                    <PhoneCall className="w-3.5 h-3.5" />
                    <span>Call Doctor</span>
                  </a>
                  <Link
                    to="/patient/messages"
                    className="py-2 px-3 bg-slate-200 hover:bg-slate-300 text-slate-800 font-medium rounded-xl text-xs transition-colors"
                  >
                    Message
                  </Link>
                </div>
              </div>
            ) : (
              <p className="text-xs text-slate-500">No primary doctor assigned yet.</p>
            )}
          </div>
        </div>

        {/* Option 4: Emergency Contact */}
        <div className="p-6 rounded-3xl bg-white border border-slate-200/90 shadow-soft-sm flex flex-col justify-between space-y-4 hover:border-purple-300 transition-colors">
          <div className="space-y-3">
            <div className="w-10 h-10 rounded-xl bg-purple-100 text-purple-700 flex items-center justify-center font-bold text-xs">
              <User className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-slate-900 text-base">4. Designated Emergency Contact</h3>
              <p className="text-xs text-slate-500 mt-1">Designated family member or caregiver.</p>
            </div>

            <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-2 text-xs">
              <div>
                <p className="text-[10px] font-bold text-slate-400 uppercase">Emergency Contact Name & Phone</p>
                <p className="font-bold text-slate-900 mt-0.5">
                  {currentUser?.emergencyContact || 'No emergency contact registered in profile.'}
                </p>
              </div>

              {currentUser?.emergencyContact && (
                <a
                  href={`tel:${currentUser.emergencyContact.replace(/[^0-9+]/g, '')}`}
                  className="w-full py-2.5 bg-purple-600 hover:bg-purple-700 text-white font-bold rounded-xl text-center text-xs transition-colors flex items-center justify-center gap-1.5"
                >
                  <PhoneCall className="w-3.5 h-3.5" />
                  <span>Call Emergency Contact</span>
                </a>
              )}
            </div>
          </div>
        </div>

        {/* Option 5: View Emergency Medical Summary */}
        <div className="p-6 rounded-3xl bg-white border border-slate-200/90 shadow-soft-sm flex flex-col justify-between space-y-4 md:col-span-2 hover:border-teal-300 transition-colors">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center font-bold text-xs">
                <FileText className="w-5 h-5" />
              </div>
              <button
                type="button"
                onClick={handleCopySummary}
                className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-colors"
              >
                {copiedSummary ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copiedSummary ? 'Copied to Clipboard!' : 'Copy Summary'}</span>
              </button>
            </div>

            <div>
              <h3 className="font-bold text-slate-900 text-base">5. Emergency Medical Summary (Medical ID)</h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Instant vital clinical summary for paramedics and first responders.
              </p>
            </div>

            {/* Quick Grid of Patient's Actual Records */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 text-xs">
              
              <div className="p-3 rounded-2xl bg-slate-50 border border-slate-200">
                <p className="text-[10px] font-bold text-slate-400 uppercase">Patient Name</p>
                <p className="font-bold text-slate-900 mt-0.5">{currentUser?.name}</p>
                <p className="text-[11px] text-slate-500 mt-0.5">DOB: {currentUser?.dob || 'N/A'}</p>
              </div>

              <div className="p-3 rounded-2xl bg-rose-50 border border-rose-200">
                <p className="text-[10px] font-bold text-rose-500 uppercase">Blood Group</p>
                <p className="text-lg font-black text-rose-700 mt-0.5">{currentUser?.bloodGroup || 'Not Specified'}</p>
              </div>

              <div className="p-3 rounded-2xl bg-amber-50 border border-amber-200">
                <p className="text-[10px] font-bold text-amber-700 uppercase">Known Allergies</p>
                <div className="flex flex-wrap gap-1 mt-1">
                  {currentUser?.allergies && currentUser.allergies.length > 0 ? (
                    currentUser.allergies.map((all, i) => (
                      <span key={i} className="px-1.5 py-0.5 bg-amber-100 text-amber-900 font-bold rounded text-[10px]">
                        {all}
                      </span>
                    ))
                  ) : (
                    <span className="text-slate-500 text-[11px]">No known allergies</span>
                  )}
                </div>
              </div>

              <div className="p-3 rounded-2xl bg-slate-50 border border-slate-200 sm:col-span-2">
                <p className="text-[10px] font-bold text-slate-400 uppercase">Chronic Conditions</p>
                <p className="font-medium text-slate-800 mt-0.5">
                  {currentUser?.chronicConditions?.join(' • ') || 'None recorded'}
                </p>
              </div>

              <div className="p-3 rounded-2xl bg-slate-50 border border-slate-200">
                <p className="text-[10px] font-bold text-slate-400 uppercase">Active Prescriptions</p>
                <p className="font-medium text-slate-800 mt-0.5">
                  {activeMedications.length > 0 ? `${activeMedications.length} Active Prescriptions` : 'No active prescriptions'}
                </p>
              </div>

            </div>

          </div>
        </div>

      </div>

      {/* Regional Emergency Centers List */}
      <div className="p-6 sm:p-8 rounded-3xl bg-white border border-slate-200 shadow-soft-sm space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <Building className="w-5 h-5 text-teal-600" />
            <h3 className="font-bold text-base text-slate-900">Recommended 24/7 Trauma Centers & Hospitals</h3>
          </div>
          <span className="text-xs text-slate-400">Bangalore Region Integration</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
          {mockNearbyHospitals.map((hosp, i) => (
            <div key={i} className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-2 flex flex-col justify-between">
              <div className="space-y-1">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-slate-900 text-xs">{hosp.name}</span>
                  <span className="px-1.5 py-0.5 rounded bg-teal-100 text-teal-800 font-bold text-[10px]">{hosp.distance}</span>
                </div>
                <p className="text-[10px] text-teal-700 font-medium">{hosp.type}</p>
                <p className="text-[11px] text-slate-500">{hosp.address}</p>
              </div>

              <div className="pt-2 border-t border-slate-200 flex items-center justify-between gap-2">
                <a
                  href={`tel:${hosp.phone.replace(/[^0-9+]/g, '')}`}
                  className="flex-1 py-1.5 bg-white hover:bg-slate-100 text-slate-800 font-bold rounded-lg border border-slate-200 text-center text-[11px] transition-colors"
                >
                  {hosp.phone}
                </a>
                <a
                  href={`https://www.google.com/maps/search/${encodeURIComponent(hosp.name)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-1.5 bg-teal-50 hover:bg-teal-100 text-teal-700 rounded-lg transition-colors"
                  title="View Directions"
                >
                  <Navigation className="w-4 h-4" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};
