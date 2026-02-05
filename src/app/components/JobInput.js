"use client";

import { useState } from 'react';

export default function JobInput({ onSubmit, isLoading }) {
    const [inputType, setInputType] = useState('url'); // 'url' or 'description'
    const [jobUrl, setJobUrl] = useState('');
    const [jobDescription, setJobDescription] = useState('');
    const [company, setCompany] = useState('');
    const [title, setTitle] = useState('');
    const [location, setLocation] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        onSubmit({
            type: inputType,
            url: jobUrl,
            description: jobDescription,
            company,
            title,
            location,
        });
    };

    return (
        <section className="glass-card" style={{ padding: '32px', marginBottom: '32px' }}>
            <div style={{ marginBottom: '24px' }}>
                <h2 style={{ marginBottom: '8px' }}>🎯 Job Analysis</h2>
                <p style={{ color: 'var(--color-text-secondary)' }}>
                    Paste a job posting URL or description to analyze compatibility and stakeholder needs
                </p>
            </div>

            {/* Input Type Toggle */}
            <div style={{
                display: 'flex',
                gap: '8px',
                marginBottom: '24px',
                padding: '4px',
                background: 'var(--color-bg-secondary)',
                borderRadius: 'var(--radius-md)',
                width: 'fit-content',
            }}>
                <button
                    type="button"
                    onClick={() => setInputType('url')}
                    style={{
                        padding: '10px 20px',
                        borderRadius: 'var(--radius-sm)',
                        border: 'none',
                        background: inputType === 'url' ? 'var(--color-bg-tertiary)' : 'transparent',
                        color: inputType === 'url' ? 'var(--color-text-primary)' : 'var(--color-text-muted)',
                        fontWeight: '500',
                        cursor: 'pointer',
                        transition: 'all var(--transition-fast)',
                    }}
                >
                    🔗 Job URL
                </button>
                <button
                    type="button"
                    onClick={() => setInputType('description')}
                    style={{
                        padding: '10px 20px',
                        borderRadius: 'var(--radius-sm)',
                        border: 'none',
                        background: inputType === 'description' ? 'var(--color-bg-tertiary)' : 'transparent',
                        color: inputType === 'description' ? 'var(--color-text-primary)' : 'var(--color-text-muted)',
                        fontWeight: '500',
                        cursor: 'pointer',
                        transition: 'all var(--transition-fast)',
                    }}
                >
                    📝 Paste Description
                </button>
            </div>

            <form onSubmit={handleSubmit}>
                {inputType === 'url' ? (
                    <div style={{ marginBottom: '20px' }}>
                        <label htmlFor="jobUrl">Job Posting URL</label>
                        <input
                            id="jobUrl"
                            type="url"
                            placeholder="https://linkedin.com/jobs/view/..."
                            value={jobUrl}
                            onChange={(e) => setJobUrl(e.target.value)}
                            required
                        />
                    </div>
                ) : (
                    <div style={{ marginBottom: '20px' }}>
                        <label htmlFor="jobDescription">Job Description</label>
                        <textarea
                            id="jobDescription"
                            placeholder="Paste the full job description here..."
                            value={jobDescription}
                            onChange={(e) => setJobDescription(e.target.value)}
                            rows={8}
                            required
                            style={{ resize: 'vertical', minHeight: '150px' }}
                        />
                    </div>
                )}

                {/* Quick Info Fields */}
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                    gap: '16px',
                    marginBottom: '24px',
                }}>
                    <div>
                        <label htmlFor="company">Company Name</label>
                        <input
                            id="company"
                            type="text"
                            placeholder="e.g., ABB"
                            value={company}
                            onChange={(e) => setCompany(e.target.value)}
                        />
                    </div>
                    <div>
                        <label htmlFor="title">Job Title</label>
                        <input
                            id="title"
                            type="text"
                            placeholder="e.g., Senior UX Designer"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                        />
                    </div>
                    <div>
                        <label htmlFor="location">Location</label>
                        <input
                            id="location"
                            type="text"
                            placeholder="e.g., Helsinki, Remote"
                            value={location}
                            onChange={(e) => setLocation(e.target.value)}
                        />
                    </div>
                </div>

                <button
                    type="submit"
                    className="btn btn-primary"
                    disabled={isLoading}
                    style={{
                        width: '100%',
                        padding: '16px 24px',
                        fontSize: '1rem',
                        opacity: isLoading ? 0.7 : 1,
                        cursor: isLoading ? 'not-allowed' : 'pointer',
                    }}
                >
                    {isLoading ? (
                        <>
                            <span className="animate-pulse">⏳</span>
                            Analyzing Job Posting...
                        </>
                    ) : (
                        <>
                            🔍 Analyze Compatibility
                        </>
                    )}
                </button>
            </form>
        </section>
    );
}
