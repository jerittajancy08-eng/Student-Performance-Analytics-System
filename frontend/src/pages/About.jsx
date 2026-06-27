import { motion } from 'framer-motion';
import {
  GraduationCap, Database, Brain, BarChart3, Globe,
  GitBranch, Trees, Network, Layers, TrendingUp, Cpu,
  ChevronRight, CheckCircle
} from 'lucide-react';

const techStack = [
  { cat: 'Frontend',    items: ['React 18 + Vite', 'Tailwind CSS v3', 'Recharts', 'Framer Motion', 'React Router v6', 'Axios'] },
  { cat: 'Backend',     items: ['Flask (Python 3)', 'Flask-CORS', 'Pandas', 'NumPy', 'Scikit-learn', 'Joblib'] },
  { cat: 'ML Models',   items: ['Linear Regression ★', 'Decision Tree', 'Random Forest', 'KNN Regressor', 'Logistic Regression', 'K-Means + PCA'] },
  { cat: 'Deployment',  items: ['Frontend → Vercel', 'Backend → Render', 'Gunicorn WSGI server', 'Dataset: Kaggle CSV'] },
];

const features = [
  { icon: BarChart3,      title: 'Live Dashboard',        desc: 'Real-time KPI metrics and chart analytics pulled directly from the Flask API.' },
  { icon: Database,       title: '6,607 Records',          desc: 'Full dataset with 19 features — attendance, study hours, parental factors, and more.' },
  { icon: Brain,          title: 'AI Prediction',          desc: 'Enter any student profile and get an ML-powered exam score prediction with recommendations.' },
  { icon: GraduationCap,  title: 'Faculty-First Design',   desc: 'Clean, white, professional UI designed to be easily demonstrated during faculty reviews.' },
];

const pipeline = [
  { step: '1', title: 'Load CSV',        desc: 'StudentPerformanceFactors.csv is loaded via Pandas. 6,607 rows × 20 columns.',                              icon: Database },
  { step: '2', title: 'Preprocess',      desc: 'Missing values filled (median/mode). Categorical columns Label-Encoded. Features split from target.',         icon: Cpu },
  { step: '3', title: 'Scale',           desc: 'StandardScaler applied to 6 numerical columns (Hours_Studied, Attendance, Sleep_Hours, etc.).',              icon: TrendingUp },
  { step: '4', title: 'Train Split',     desc: '80% train / 20% test split with random_state=42 for reproducibility.',                                       icon: GitBranch },
  { step: '5', title: 'Train Models',    desc: 'Linear Regression, Decision Tree, Random Forest, KNN, Logistic Regression, K-Means, PCA all trained.',      icon: Brain },
  { step: '6', title: 'Evaluate',        desc: 'R², MAE, RMSE computed for each regression model. Accuracy for classifier. Best model selected by R².',     icon: BarChart3 },
  { step: '7', title: 'Save Artifacts',  desc: 'model.pkl, scaler.pkl, encoder.pkl, model_metrics.pkl saved via Joblib for Flask to load at startup.',       icon: CheckCircle },
];

const algorithms = [
  { icon: TrendingUp, name: 'Linear Regression',   color: 'from-primary-500 to-primary-600', badge: '★ Best', r2: '0.6888' },
  { icon: Trees,      name: 'Random Forest',        color: 'from-purple-500 to-purple-600',  badge: null,     r2: '0.6579' },
  { icon: Network,    name: 'KNN Regressor',        color: 'from-emerald-500 to-emerald-600',badge: null,     r2: '0.5458' },
  { icon: GitBranch,  name: 'Decision Tree',        color: 'from-amber-500 to-amber-600',    badge: null,     r2: '0.2293' },
  { icon: Layers,     name: 'Logistic Regression',  color: 'from-cyan-500 to-cyan-600',      badge: '99.4% Acc', r2: null },
  { icon: Cpu,        name: 'K-Means (3 clusters)', color: 'from-pink-500 to-pink-600',      badge: 'Unsupervised', r2: null },
];

export default function About() {
  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-8">
      <div>
        <h2 className="section-title">About This Project</h2>
        <p className="section-subtitle">Student Performance Analytics System — built with React + Flask + Scikit-learn</p>
      </div>

      {/* Hero card */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        className="card bg-gradient-to-br from-primary-500 to-purple-600 text-white"
      >
        <div className="flex items-center gap-4 mb-4">
          <div className="w-14 h-14 rounded-2xl bg-white/20 flex items-center justify-center">
            <GraduationCap size={28} />
          </div>
          <div>
            <h3 className="text-xl font-bold">EduAnalytics</h3>
            <p className="text-primary-100 text-sm">Student Performance Analytics System v1.0</p>
          </div>
        </div>
        <p className="text-primary-100 text-sm leading-relaxed">
          A full-stack academic analytics platform combining a trained machine learning pipeline with a modern React
          dashboard. Designed for faculty — enabling easy exploration of student data, identification of at-risk
          students, and AI-powered score prediction with personalised recommendations.
        </p>
      </motion.div>

      {/* Features */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        {features.map((f, i) => (
          <motion.div
            key={f.title}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }}
            className="card flex gap-4"
          >
            <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-primary-500 to-purple-500 flex items-center justify-center flex-shrink-0">
              <f.icon size={20} className="text-white" />
            </div>
            <div>
              <h4 className="font-semibold text-slate-800 text-sm">{f.title}</h4>
              <p className="text-xs text-slate-500 mt-1 leading-relaxed">{f.desc}</p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Dataset Info */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="card"
      >
        <h3 className="font-bold text-slate-800 mb-4 flex items-center gap-2"><Database size={16} className="text-primary-500" /> Dataset Information</h3>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-center mb-4">
          {[
            { label: 'Total Records', value: '6,607' },
            { label: 'Features',      value: '19' },
            { label: 'Target',        value: 'Exam Score' },
            { label: 'Source',        value: 'Kaggle' },
          ].map(s => (
            <div key={s.label} className="bg-slate-50 rounded-xl p-3">
              <p className="font-bold text-lg gradient-text">{s.value}</p>
              <p className="text-xs text-slate-400 mt-0.5">{s.label}</p>
            </div>
          ))}
        </div>
        <p className="text-xs text-slate-500 leading-relaxed">
          File: <code className="bg-slate-100 px-1.5 py-0.5 rounded text-xs">StudentPerformanceFactors.csv</code> — Contains
          anonymised academic records with features including attendance, study hours, sleep, parental involvement,
          internet access, peer influence, tutoring sessions, school type, motivation level, family income, and more.
          Target: final exam score (0–101).
        </p>
      </motion.div>

      {/* Algorithms */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.35 }}
        className="card"
      >
        <h3 className="font-bold text-slate-800 mb-4 flex items-center gap-2"><Brain size={16} className="text-purple-500" /> Algorithms Used</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {algorithms.map(a => (
            <div key={a.name} className="flex items-center gap-3 bg-slate-50 rounded-xl p-3">
              <div className={`w-9 h-9 rounded-lg bg-gradient-to-br ${a.color} flex items-center justify-center flex-shrink-0`}>
                <a.icon size={16} className="text-white" />
              </div>
              <div className="min-w-0">
                <p className="font-semibold text-slate-700 text-xs truncate">{a.name}</p>
                <div className="flex gap-1 mt-0.5 flex-wrap">
                  {a.badge && <span className="badge bg-primary-100 text-primary-600 text-xs">{a.badge}</span>}
                  {a.r2 && <span className="text-xs text-slate-400">R²={a.r2}</span>}
                </div>
              </div>
            </div>
          ))}
        </div>
      </motion.div>

      {/* ML Pipeline */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="card"
      >
        <h3 className="font-bold text-slate-800 mb-5 flex items-center gap-2"><TrendingUp size={16} className="text-emerald-500" /> ML Pipeline</h3>
        <div className="space-y-3">
          {pipeline.map((p, i) => (
            <div key={p.step} className="flex gap-4 items-start">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary-500 to-purple-500 flex items-center justify-center flex-shrink-0 text-white text-xs font-bold">
                {p.step}
              </div>
              <div className="flex-1 pb-3 border-b border-slate-50 last:border-0">
                <p className="font-semibold text-slate-800 text-sm">{p.title}</p>
                <p className="text-xs text-slate-500 mt-0.5 leading-relaxed">{p.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </motion.div>

      {/* System Architecture */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.45 }}
        className="card"
      >
        <h3 className="font-bold text-slate-800 mb-4 flex items-center gap-2"><BarChart3 size={16} className="text-amber-500" /> System Architecture</h3>
        <div className="flex flex-col sm:flex-row gap-3 items-center justify-center text-center">
          {[
            { label: 'React Frontend', sub: 'Vite · Tailwind · Recharts', color: 'bg-primary-50 border-primary-200 text-primary-700' },
            null,
            { label: 'Flask REST API', sub: '6 endpoints · Flask-CORS', color: 'bg-purple-50 border-purple-200 text-purple-700' },
            null,
            { label: 'ML Models', sub: 'Scikit-learn · Joblib .pkl', color: 'bg-emerald-50 border-emerald-200 text-emerald-700' },
            null,
            { label: 'CSV Dataset', sub: '6,607 rows · 20 cols', color: 'bg-amber-50 border-amber-200 text-amber-700' },
          ].map((item, i) =>
            item === null ? (
              <ChevronRight key={i} size={18} className="text-slate-300 hidden sm:block" />
            ) : (
              <div key={item.label} className={`flex-1 rounded-xl border p-3 ${item.color}`}>
                <p className="font-bold text-sm">{item.label}</p>
                <p className="text-xs opacity-70 mt-0.5">{item.sub}</p>
              </div>
            )
          )}
        </div>
        <p className="text-xs text-slate-400 text-center mt-4">
          Frontend calls REST API via Axios → Flask loads pkl artifacts and returns JSON → Recharts renders charts
        </p>
      </motion.div>

      {/* Tech Stack */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="card"
      >
        <h3 className="font-bold text-slate-800 mb-4">Technology Stack</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {techStack.map(cat => (
            <div key={cat.cat}>
              <p className="text-xs font-semibold text-primary-600 uppercase tracking-wide mb-2">{cat.cat}</p>
              <ul className="space-y-1.5">
                {cat.items.map(item => (
                  <li key={item} className="flex items-center gap-2 text-sm text-slate-600">
                    <div className="w-1.5 h-1.5 rounded-full bg-gradient-to-r from-primary-400 to-purple-400 flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Deployment */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.55 }}
        className="card border-primary-100 bg-primary-50/40"
      >
        <h3 className="font-bold text-slate-800 mb-3 flex items-center gap-2">
          <Globe size={16} className="text-primary-500" /> Deployment Guide
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
          <div className="bg-white rounded-xl p-4 border border-primary-100">
            <p className="font-semibold text-slate-700">Frontend → Vercel</p>
            <p className="text-slate-500 text-xs mt-1">Push <code>frontend/</code> to GitHub, import in Vercel.</p>
            <p className="text-primary-500 text-xs mt-1.5 font-mono bg-primary-50 rounded px-2 py-1">VITE_API_URL=https://your-api.onrender.com</p>
          </div>
          <div className="bg-white rounded-xl p-4 border border-primary-100">
            <p className="font-semibold text-slate-700">Backend → Render</p>
            <p className="text-slate-500 text-xs mt-1">Push <code>backend/</code> to GitHub, deploy as Web Service.</p>
            <p className="text-primary-500 text-xs mt-1.5 font-mono bg-primary-50 rounded px-2 py-1">Start command: gunicorn app:app</p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
