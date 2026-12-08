import React, { useState } from 'react';
import { PROCEDURES, ProcedureCard } from '../data/expedoData';
import {
  Building2,
  User,
  Laptop,
  FileText,
  Clock,
  ExternalLink,
  CheckCircle2,
  Download,
  ShieldAlert,
  Search
} from 'lucide-react';

export const VisitorPortal: React.FC<{ onOpenRequestModal: (procTitle?: string) => void }> = ({
  onOpenRequestModal,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'natural' | 'legal' | 'freelancer'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeProc, setActiveProc] = useState<ProcedureCard>(PROCEDURES[0]);

  const filtered = PROCEDURES.filter((p) => {
    const matchCat = selectedCategory === 'all' || p.category === selectedCategory;
    const matchSearch =
      p.title.includes(searchQuery) ||
      p.entityType.includes(searchQuery) ||
      p.authority.includes(searchQuery);
    return matchCat && matchSearch;
  });

  return (
    <div className="space-y-8">
      <div className="bg-gradient-to-l from-slate-900 via-slate-800 to-emerald-950 text-white rounded-3xl p-8 shadow-xl">
        <div className="max-w-3xl space-y-4">
          <span className="inline-block bg-emerald-500/20 text-emerald-300 border border-emerald-400/30 text-xs font-bold px-3 py-1 rounded-full">
            الدليل الإداري والقانوني الموحد — الجزائر
          </span>
          <h1 className="text-3xl md:text-4xl font-extrabold leading-tight">
            كل إجراءات التأسيس، التعديل والمرافقة الإدارية في بطاقة واحدة واضحة
          </h1>
          <p className="text-slate-300 text-sm md:text-base">
            تصفح الوثائق المطلوبة، التكاليف الرسمية، روابط البوابات الحكومية، والنماذج القابلة للتحميل، أو اطلب مرافقة فريق EXPEDO لإنجاز ملفك عن بعد.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <button
              onClick={() => onOpenRequestModal()}
              className="bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-bold px-6 py-3 rounded-xl transition shadow-lg"
            >
              + أودع طلب مرافقة إدارية الآن
            </button>
            <div className="relative flex-1 min-w-[240px]">
              <Search className="w-4 h-4 text-slate-400 absolute right-3.5 top-3.5" />
              <input
                type="text"
                placeholder="ابحث عن إجراء (سجل تجاري، NIF، مقاول ذاتي...)"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-white/10 border border-white/15 rounded-xl pr-10 pl-4 py-2.5 text-sm text-white placeholder-slate-400 focus:outline-none focus:border-emerald-400"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
        <button
          onClick={() => setSelectedCategory('all')}
          className={`p-4 rounded-2xl border text-right transition flex items-center gap-3 ${
            selectedCategory === 'all'
              ? 'bg-slate-900 text-white border-slate-900 shadow-md'
              : 'bg-white hover:bg-slate-100 border-slate-200'
          }`}
        >
          <FileText className="w-6 h-6 text-amber-500 shrink-0" />
          <div>
            <div className="font-bold text-sm">جميع الإجراءات</div>
            <div className="text-xs opacity-75">المكتبة الشاملة</div>
          </div>
        </button>

        <button
          onClick={() => setSelectedCategory('natural')}
          className={`p-4 rounded-2xl border text-right transition flex items-center gap-3 ${
            selectedCategory === 'natural'
              ? 'bg-blue-600 text-white border-blue-600 shadow-md'
              : 'bg-white hover:bg-blue-50 border-slate-200'
          }`}
        >
          <User className="w-6 h-6 text-blue-500 bg-white rounded-lg p-1 shrink-0" />
          <div>
            <div className="font-bold text-sm">شخص طبيعي</div>
            <div className="text-xs opacity-75">تاجر قار، متنقل، حرفي</div>
          </div>
        </button>

        <button
          onClick={() => setSelectedCategory('legal')}
          className={`p-4 rounded-2xl border text-right transition flex items-center gap-3 ${
            selectedCategory === 'legal'
              ? 'bg-emerald-600 text-white border-emerald-600 shadow-md'
              : 'bg-white hover:bg-emerald-50 border-slate-200'
          }`}
        >
          <Building2 className="w-6 h-6 text-emerald-600 bg-white rounded-lg p-1 shrink-0" />
          <div>
            <div className="font-bold text-sm">شخص معنوي (شركات)</div>
            <div className="text-xs opacity-75">SARL, EURL, SPA, SNC</div>
          </div>
        </button>

        <button
          onClick={() => setSelectedCategory('freelancer')}
          className={`p-4 rounded-2xl border text-right transition flex items-center gap-3 ${
            selectedCategory === 'freelancer'
              ? 'bg-purple-600 text-white border-purple-600 shadow-md'
              : 'bg-white hover:bg-purple-50 border-slate-200'
          }`}
        >
          <Laptop className="w-6 h-6 text-purple-600 bg-white rounded-lg p-1 shrink-0" />
          <div>
            <div className="font-bold text-sm">مقاول ذاتي</div>
            <div className="text-xs opacity-75">النشاطات الرقمية والحرة</div>
          </div>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-4 space-y-3">
          <h2 className="font-bold text-slate-700 text-sm px-1">
            الإجراءات المتاحة ({filtered.length})
          </h2>
          {filtered.map((proc) => (
            <div
              key={proc.id}
              onClick={() => setActiveProc(proc)}
              className={`p-4 rounded-2xl border cursor-pointer transition ${
                activeProc.id === proc.id
                  ? 'bg-white border-emerald-500 ring-2 ring-emerald-500/20 shadow-md'
                  : 'bg-white border-slate-200 hover:border-slate-300'
              }`}
            >
              <div className="flex items-center justify-between text-xs mb-2">
                <span className="font-bold px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700">
                  {proc.entityType}
                </span>
                <span className="text-emerald-700 font-semibold">{proc.serviceType}</span>
              </div>
              <h3 className="font-bold text-slate-900 text-sm mb-2">{proc.title}</h3>
              <div className="flex items-center gap-4 text-xs text-slate-500">
                <span className="flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" /> {proc.duration}
                </span>
                <span>• {proc.mode}</span>
              </div>
            </div>
          ))}
        </div>

        <div className="lg:col-span-8 bg-white border border-slate-200 rounded-3xl p-6 md:p-8 shadow-sm space-y-6">
          <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-100 pb-5">
            <div>
              <div className="flex items-center gap-2 text-xs font-bold text-emerald-700 mb-1">
                <span>{activeProc.entityType}</span>
                <span>/</span>
                <span>{activeProc.sector}</span>
              </div>
              <h2 className="text-xl md:text-2xl font-extrabold text-slate-900">{activeProc.title}</h2>
            </div>
            <button
              onClick={() => onOpenRequestModal(activeProc.title)}
              className="bg-slate-900 hover:bg-emerald-600 text-white text-sm font-bold px-5 py-2.5 rounded-xl transition"
            >
              اطلب إنجاز هذا الإجراء
            </button>
          </div>

          <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 space-y-1">
            <div className="text-xs font-bold text-slate-500">1. الإدارة المعنية والتعريف بالإجراء</div>
            <div className="font-bold text-slate-900 text-sm">{activeProc.authority}</div>
            <p className="text-sm text-slate-600 leading-relaxed">{activeProc.definition}</p>
          </div>

          <div className="space-y-2.5">
            <div className="text-xs font-bold text-slate-500">2. الوثائق المطلوبة والنماذج الجاهزة</div>
            <ul className="space-y-2">
              {activeProc.documents.map((doc, idx) => (
                <li
                  key={idx}
                  className="flex items-center justify-between bg-slate-50 px-4 py-2.5 rounded-xl text-sm border border-slate-100"
                >
                  <span className="flex items-center gap-2 text-slate-800">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    {doc.name}
                  </span>
                  {doc.downloadable && (
                    <button
                      onClick={() => alert(`تم تحميل النموذج الجاهز: ${doc.templateName}`)}
                      className="flex items-center gap-1 text-xs font-bold text-blue-600 hover:text-blue-800 bg-blue-50 px-2.5 py-1 rounded-lg"
                    >
                      <Download className="w-3.5 h-3.5" /> تحميل النموذج
                    </button>
                  )}
                </li>
              ))}
            </ul>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-amber-50/70 border border-amber-200/70 p-4 rounded-2xl">
              <div className="text-xs font-bold text-amber-800 mb-1">3. التكاليف وحقوق الإجراء</div>
              <p className="text-sm text-amber-950 font-semibold">{activeProc.fees}</p>
            </div>
            <div className="bg-blue-50/70 border border-blue-200/70 p-4 rounded-2xl">
              <div className="text-xs font-bold text-blue-800 mb-1">4. مدة الإنجاز ونمط المعالجة</div>
              <p className="text-sm text-blue-950 font-semibold">
                {activeProc.duration} ({activeProc.mode})
              </p>
            </div>
          </div>

          <div className="border border-slate-200 rounded-2xl p-4 space-y-3">
            <div className="flex items-center justify-between">
              <div className="text-xs font-bold text-slate-500">5. البوابة الرقمية وخطوات التسجيل</div>
              <a
                href={activeProc.portalUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 text-xs font-bold text-emerald-700 hover:underline"
              >
                فتح البوابة الرسمية <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
            <ol className="list-decimal list-inside space-y-1.5 text-sm text-slate-700">
              {activeProc.portalSteps.map((st, i) => (
                <li key={i}>{st}</li>
              ))}
            </ol>
          </div>

          <div className="bg-rose-50/60 border border-rose-200/70 rounded-2xl p-4 space-y-2">
            <div className="flex items-center gap-1.5 text-xs font-bold text-rose-800">
              <ShieldAlert className="w-4 h-4" /> 6. تنبيهات وإرشادات قانونية لتفادي الرفض أو الغرامات
            </div>
            <ul className="list-disc list-inside space-y-1 text-sm text-rose-950">
              {activeProc.legalTips.map((tip, i) => (
                <li key={i}>{tip}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};
