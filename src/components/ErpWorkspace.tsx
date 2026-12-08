import React, { useState } from 'react';
import { RequestItem } from '../data/expedoData';
import {
  CheckSquare,
  Clock,
  AlertTriangle,
  Building,
  Users,
  PlusCircle,
  FileCheck2
} from 'lucide-react';

interface Props {
  role: 'admin' | 'employee' | 'client';
  requests: RequestItem[];
  onToggleStep: (reqId: string, stepIdx: number) => void;
  onAssignEmployee: (reqId: string, emp: string) => void;
  onOpenNewRequest: () => void;
}

export const ErpWorkspace: React.FC<Props> = ({
  role,
  requests,
  onToggleStep,
  onAssignEmployee,
  onOpenNewRequest,
}) => {
  const [statusFilter, setStatusFilter] = useState<string>('الكل');

  const visibleRequests = requests.filter((r) => {
    if (role === 'client') return r.clientName.includes('معاذ') || r.clientName.includes('أيمن');
    if (statusFilter !== 'الكل') return r.status === statusFilter;
    return true;
  });

  const stats = {
    total: requests.length,
    inProgress: requests.filter((r) => r.status === 'قيد المعالجة' || r.status === 'مراجعة الإدارة').length,
    ready: requests.filter((r) => r.status === 'جاهزة للتسليم').length,
    overdue: requests.filter((r) => r.status === 'متأخرة').length,
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
        <div>
          <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full">
            {role === 'admin' && 'لوحة تحكم المدير العام (ERP & CRM)'}
            {role === 'employee' && 'فضاء الموظف المكلف بالملفات'}
            {role === 'client' && 'بوابة الزبون — متابعة ملفاتك الحية'}
          </span>
          <h1 className="text-2xl font-extrabold text-slate-900 mt-2">
            {role === 'admin' && 'إدارة الطلبات، توزيع المهام، ومراقبة الآجال'}
            {role === 'employee' && 'قائمة الملفات المسندة وتأشير مراحل الإنجاز'}
            {role === 'client' && 'مرحباً بك، تتبع تقدم ملفاتك وحمّل وثائقك النهائية'}
          </h1>
        </div>
        <button
          onClick={onOpenNewRequest}
          className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-5 py-3 rounded-xl transition shadow"
        >
          <PlusCircle className="w-5 h-5" /> إيداع ملف / طلب جديد
        </button>
      </div>

      {role !== 'client' && (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white p-5 rounded-2xl border border-slate-200">
            <div className="text-xs text-slate-500 font-bold">إجمالي الملفات</div>
            <div className="text-3xl font-extrabold text-slate-900 mt-1">{stats.total}</div>
          </div>
          <div className="bg-white p-5 rounded-2xl border border-slate-200">
            <div className="text-xs text-blue-600 font-bold">قيد المعالجة والإدارة</div>
            <div className="text-3xl font-extrabold text-blue-700 mt-1">{stats.inProgress}</div>
          </div>
          <div className="bg-white p-5 rounded-2xl border border-slate-200">
            <div className="text-xs text-emerald-600 font-bold">جاهزة للتسليم</div>
            <div className="text-3xl font-extrabold text-emerald-700 mt-1">{stats.ready}</div>
          </div>
          <div className="bg-rose-50 p-5 rounded-2xl border border-rose-200">
            <div className="text-xs text-rose-700 font-bold flex items-center gap-1">
              <AlertTriangle className="w-4 h-4" /> ملفات متأخرة (تنبيه)
            </div>
            <div className="text-3xl font-extrabold text-rose-700 mt-1">{stats.overdue}</div>
          </div>
        </div>
      )}

      {role !== 'client' && (
        <div className="flex flex-wrap gap-2">
          {['الكل', 'طلب جديد', 'قيد المعالجة', 'مراجعة الإدارة', 'جاهزة للتسليم', 'متأخرة'].map((st) => (
            <button
              key={st}
              onClick={() => setStatusFilter(st)}
              className={`px-4 py-1.5 rounded-xl text-xs font-bold transition ${
                statusFilter === st
                  ? 'bg-slate-900 text-white'
                  : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-100'
              }`}
            >
              {st}
            </button>
          ))}
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {visibleRequests.map((req) => (
          <div
            key={req.id}
            className="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm flex flex-col justify-between space-y-5"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs font-bold bg-slate-100 text-slate-700 px-2.5 py-1 rounded-lg">
                  {req.ref}
                </span>
                <span
                  className={`text-xs font-bold px-3 py-1 rounded-full ${
                    req.status === 'متأخرة'
                      ? 'bg-rose-100 text-rose-700'
                      : req.status === 'جاهزة للتسليم'
                      ? 'bg-emerald-100 text-emerald-700'
                      : 'bg-amber-100 text-amber-800'
                  }`}
                >
                  {req.status}
                </span>
              </div>

              <div>
                <h3 className="font-extrabold text-lg text-slate-900">{req.clientName}</h3>
                <p className="text-sm text-slate-600">{req.serviceTitle}</p>
              </div>

              <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500">
                <span className="flex items-center gap-1">
                  <Building className="w-3.5 h-3.5" /> {req.legalForm}
                </span>
                {req.companyGroup && <span>• {req.companyGroup}</span>}
                <span className="flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" /> الأجل: {req.dueDate}
                </span>
              </div>

              <div className="flex items-center justify-between bg-slate-50 px-3 py-2 rounded-xl border border-slate-100 text-xs">
                <span className="flex items-center gap-1.5 font-bold text-slate-600">
                  <Users className="w-4 h-4 text-slate-400" /> المكلف بالملف:
                </span>
                {role === 'admin' ? (
                  <select
                    value={req.employee}
                    onChange={(e) => onAssignEmployee(req.id, e.target.value)}
                    className="bg-white border border-slate-200 rounded-lg px-2 py-1 font-bold text-slate-800"
                  >
                    <option value="akram">akram</option>
                    <option value="feriel">feriel</option>
                    <option value="ali">ali</option>
                    <option value="aaba">aaba</option>
                  </select>
                ) : (
                  <span className="font-bold text-slate-900">{req.employee}</span>
                )}
              </div>

              <div className="space-y-1">
                <div className="flex justify-between text-xs font-bold">
                  <span className="text-slate-500">نسبة الإنجاز</span>
                  <span className="text-emerald-700">{req.progress}%</span>
                </div>
                <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden">
                  <div
                    className="bg-emerald-500 h-full transition-all duration-300"
                    style={{ width: `${req.progress}%` }}
                  />
                </div>
              </div>

              <div className="space-y-1.5 pt-1">
                <div className="text-xs font-bold text-slate-500 flex items-center gap-1">
                  <CheckSquare className="w-3.5 h-3.5" /> مراحل المعالجة:
                </div>
                {req.steps.map((st, idx) => (
                  <label
                    key={idx}
                    className="flex items-center gap-2 text-xs text-slate-700 bg-slate-50/70 p-2 rounded-lg cursor-pointer hover:bg-slate-100"
                  >
                    <input
                      type="checkbox"
                      checked={st.done}
                      disabled={role === 'client'}
                      onChange={() => onToggleStep(req.id, idx)}
                      className="rounded text-emerald-600 focus:ring-emerald-500"
                    />
                    <span className={st.done ? 'line-through text-slate-400' : 'font-medium'}>
                      {st.label}
                    </span>
                  </label>
                ))}
              </div>
            </div>

            {req.status === 'جاهزة للتسليم' && (
              <button
                onClick={() => alert(`تحميل حزمة الوثائق النهائية للملف ${req.ref}`)}
                className="w-full flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold py-2.5 rounded-xl transition"
              >
                <FileCheck2 className="w-4 h-4" /> تحميل الوثائق النهائية المنجزة (PDF)
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};
