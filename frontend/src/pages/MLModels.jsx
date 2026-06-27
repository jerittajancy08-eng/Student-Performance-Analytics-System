import { useEffect, useState } from 'react';
import { getModels } from '../api/api';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';
import { motion } from 'framer-motion';
import {
  TrendingUp, GitBranch, Trees, Network, Layers,
  Star, CheckCircle, BarChart2
} from 'lucide-react';

// Map model names → icons for visual distinction
const iconMap = {
  'Linear Regression':    TrendingUp,
  'Decision Tree':        GitBranch,
  'Random Forest':        Trees,
  'KNN':                  Network,
  'Logistic Regression':  Layers,
};

// R² → 0-100 bar width for visualisation
const r2ToPercent = (r2) => Math.max(0, Math.min(100, (r2 * 100))).toFixed(1);

// Colour per relative rank
const rankColors = [
  'from-primary-500 to-primary-600',
  'from-purple-500 to-purple-600',
  'from-emerald-500 to-emerald-600',
  'from-amber-500 to-amber-600',
];

function RegressionCard({ model, rank, delay }) {
  const Icon = iconMap[model.name] || TrendingUp;
  const barColor = model.is_best ? '#3B82F6' : '#8B5CF6';
  const cardColor = rankColors[rank] || rankColors[rankColors.length - 1];

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay }}
      className={`card ${model.is_best ? 'ring-2 ring-primary-300 bg-primary-50/30' : ''}`}
    >
      {/* Header */}
      <div className="flex items-start gap-3 mb-4">
        <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${cardColor} flex items-center justify-center flex-shrink-0 shadow-md`}>
          <Icon size={20} className="text-white" />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <h4 className="font-bold text-slate-800 text-sm truncate">{model.name}</h4>
            {model.is_best && (
              <span className="badge bg-primary-100 text-primary-700 text-xs flex items-center gap-1">
                <Star size={10} fill="currentColor" /> Best Model
              </span>
            )}
          </div>
          <p className="text-xs text-slate-400">Regression · Exam Score Prediction</p>
        </div>
      </div>

      {/* R² Accuracy Bar */}
      <div className="mb-4">
        <div className="flex items-center justify-between mb-1">
          <p className="text-xs font-medium text-slate-500">R² Accuracy</p>
          <p className="text-xs font-bold text-slate-700">{r2ToPercent(model.r2)}%</p>
        </div>
        <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${r2ToPercent(model.r2)}%` }}
            transition={{ delay: delay + 0.2, duration: 0.7, ease: 'easeOut' }}
            className="h-full rounded-full"
            style={{ background: `linear-gradient(to right, ${barColor}, ${model.is_best ? '#8B5CF6' : '#A78BFA'})` }}
          />
        </div>
      </div>

      {/* Metric chips */}
      <div className="grid grid-cols-3 gap-2">
        {[
          { label: 'R² Score', value: model.r2.toFixed(4),  desc: 'Explained variance' },
          { label: 'MAE',      value: model.mae.toFixed(4),  desc: 'Mean absolute error' },
          { label: 'RMSE',     value: model.rmse.toFixed(4), desc: 'Root mean sq error' },
        ].map(m => (
          <div key={m.label} className="bg-slate-50 rounded-xl p-3 text-center">
            <p className="text-sm font-bold text-slate-800">{m.value}</p>
            <p className="text-xs text-slate-400 mt-0.5">{m.label}</p>
            <p className="text-xs text-slate-300 leading-tight mt-1 hidden xl:block">{m.desc}</p>
          </div>
        ))}
      </div>
    </motion.div>
  );
}

function ClassificationCard({ model, delay }) {
  const Icon = iconMap[model.name] || Layers;
  const accPct = (model.accuracy * 100).toFixed(2);

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay }}
      className="card"
    >
      <div className="flex items-start gap-3 mb-4">
        <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-purple-500 to-purple-600 flex items-center justify-center flex-shrink-0 shadow-md">
          <Icon size={20} className="text-white" />
        </div>
        <div>
          <h4 className="font-bold text-slate-800 text-sm">{model.name}</h4>
          <p className="text-xs text-slate-400">Classification · Pass / Fail (threshold ≥ {model.threshold})</p>
        </div>
      </div>

      <div className="mb-4">
        <div className="flex items-center justify-between mb-1">
          <p className="text-xs font-medium text-slate-500">Accuracy</p>
          <p className="text-xs font-bold text-slate-700">{accPct}%</p>
        </div>
        <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${accPct}%` }}
            transition={{ delay: delay + 0.2, duration: 0.7, ease: 'easeOut' }}
            className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-teal-400"
          />
        </div>
      </div>

      <div className="flex items-center gap-2 bg-emerald-50 rounded-xl px-4 py-3">
        <CheckCircle size={16} className="text-emerald-500 flex-shrink-0" />
        <div>
          <p className="text-sm font-bold text-emerald-700">{accPct}% Accuracy</p>
          <p className="text-xs text-emerald-600">On held-out test set (score ≥ {model.threshold} = Pass)</p>
        </div>
      </div>
    </motion.div>
  );
}

export default function MLModels() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchData = async () => {
    setLoading(true); setError(null);
    try {
      const res = await getModels();
      setData(res.data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchData(); }, []);

  if (loading) return <LoadingSpinner text="Loading model metrics..." />;
  if (error)   return <ErrorMessage message={error} onRetry={fetchData} />;

  const regressionModels    = data?.regression_models    || [];
  const classificationModels = data?.classification_models || [];
  const bestName             = data?.best_model_name     || '';
  const bestModel            = regressionModels.find(m => m.is_best);

  return (
    <div className="space-y-8 pb-8">
      <div>
        <h2 className="section-title">ML Models Overview</h2>
        <p className="section-subtitle">Live evaluation metrics for all trained machine learning models</p>
      </div>

      {/* Summary Banner */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        className="card bg-gradient-to-br from-primary-50 to-purple-50 border-primary-100"
      >
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 text-center">
          <div>
            <p className="text-3xl font-black gradient-text">{regressionModels.length + classificationModels.length}</p>
            <p className="text-sm text-slate-500 mt-1">Models Trained</p>
          </div>
          <div>
            <p className="text-3xl font-black gradient-text">19</p>
            <p className="text-sm text-slate-500 mt-1">Input Features</p>
          </div>
          <div>
            <p className="text-2xl font-black gradient-text truncate">{bestName.split(' ')[0]}</p>
            <p className="text-sm text-slate-500 mt-1">Best Model</p>
          </div>
          <div>
            <p className="text-3xl font-black gradient-text">{bestModel ? (bestModel.r2 * 100).toFixed(1) + '%' : '—'}</p>
            <p className="text-sm text-slate-500 mt-1">Best R² Score</p>
          </div>
        </div>
      </motion.div>

      {/* Regression Models */}
      <div>
        <div className="flex items-center gap-3 mb-4">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-primary-500 to-primary-600 flex items-center justify-center">
            <TrendingUp size={16} className="text-white" />
          </div>
          <h3 className="font-bold text-slate-700 text-base">Regression Models</h3>
          <span className="badge bg-primary-100 text-primary-600">{regressionModels.length} models</span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {regressionModels.map((m, i) => (
            <RegressionCard key={m.name} model={m} rank={i} delay={i * 0.08} />
          ))}
        </div>
      </div>

      {/* Classification Models */}
      {classificationModels.length > 0 && (
        <div>
          <div className="flex items-center gap-3 mb-4">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-purple-500 to-purple-600 flex items-center justify-center">
              <Layers size={16} className="text-white" />
            </div>
            <h3 className="font-bold text-slate-700 text-base">Classification Models</h3>
            <span className="badge bg-purple-100 text-purple-600">{classificationModels.length} model</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {classificationModels.map((m, i) => (
              <ClassificationCard key={m.name} model={m} delay={0.3 + i * 0.08} />
            ))}
          </div>
        </div>
      )}

      {/* Comparison Table */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="card p-0 overflow-hidden"
      >
        <div className="px-6 py-4 border-b border-slate-100 flex items-center gap-2">
          <BarChart2 size={16} className="text-primary-500" />
          <h3 className="font-bold text-slate-700 text-sm">Model Comparison Table</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-slate-50">
              <tr>
                {['Model', 'Category', 'R² Score', 'MAE', 'RMSE', 'Status'].map(h => (
                  <th key={h} className="px-5 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wide">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {regressionModels.map(m => (
                <tr key={m.name} className={m.is_best ? 'bg-primary-50/40' : 'hover:bg-slate-50'}>
                  <td className="px-5 py-3 font-semibold text-slate-800 flex items-center gap-2">
                    {m.is_best && <Star size={12} className="text-primary-500" fill="currentColor" />}
                    {m.name}
                  </td>
                  <td className="px-5 py-3 text-slate-500">Regression</td>
                  <td className="px-5 py-3 font-bold text-primary-600">{m.r2.toFixed(4)}</td>
                  <td className="px-5 py-3 text-slate-600">{m.mae.toFixed(4)}</td>
                  <td className="px-5 py-3 text-slate-600">{m.rmse.toFixed(4)}</td>
                  <td className="px-5 py-3">
                    {m.is_best
                      ? <span className="badge bg-primary-100 text-primary-700">★ Best</span>
                      : <span className="badge bg-slate-100 text-slate-500">Trained</span>}
                  </td>
                </tr>
              ))}
              {classificationModels.map(m => (
                <tr key={m.name} className="hover:bg-slate-50">
                  <td className="px-5 py-3 font-semibold text-slate-800">{m.name}</td>
                  <td className="px-5 py-3 text-slate-500">Classification</td>
                  <td className="px-5 py-3 text-slate-400">—</td>
                  <td className="px-5 py-3 text-slate-400">—</td>
                  <td className="px-5 py-3 text-slate-400">—</td>
                  <td className="px-5 py-3">
                    <span className="badge bg-emerald-100 text-emerald-700">{(m.accuracy * 100).toFixed(1)}% Acc.</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>
    </div>
  );
}
