import { useEffect, useState, useMemo } from 'react';
import { getStudents } from '../api/api';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';
import { PerformanceBadge, PassFailBadge } from '../components/Badges';
import { Search, ChevronUp, ChevronDown, ChevronsUpDown, ChevronLeft, ChevronRight } from 'lucide-react';
import { motion } from 'framer-motion';

const PAGE_SIZE = 15;

function SortIcon({ col, sortBy, sortDir }) {
  if (sortBy !== col) return <ChevronsUpDown size={14} className="text-slate-300" />;
  return sortDir === 'asc'
    ? <ChevronUp size={14} className="text-primary-500" />
    : <ChevronDown size={14} className="text-primary-500" />;
}

export default function Students() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState('');
  const [filterGender, setFilterGender] = useState('All');
  const [filterPerf, setFilterPerf] = useState('All');
  const [sortBy, setSortBy] = useState('exam_score');
  const [sortDir, setSortDir] = useState('desc');
  const [page, setPage] = useState(1);

  const fetchData = async () => {
    setLoading(true); setError(null);
    try {
      const res = await getStudents();
      setStudents(res.data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchData(); }, []);

  const handleSort = (col) => {
    if (sortBy === col) setSortDir(d => d === 'asc' ? 'desc' : 'asc');
    else { setSortBy(col); setSortDir('asc'); }
    setPage(1);
  };

  const filtered = useMemo(() => {
    let data = [...students];
    if (search) {
      const q = search.toLowerCase();
      data = data.filter(s =>
        s.name.toLowerCase().includes(q) ||
        s.gender.toLowerCase().includes(q)
      );
    }
    if (filterGender !== 'All') data = data.filter(s => s.gender === filterGender);
    if (filterPerf !== 'All') data = data.filter(s => s.performance_status === filterPerf);
    data.sort((a, b) => {
      const va = a[sortBy], vb = b[sortBy];
      if (typeof va === 'string') return sortDir === 'asc' ? va.localeCompare(vb) : vb.localeCompare(va);
      return sortDir === 'asc' ? va - vb : vb - va;
    });
    return data;
  }, [students, search, filterGender, filterPerf, sortBy, sortDir]);

  const totalPages = Math.ceil(filtered.length / PAGE_SIZE);
  const paginated = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const colHeader = (label, col) => (
    <th
      className="px-4 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wide cursor-pointer select-none hover:text-primary-600 transition-colors"
      onClick={() => handleSort(col)}
    >
      <div className="flex items-center gap-1">
        {label}
        <SortIcon col={col} sortBy={sortBy} sortDir={sortDir} />
      </div>
    </th>
  );

  if (loading) return <LoadingSpinner text="Loading student records..." />;
  if (error) return <ErrorMessage message={error} onRetry={fetchData} />;

  return (
    <div className="space-y-6 pb-8">
      <div>
        <h2 className="section-title">Student Database</h2>
        <p className="section-subtitle">{students.length.toLocaleString()} total records · Showing {filtered.length.toLocaleString()} after filters</p>
      </div>

      {/* Controls */}
      <div className="card p-4">
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              className="input pl-9"
              placeholder="Search by name or gender..."
              value={search}
              onChange={e => { setSearch(e.target.value); setPage(1); }}
            />
          </div>
          <select className="select sm:w-40" value={filterGender} onChange={e => { setFilterGender(e.target.value); setPage(1); }}>
            <option value="All">All Genders</option>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
          </select>
          <select className="select sm:w-52" value={filterPerf} onChange={e => { setFilterPerf(e.target.value); setPage(1); }}>
            <option value="All">All Performance</option>
            <option value="Excellent">Excellent</option>
            <option value="Good">Good</option>
            <option value="Average">Average</option>
            <option value="Needs Improvement">Needs Improvement</option>
          </select>
        </div>
      </div>

      {/* Table */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="card p-0 overflow-hidden"
      >
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-slate-50 border-b border-slate-100">
              <tr>
                {colHeader('#', 'id')}
                {colHeader('Name', 'name')}
                {colHeader('Age', 'age')}
                {colHeader('Gender', 'gender')}
                {colHeader('Attendance %', 'attendance')}
                {colHeader('Study Hrs', 'hours_studied')}
                {colHeader('Exam Score', 'exam_score')}
                <th className="px-4 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wide">Pass/Fail</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wide">Performance</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {paginated.map((s, i) => (
                <tr key={s.id} className="hover:bg-primary-50/30 transition-colors">
                  <td className="px-4 py-3 text-xs text-slate-400">{(page - 1) * PAGE_SIZE + i + 1}</td>
                  <td className="px-4 py-3 font-medium text-slate-800 text-sm">{s.name}</td>
                  <td className="px-4 py-3 text-sm text-slate-600">{s.age}</td>
                  <td className="px-4 py-3 text-sm text-slate-600">{s.gender}</td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <div className="flex-1 max-w-20 h-1.5 bg-slate-100 rounded-full">
                        <div
                          className="h-1.5 rounded-full bg-gradient-to-r from-primary-400 to-purple-400"
                          style={{ width: `${s.attendance}%` }}
                        />
                      </div>
                      <span className="text-sm text-slate-600">{s.attendance}%</span>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-sm text-slate-600">{s.hours_studied} hrs</td>
                  <td className="px-4 py-3">
                    <span className={`font-bold text-sm ${s.exam_score >= 80 ? 'text-primary-600' : s.exam_score >= 60 ? 'text-emerald-600' : 'text-rose-500'}`}>
                      {s.exam_score}%
                    </span>
                  </td>
                  <td className="px-4 py-3"><PassFailBadge value={s.pass_fail} /></td>
                  <td className="px-4 py-3"><PerformanceBadge status={s.performance_status} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="px-6 py-4 border-t border-slate-100 flex items-center justify-between bg-slate-50 flex-wrap gap-3">
          <p className="text-sm text-slate-500">
            Page {page} of {totalPages} · {filtered.length} results
          </p>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setPage(p => Math.max(1, p - 1))}
              disabled={page === 1}
              className="p-2 rounded-lg border border-slate-200 hover:border-primary-300 disabled:opacity-40 disabled:cursor-not-allowed transition"
            >
              <ChevronLeft size={16} className="text-slate-600" />
            </button>
            {[...Array(Math.min(5, totalPages))].map((_, i) => {
              const pg = page <= 3 ? i + 1 : page + i - 2;
              if (pg < 1 || pg > totalPages) return null;
              return (
                <button
                  key={pg}
                  onClick={() => setPage(pg)}
                  className={`w-9 h-9 rounded-lg text-sm font-medium transition border ${pg === page
                    ? 'bg-gradient-to-r from-primary-500 to-purple-500 text-white border-transparent'
                    : 'border-slate-200 text-slate-600 hover:border-primary-300'}`}
                >
                  {pg}
                </button>
              );
            })}
            <button
              onClick={() => setPage(p => Math.min(totalPages, p + 1))}
              disabled={page === totalPages}
              className="p-2 rounded-lg border border-slate-200 hover:border-primary-300 disabled:opacity-40 disabled:cursor-not-allowed transition"
            >
              <ChevronRight size={16} className="text-slate-600" />
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
