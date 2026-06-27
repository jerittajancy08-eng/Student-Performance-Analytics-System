export function PerformanceBadge({ status }) {
  const map = {
    'Excellent':         'badge-excellent',
    'Good':              'badge-good',
    'Average':           'badge-average',
    'Needs Improvement': 'badge-needs',
  };
  return <span className={`badge ${map[status] || 'badge-average'}`}>{status}</span>;
}

export function PassFailBadge({ value }) {
  return (
    <span className={value === 'Pass' ? 'badge-pass badge' : 'badge-fail badge'}>
      {value}
    </span>
  );
}
