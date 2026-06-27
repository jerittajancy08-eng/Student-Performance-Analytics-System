import { useEffect, useState } from 'react';
import { getDashboard, getAnalytics } from '../api/api';
import KPICard from '../components/KPICard';
import ChartCard from '../components/ChartCard';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend, AreaChart, Area, LineChart, Line
} from 'recharts';
import {
  Users, TrendingUp, TrendingDown, CheckCircle, Clock,
  BookOpen, Trophy, AlertTriangle
} from 'lucide-react';
import { motion } from 'framer-motion';

const PIE_COLORS = ['#3B82F6', '#8B5CF6', '#10B981', '#F59E0B', '#EF4444'];

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white border border-slate-100 shadow-lg rounded-xl px-4 py-3 text-sm">
        <p className="font-semibold text-slate-700">{label}</p>
        {payload.map((p) => (
          <p key={p.dataKey} style={{ color: p.color }}>
            {p.name}: <strong>{p.value}</strong>
          </p>
        ))}
      </div>
    );
  }
  return null;
};

export default function Dashboard() {
  const [stats, setStats] = useState(null);
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchData = async () => {
    setLoading(true);
    setError(null);
    try {
      const [dashRes, analyticsRes] = await Promise.all([getDashboard(), getAnalytics()]);
      setStats(dashRes.data);
      setAnalytics(analyticsRes.data);
    } catch (err) {
      setError(err.message || 'Failed to load dashboard data.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchData(); }, []);

  if (loading) return <LoadingSpinner text="Loading dashboard..." />;
  if (error) return <ErrorMessage message={error} onRetry={fetchData} />;

  const kpis = [
    { title: 'Total Students',       value: stats.total_students.toLocaleString(),    icon: Users,        color: 'blue',   subtitle: 'In the dataset'                          },
    { title: 'Average Score',         value: `${stats.average_score}%`,               icon: TrendingUp,   color: 'purple', subtitle: `High: ${stats.highest_score} · Low: ${stats.lowest_score}` },
    { title: 'Pass Rate',             value: `${stats.pass_percentage}%`,             icon: CheckCircle,  color: 'emerald',subtitle: `${(stats.total_students * stats.pass_percentage / 100).toFixed(0)} students passing` },
    { title: 'Fail Rate',             value: `${stats.fail_percentage}%`,             icon: TrendingDown, color: 'rose',   subtitle: `${(stats.total_students * stats.fail_percentage / 100).toFixed(0)} students at risk`   },
    { title: 'Avg. Attendance',       value: `${stats.average_attendance}%`,          icon: Clock,        color: 'amber',  subtitle: 'Class attendance average'                },
    { title: 'Avg. Study Hours',      value: `${stats.average_hours_studied} hrs`,    icon: BookOpen,     color: 'cyan',   subtitle: 'Per week on average'                     },
    { title: 'Top Performer',         value: stats.top_performer.name,               icon: Trophy,       color: 'indigo', subtitle: `Score: ${stats.top_performer.score}%`    },
    { title: 'At-Risk Students',      value: stats.at_risk_students_count.toLocaleString(), icon: AlertTriangle, color: 'pink', subtitle: 'Score below 60%'                },
  ];

  // Score distribution for bar chart
  const scoreData = analytics?.score_distribution || [];

  // Attendance distribution for area chart
  const attendanceData = analytics?.attendance_distribution || [];

  // Gender for pie chart
  const genderData = analytics?.gender_distribution || [];

  // Study hours for line-like bar chart
  const studyData = analytics?.study_hours_distribution || [];

  return (
    <div className="space-y-8 pb-8">
      {/* Page header */}
      <div>
        <h2 className="section-title">Overview Dashboard</h2>
        <p className="section-subtitle">Live summary of all student performance metrics</p>
      </div>

      {/* KPI Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
        {kpis.map((kpi, i) => (
          <KPICard key={kpi.title} {...kpi} delay={i * 0.06} />
        ))}
      </div>

      {/* Charts Row 1 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ChartCard title="Score Distribution" subtitle="Exam scores grouped by range" delay={0.1}>
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={scoreData} barCategoryGap="30%">
              <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" />
              <XAxis dataKey="range" tick={{ fontSize: 12, fill: '#64748B' }} />
              <YAxis tick={{ fontSize: 12, fill: '#64748B' }} />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="count" name="Students" radius={[8, 8, 0, 0]}
                fill="url(#blueGrad)" />
              <defs>
                <linearGradient id="blueGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#3B82F6" />
                  <stop offset="100%" stopColor="#8B5CF6" />
                </linearGradient>
              </defs>
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Gender Distribution" subtitle="Male vs Female breakdown" delay={0.15}>
          <ResponsiveContainer width="100%" height={260}>
            <PieChart>
              <Pie
                data={genderData}
                dataKey="count"
                nameKey="gender"
                cx="50%" cy="50%"
                outerRadius={95}
                innerRadius={50}
                paddingAngle={4}
              >
                {genderData.map((_, i) => (
                  <Cell key={i} fill={PIE_COLORS[i % PIE_COLORS.length]} />
                ))}
              </Pie>
              <Tooltip formatter={(v, n) => [v.toLocaleString(), n]} />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>

      {/* Charts Row 2 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ChartCard title="Attendance Distribution" subtitle="Students grouped by attendance %" delay={0.2}>
          <ResponsiveContainer width="100%" height={260}>
            <AreaChart data={attendanceData}>
              <defs>
                <linearGradient id="areaGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#8B5CF6" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#8B5CF6" stopOpacity={0.0} />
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

        <ChartCard title="Study Hours Distribution" subtitle="Weekly study hours breakdown" delay={0.25}>
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={studyData} layout="vertical" barCategoryGap="25%">
              <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" horizontal={false} />
              <XAxis type="number" tick={{ fontSize: 12, fill: '#64748B' }} />
              <YAxis dataKey="range" type="category" tick={{ fontSize: 12, fill: '#64748B' }} width={70} />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="count" name="Students" radius={[0, 8, 8, 0]} fill="#10B981" />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>
    </div>
  );
}
