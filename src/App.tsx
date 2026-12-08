import React, { useState } from 'react';
import { VisitorPortal } from './components/VisitorPortal';
import { ErpWorkspace } from './components/ErpWorkspace';
import { INITIAL_REQUESTS, RequestItem } from './data/expedoData';
import { ShieldCheck, X } from 'lucide-react';

export function App() {
  const [activeRole, setActiveRole] = useState<'visitor' | 'admin' | 'employee' | 'client'>('visitor');
  const [requests, setRequests] = useState<RequestItem[]>(INITIAL_REQUESTS);
  const [modalOpen, setModalOpen] = useState(false);
  const [newClientName, setNewClientName] = useState('');
  const [newLegalForm, setNewLegalForm] = useState('SARL');
  const [newServiceTitle, setNewServiceTitle] = useState('تأسيس شركة + سجل تجاري');

  const handleToggleStep = (reqId: string, stepIdx: number) => {
    setRequests((prev) =>
      prev.map((r) => {
        if (r.id !== reqId) return r;
        const updatedSteps = r.steps.map((s, idx) => (idx === stepIdx ? { ...s, done: !s.done } : s));
        const doneCount = updatedSteps.filter((s) => s.done).length;
        const progress = Math.round((doneCount / updatedSteps.length) * 100);
        const status = progress === 100 ? 'جاهزة للتسليم' : 'قيد المعالجة';
        return { ...r, steps: updatedSteps, progress, status };
      })
    );
  };

  const handleAssignEmployee = (reqId: string, emp: string) => {
    setRequests((prev) => prev.map((r) => (r.id === reqId ? { ...r, employee: emp } : r)));
  };

  const handleCreateRequest = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newClientName.trim()) return;
    const nextNum = 1001 + requests.length;
    const item: RequestItem = {
      id: String(Date.now()),
      ref: `EXP-2026-${nextNum}`,
      clientName: newClientName,
      legalForm: newLegalForm,
      serviceTitle: newServiceTitle,
      serviceType: 'تأسيس',
      employee: 'akram',
      priority: 'عالية',
      status: 'طلب جديد',
      progress: 10,
      dueDate: '2026-12-15',
      steps: [
        { label: 'استلام الطلب ومراجعة الوثائق الأولية', done: true },
        { label: 'تحضير الملف وإيداعه لدى الإدارة', done: false },
        { label: 'استخراج الوثائق النهائية وتسليمها', done: false },
      ],
    };
    setRequests([item, ...requests]);
    setNewClientName('');
    setModalOpen(false);
    setActiveRole('admin');
  };

  return (
    <div className="min-h-screen flex flex-col">
      <header className="bg-white border-b border-slate-200 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-xl bg-emerald-600 text-white flex items-center justify-center font-extrabold text-xl shadow">
              E
            </div>
            <div>
              <div className="font-extrabold text-lg tracking-tight text-slate-900 leading-none">
                EXPEDO
              </div>
              <div className="text-[11px] text-slate-500 font-semibold">
                المرافقة الإدارية وتسيير الملفات
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-1.5 bg-slate-100 p-1 rounded-2xl">
            {[
              { id: 'visitor', label: 'فضاء الزائر (الدليل)' },
              { id: 'admin', label: 'لوحة المدير' },
              { id: 'employee', label: 'فضاء الموظف' },
              { id: 'client', label: 'فضاء الزبون' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveRole(tab.id as 'visitor' | 'admin' | 'employee' | 'client')}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition ${
                  activeRole === tab.id
                    ? 'bg-slate-900 text-white shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-8">
        {activeRole === 'visitor' ? (
          <VisitorPortal
            onOpenRequestModal={(title) => {
              if (title) setNewServiceTitle(title);
              setModalOpen(true);
            }}
          />
        ) : (
          <ErpWorkspace
            role={activeRole}
            requests={requests}
            onToggleStep={handleToggleStep}
            onAssignEmployee={handleAssignEmployee}
            onOpenNewRequest={() => setModalOpen(true)}
          />
        )}
      </main>

      <footer className="bg-white border-t border-slate-200 py-5 text-center text-xs text-slate-500">
        <div className="flex items-center justify-center gap-1.5 font-semibold">
          <ShieldCheck className="w-4 h-4 text-emerald-600" />
          منصة EXPEDO للإجراءات الإدارية والقانونية في الجزائر
        </div>
      </footer>

      {modalOpen && (
        <div className="fixed inset-0 bg-slate-950/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 space-y-5 shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="font-extrabold text-lg text-slate-900">إيداع طلب مرافقة جديد</h3>
              <button onClick={() => setModalOpen(false)} className="text-slate-400 hover:text-slate-700">
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleCreateRequest} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">اسم الشركة أو الزبون</label>
                <input
                  type="text"
                  required
                  placeholder="مثال: شركة الأمل للتجارة SARL"
                  value={newClientName}
                  onChange={(e) => setNewClientName(e.target.value)}
                  className="w-full border border-slate-300 rounded-xl px-3.5 py-2.5 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">الشكل القانوني</label>
                <select
                  value={newLegalForm}
                  onChange={(e) => setNewLegalForm(e.target.value)}
                  className="w-full border border-slate-300 rounded-xl px-3.5 py-2.5 text-sm"
                >
                  <option value="SARL">شركة SARL</option>
                  <option value="EURL">مؤسسة EURL</option>
                  <option value="تاجر قار">تاجر قار (شخص طبيعي)</option>
                  <option value="مقاول ذاتي">مقاول ذاتي</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">الإجراء المطلوب</label>
                <input
                  type="text"
                  required
                  value={newServiceTitle}
                  onChange={(e) => setNewServiceTitle(e.target.value)}
                  className="w-full border border-slate-300 rounded-xl px-3.5 py-2.5 text-sm"
                />
              </div>
              <button
                type="submit"
                className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3 rounded-xl transition"
              >
                تسجيل الطلب وإرساله للنظام
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
