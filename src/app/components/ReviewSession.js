"use client";

import { useState } from 'react';

export default function ReviewSession({ artifacts, analysis }) {
    const [selectedArtifact, setSelectedArtifact] = useState(null);
    const [reviewComments, setReviewComments] = useState([]);
    const [newComment, setNewComment] = useState('');
    const [learnedPatterns, setLearnedPatterns] = useState([
        {
            id: 'lp-001',
            pattern: 'LVMH Experience Framing',
            description: 'When applying for luxury/premium brands, emphasize Moët Hennessy project as "luxury digital transformation"',
            appliedCount: 12,
            successRate: 85,
        },
        {
            id: 'lp-002',
            pattern: 'Quantifiable Metrics',
            description: 'Always include "200+ improvement points" and Baymard Institute validation when highlighting research depth',
            appliedCount: 15,
            successRate: 80,
        },
        {
            id: 'lp-003',
            pattern: 'Design System Leadership',
            description: 'Frame Design System work as "built from zero" to show initiative, not just maintenance',
            appliedCount: 8,
            successRate: 75,
        },
    ]);

    const mockArtifactContent = `
# Fabiano Pessôa
## UX Architect & Strategist | Ex-Moët Hennessy - LVMH Group

### Summary
UX/CX professional with 26 years of experience in digital design, strategy, and implementation of cutting-edge solutions. Specialized in creating digital experiences that add immediate value and generate tangible results.

### Key Highlights
- Led UX transformation at LVMH's eCommerce platform (clos19.com)
- Delivered 200+ prioritized improvement points
- 90% alignment with external Baymard Institute audit
- Built Design System foundation from scratch

### Experience
**Global UX Architect** | Moët Hennessy (LVMH) | 2023-2024
- Conducted comprehensive UX audit across 7 critical user journeys
- Created proto-personas using secondary luxury goods research
- Established dev-team integration via Jira workflow
`;

    const handleAddComment = () => {
        if (!newComment.trim()) return;

        const comment = {
            id: `rc-${Date.now()}`,
            text: newComment,
            timestamp: new Date().toISOString(),
            type: 'improvement',
            status: 'pending',
        };

        setReviewComments(prev => [...prev, comment]);
        setNewComment('');
    };

    const handleApplyLearning = (commentId) => {
        setReviewComments(prev =>
            prev.map(c =>
                c.id === commentId
                    ? { ...c, status: 'applied' }
                    : c
            )
        );

        // Simulate adding to learned patterns
        const comment = reviewComments.find(c => c.id === commentId);
        if (comment) {
            setLearnedPatterns(prev => [
                {
                    id: `lp-${Date.now()}`,
                    pattern: 'New Pattern',
                    description: comment.text,
                    appliedCount: 1,
                    successRate: 0,
                    isNew: true,
                },
                ...prev,
            ]);
        }
    };

    return (
        <section>
            {/* Header */}
            <div className="glass-card" style={{ padding: '32px', marginBottom: '24px' }}>
                <div style={{ marginBottom: '24px' }}>
                    <h2 style={{ marginBottom: '8px' }}>💡 Review & Learn</h2>
                    <p style={{ color: 'var(--color-text-secondary)' }}>
                        Review artifacts, add feedback, and the system learns from your improvements
                    </p>
                </div>

                {/* Learning Stats */}
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                    gap: '16px',
                }}>
                    <div style={{
                        padding: '20px',
                        background: 'var(--color-bg-secondary)',
                        borderRadius: 'var(--radius-md)',
                    }}>
                        <p style={{
                            fontSize: '2rem',
                            fontWeight: '700',
                            color: 'var(--color-accent-primary)',
                            margin: 0,
                        }}>
                            {learnedPatterns.length}
                        </p>
                        <p style={{
                            fontSize: '0.875rem',
                            color: 'var(--color-text-muted)',
                            margin: 0,
                        }}>
                            Learned Patterns
                        </p>
                    </div>
                    <div style={{
                        padding: '20px',
                        background: 'var(--color-bg-secondary)',
                        borderRadius: 'var(--radius-md)',
                    }}>
                        <p style={{
                            fontSize: '2rem',
                            fontWeight: '700',
                            color: 'var(--color-accent-success)',
                            margin: 0,
                        }}>
                            {Math.round(learnedPatterns.reduce((acc, p) => acc + p.successRate, 0) / learnedPatterns.length)}%
                        </p>
                        <p style={{
                            fontSize: '0.875rem',
                            color: 'var(--color-text-muted)',
                            margin: 0,
                        }}>
                            Avg Success Rate
                        </p>
                    </div>
                    <div style={{
                        padding: '20px',
                        background: 'var(--color-bg-secondary)',
                        borderRadius: 'var(--radius-md)',
                    }}>
                        <p style={{
                            fontSize: '2rem',
                            fontWeight: '700',
                            color: 'var(--color-accent-secondary)',
                            margin: 0,
                        }}>
                            {learnedPatterns.reduce((acc, p) => acc + p.appliedCount, 0)}
                        </p>
                        <p style={{
                            fontSize: '0.875rem',
                            color: 'var(--color-text-muted)',
                            margin: 0,
                        }}>
                            Total Applications
                        </p>
                    </div>
                </div>
            </div>

            <div style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: '24px',
            }}>
                {/* Artifact Preview */}
                <div className="glass-card" style={{ padding: '24px' }}>
                    <h3 style={{ marginBottom: '16px', fontSize: '1.1rem' }}>📄 Artifact Preview</h3>

                    <div style={{
                        padding: '20px',
                        background: 'var(--color-bg-primary)',
                        borderRadius: 'var(--radius-md)',
                        maxHeight: '500px',
                        overflow: 'auto',
                        fontFamily: 'var(--font-family-mono)',
                        fontSize: '0.85rem',
                        lineHeight: '1.7',
                        whiteSpace: 'pre-wrap',
                    }}>
                        {mockArtifactContent}
                    </div>
                </div>

                {/* Review Comments */}
                <div className="glass-card" style={{ padding: '24px' }}>
                    <h3 style={{ marginBottom: '16px', fontSize: '1.1rem' }}>✏️ Review Comments</h3>

                    {/* Add Comment */}
                    <div style={{ marginBottom: '20px' }}>
                        <textarea
                            placeholder="Add a review comment or improvement suggestion..."
                            value={newComment}
                            onChange={(e) => setNewComment(e.target.value)}
                            rows={3}
                            style={{ marginBottom: '12px', resize: 'none' }}
                        />
                        <button
                            className="btn btn-primary"
                            onClick={handleAddComment}
                            style={{ width: '100%' }}
                        >
                            💬 Add Comment
                        </button>
                    </div>

                    {/* Comments List */}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                        {reviewComments.length === 0 ? (
                            <p style={{
                                color: 'var(--color-text-muted)',
                                textAlign: 'center',
                                padding: '20px',
                            }}>
                                No comments yet. Add feedback to improve future artifacts.
                            </p>
                        ) : (
                            reviewComments.map(comment => (
                                <div
                                    key={comment.id}
                                    style={{
                                        padding: '16px',
                                        background: comment.status === 'applied'
                                            ? 'rgba(16, 185, 129, 0.1)'
                                            : 'var(--color-bg-secondary)',
                                        borderRadius: 'var(--radius-sm)',
                                        borderLeft: `3px solid ${comment.status === 'applied'
                                                ? 'var(--color-accent-success)'
                                                : 'var(--color-accent-warning)'
                                            }`,
                                    }}
                                >
                                    <p style={{ margin: 0, marginBottom: '8px', color: 'var(--color-text-primary)' }}>
                                        {comment.text}
                                    </p>
                                    <div style={{
                                        display: 'flex',
                                        justifyContent: 'space-between',
                                        alignItems: 'center',
                                    }}>
                                        <span style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>
                                            {new Date(comment.timestamp).toLocaleString()}
                                        </span>
                                        {comment.status === 'pending' ? (
                                            <button
                                                className="btn btn-ghost"
                                                onClick={() => handleApplyLearning(comment.id)}
                                                style={{ padding: '6px 12px', fontSize: '0.8rem' }}
                                            >
                                                ✅ Apply to Memory
                                            </button>
                                        ) : (
                                            <span className="badge badge-success">Applied</span>
                                        )}
                                    </div>
                                </div>
                            ))
                        )}
                    </div>
                </div>
            </div>

            {/* Learned Patterns */}
            <div className="glass-card" style={{ padding: '32px', marginTop: '24px' }}>
                <h3 style={{ marginBottom: '24px', fontSize: '1.1rem' }}>🧠 Memory System - Learned Patterns</h3>
                <p style={{
                    color: 'var(--color-text-secondary)',
                    marginBottom: '24px',
                    fontSize: '0.9rem',
                }}>
                    These patterns are automatically applied when generating new artifacts, improving quality over time.
                </p>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                    {learnedPatterns.map(pattern => (
                        <div
                            key={pattern.id}
                            style={{
                                padding: '20px',
                                background: pattern.isNew
                                    ? 'linear-gradient(135deg, rgba(124, 58, 237, 0.1) 0%, rgba(6, 182, 212, 0.1) 100%)'
                                    : 'var(--color-bg-secondary)',
                                borderRadius: 'var(--radius-md)',
                                border: pattern.isNew ? '1px solid var(--color-accent-primary)' : 'none',
                            }}
                        >
                            <div style={{
                                display: 'flex',
                                justifyContent: 'space-between',
                                alignItems: 'flex-start',
                                marginBottom: '12px',
                            }}>
                                <div>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                                        <h4 style={{ margin: 0, color: 'var(--color-text-primary)' }}>
                                            {pattern.pattern}
                                        </h4>
                                        {pattern.isNew && <span className="badge badge-primary">NEW</span>}
                                    </div>
                                    <p style={{
                                        margin: 0,
                                        color: 'var(--color-text-secondary)',
                                        fontSize: '0.9rem',
                                    }}>
                                        {pattern.description}
                                    </p>
                                </div>
                            </div>

                            <div style={{ display: 'flex', gap: '24px' }}>
                                <div>
                                    <span style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>
                                        Applied:
                                    </span>
                                    <span style={{
                                        marginLeft: '8px',
                                        fontWeight: '600',
                                        color: 'var(--color-accent-secondary)',
                                    }}>
                                        {pattern.appliedCount}x
                                    </span>
                                </div>
                                <div>
                                    <span style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>
                                        Success Rate:
                                    </span>
                                    <span style={{
                                        marginLeft: '8px',
                                        fontWeight: '600',
                                        color: pattern.successRate >= 70
                                            ? 'var(--color-accent-success)'
                                            : 'var(--color-accent-warning)',
                                    }}>
                                        {pattern.successRate}%
                                    </span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
