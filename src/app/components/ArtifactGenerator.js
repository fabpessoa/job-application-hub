"use client";

import { useState } from 'react';

export default function ArtifactGenerator({ jobData, analysis, onGenerated, generatedArtifacts }) {
    const [selectedArtifacts, setSelectedArtifacts] = useState({
        cv: true,
        coverLetter: true,
        jobAnalysis: true,
        interviewPrep: false,
    });
    const [selectedFormats, setSelectedFormats] = useState({
        md: true,
        html: true,
        pdf: false,
    });
    const [wantReview, setWantReview] = useState(true);
    const [isGenerating, setIsGenerating] = useState(false);
    const [generationProgress, setGenerationProgress] = useState(0);

    const artifacts = [
        { id: 'cv', name: 'Curriculum Vitae', icon: '📋', description: 'Tailored CV highlighting relevant experience' },
        { id: 'coverLetter', name: 'Cover Letter', icon: '✉️', description: 'Personalized letter addressing key requirements' },
        { id: 'jobAnalysis', name: 'Job Analysis', icon: '🔍', description: 'Detailed breakdown for reference' },
        { id: 'interviewPrep', name: 'Interview Prep', icon: '🎤', description: 'Common questions and answers' },
    ];

    const formats = [
        { id: 'md', name: 'Markdown', icon: '📝', description: 'Easy to edit' },
        { id: 'html', name: 'HTML', icon: '🌐', description: 'Print-ready' },
        { id: 'pdf', name: 'PDF', icon: '📄', description: 'Share directly' },
    ];

    const handleGenerate = async () => {
        setIsGenerating(true);
        setGenerationProgress(0);

        const selectedArtifactNames = Object.entries(selectedArtifacts)
            .filter(([, selected]) => selected)
            .map(([name]) => name);

        const selectedFormatNames = Object.entries(selectedFormats)
            .filter(([, selected]) => selected)
            .map(([name]) => name);

        // Simulate generation progress
        for (let i = 0; i <= 100; i += 10) {
            await new Promise(resolve => setTimeout(resolve, 200));
            setGenerationProgress(i);
        }

        // Mock generated artifacts
        const newArtifacts = selectedArtifactNames.flatMap(artifact =>
            selectedFormatNames.map(format => ({
                id: `${artifact}-${format}-${Date.now()}`,
                type: artifact,
                format,
                name: `${artifact}_${analysis?.company || 'company'}.${format}`,
                generatedAt: new Date().toISOString(),
                wantReview,
                status: 'generated',
                content: `Generated ${artifact} in ${format} format`,
            }))
        );

        newArtifacts.forEach(artifact => onGenerated(artifact));
        setIsGenerating(false);
    };

    const toggleArtifact = (id) => {
        setSelectedArtifacts(prev => ({ ...prev, [id]: !prev[id] }));
    };

    const toggleFormat = (id) => {
        setSelectedFormats(prev => ({ ...prev, [id]: !prev[id] }));
    };

    return (
        <section className="glass-card" style={{ padding: '32px' }}>
            <div style={{ marginBottom: '24px' }}>
                <h2 style={{ marginBottom: '8px' }}>📄 Generate Artifacts</h2>
                <p style={{ color: 'var(--color-text-secondary)' }}>
                    Select which documents to generate and in which formats
                </p>
            </div>

            {/* Job Context */}
            {analysis && (
                <div style={{
                    padding: '16px',
                    background: 'var(--color-bg-secondary)',
                    borderRadius: 'var(--radius-md)',
                    marginBottom: '24px',
                }}>
                    <p style={{ margin: 0, color: 'var(--color-text-muted)', fontSize: '0.875rem' }}>
                        Generating for: <strong style={{ color: 'var(--color-text-primary)' }}>
                            {analysis.role}
                        </strong> at <strong style={{ color: 'var(--color-accent-secondary)' }}>
                            {analysis.company}
                        </strong>
                    </p>
                </div>
            )}

            {/* Artifact Selection */}
            <div style={{ marginBottom: '32px' }}>
                <h3 style={{ marginBottom: '16px', fontSize: '1rem' }}>📁 Documents to Generate</h3>
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
                    gap: '12px',
                }}>
                    {artifacts.map(artifact => (
                        <button
                            key={artifact.id}
                            type="button"
                            onClick={() => toggleArtifact(artifact.id)}
                            style={{
                                padding: '16px',
                                background: selectedArtifacts[artifact.id]
                                    ? 'linear-gradient(135deg, rgba(124, 58, 237, 0.15) 0%, rgba(6, 182, 212, 0.15) 100%)'
                                    : 'var(--color-bg-secondary)',
                                border: selectedArtifacts[artifact.id]
                                    ? '2px solid var(--color-accent-primary)'
                                    : '2px solid var(--color-border)',
                                borderRadius: 'var(--radius-md)',
                                cursor: 'pointer',
                                textAlign: 'left',
                                transition: 'all var(--transition-fast)',
                            }}
                        >
                            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '8px' }}>
                                <span style={{ fontSize: '1.5rem' }}>{artifact.icon}</span>
                                <span style={{
                                    fontWeight: '600',
                                    color: selectedArtifacts[artifact.id]
                                        ? 'var(--color-text-primary)'
                                        : 'var(--color-text-secondary)',
                                }}>
                                    {artifact.name}
                                </span>
                            </div>
                            <p style={{
                                fontSize: '0.8rem',
                                color: 'var(--color-text-muted)',
                                margin: 0,
                            }}>
                                {artifact.description}
                            </p>
                        </button>
                    ))}
                </div>
            </div>

            {/* Format Selection */}
            <div style={{ marginBottom: '32px' }}>
                <h3 style={{ marginBottom: '16px', fontSize: '1rem' }}>📐 Output Formats</h3>
                <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                    {formats.map(format => (
                        <button
                            key={format.id}
                            type="button"
                            onClick={() => toggleFormat(format.id)}
                            style={{
                                padding: '12px 24px',
                                background: selectedFormats[format.id]
                                    ? 'var(--gradient-primary)'
                                    : 'var(--color-bg-secondary)',
                                border: selectedFormats[format.id]
                                    ? 'none'
                                    : '1px solid var(--color-border)',
                                borderRadius: 'var(--radius-md)',
                                cursor: 'pointer',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '8px',
                                transition: 'all var(--transition-fast)',
                            }}
                        >
                            <span>{format.icon}</span>
                            <span style={{
                                fontWeight: '500',
                                color: selectedFormats[format.id]
                                    ? 'white'
                                    : 'var(--color-text-secondary)',
                            }}>
                                {format.name}
                            </span>
                        </button>
                    ))}
                </div>
            </div>

            {/* Review Option */}
            <div style={{ marginBottom: '32px' }}>
                <h3 style={{ marginBottom: '16px', fontSize: '1rem' }}>🔄 Review Session</h3>
                <button
                    type="button"
                    onClick={() => setWantReview(!wantReview)}
                    style={{
                        width: '100%',
                        padding: '16px 20px',
                        background: wantReview
                            ? 'linear-gradient(135deg, rgba(16, 185, 129, 0.15) 0%, rgba(6, 182, 212, 0.15) 100%)'
                            : 'var(--color-bg-secondary)',
                        border: wantReview
                            ? '2px solid var(--color-accent-success)'
                            : '1px solid var(--color-border)',
                        borderRadius: 'var(--radius-md)',
                        cursor: 'pointer',
                        textAlign: 'left',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '16px',
                    }}
                >
                    <div style={{
                        width: '24px',
                        height: '24px',
                        borderRadius: '6px',
                        background: wantReview ? 'var(--color-accent-success)' : 'transparent',
                        border: wantReview ? 'none' : '2px solid var(--color-border)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: 'white',
                        fontWeight: 'bold',
                    }}>
                        {wantReview && '✓'}
                    </div>
                    <div>
                        <p style={{
                            fontWeight: '600',
                            color: 'var(--color-text-primary)',
                            margin: 0,
                            marginBottom: '4px',
                        }}>
                            Enable Review Session
                        </p>
                        <p style={{
                            fontSize: '0.8rem',
                            color: 'var(--color-text-muted)',
                            margin: 0,
                        }}>
                            Review and refine artifacts with AI feedback. Changes are saved to improve future generations.
                        </p>
                    </div>
                </button>
            </div>

            {/* Generation Progress */}
            {isGenerating && (
                <div style={{ marginBottom: '24px' }}>
                    <div style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        marginBottom: '8px',
                    }}>
                        <span style={{ color: 'var(--color-text-secondary)', fontSize: '0.875rem' }}>
                            Generating artifacts...
                        </span>
                        <span style={{ color: 'var(--color-accent-primary)', fontWeight: '600' }}>
                            {generationProgress}%
                        </span>
                    </div>
                    <div className="progress-bar">
                        <div
                            className="progress-fill"
                            style={{ width: `${generationProgress}%` }}
                        />
                    </div>
                </div>
            )}

            {/* Generate Button */}
            <button
                className="btn btn-primary"
                onClick={handleGenerate}
                disabled={isGenerating || !Object.values(selectedArtifacts).some(v => v)}
                style={{
                    width: '100%',
                    padding: '16px',
                    fontSize: '1rem',
                    opacity: isGenerating ? 0.7 : 1,
                }}
            >
                {isGenerating ? (
                    <>
                        <span className="animate-pulse">⚙️</span>
                        Generating...
                    </>
                ) : (
                    <>
                        ✨ Generate Artifacts
                    </>
                )}
            </button>

            {/* Generated Artifacts List */}
            {generatedArtifacts.length > 0 && (
                <div style={{ marginTop: '32px' }}>
                    <h3 style={{ marginBottom: '16px', fontSize: '1rem' }}>✅ Generated Artifacts</h3>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                        {generatedArtifacts.map(artifact => (
                            <div
                                key={artifact.id}
                                style={{
                                    display: 'flex',
                                    justifyContent: 'space-between',
                                    alignItems: 'center',
                                    padding: '12px 16px',
                                    background: 'var(--color-bg-secondary)',
                                    borderRadius: 'var(--radius-sm)',
                                }}
                            >
                                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                                    <span style={{ fontSize: '1.25rem' }}>
                                        {artifact.type === 'cv' && '📋'}
                                        {artifact.type === 'coverLetter' && '✉️'}
                                        {artifact.type === 'jobAnalysis' && '🔍'}
                                        {artifact.type === 'interviewPrep' && '🎤'}
                                    </span>
                                    <div>
                                        <p style={{ margin: 0, fontWeight: '500', color: 'var(--color-text-primary)' }}>
                                            {artifact.name}
                                        </p>
                                        <p style={{ margin: 0, fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>
                                            {new Date(artifact.generatedAt).toLocaleString()}
                                        </p>
                                    </div>
                                </div>
                                <div style={{ display: 'flex', gap: '8px' }}>
                                    <span className={`badge badge-${artifact.format === 'md' ? 'info' : artifact.format === 'html' ? 'success' : 'primary'}`}>
                                        {artifact.format.toUpperCase()}
                                    </span>
                                    <button className="btn btn-ghost" style={{ padding: '8px' }}>
                                        📥
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </section>
    );
}
