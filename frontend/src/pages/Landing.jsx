import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  GraduationCap, BarChart3, Brain, Users,
  ArrowRight, Sparkles, LayoutDashboard,
  CheckCircle, ChevronRight, Database, LineChart
} from 'lucide-react';

const features = [
  {
    icon: LayoutDashboard,
    color: 'from-primary-500 to-primary-600',
    title: 'Live Dashboard',
    desc: 'Real-time KPIs — total students, pass/fail rates, attendance, and top performers at a glance.',
  },
  {
    icon: Brain,
    color: 'from-purple-500 to-purple-600',
    title: 'AI Prediction',
    desc: 'Enter student details to instantly predict exam score, pass/fail status, and get personalized recommendations.',
  },
  {
    icon: BarChart3,
    color: 'from-emerald-500 to-emerald-600',
    title: 'Rich Analytics',
    desc: 'Score distributions, attendance breakdowns, gender charts, study hours analysis, and feature correlations.',
  },
  {
    icon: Users,
    color: 'from-amber-500 to-amber-600',
    title: 'Student Database',
    desc: 'Searchable, filterable, and paginated table of all students with performance status and sortable columns.',
  },
];

const stats = [
  { label: 'Student Records', value: '6,607' },
  { label: 'Features Analyzed', value: '19' },
  { label: 'ML Models', value: '5+' },
  { label: 'Model R² Score', value: '~0.69' },
];

const workflow = [
  { step: '01', title: 'Upload / Load Data', desc: 'Dataset is loaded and preprocessed automatically from the CSV.', icon: Database },
  { step: '02', title: 'Train ML Models',    desc: 'Multiple regression algorithms are trained and compared by R² score.', icon: Brain },
  { step: '03', title: 'Analyse Results',    desc: 'View KPI cards, charts, and student performance breakdowns.', icon: LineChart },
  { step: '04', title: 'Predict & Advise',   desc: 'Enter student profile and receive an instant score prediction with tailored advice.', icon: CheckCircle },
];

export default function Landing() {
  return (
    <div className="min-h-screen bg-white">
      {/* ── Hero ── */}
      <section className="relative overflow-hidden">
        <div className="absolute -top-40 -right-32 w-96 h-96 bg-primary-100 rounded-full blur-3xl opacity-60 pointer-events-none" />
        <div className="absolute -bottom-20 -left-24 w-80 h-80 bg-purple-100 rounded-full blur-3xl opacity-50 pointer-events-none" />

        <div className="relative max-w-5xl mx-auto px-6 pt-20 pb-16 text-center">
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 bg-gradient-to-r from-primary-50 to-purple-50 border border-primary-200 px-4 py-2 rounded-full text-sm font-semibold text-primary-600 mb-6"
          >
            <Sparkles size={14} />
            Powered by Machine Learning
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-5xl sm:text-6xl font-extrabold text-slate-900 leading-tight"
          >
            Student Performance{' '}
            <span className="gradient-text">Analytics</span> System
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-6 text-lg text-slate-500 max-w-2xl mx-auto"
          >
            A faculty-friendly platform to analyze, visualize, and predict student exam performance
            using advanced machine learning models trained on real academic data.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="mt-8 flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Link to="/dashboard" className="btn-primary flex items-center gap-2 justify-center text-base">
              View Dashboard
              <ArrowRight size={16} />
            </Link>
            <Link to="/prediction" className="btn-secondary flex items-center gap-2 justify-center text-base">
              Try Prediction
              <Brain size={16} />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* ── Stats Strip ── */}
      <section className="bg-gradient-to-r from-primary-500 to-purple-600 py-10">
        <div className="max-w-4xl mx-auto px-6 grid grid-cols-2 sm:grid-cols-4 gap-8 text-center">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <p className="text-3xl font-extrabold text-white">{s.value}</p>
              <p className="text-sm text-primary-100 mt-1">{s.label}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── Features ── */}
      <section className="max-w-5xl mx-auto px-6 py-20">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-slate-800">Everything you need</h2>
          <p className="text-slate-500 mt-2 text-base">Built for faculty to understand and act on student performance data.</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="card hover:shadow-card-hover transition-shadow duration-300 flex gap-5"
            >
              <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${f.color} flex items-center justify-center flex-shrink-0 shadow-md`}>
                <f.icon size={22} className="text-white" />
              </div>
              <div>
                <h3 className="font-semibold text-slate-800">{f.title}</h3>
                <p className="text-sm text-slate-500 mt-1 leading-relaxed">{f.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── How It Works ── */}
      <section className="bg-slate-50 py-20">
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-slate-800">How It Works</h2>
            <p className="text-slate-500 mt-2 text-base">Four simple steps from raw data to actionable insights.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {workflow.map((w, i) => (
              <motion.div
                key={w.step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="card text-center relative"
              >
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary-500 to-purple-500 flex items-center justify-center mx-auto mb-3">
                  <w.icon size={18} className="text-white" />
                </div>
                <span className="text-xs font-bold text-primary-400 tracking-widest">{w.step}</span>
                <h4 className="font-semibold text-slate-800 mt-1 text-sm">{w.title}</h4>
                <p className="text-xs text-slate-500 mt-2 leading-relaxed">{w.desc}</p>
                {i < workflow.length - 1 && (
                  <ChevronRight size={16} className="absolute -right-3 top-1/2 -translate-y-1/2 text-slate-300 hidden lg:block" />
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── AI Prediction Highlight ── */}
      <section className="max-w-5xl mx-auto px-6 py-20">
        <div className="card bg-gradient-to-br from-primary-50 via-white to-purple-50 border-primary-100 grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          <div>
            <span className="inline-flex items-center gap-2 text-xs font-bold text-purple-600 uppercase tracking-widest mb-3">
              <Brain size={13} /> AI-Powered Prediction
            </span>
            <h2 className="text-2xl font-bold text-slate-800 leading-snug">
              Predict any student's exam score in seconds
            </h2>
            <p className="text-slate-500 mt-3 text-sm leading-relaxed">
              Input 19 student attributes — study hours, attendance, motivation, parental support, internet access,
              and more — and our Linear Regression model instantly predicts the final exam score with a
              <strong> R² of 0.69</strong>.
            </p>
            <ul className="mt-4 space-y-2">
              {['Predicted Exam Score (0–100%)', 'Pass / Fail determination', 'Performance Level (Excellent / Good / Average)', 'Personalised recommendations for improvement'].map(item => (
                <li key={item} className="flex items-start gap-2 text-sm text-slate-600">
                  <CheckCircle size={14} className="text-emerald-500 flex-shrink-0 mt-0.5" />
                  {item}
                </li>
              ))}
            </ul>
            <Link to="/prediction" className="btn-primary mt-6 inline-flex items-center gap-2 text-sm">
              Try Prediction Now <ArrowRight size={14} />
            </Link>
          </div>
          <div className="bg-white rounded-2xl border border-slate-100 shadow-card p-6 space-y-3">
            <p className="text-xs font-semibold text-slate-400 uppercase tracking-wide">Sample Prediction Output</p>
            <div className="text-center py-4 bg-primary-50 rounded-xl">
              <p className="text-5xl font-black text-primary-600">72.4<span className="text-2xl">%</span></p>
              <p className="text-xs text-primary-400 mt-1">Predicted Exam Score</p>
            </div>
            <div className="flex gap-2">
              <span className="badge-pass badge flex-1 justify-center">✓ Pass</span>
              <span className="badge-good badge flex-1 justify-center">Good</span>
            </div>
            <div className="bg-amber-50 rounded-xl p-3 text-xs text-amber-700 border border-amber-100">
              💡 Improve attendance above 85% to boost your score by an estimated 3–5 points.
            </div>
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="max-w-3xl mx-auto px-6 pb-20 text-center">
        <GraduationCap size={40} className="mx-auto text-primary-500 mb-4" />
        <h2 className="text-2xl font-bold text-slate-800">Ready to explore?</h2>
        <p className="text-slate-500 mt-2 mb-6 text-sm">Open the Dashboard to see live analytics, or use the Prediction tool to test ML inference.</p>
        <div className="flex gap-3 justify-center flex-wrap">
          <Link to="/dashboard" className="btn-primary text-sm py-2.5 px-5">Go to Dashboard</Link>
          <Link to="/analytics" className="btn-secondary text-sm py-2.5 px-5">Explore Analytics</Link>
        </div>
      </section>
    </div>
  );
}
