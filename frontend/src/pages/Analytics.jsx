import { useEffect, useState } from 'react';
import { getAnalytics } from '../api/api';
import ChartCard from '../components/ChartCard';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend, AreaChart, Area
} from 'recharts';
import { motion } from 'framer-motion';

const COLORS = ['#3B82F6', '#8B5CF6', '#10B981', '#F59E0B', '#EF4444', '#06B6D4', '#EC4899'];

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white border border-slate-100 shadow-lg rounded-xl px-4 py-3 text-sm">
        <p className="font-semibold text-slate-700">
          {label
            || payload[0]?.payload?.feature
            || payload[0]?.payload?.level
            || payload[0]?.payload?.type
            || payload[0]?.payload?.access}
        </p>
        {payload.map(p => (
          <p key={p.dataKey} style={{ color: p.color }}>
            {p.name}: <strong>{typeof p.value === 'number' ? p.value.toLocaleString() : p.value}</strong>
          </p>
        ))}
      </div>
    );
  }
  return null;
};

// Reusable simple bar chart
function SimpleBar({ data, xKey, color = '#3B82F6', height = 240 }) {
  return (
    <ResponsiveContainer width="100%" height={height}>
      <BarChart data={data} barCategoryGap="28%">
        <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" />
        <XAxis dataKey={xKey} tick={{ fontSize: 12, fill: '#64748B' }} />
        <YAxis tick={{ fontSize: 12, fill: '#64748B' }} />
        <Tooltip content={<CustomTooltip />} />
        <Bar dataKey="count" name="Students" radius={[8, 8, 0, 0]} fill={color} />
      </BarChart>
    </ResponsiveContainer>
  );
}

// Reusable donut/pie chart
function DonutChart({ data, nameKey, height = 240 }) {
  return (
    <ResponsiveContainer width="100%" height={height}>
      <PieChart>
        <Pie data={data} dataKey="count" nameKey={nameKey}
          cx="50%" cy="50%" outerRadius={90} innerRadius={48} paddingAngle={4}>
          {data.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
        </Pie>
        <Tooltip formatter={(v) => [v.toLocaleString(), 'Students']} />
        <Legend />
      </PieChart>
    </ResponsiveContainer>
  );
}

export default function Analytics() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchData = async () => {
    setLoading(true); setError(null);
    try {
      const res = await getAnalytics();
      setData(res.data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchData(); }, []);

  if (loading) return <LoadingSpinner text="Loading analytics..." />;
  if (error)   return <ErrorMessage message={error} onRetry={fetchData} />;

  const corrData         = [...(data.correlation_summary || [])].sort((a, b) => Math.abs(b.correlation) - Math.abs(a.correlation));
  const featureImportance = data.feature_importance || [];

  return (
    <div className="space-y-8 pb-8">
      <div>
        <h2 className="section-title">Detailed Analytics</h2>
        <p className="section-subtitle">Deep dive into distribution patterns and feature relationships</p>
      </div>

      {/* Row 1: Score + Gender */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ChartCard title="Score Distribution" subtitle="Exam scores grouped by range" delay={0.05}>
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={data.score_distribution} barCategoryGap="30%">
              <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" />
              <XAxis dataKey="range" tick={{ fontSize: 12, fill: '#64748B' }} />
              <YAxis tick={{ fontSize: 12, fill: '#64748B' }} />
              <Tooltip content={<CustomTooltip />} />
              <defs>
                <linearGradient id="scoreGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#3B82F6" />
                  <stop offset="100%" stopColor="#8B5CF6" />
                </linearGradient>
              </defs>
              <Bar dataKey="count" name="Students" radius={[8, 8, 0, 0]} fill="url(#scoreGrad)" />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Gender Distribution" subtitle="Male vs Female breakdown" delay={0.1}>
          <DonutChart data={data.gender_distribution} nameKey="gender" />
        </ChartCard>
      </div>

      {/* Row 2: Study Hours + Attendance */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ChartCard title="Study Hours Distribution" subtitle="Weekly study hours groups" delay={0.15}>
          <SimpleBar data={data.study_hours_distribution} xKey="range" color="#10B981" />
        </ChartCard>

        <ChartCard title="Attendance Distribution" subtitle="Students per attendance bracket" delay={0.2}>
          <ResponsiveContainer width="100%" height={240}>
            <AreaChart data={data.attendance_distribution}>
              <defs>
                <linearGradient id="areaGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#8B5CF6" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#8B5CF6" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" />
              <XAxis dataKey="range" tick={{ fontSize: 12, fill: '#64748B' }} />
              <YAxis tick={{ fontSize: 12, fill: '#64748B' }} />
              <Tooltip content={<CustomTooltip />} />
              <Area type="monotone" dataKey="count" name="Students" stroke="#8B5CF6" strokeWidth={2} fill="url(#areaGrad)" />
            </AreaChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>

      {/* Row 3: Parent Education + Motivation Level */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ChartCard title="Parent Education Level" subtitle="Distribution of parental education" delay={0.22}>
          <DonutChart data={data.parent_education_distribution} nameKey="level" />
        </ChartCard>

        <ChartCard title="Motivation Level" subtitle="Student motivation distribution" delay={0.25}>
          <SimpleBar data={data.motivation_distribution} xKey="level" color="#F59E0B" />
        </ChartCard>
      </div>

      {/* Row 4: School Type + Internet Access */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ChartCard title="School Type" subtitle="Public vs Private schools" delay={0.28}>
          <DonutChart data={data.school_type_distribution} nameKey="type" height={220} />
        </ChartCard>

        <ChartCard title="Internet Access" subtitle="Students with internet at home" delay={0.3}>
          <DonutChart data={data.internet_access_distribution} nameKey="access" height={220} />
        </ChartCard>
      </div>

      {/* Row 5: Family Income */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ChartCard title="Family Income Distribution" subtitle="Low / Medium / High income groups" delay={0.32}>
          <SimpleBar data={data.family_income_distribution} xKey="level" color="#06B6D4" />
        </ChartCard>

        {/* Correlation — bidirectional horizontal bar */}
        <ChartCard title="Feature Correlation with Exam Score" subtitle="Pearson correlation coefficient (blue = positive, red = negative)" delay={0.35}>
          <ResponsiveContainer width="100%" height={240}>
            <BarChart data={corrData.slice(0, 8)} layout="vertical" margin={{ left: 110 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" horizontal={false} />
              <XAxis type="number" domain={[-1, 1]} tick={{ fontSize: 11, fill: '#64748B' }} tickFormatter={v => v.toFixed(2)} />
              <YAxis dataKey="feature" type="category" tick={{ fontSize: 11, fill: '#64748B' }} width={0} />
              <Tooltip content={<CustomTooltip />} formatter={(v) => [v.toFixed(4), 'Correlation']} />
              <Bar dataKey="correlation" name="Correlation" radius={[0, 6, 6, 0]}>
                {corrData.slice(0, 8).map((entry, i) => (
                  <Cell key={i} fill={entry.correlation >= 0 ? '#3B82F6' : '#EF4444'} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>

      {/* Feature Importance (full-width) */}
      {featureImportance.length > 0 && (
        <ChartCard title="Feature Importance (Linear Regression Coefficients)" subtitle="Magnitude of each feature's coefficient in the best model" delay={0.4}>
          <ResponsiveContainer width="100%" height={340}>
            <BarChart data={featureImportance.slice(0, 12)} layout="vertical" margin={{ left: 140 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" horizontal={false} />
              <XAxis type="number" tick={{ fontSize: 11, fill: '#64748B' }} />
              <YAxis dataKey="feature" type="category" tick={{ fontSize: 11, fill: '#64748B' }} width={0} />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="importance" name="Coefficient" radius={[0, 6, 6, 0]}>
                {featureImportance.slice(0, 12).map((entry, i) => (
                  <Cell key={i} fill={entry.importance >= 0 ? '#8B5CF6' : '#F59E0B'} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>
      )}
    </div>
  );
}
