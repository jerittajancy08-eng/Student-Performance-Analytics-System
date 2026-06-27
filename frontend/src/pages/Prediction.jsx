import { useState } from 'react';
import { predict } from '../api/api';
import { PerformanceBadge, PassFailBadge } from '../components/Badges';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Brain, Send, RotateCcw, CheckCircle, Lightbulb, Star,
  BookOpen, Clock, Heart, Monitor, Users, TrendingUp
} from 'lucide-react';

const initialForm = {
  Hours_Studied: '',
  Attendance: '',
  Sleep_Hours: '',
  Previous_Scores: '',
  Tutoring_Sessions: '',
  Physical_Activity: '',
  Parental_Involvement: 'Medium',
  Access_to_Resources: 'Medium',
  Extracurricular_Activities: 'No',
  Motivation_Level: 'Medium',
  Internet_Access: 'Yes',
  Family_Income: 'Medium',
  Teacher_Quality: 'Medium',
  School_Type: 'Public',
  Peer_Influence: 'Neutral',
  Learning_Disabilities: 'No',
  Parental_Education_Level: 'College',
  Distance_from_Home: 'Near',
  Gender: 'Male',
};

const selectFields = [
  { key: 'Parental_Involvement',    label: 'Parental Involvement',    opts: ['Low','Medium','High'] },
  { key: 'Access_to_Resources',     label: 'Access to Resources',     opts: ['Low','Medium','High'] },
  { key: 'Extracurricular_Activities', label: 'Extracurricular',      opts: ['Yes','No'] },
  { key: 'Motivation_Level',        label: 'Motivation Level',        opts: ['Low','Medium','High'] },
  { key: 'Internet_Access',         label: 'Internet Access',         opts: ['Yes','No'] },
  { key: 'Family_Income',           label: 'Family Income',           opts: ['Low','Medium','High'] },
  { key: 'Teacher_Quality',         label: 'Teacher Quality',         opts: ['Low','Medium','High'] },
  { key: 'School_Type',             label: 'School Type',             opts: ['Public','Private'] },
  { key: 'Peer_Influence',          label: 'Peer Influence',          opts: ['Negative','Neutral','Positive'] },
  { key: 'Learning_Disabilities',   label: 'Learning Disabilities',   opts: ['Yes','No'] },
  { key: 'Parental_Education_Level',label: 'Parent Education',        opts: ['High School','College','Postgraduate'] },
  { key: 'Distance_from_Home',      label: 'Distance from Home',      opts: ['Near','Moderate','Far'] },
  { key: 'Gender',                  label: 'Gender',                  opts: ['Male','Female'] },
];

const numFields = [
  { key: 'Hours_Studied',     label: 'Weekly Study Hours', min: 0,  max: 44, unit: 'hrs',   icon: BookOpen },
  { key: 'Attendance',        label: 'Attendance Rate',    min: 0,  max: 100, unit: '%',    icon: CheckCircle },
  { key: 'Sleep_Hours',       label: 'Sleep Hours/Night',  min: 4,  max: 10,  unit: 'hrs',  icon: Clock },
  { key: 'Previous_Scores',   label: 'Previous Score',     min: 0,  max: 100, unit: '%',    icon: TrendingUp },
  { key: 'Tutoring_Sessions', label: 'Tutoring Sessions',  min: 0,  max: 8,   unit: '/wk',  icon: Users },
  { key: 'Physical_Activity', label: 'Physical Activity',  min: 0,  max: 6,   unit: 'hrs',  icon: Heart },
];

const levelColors = {
  Excellent:         { ring: 'ring-primary-300',  bg: 'bg-primary-50',  text: 'text-primary-700' },
  Good:              { ring: 'ring-purple-300',   bg: 'bg-purple-50',   text: 'text-purple-700'  },
  Average:           { ring: 'ring-amber-300',    bg: 'bg-amber-50',    text: 'text-amber-700'   },
  'Needs Improvement':{ ring: 'ring-rose-300',    bg: 'bg-rose-50',     text: 'text-rose-700'    },
};

export default function Prediction() {
  const [form, setForm] = useState(initialForm);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleChange = (key, val) => setForm(f => ({ ...f, [key]: val }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true); setError(null); setResult(null);
    try {
      const payload = { ...form };
      numFields.forEach(({ key }) => { payload[key] = parseFloat(payload[key]) || 0; });
      const res = await predict(payload);
      setResult(res.data);
    } catch (err) {
      setError(err.response?.data?.error || err.message || 'Prediction failed.');
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => { setForm(initialForm); setResult(null); setError(null); };

  const levelStyle = result ? (levelColors[result.performance_level] || levelColors['Average']) : null;

  return (
    <div className="max-w-5xl mx-auto space-y-6 pb-8">
      <div>
        <h2 className="section-title">Performance Prediction</h2>
        <p className="section-subtitle">Enter student details to predict exam score using the trained ML model</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        {/* Form */}
        <form onSubmit={handleSubmit} className="lg:col-span-3 card space-y-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-500 to-purple-500 flex items-center justify-center">
              <Brain size={20} className="text-white" />
            </div>
            <div>
              <h3 className="font-semibold text-slate-800">Student Input Form</h3>
              <p className="text-xs text-slate-400">Fill in the student's details below</p>
            </div>
          </div>

          {/* Numeric Fields */}
          <div>
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-3">Academic & Lifestyle Metrics</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {numFields.map(({ key, label, min, max, unit, icon: Icon }) => (
                <div key={key}>
                  <label className="text-xs font-medium text-slate-600 flex items-center gap-1 mb-1.5">
                    <Icon size={12} className="text-primary-400" />
                    {label}
                    <span className="text-slate-300 ml-auto">{unit}</span>
                  </label>
                  <input
                    type="number"
                    min={min}
                    max={max}
                    step="0.1"
                    className="input"
                    placeholder={`${min}–${max}`}
                    value={form[key]}
                    onChange={e => handleChange(key, e.target.value)}
                    required
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Select Fields */}
          <div>
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-3">Environmental & Social Factors</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {selectFields.map(({ key, label, opts }) => (
                <div key={key}>
                  <label className="text-xs font-medium text-slate-600 mb-1.5 block">{label}</label>
                  <select
                    className="select"
                    value={form[key]}
                    onChange={e => handleChange(key, e.target.value)}
                  >
                    {opts.map(o => <option key={o} value={o}>{o}</option>)}
                  </select>
                </div>
              ))}
            </div>
          </div>

          {/* Actions */}
          <div className="flex gap-3 pt-2">
            <button
              type="submit"
              disabled={loading}
              className="btn-primary flex items-center gap-2 flex-1 justify-center disabled:opacity-70"
            >
              {loading
                ? <><span className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" /> Predicting...</>
                : <><Send size={16} /> Predict Score</>
              }
            </button>
            <button type="button" onClick={handleReset} className="btn-secondary flex items-center gap-2 px-4">
              <RotateCcw size={16} /> Reset
            </button>
          </div>
        </form>

        {/* Result Panel */}
        <div className="lg:col-span-2 space-y-4">
          <AnimatePresence mode="wait">
            {error && (
              <motion.div
                key="error"
                initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                className="card border-rose-200 bg-rose-50"
              >
                <p className="text-rose-700 text-sm font-medium">⚠ {error}</p>
              </motion.div>
            )}

            {!result && !error && (
              <motion.div
                key="empty"
                initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                className="card border-dashed border-slate-200 bg-slate-50 flex flex-col items-center justify-center py-16 text-center"
              >
                <Brain size={40} className="text-slate-300 mb-3" />
                <p className="text-slate-500 font-medium text-sm">Prediction result</p>
                <p className="text-slate-400 text-xs mt-1">Fill in the form and click Predict Score</p>
              </motion.div>
            )}

            {result && (
              <motion.div
                key="result"
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="space-y-4"
              >
                {/* Score Card */}
                <div className={`card ring-2 ${levelStyle.ring} ${levelStyle.bg} text-center`}>
                  <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-2">Predicted Exam Score</p>
                  <p className={`text-6xl font-black ${levelStyle.text}`}>
                    {result.predicted_score}
                    <span className="text-2xl">%</span>
                  </p>
                  <div className="flex items-center justify-center gap-3 mt-4">
                    <PassFailBadge value={result.pass_fail} />
                    <PerformanceBadge status={result.performance_level} />
                  </div>
                </div>

                {/* Model Info */}
                <div className="card text-sm space-y-2">
                  <p className="font-semibold text-slate-700 flex items-center gap-2">
                    <Star size={14} className="text-amber-400" /> Model Information
                  </p>
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <div className="bg-slate-50 rounded-lg p-2">
                      <p className="text-slate-400">Model</p>
                      <p className="font-medium text-slate-700 truncate">{result.model_info?.model_name?.split(' (')[0]}</p>
                    </div>
                    <div className="bg-slate-50 rounded-lg p-2">
                      <p className="text-slate-400">R² Score</p>
                      <p className="font-medium text-slate-700">{result.model_info?.r2_score}</p>
                    </div>
                    <div className="bg-slate-50 rounded-lg p-2">
                      <p className="text-slate-400">MAE</p>
                      <p className="font-medium text-slate-700">{result.model_info?.mae}</p>
                    </div>
                    <div className="bg-slate-50 rounded-lg p-2">
                      <p className="text-slate-400">RMSE</p>
                      <p className="font-medium text-slate-700">{result.model_info?.rmse}</p>
                    </div>
                  </div>
                </div>

                {/* Recommendations */}
                <div className="card space-y-3">
                  <p className="font-semibold text-slate-700 flex items-center gap-2 text-sm">
                    <Lightbulb size={14} className="text-amber-400" /> Recommendations
                  </p>
                  <ul className="space-y-2">
                    {result.recommendations.map((rec, i) => (
                      <li key={i} className="flex gap-2 text-xs text-slate-600 leading-relaxed">
                        <CheckCircle size={13} className="text-emerald-500 flex-shrink-0 mt-0.5" />
                        {rec}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
