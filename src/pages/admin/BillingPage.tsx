import React, { useState, useMemo } from 'react';
import { useApp } from '../../context/AppContext';
import { Invoice } from '../../types';
import { downloadCsv } from '../../utils/csvExport';
import {
  Receipt,
  IndianRupee,
  Plus,
  Search,
  Download,
  CheckCircle2,
  Clock,
  RotateCcw,
  Printer,
  X
} from 'lucide-react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from 'recharts';

export const BillingPage: React.FC = () => {
  const { users, appointments, invoices, createInvoice, updateInvoiceStatus } = useApp();

  const patients = users.filter((u) => u.role === 'patient');
  const doctors = users.filter((u) => u.role === 'doctor');

  const [statusFilter, setStatusFilter] = useState<'All' | Invoice['status']>('All');
  const [search, setSearch] = useState('');
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [payInvoice, setPayInvoice] = useState<Invoice | null>(null);
  const [paymentMethod, setPaymentMethod] = useState<NonNullable<Invoice['paymentMethod']>>('UPI');

  // Create invoice form state
  const [selectedPatientId, setSelectedPatientId] = useState(patients[0]?.id || 'pat-1024');
  const [selectedDoctorId, setSelectedDoctorId] = useState(doctors[0]?.id || 'doc-101');
  const [selectedAptId, setSelectedAptId] = useState('');
  const [consultationFee, setConsultationFee] = useState(String(doctors[0]?.consultationFee || 1200));
  const [labCharges, setLabCharges] = useState('0');
  const [discount, setDiscount] = useState('0');
  const [invoiceStatus, setInvoiceStatus] = useState<Invoice['status']>('Pending');
  const [notes, setNotes] = useState('');

  const filtered = invoices.filter((inv) => {
    const matchesStatus = statusFilter === 'All' || inv.status === statusFilter;
    const q = search.toLowerCase();
    const matchesSearch =
      inv.id.toLowerCase().includes(q) ||
      inv.patientName.toLowerCase().includes(q) ||
      inv.doctorName.toLowerCase().includes(q) ||
      inv.department.toLowerCase().includes(q);
    return matchesStatus && matchesSearch;
  });

  const totals = useMemo(() => {
    const collected = invoices
      .filter((i) => i.status === 'Paid')
      .reduce((sum, i) => sum + i.totalAmount, 0);
    const pending = invoices
      .filter((i) => i.status === 'Pending')
      .reduce((sum, i) => sum + i.totalAmount, 0);
    const refunded = invoices
      .filter((i) => i.status === 'Refunded')
      .reduce((sum, i) => sum + i.totalAmount, 0);
    return { collected, pending, refunded };
  }, [invoices]);

  const deptRevenueData = useMemo(() => {
    const map = new Map<string, number>();
    invoices.forEach((inv) => {
      if (inv.status !== 'Refunded') {
        map.set(inv.department, (map.get(inv.department) || 0) + inv.totalAmount);
      }
    });
    return Array.from(map.entries()).map(([department, revenue]) => ({ department, revenue }));
  }, [invoices]);

  const handleDoctorChange = (docId: string) => {
    setSelectedDoctorId(docId);
    const doc = doctors.find((d) => d.id === docId);
    if (doc?.consultationFee) {
      setConsultationFee(String(doc.consultationFee));
    }
  };

  const handleAptSelect = (aptId: string) => {
    setSelectedAptId(aptId);
    const apt = appointments.find((a) => a.id === aptId);
    if (apt) {
      setSelectedPatientId(apt.patientId);
      setSelectedDoctorId(apt.doctorId);
      const doc = doctors.find((d) => d.id === apt.doctorId);
      if (doc?.consultationFee) setConsultationFee(String(doc.consultationFee));
      setNotes(`${apt.type} (${apt.department})`);
    }
  };

  const handleCreateInvoice = (e: React.FormEvent) => {
    e.preventDefault();
    const patient = patients.find((p) => p.id === selectedPatientId) || patients[0];
    const doctor = doctors.find((d) => d.id === selectedDoctorId) || doctors[0];
    if (!patient || !doctor) return;

    const fee = Math.max(0, Number(consultationFee) || 0);
    const lab = Math.max(0, Number(labCharges) || 0);
    const disc = Math.max(0, Number(discount) || 0);
    const total = Math.max(0, fee + lab - disc);

    createInvoice({
      appointmentId: selectedAptId || undefined,
      patientId: patient.id,
      patientName: patient.name,
      doctorId: doctor.id,
      doctorName: doctor.name,
      department: doctor.department || doctor.specialization?.split('&')[0].trim() || 'General Medicine',
      date: new Date().toISOString().substring(0, 10),
      consultationFee: fee,
      labCharges: lab,
      discount: disc,
      totalAmount: total,
      status: invoiceStatus,
      paymentMethod: invoiceStatus === 'Paid' ? paymentMethod : undefined,
      notes: notes.trim() || 'Clinical consultation billing'
    });

    setShowCreateModal(false);
    setSelectedAptId('');
    setLabCharges('0');
    setDiscount('0');
    setNotes('');
  };

  const handleExportCsv = () => {
    downloadCsv(
      `MedicalAI_Billing_Report_${new Date().toISOString().substring(0, 10)}.csv`,
      ['Invoice ID', 'Date', 'Patient', 'Doctor', 'Department', 'Consultation Fee', 'Lab Charges', 'Discount', 'Total (INR)', 'Status', 'Payment Method'],
      filtered.map((inv) => [
        inv.id,
        inv.date,
        inv.patientName,
        inv.doctorName,
        inv.department,
        inv.consultationFee,
        inv.labCharges,
        inv.discount,
        inv.totalAmount,
        inv.status,
        inv.paymentMethod || '-'
      ])
    );
  };

  const handlePrintInvoice = (inv: Invoice) => {
    const html = `<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8" />
  <title>Invoice ${inv.id}</title>
  <style>
    body { font-family: Arial, sans-serif; color: #0f172a; margin: 32px; line-height: 1.5; }
    .header { display: flex; justify-content: space-between; border-bottom: 2px solid #0d9488; padding-bottom: 14px; margin-bottom: 20px; }
    .brand { font-size: 22px; font-weight: 800; color: #0f766e; }
    .box { background: #f8fafc; padding: 14px; border-radius: 8px; border: 1px solid #e2e8f0; margin-bottom: 18px; font-size: 13px; display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
    table { width: 100%; border-collapse: collapse; font-size: 13px; margin-top: 10px; }
    th, td { border: 1px solid #cbd5e1; padding: 10px; text-align: left; }
    th { background: #f1f5f9; }
    .total { font-size: 16px; font-weight: 800; color: #0f766e; text-align: right; margin-top: 16px; }
  </style>
</head>
<body>
  <div class="header">
    <div>
      <div class="brand">MedicalAI Clinical Center</div>
      <div style="font-size:12px;color:#475569;">Official Hospital Tax Invoice & Consultation Receipt</div>
    </div>
    <div style="text-align:right;font-size:12px;">
      <div><strong>Invoice #:</strong> ${inv.id}</div>
      <div><strong>Date:</strong> ${inv.date}</div>
      <div><strong>Status:</strong> ${inv.status}${inv.paymentMethod ? ` (${inv.paymentMethod})` : ''}</div>
    </div>
  </div>
  <div class="box">
    <div>
      <div><strong>Patient:</strong> ${inv.patientName}</div>
      <div><strong>Patient ID:</strong> ${inv.patientId}</div>
    </div>
    <div>
      <div><strong>Doctor:</strong> ${inv.doctorName}</div>
      <div><strong>Department:</strong> ${inv.department}</div>
    </div>
  </div>
  <table>
    <thead><tr><th>Description</th><th>Amount (INR)</th></tr></thead>
    <tbody>
      <tr><td>Doctor Consultation Fee (${inv.doctorName})</td><td>₹${inv.consultationFee.toLocaleString()}</td></tr>
      <tr><td>Diagnostic & Lab Investigation Charges</td><td>₹${inv.labCharges.toLocaleString()}</td></tr>
      <tr><td>Hospital / Preventive Discount</td><td>-₹${inv.discount.toLocaleString()}</td></tr>
    </tbody>
  </table>
  <div class="total">Net Payable Total: ₹${inv.totalAmount.toLocaleString()}</div>
  ${inv.notes ? `<p style="font-size:12px;color:#475569;margin-top:14px;"><strong>Notes:</strong> ${inv.notes}</p>` : ''}
</body>
</html>`;
    const win = window.open('', '_blank', 'width=800,height=650');
    if (win) {
      win.document.write(html);
      win.document.close();
      win.focus();
      win.print();
    }
  };

  return (
    <div className="space-y-6 pb-12">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Billing, Invoices & Revenue</h1>
          <p className="text-xs text-slate-500">Manage hospital invoices, consultation fees, pending dues, and printable tax receipts</p>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleExportCsv}
            className="px-4 py-2.5 bg-slate-900 hover:bg-slate-800 text-white font-semibold rounded-xl text-xs flex items-center gap-2"
          >
            <Download className="w-4 h-4" />
            <span>Export CSV</span>
          </button>
          <button
            type="button"
            onClick={() => setShowCreateModal(true)}
            className="px-4 py-2.5 bg-teal-600 hover:bg-teal-700 text-white font-semibold rounded-xl text-xs shadow-sm flex items-center gap-2"
          >
            <Plus className="w-4 h-4" />
            <span>Create Invoice</span>
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-5 rounded-2xl bg-white border border-slate-200/80 shadow-soft-sm">
          <div className="flex items-center justify-between text-slate-500 mb-1">
            <span className="text-xs font-semibold">Revenue Collected</span>
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
          </div>
          <p className="text-2xl font-bold text-emerald-700">₹{totals.collected.toLocaleString()}</p>
          <p className="text-[11px] text-slate-500 mt-0.5">{invoices.filter((i) => i.status === 'Paid').length} Paid Invoices</p>
        </div>

        <div className="p-5 rounded-2xl bg-white border border-slate-200/80 shadow-soft-sm">
          <div className="flex items-center justify-between text-slate-500 mb-1">
            <span className="text-xs font-semibold">Pending Dues</span>
            <Clock className="w-4 h-4 text-amber-500" />
          </div>
          <p className="text-2xl font-bold text-amber-700">₹{totals.pending.toLocaleString()}</p>
          <p className="text-[11px] text-slate-500 mt-0.5">{invoices.filter((i) => i.status === 'Pending').length} Awaiting Payment</p>
        </div>

        <div className="p-5 rounded-2xl bg-white border border-slate-200/80 shadow-soft-sm">
          <div className="flex items-center justify-between text-slate-500 mb-1">
            <span className="text-xs font-semibold">Total Invoices</span>
            <Receipt className="w-4 h-4 text-teal-600" />
          </div>
          <p className="text-2xl font-bold text-slate-900">{invoices.length}</p>
          <p className="text-[11px] text-teal-700 mt-0.5">Active Billing Cycle</p>
        </div>

        <div className="p-5 rounded-2xl bg-white border border-slate-200/80 shadow-soft-sm">
          <div className="flex items-center justify-between text-slate-500 mb-1">
            <span className="text-xs font-semibold">Refunded</span>
            <RotateCcw className="w-4 h-4 text-rose-500" />
          </div>
          <p className="text-2xl font-bold text-slate-900">₹{totals.refunded.toLocaleString()}</p>
          <p className="text-[11px] text-slate-500 mt-0.5">{invoices.filter((i) => i.status === 'Refunded').length} Reversals</p>
        </div>
      </div>

      {/* Department Revenue Chart */}
      <div className="bg-white rounded-3xl border border-slate-200/80 shadow-soft-sm p-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="font-bold text-sm text-slate-900 flex items-center gap-2">
              <IndianRupee className="w-4 h-4 text-teal-600" />
              <span>Department-Wise Revenue Breakdown</span>
            </h3>
            <p className="text-xs text-slate-500">Billed consultation and diagnostic totals excluding refunds</p>
          </div>
        </div>
        <div className="h-52">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={deptRevenueData}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
              <XAxis dataKey="department" tick={{ fontSize: 11, fill: '#64748b' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: '#64748b' }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ borderRadius: '12px', fontSize: '12px' }} />
              <Bar dataKey="revenue" name="Revenue (₹)" fill="#0d9488" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Filter & Search */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-soft-sm flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-2 text-xs">
          {(['All', 'Paid', 'Pending', 'Refunded'] as const).map((st) => (
            <button
              key={st}
              type="button"
              onClick={() => setStatusFilter(st)}
              className={`px-3 py-1.5 rounded-xl font-semibold transition-colors ${
                statusFilter === st ? 'bg-teal-600 text-white' : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              {st}
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-72">
          <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search invoice, patient, doctor..."
            className="w-full pl-9 pr-3 py-1.5 bg-slate-50 border border-slate-200 rounded-xl text-xs"
          />
        </div>
      </div>

      {/* Invoices Table */}
      <div className="bg-white rounded-3xl border border-slate-200/80 shadow-soft-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-500 font-semibold border-b border-slate-100">
              <tr>
                <th className="py-3 px-6">Invoice ID</th>
                <th className="py-3 px-4">Patient</th>
                <th className="py-3 px-4">Doctor & Dept</th>
                <th className="py-3 px-4">Date</th>
                <th className="py-3 px-4">Breakdown</th>
                <th className="py-3 px-4">Total</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-6 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              {filtered.map((inv) => (
                <tr key={inv.id} className="hover:bg-slate-50">
                  <td className="py-3.5 px-6 font-mono font-bold text-slate-900">{inv.id}</td>
                  <td className="py-3.5 px-4 font-bold text-slate-900">{inv.patientName}</td>
                  <td className="py-3.5 px-4">
                    <p className="font-semibold text-slate-800">{inv.doctorName}</p>
                    <p className="text-[11px] text-teal-700">{inv.department}</p>
                  </td>
                  <td className="py-3.5 px-4 text-slate-500">{inv.date}</td>
                  <td className="py-3.5 px-4 text-[11px] text-slate-500">
                    Fee: ₹{inv.consultationFee} {inv.labCharges > 0 ? `+ Lab: ₹${inv.labCharges}` : ''}
                    {inv.discount > 0 ? ` (-₹${inv.discount})` : ''}
                  </td>
                  <td className="py-3.5 px-4 font-extrabold text-slate-900">₹{inv.totalAmount.toLocaleString()}</td>
                  <td className="py-3.5 px-4">
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                        inv.status === 'Paid'
                          ? 'bg-emerald-50 text-emerald-700'
                          : inv.status === 'Pending'
                          ? 'bg-amber-50 text-amber-700'
                          : 'bg-rose-50 text-rose-700'
                      }`}
                    >
                      {inv.status}
                    </span>
                    {inv.paymentMethod && (
                      <span className="ml-1.5 text-[10px] text-slate-400">{inv.paymentMethod}</span>
                    )}
                  </td>
                  <td className="py-3.5 px-6 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button
                        type="button"
                        onClick={() => handlePrintInvoice(inv)}
                        className="px-2.5 py-1 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold rounded-lg text-xs inline-flex items-center gap-1"
                      >
                        <Printer className="w-3.5 h-3.5" />
                        <span>Slip</span>
                      </button>
                      {inv.status === 'Pending' && (
                        <button
                          type="button"
                          onClick={() => setPayInvoice(inv)}
                          className="px-2.5 py-1 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold rounded-lg text-xs"
                        >
                          Mark Paid
                        </button>
                      )}
                      {inv.status === 'Paid' && (
                        <button
                          type="button"
                          onClick={() => updateInvoiceStatus(inv.id, 'Refunded')}
                          className="px-2.5 py-1 text-rose-600 hover:bg-rose-50 font-semibold rounded-lg text-xs"
                        >
                          Refund
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Create Invoice Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="w-full max-w-lg bg-white rounded-3xl p-6 shadow-2xl border border-slate-200 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-base font-bold text-slate-900">Generate Patient Invoice</h3>
              <button type="button" onClick={() => setShowCreateModal(false)} className="p-1 text-slate-400 hover:text-slate-600">
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleCreateInvoice} className="space-y-3 text-xs">
              <div>
                <label className="font-semibold text-slate-700 block mb-1">Link Scheduled/Completed Appointment (Optional)</label>
                <select
                  value={selectedAptId}
                  onChange={(e) => handleAptSelect(e.target.value)}
                  className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl"
                >
                  <option value="">-- Select an appointment to auto-fill --</option>
                  {appointments.map((a) => (
                    <option key={a.id} value={a.id}>
                      {a.patientName} • {a.doctorName} ({a.date})
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-semibold text-slate-700 block mb-1">Patient</label>
                  <select
                    value={selectedPatientId}
                    onChange={(e) => setSelectedPatientId(e.target.value)}
                    className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl"
                  >
                    {patients.map((p) => (
                      <option key={p.id} value={p.id}>{p.name}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="font-semibold text-slate-700 block mb-1">Doctor</label>
                  <select
                    value={selectedDoctorId}
                    onChange={(e) => handleDoctorChange(e.target.value)}
                    className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl"
                  >
                    {doctors.map((d) => (
                      <option key={d.id} value={d.id}>{d.name}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="font-semibold text-slate-700 block mb-1">Consult Fee (₹)</label>
                  <input
                    type="number"
                    min="0"
                    value={consultationFee}
                    onChange={(e) => setConsultationFee(e.target.value)}
                    className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl"
                  />
                </div>
                <div>
                  <label className="font-semibold text-slate-700 block mb-1">Lab Charges (₹)</label>
                  <input
                    type="number"
                    min="0"
                    value={labCharges}
                    onChange={(e) => setLabCharges(e.target.value)}
                    className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl"
                  />
                </div>
                <div>
                  <label className="font-semibold text-slate-700 block mb-1">Discount (₹)</label>
                  <input
                    type="number"
                    min="0"
                    value={discount}
                    onChange={(e) => setDiscount(e.target.value)}
                    className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-semibold text-slate-700 block mb-1">Initial Status</label>
                  <select
                    value={invoiceStatus}
                    onChange={(e) => setInvoiceStatus(e.target.value as Invoice['status'])}
                    className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl"
                  >
                    <option value="Pending">Pending</option>
                    <option value="Paid">Paid</option>
                  </select>
                </div>
                {invoiceStatus === 'Paid' && (
                  <div>
                    <label className="font-semibold text-slate-700 block mb-1">Payment Mode</label>
                    <select
                      value={paymentMethod}
                      onChange={(e) => setPaymentMethod(e.target.value as NonNullable<Invoice['paymentMethod']>)}
                      className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl"
                    >
                      <option value="UPI">UPI</option>
                      <option value="Card">Card</option>
                      <option value="Cash">Cash</option>
                      <option value="Insurance">Insurance</option>
                    </select>
                  </div>
                )}
              </div>

              <div>
                <label className="font-semibold text-slate-700 block mb-1">Billing Notes</label>
                <input
                  type="text"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="e.g. Cardiology OPD + Lipid panel charges"
                  className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setShowCreateModal(false)}
                  className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold rounded-xl"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-teal-600 hover:bg-teal-700 text-white font-semibold rounded-xl"
                >
                  Issue Invoice
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Mark Paid Modal */}
      {payInvoice && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="w-full max-w-sm bg-white rounded-3xl p-6 shadow-2xl border border-slate-200 space-y-4">
            <h3 className="text-base font-bold text-slate-900">Record Payment • {payInvoice.id}</h3>
            <p className="text-xs text-slate-600">
              Confirm payment of <strong>₹{payInvoice.totalAmount.toLocaleString()}</strong> from{' '}
              <strong>{payInvoice.patientName}</strong>.
            </p>
            <div className="text-xs">
              <label className="font-semibold text-slate-700 block mb-1">Payment Method</label>
              <select
                value={paymentMethod}
                onChange={(e) => setPaymentMethod(e.target.value as NonNullable<Invoice['paymentMethod']>)}
                className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl"
              >
                <option value="UPI">UPI</option>
                <option value="Card">Card</option>
                <option value="Cash">Cash</option>
                <option value="Insurance">Insurance</option>
              </select>
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setPayInvoice(null)}
                className="px-4 py-2 bg-slate-100 text-slate-700 rounded-xl text-xs font-semibold"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => {
                  updateInvoiceStatus(payInvoice.id, 'Paid', paymentMethod);
                  setPayInvoice(null);
                }}
                className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-semibold"
              >
                Confirm Paid
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
