"use client";

import { useState } from 'react';
import InterviewPrep from './InterviewPrep';
import InterviewDebrief from './InterviewDebrief';

export default function ApplicationTracker({ generatedArtifacts }) {
    const [showInterviewPrep, setShowInterviewPrep] = useState(null);
    const [showDebrief, setShowDebrief] = useState(null);
    const [applications, setApplications] = useState([
        {
            id: 'app-015',
            company: 'ABB',
            role: 'Global eCommerce Senior UX Designer',
            location: 'Helsinki, Finland',
            status: 'applied',
            appliedDate: '2026-02-04',
            compatibility: 90,
            nextStep: 'Wait for response',
            notes: 'CV focado em eCommerce global',
            timeline: [
                { date: '2026-02-04', action: 'Applied', type: 'applied' },
            ],
        },
        {
            id: 'app-004',
            company: 'Caffeina',
            role: 'Head of UX/UI Design',
            location: 'Parma, Italy',
            status: 'interview',
            appliedDate: '2026-01-06',
            compatibility: 85,
            nextStep: 'Prepare for technical interview',
            interviewDate: '2026-02-10',
            notes: 'Reporte direto ao CEO',
            timeline: [
                { date: '2026-01-06', action: 'Applied', type: 'applied' },
                { date: '2026-01-13', action: 'HR Interview completed', type: 'interview' },
                { date: '2026-02-10', action: 'Technical Interview scheduled', type: 'scheduled' },
            ],
        },
        {
            id: 'app-014',
            company: 'Qonto',
            role: 'Product Design Manager',
            location: 'Milan, Italy',
            status: 'ready',
            appliedDate: null,
            compatibility: 75,
            nextStep: 'Submit application',
            notes: 'Match ~75%, foco em transformação de times',
            timeline: [],
        },
    ]);

    const [selectedApp, setSelectedApp] = useState(null);
    const [showFormFiller, setShowFormFiller] = useState(false);

    const getStatusColor = (status) => {
        switch (status) {
            case 'applied': return 'badge-info';
            case 'interview': return 'badge-success';
            case 'ready': return 'badge-warning';
            case 'offer': return 'badge-primary';
            case 'rejected': return 'badge-danger';
            default: return 'badge-info';
        }
    };

    const getStatusIcon = (status) => {
        switch (status) {
            case 'applied': return '📩';
            case 'interview': return '🎤';
            case 'ready': return '📝';
            case 'offer': return '🎉';
            case 'rejected': return '❌';
            default: return '📋';
        }
    };

    const updateStatus = (id, newStatus) => {
        setApplications(apps =>
            apps.map(app =>
                app.id === id
                    ? {
                        ...app,
                        status: newStatus,
                        timeline: [
                            ...app.timeline,
                            {
                                date: new Date().toISOString().split('T')[0],
                                action: `Status updated to ${newStatus}`,
                                type: newStatus
                            }
                        ]
                    }
                    : app
            )
        );
    };

    const addNote = (id, note) => {
        setApplications(apps =>
            apps.map(app =>
                app.id === id
                    ? { ...app, notes: note }
                    : app
            )
        );
    };

    return (
        <section>
            <div className="glass-card" style={{ padding: '32px', marginBottom: '24px' }}>
                <div style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginBottom: '24px',
                }}>
                    <div>
                        <h2 style={{ marginBottom: '8px' }}>📋 Application Tracker</h2>
                        <p style={{ color: 'var(--color-text-secondary)' }}>
                            Track your applications, fill forms, and prepare for interviews
                        </p>
                    </div>
                    <button
                        className="btn btn-primary"
                        onClick={() => setShowFormFiller(!showFormFiller)}
                    >
                        ➕ New Application
                    </button>
                </div>

                {/* Stats */}
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
                    gap: '16px',
                    marginBottom: '32px',
                }}>
                    {[
                        { label: 'Total', count: applications.length, color: 'var(--color-accent-secondary)' },
                        { label: 'Applied', count: applications.filter(a => a.status === 'applied').length, color: 'var(--color-accent-primary)' },
                        { label: 'Interviewing', count: applications.filter(a => a.status === 'interview').length, color: 'var(--color-accent-success)' },
                        { label: 'Ready', count: applications.filter(a => a.status === 'ready').length, color: 'var(--color-accent-warning)' },
                    ].map(stat => (
                        <div
                            key={stat.label}
                            style={{
                                padding: '20px',
                                background: 'var(--color-bg-secondary)',
                                borderRadius: 'var(--radius-md)',
                                textAlign: 'center',
                            }}
                        >
                            <p style={{
                                fontSize: '2rem',
                                fontWeight: '700',
                                color: stat.color,
                                margin: 0,
                            }}>
                                {stat.count}
                            </p>
                            <p style={{
                                fontSize: '0.875rem',
                                color: 'var(--color-text-muted)',
                                margin: 0,
                            }}>
                                {stat.label}
                            </p>
                        </div>
                    ))}
                </div>

                {/* Application List */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    {applications.map(app => (
                        <div
                            key={app.id}
                            onClick={() => setSelectedApp(selectedApp?.id === app.id ? null : app)}
                            style={{
                                padding: '20px',
                                background: selectedApp?.id === app.id
                                    ? 'linear-gradient(135deg, rgba(124, 58, 237, 0.1) 0%, rgba(6, 182, 212, 0.1) 100%)'
                                    : 'var(--color-bg-secondary)',
                                border: selectedApp?.id === app.id
                                    ? '1px solid var(--color-accent-primary)'
                                    : '1px solid var(--color-border)',
                                borderRadius: 'var(--radius-md)',
                                cursor: 'pointer',
                                transition: 'all var(--transition-fast)',
                            }}
                        >
                            <div style={{
                                display: 'flex',
                                justifyContent: 'space-between',
                                alignItems: 'flex-start',
                                marginBottom: selectedApp?.id === app.id ? '16px' : '0',
                            }}>
                                <div style={{ display: 'flex', gap: '16px', alignItems: 'flex-start' }}>
                                    <span style={{ fontSize: '1.5rem' }}>{getStatusIcon(app.status)}</span>
                                    <div>
                                        <h3 style={{
                                            margin: 0,
                                            marginBottom: '4px',
                                            fontSize: '1.1rem',
                                            color: 'var(--color-text-primary)',
                                        }}>
                                            {app.role}
                                        </h3>
                                        <p style={{
                                            margin: 0,
                                            color: 'var(--color-accent-secondary)',
                                            fontWeight: '500',
                                        }}>
                                            {app.company}
                                        </p>
                                        <p style={{
                                            margin: 0,
                                            fontSize: '0.8rem',
                                            color: 'var(--color-text-muted)',
                                        }}>
                                            {app.location}
                                        </p>
                                    </div>
                                </div>
                                <div style={{ textAlign: 'right' }}>
                                    <span className={`badge ${getStatusColor(app.status)}`}>
                                        {app.status.toUpperCase()}
                                    </span>
                                    <p style={{
                                        margin: 0,
                                        marginTop: '8px',
                                        fontSize: '0.8rem',
                                        color: 'var(--color-text-muted)',
                                    }}>
                                        {app.appliedDate || 'Not applied yet'}
                                    </p>
                                </div>
                            </div>

                            {/* Expanded View */}
                            {selectedApp?.id === app.id && (
                                <div className="animate-fade-in" style={{
                                    borderTop: '1px solid var(--color-border)',
                                    paddingTop: '16px',
                                }}>
                                    {/* Compatibility Score */}
                                    <div style={{
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: '8px',
                                        marginBottom: '16px',
                                    }}>
                                        <span style={{ color: 'var(--color-text-muted)', fontSize: '0.875rem' }}>
                                            Compatibility:
                                        </span>
                                        <div style={{
                                            flex: 1,
                                            maxWidth: '200px',
                                            height: '8px',
                                            background: 'var(--color-bg-tertiary)',
                                            borderRadius: '4px',
                                            overflow: 'hidden',
                                        }}>
                                            <div style={{
                                                width: `${app.compatibility}%`,
                                                height: '100%',
                                                background: 'var(--gradient-primary)',
                                                borderRadius: '4px',
                                            }} />
                                        </div>
                                        <span style={{
                                            fontWeight: '600',
                                            color: 'var(--color-accent-success)',
                                        }}>
                                            {app.compatibility}%
                                        </span>
                                    </div>

                                    {/* Next Step */}
                                    <div style={{
                                        padding: '12px 16px',
                                        background: 'rgba(124, 58, 237, 0.1)',
                                        borderRadius: 'var(--radius-sm)',
                                        marginBottom: '16px',
                                    }}>
                                        <p style={{
                                            margin: 0,
                                            fontSize: '0.875rem',
                                            color: 'var(--color-text-muted)',
                                        }}>
                                            Next Step:
                                        </p>
                                        <p style={{
                                            margin: 0,
                                            fontWeight: '500',
                                            color: 'var(--color-text-primary)',
                                        }}>
                                            {app.nextStep}
                                            {app.interviewDate && (
                                                <span style={{ color: 'var(--color-accent-warning)' }}>
                                                    {' '}• {app.interviewDate}
                                                </span>
                                            )}
                                        </p>
                                    </div>

                                    {/* Timeline */}
                                    {app.timeline.length > 0 && (
                                        <div style={{ marginBottom: '16px' }}>
                                            <p style={{
                                                fontSize: '0.875rem',
                                                color: 'var(--color-text-muted)',
                                                marginBottom: '8px',
                                            }}>
                                                Timeline:
                                            </p>
                                            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                                                {app.timeline.map((item, idx) => (
                                                    <div
                                                        key={idx}
                                                        style={{
                                                            display: 'flex',
                                                            alignItems: 'center',
                                                            gap: '12px',
                                                            fontSize: '0.8rem',
                                                        }}
                                                    >
                                                        <span style={{ color: 'var(--color-text-muted)' }}>{item.date}</span>
                                                        <span style={{ color: 'var(--color-text-primary)' }}>{item.action}</span>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    )}

                                    {/* Notes */}
                                    <div style={{ marginBottom: '16px' }}>
                                        <p style={{
                                            fontSize: '0.875rem',
                                            color: 'var(--color-text-muted)',
                                            marginBottom: '8px',
                                        }}>
                                            Notes:
                                        </p>
                                        <p style={{
                                            fontSize: '0.9rem',
                                            color: 'var(--color-text-secondary)',
                                            fontStyle: 'italic',
                                            margin: 0,
                                        }}>
                                            {app.notes || 'No notes yet'}
                                        </p>
                                    </div>

                                    {/* Actions */}
                                    <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                                        {app.status === 'ready' && (
                                            <button
                                                className="btn btn-primary"
                                                onClick={(e) => {
                                                    e.stopPropagation();
                                                    updateStatus(app.id, 'applied');
                                                }}
                                            >
                                                📩 Mark as Applied
                                            </button>
                                        )}
                                        {app.status === 'applied' && (
                                            <button
                                                className="btn btn-secondary"
                                                onClick={(e) => {
                                                    e.stopPropagation();
                                                    updateStatus(app.id, 'interview');
                                                }}
                                            >
                                                🎤 Schedule Interview
                                            </button>
                                        )}
                                        {app.status === 'interview' && (
                                            <>
                                                <button
                                                    className="btn btn-secondary"
                                                    onClick={(e) => {
                                                        e.stopPropagation();
                                                        setShowInterviewPrep(app);
                                                    }}
                                                >
                                                    📝 Interview Prep
                                                </button>
                                                <button
                                                    className="btn btn-secondary"
                                                    onClick={(e) => {
                                                        e.stopPropagation();
                                                        setShowDebrief(app);
                                                    }}
                                                >
                                                    📋 Debrief
                                                </button>
                                            </>
                                        )}
                                        <button className="btn btn-ghost">
                                            ✏️ Edit
                                        </button>
                                    </div>
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            </div>

            {/* Form Filler Modal */}
            {showFormFiller && (
                <div className="glass-card animate-fade-in" style={{ padding: '32px' }}>
                    <h3 style={{ marginBottom: '24px' }}>📋 Application Form Filler</h3>
                    <p style={{ color: 'var(--color-text-secondary)', marginBottom: '24px' }}>
                        Your profile data will be auto-filled into application forms. Click on any field to copy.
                    </p>

                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
                        gap: '16px',
                    }}>
                        {[
                            { label: 'Full Name', value: 'Fabiano Pessôa' },
                            { label: 'Email', value: 'fabiano@fabianopessoa.com' },
                            { label: 'Phone', value: '+39 351 435 2617' },
                            { label: 'Location', value: 'Sagliano Micca, Biella, Italy' },
                            { label: 'LinkedIn', value: 'linkedin.com/in/fabiano-pessoa' },
                            { label: 'Portfolio', value: 'fabpessoa.contra.com' },
                            { label: 'Years of Experience', value: '26 years' },
                            { label: 'Current Title', value: 'UX Architect & Strategist' },
                        ].map(field => (
                            <div
                                key={field.label}
                                onClick={() => navigator.clipboard.writeText(field.value)}
                                style={{
                                    padding: '12px 16px',
                                    background: 'var(--color-bg-secondary)',
                                    borderRadius: 'var(--radius-sm)',
                                    cursor: 'pointer',
                                    transition: 'all var(--transition-fast)',
                                }}
                            >
                                <p style={{
                                    fontSize: '0.75rem',
                                    color: 'var(--color-text-muted)',
                                    margin: 0,
                                    marginBottom: '4px',
                                }}>
                                    {field.label}
                                </p>
                                <p style={{
                                    margin: 0,
                                    color: 'var(--color-text-primary)',
                                    fontWeight: '500',
                                }}>
                                    {field.value}
                                </p>
                            </div>
                        ))}
                    </div>

                    <button
                        className="btn btn-secondary"
                        onClick={() => setShowFormFiller(false)}
                        style={{ marginTop: '24px' }}
                    >
                        Close
                    </button>
                </div>
            )}

            {/* Interview Prep Modal */}
            {showInterviewPrep && (
                <InterviewPrep
                    application={showInterviewPrep}
                    onClose={() => setShowInterviewPrep(null)}
                />
            )}

            {/* Interview Debrief Modal */}
            {showDebrief && (
                <InterviewDebrief
                    application={showDebrief}
                    onClose={() => setShowDebrief(null)}
                    onSave={(debrief) => {
                        console.log('Debrief saved:', debrief);
                        setShowDebrief(null);
                    }}
                />
            )}
        </section>
    );
}
