"use client";

export default function CompatibilityAnalysis({ analysis, onProceed }) {
    if (!analysis) return null;

    const getScoreColor = (score) => {
        if (score >= 80) return 'var(--color-accent-success)';
        if (score >= 60) return 'var(--color-accent-warning)';
        return 'var(--color-accent-danger)';
    };

    const circumference = 2 * Math.PI * 50;
    const strokeDashoffset = circumference - (analysis.compatibility / 100) * circumference;

    return (
        <section className="glass-card animate-fade-in" style={{ padding: '32px', marginBottom: '32px' }}>
            {/* Header with Score */}
            <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'flex-start',
                marginBottom: '32px',
                flexWrap: 'wrap',
                gap: '24px',
            }}>
                <div>
                    <h2 style={{ marginBottom: '8px' }}>📊 Compatibility Analysis</h2>
                    <p style={{ color: 'var(--color-text-secondary)', marginBottom: '8px' }}>
                        <strong style={{ color: 'var(--color-text-primary)' }}>{analysis.role}</strong>
                    </p>
                    <p style={{ color: 'var(--color-text-muted)', fontSize: '0.875rem' }}>
                        {analysis.company} • {analysis.location}
                    </p>
                </div>

                {/* Score Meter */}
                <div style={{
                    position: 'relative',
                    width: '130px',
                    height: '130px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                }}>
                    <svg width="130" height="130" style={{ transform: 'rotate(-90deg)' }}>
                        <defs>
                            <linearGradient id="scoreGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                                <stop offset="0%" stopColor="#7c3aed" />
                                <stop offset="100%" stopColor="#06b6d4" />
                            </linearGradient>
                        </defs>
                        <circle
                            cx="65"
                            cy="65"
                            r="50"
                            fill="none"
                            stroke="var(--color-bg-tertiary)"
                            strokeWidth="10"
                        />
                        <circle
                            cx="65"
                            cy="65"
                            r="50"
                            fill="none"
                            stroke="url(#scoreGradient)"
                            strokeWidth="10"
                            strokeLinecap="round"
                            strokeDasharray={circumference}
                            strokeDashoffset={strokeDashoffset}
                            style={{ transition: 'stroke-dashoffset 1s ease-out' }}
                        />
                    </svg>
                    <div style={{
                        position: 'absolute',
                        textAlign: 'center',
                    }}>
                        <span style={{
                            fontSize: '2rem',
                            fontWeight: '700',
                            color: getScoreColor(analysis.compatibility),
                        }}>
                            {analysis.compatibility}%
                        </span>
                        <p style={{
                            fontSize: '0.75rem',
                            color: 'var(--color-text-muted)',
                            margin: 0,
                        }}>
                            Match
                        </p>
                    </div>
                </div>
            </div>

            {/* Requirements Match */}
            <div style={{ marginBottom: '32px' }}>
                <h3 style={{ marginBottom: '16px', fontSize: '1.1rem' }}>✅ Requirements Match</h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    {analysis.keyRequirements.map((req, index) => (
                        <div
                            key={index}
                            style={{
                                display: 'flex',
                                justifyContent: 'space-between',
                                alignItems: 'center',
                                padding: '12px 16px',
                                background: 'var(--color-bg-secondary)',
                                borderRadius: 'var(--radius-sm)',
                                borderLeft: `3px solid ${getScoreColor(req.score)}`,
                            }}
                        >
                            <div style={{ flex: 1 }}>
                                <p style={{
                                    color: 'var(--color-text-primary)',
                                    fontWeight: '500',
                                    margin: 0,
                                    marginBottom: '4px',
                                }}>
                                    {req.requirement}
                                </p>
                                <p style={{
                                    color: 'var(--color-text-muted)',
                                    fontSize: '0.8rem',
                                    margin: 0,
                                }}>
                                    {req.note}
                                </p>
                            </div>
                            <span className={`badge ${req.match ? 'badge-success' : 'badge-warning'}`}>
                                {req.score}%
                            </span>
                        </div>
                    ))}
                </div>
            </div>

            {/* Stakeholder Needs */}
            <div style={{ marginBottom: '32px' }}>
                <h3 style={{ marginBottom: '16px', fontSize: '1.1rem' }}>🎭 Stakeholder Expectations</h3>
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
                    gap: '16px',
                }}>
                    {Object.entries(analysis.stakeholderNeeds).map(([role, needs]) => (
                        <div
                            key={role}
                            style={{
                                padding: '16px',
                                background: 'var(--color-bg-secondary)',
                                borderRadius: 'var(--radius-md)',
                            }}
                        >
                            <h4 style={{
                                marginBottom: '12px',
                                textTransform: 'capitalize',
                                fontSize: '0.9rem',
                                color: 'var(--color-accent-secondary)',
                            }}>
                                {role === 'recruiter' && '👔'}
                                {role === 'hiringManager' && '👨‍💼'}
                                {role === 'team' && '👥'}
                                {' '}
                                {role.replace(/([A-Z])/g, ' $1').trim()}
                            </h4>
                            <ul style={{ paddingLeft: '16px', margin: 0 }}>
                                {needs.map((need, idx) => (
                                    <li
                                        key={idx}
                                        style={{
                                            color: 'var(--color-text-secondary)',
                                            fontSize: '0.85rem',
                                            marginBottom: '6px',
                                        }}
                                    >
                                        {need}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            </div>

            {/* Recommendations */}
            <div style={{ marginBottom: '24px' }}>
                <h3 style={{ marginBottom: '16px', fontSize: '1.1rem' }}>💡 Recommended Approach</h3>
                <div style={{
                    padding: '16px',
                    background: 'linear-gradient(135deg, rgba(124, 58, 237, 0.1) 0%, rgba(6, 182, 212, 0.1) 100%)',
                    borderRadius: 'var(--radius-md)',
                    borderLeft: '4px solid var(--color-accent-primary)',
                }}>
                    <ul style={{ paddingLeft: '20px', margin: 0 }}>
                        {analysis.recommendations.map((rec, idx) => (
                            <li
                                key={idx}
                                style={{
                                    color: 'var(--color-text-primary)',
                                    marginBottom: '8px',
                                }}
                            >
                                {rec}
                            </li>
                        ))}
                    </ul>
                </div>
            </div>

            {/* Action Button */}
            <button
                className="btn btn-primary"
                onClick={onProceed}
                style={{ width: '100%', padding: '16px' }}
            >
                📄 Generate Application Artifacts →
            </button>
        </section>
    );
}
