"use client";

import { useState } from 'react';

export default function InterviewPrep({ application, onClose }) {
    const [activeSection, setActiveSection] = useState('research');

    const sections = [
        { id: 'research', label: '🔍 Company Research', icon: '🔍' },
        { id: 'questions', label: '❓ Expected Questions', icon: '❓' },
        { id: 'stories', label: '📖 STAR Stories', icon: '📖' },
        { id: 'questions-to-ask', label: '🎯 Questions to Ask', icon: '🎯' },
    ];

    const companyResearch = [
        { topic: 'Company Mission', content: 'Research the company mission and values from their website' },
        { topic: 'Recent News', content: 'Check recent press releases, funding rounds, or product launches' },
        { topic: 'Culture', content: 'Review Glassdoor, LinkedIn, and team pages for culture insights' },
        { topic: 'Competitors', content: 'Understand their market position and key competitors' },
        { topic: 'Products/Services', content: 'Use their product/service to understand UX firsthand' },
    ];

    const expectedQuestions = [
        {
            category: 'Experience',
            questions: [
                { q: 'Walk me through your design process', tip: 'Use LVMH project as example with clear phases' },
                { q: 'Tell me about a challenging project', tip: 'Highlight problem-solving with Clos19 zero-budget constraints' },
                { q: 'How do you handle stakeholder feedback?', tip: 'Reference 25+ market coordination at LVMH' },
            ],
        },
        {
            category: 'Leadership',
            questions: [
                { q: 'How do you mentor junior designers?', tip: 'Reference 4 years university teaching experience' },
                { q: 'Describe building a design team', tip: 'Share Pensiero studio founder experience' },
                { q: 'How do you prioritize competing requests?', tip: 'Discuss spreadsheet-based prioritization at LVMH' },
            ],
        },
        {
            category: 'Technical',
            questions: [
                { q: 'Experience with Design Systems?', tip: 'Emphasize building DS foundation from zero at LVMH' },
                { q: 'How do you use data in design decisions?', tip: 'Reference A/B testing, Hotjar, CRO metrics' },
                { q: 'Accessibility approach?', tip: 'Mention current freelance with QualiBooth accessibility SaaS' },
            ],
        },
    ];

    const starStories = [
        {
            title: 'Leading UX Transformation with Zero Budget',
            situation: 'Joined Moët Hennessy as first UX hire with no budget, no research, and minimal team',
            task: 'Establish UX practice and drive measurable improvements on Clos19 eCommerce',
            action: 'Created proto-personas from secondary research, conducted heuristic audit of 7 journeys, built DS foundation',
            result: '200+ improvements identified, 90% alignment with later Baymard audit, A/B tests showing conversion increase',
        },
        {
            title: 'Cross-Functional Global Coordination',
            situation: 'Needed to align UX changes across 25+ markets with different stakeholders',
            task: 'Create prioritization framework and get buy-in from all parties',
            action: 'Developed spreadsheet-based collaboration with PMs, established Jira integration with dev team',
            result: 'Smooth cross-team collaboration, clear roadmap, stakeholder alignment',
        },
        {
            title: 'Building Design Practice from Ground Up',
            situation: 'Founded Pensiero design studio to serve clients across multiple industries',
            task: 'Build and scale a profitable design agency',
            action: 'Hired and mentored team, established processes, delivered projects across 10+ countries',
            result: '18+ years successful operation, 200+ projects, diverse industry experience',
        },
    ];

    const questionsToAsk = [
        { q: 'What does success look like in the first 90 days?', why: 'Shows goal-orientation and planning mindset' },
        { q: 'How is the design team structured and where does this role fit?', why: 'Understand reporting and collaboration' },
        { q: 'What are the biggest UX challenges you\'re facing?', why: 'Shows interest in solving real problems' },
        { q: 'How do design and engineering collaborate here?', why: 'Important for your dev-friendly approach' },
        { q: 'What tools and processes does the design team use?', why: 'Practical understanding of work environment' },
        { q: 'How does the company approach user research?', why: 'Gauge UX maturity and opportunities' },
    ];

    return (
        <div style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: 'rgba(0, 0, 0, 0.8)',
            backdropFilter: 'blur(8px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 100,
            padding: '20px',
        }}>
            <div className="glass-card animate-fade-in" style={{
                width: '100%',
                maxWidth: '900px',
                maxHeight: '90vh',
                overflow: 'auto',
                padding: '32px',
            }}>
                {/* Header */}
                <div style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'flex-start',
                    marginBottom: '24px',
                }}>
                    <div>
                        <h2 style={{ marginBottom: '8px' }}>🎤 Interview Preparation</h2>
                        <p style={{ color: 'var(--color-text-secondary)' }}>
                            {application?.role} at {application?.company}
                        </p>
                    </div>
                    <button
                        onClick={onClose}
                        style={{
                            background: 'transparent',
                            border: 'none',
                            fontSize: '24px',
                            cursor: 'pointer',
                            padding: '8px',
                        }}
                    >
                        ✕
                    </button>
                </div>

                {/* Section Tabs */}
                <div className="tabs" style={{ marginBottom: '24px' }}>
                    {sections.map(section => (
                        <button
                            key={section.id}
                            className={`tab ${activeSection === section.id ? 'active' : ''}`}
                            onClick={() => setActiveSection(section.id)}
                        >
                            {section.label}
                        </button>
                    ))}
                </div>

                {/* Content */}
                <div className="animate-fade-in" key={activeSection}>
                    {activeSection === 'research' && (
                        <div>
                            <h3 style={{ marginBottom: '16px' }}>🔍 Company Research Checklist</h3>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                                {companyResearch.map((item, idx) => (
                                    <div
                                        key={idx}
                                        style={{
                                            padding: '16px',
                                            background: 'var(--color-bg-secondary)',
                                            borderRadius: 'var(--radius-sm)',
                                            display: 'flex',
                                            gap: '16px',
                                            alignItems: 'flex-start',
                                        }}
                                    >
                                        <div style={{
                                            width: '24px',
                                            height: '24px',
                                            borderRadius: '6px',
                                            border: '2px solid var(--color-border)',
                                            flexShrink: 0,
                                            cursor: 'pointer',
                                        }} />
                                        <div>
                                            <p style={{ fontWeight: '600', margin: 0, marginBottom: '4px' }}>{item.topic}</p>
                                            <p style={{ color: 'var(--color-text-muted)', fontSize: '0.875rem', margin: 0 }}>
                                                {item.content}
                                            </p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {activeSection === 'questions' && (
                        <div>
                            <h3 style={{ marginBottom: '16px' }}>❓ Expected Questions & Talking Points</h3>
                            {expectedQuestions.map((category, idx) => (
                                <div key={idx} style={{ marginBottom: '24px' }}>
                                    <h4 style={{
                                        color: 'var(--color-accent-secondary)',
                                        marginBottom: '12px',
                                        fontSize: '1rem',
                                    }}>
                                        {category.category}
                                    </h4>
                                    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                                        {category.questions.map((item, qIdx) => (
                                            <div
                                                key={qIdx}
                                                style={{
                                                    padding: '16px',
                                                    background: 'var(--color-bg-secondary)',
                                                    borderRadius: 'var(--radius-sm)',
                                                    borderLeft: '3px solid var(--color-accent-primary)',
                                                }}
                                            >
                                                <p style={{ fontWeight: '600', margin: 0, marginBottom: '8px' }}>
                                                    "{item.q}"
                                                </p>
                                                <p style={{
                                                    color: 'var(--color-accent-success)',
                                                    fontSize: '0.85rem',
                                                    margin: 0,
                                                    fontStyle: 'italic',
                                                }}>
                                                    💡 {item.tip}
                                                </p>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}

                    {activeSection === 'stories' && (
                        <div>
                            <h3 style={{ marginBottom: '16px' }}>📖 STAR Stories (Ready to Use)</h3>
                            {starStories.map((story, idx) => (
                                <div
                                    key={idx}
                                    style={{
                                        padding: '20px',
                                        background: 'var(--color-bg-secondary)',
                                        borderRadius: 'var(--radius-md)',
                                        marginBottom: '16px',
                                    }}
                                >
                                    <h4 style={{
                                        color: 'var(--color-accent-primary)',
                                        marginBottom: '16px',
                                    }}>
                                        {story.title}
                                    </h4>

                                    {['situation', 'task', 'action', 'result'].map(key => (
                                        <div key={key} style={{ marginBottom: '12px' }}>
                                            <span style={{
                                                display: 'inline-block',
                                                width: '80px',
                                                fontWeight: '600',
                                                color: 'var(--color-accent-secondary)',
                                                textTransform: 'uppercase',
                                                fontSize: '0.75rem',
                                            }}>
                                                {key}:
                                            </span>
                                            <span style={{ color: 'var(--color-text-secondary)' }}>
                                                {story[key]}
                                            </span>
                                        </div>
                                    ))}
                                </div>
                            ))}
                        </div>
                    )}

                    {activeSection === 'questions-to-ask' && (
                        <div>
                            <h3 style={{ marginBottom: '16px' }}>🎯 Questions to Ask the Interviewer</h3>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                                {questionsToAsk.map((item, idx) => (
                                    <div
                                        key={idx}
                                        style={{
                                            padding: '16px',
                                            background: 'var(--color-bg-secondary)',
                                            borderRadius: 'var(--radius-sm)',
                                        }}
                                    >
                                        <p style={{ fontWeight: '600', margin: 0, marginBottom: '8px' }}>
                                            "{item.q}"
                                        </p>
                                        <p style={{
                                            color: 'var(--color-text-muted)',
                                            fontSize: '0.85rem',
                                            margin: 0,
                                        }}>
                                            Why: {item.why}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                </div>

                {/* Actions */}
                <div style={{
                    marginTop: '24px',
                    paddingTop: '24px',
                    borderTop: '1px solid var(--color-border)',
                    display: 'flex',
                    gap: '12px',
                }}>
                    <button className="btn btn-primary" style={{ flex: 1 }}>
                        📥 Export as PDF
                    </button>
                    <button className="btn btn-secondary" onClick={onClose}>
                        Close
                    </button>
                </div>
            </div>
        </div>
    );
}
