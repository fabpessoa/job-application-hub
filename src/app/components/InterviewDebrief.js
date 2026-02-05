"use client";

import { useState } from 'react';

export default function InterviewDebrief({ application, onClose, onSave }) {
    const [debrief, setDebrief] = useState({
        date: new Date().toISOString().split('T')[0],
        interviewType: 'hr',
        interviewer: '',
        duration: 30,
        overallFeeling: 'positive',
        questionsAsked: [],
        myQuestions: [],
        whatWentWell: '',
        whatCouldImprove: '',
        redFlags: '',
        greenFlags: '',
        nextSteps: '',
        followUpSent: false,
    });

    const [newQuestion, setNewQuestion] = useState('');
    const [newMyQuestion, setNewMyQuestion] = useState('');

    const interviewTypes = [
        { id: 'hr', label: 'HR / Recruiter Screen' },
        { id: 'hiring-manager', label: 'Hiring Manager' },
        { id: 'technical', label: 'Technical / Portfolio' },
        { id: 'team', label: 'Team Interview' },
        { id: 'final', label: 'Final Round' },
    ];

    const feelingOptions = [
        { id: 'great', label: '🎉 Great', color: 'var(--color-accent-success)' },
        { id: 'positive', label: '😊 Positive', color: 'var(--color-accent-secondary)' },
        { id: 'neutral', label: '😐 Neutral', color: 'var(--color-accent-warning)' },
        { id: 'concerned', label: '😟 Concerned', color: 'var(--color-accent-danger)' },
    ];

    const addQuestion = () => {
        if (newQuestion.trim()) {
            setDebrief(prev => ({
                ...prev,
                questionsAsked: [...prev.questionsAsked, { text: newQuestion, myAnswer: '' }]
            }));
            setNewQuestion('');
        }
    };

    const addMyQuestion = () => {
        if (newMyQuestion.trim()) {
            setDebrief(prev => ({
                ...prev,
                myQuestions: [...prev.myQuestions, { text: newMyQuestion, theirAnswer: '' }]
            }));
            setNewMyQuestion('');
        }
    };

    const handleSave = () => {
        onSave?.({
            ...debrief,
            savedAt: new Date().toISOString(),
        });
        onClose?.();
    };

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
                maxWidth: '800px',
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
                        <h2 style={{ marginBottom: '8px' }}>📋 Interview Debrief</h2>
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

                {/* Basic Info */}
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
                    gap: '16px',
                    marginBottom: '24px',
                }}>
                    <div>
                        <label>Interview Date</label>
                        <input
                            type="date"
                            value={debrief.date}
                            onChange={(e) => setDebrief(prev => ({ ...prev, date: e.target.value }))}
                        />
                    </div>
                    <div>
                        <label>Interview Type</label>
                        <select
                            value={debrief.interviewType}
                            onChange={(e) => setDebrief(prev => ({ ...prev, interviewType: e.target.value }))}
                        >
                            {interviewTypes.map(type => (
                                <option key={type.id} value={type.id}>{type.label}</option>
                            ))}
                        </select>
                    </div>
                    <div>
                        <label>Interviewer Name</label>
                        <input
                            type="text"
                            placeholder="e.g., John Smith"
                            value={debrief.interviewer}
                            onChange={(e) => setDebrief(prev => ({ ...prev, interviewer: e.target.value }))}
                        />
                    </div>
                    <div>
                        <label>Duration (min)</label>
                        <input
                            type="number"
                            value={debrief.duration}
                            onChange={(e) => setDebrief(prev => ({ ...prev, duration: parseInt(e.target.value) }))}
                        />
                    </div>
                </div>

                {/* Overall Feeling */}
                <div style={{ marginBottom: '24px' }}>
                    <label>Overall Feeling</label>
                    <div style={{ display: 'flex', gap: '12px', marginTop: '8px' }}>
                        {feelingOptions.map(option => (
                            <button
                                key={option.id}
                                type="button"
                                onClick={() => setDebrief(prev => ({ ...prev, overallFeeling: option.id }))}
                                style={{
                                    flex: 1,
                                    padding: '12px',
                                    borderRadius: 'var(--radius-sm)',
                                    border: debrief.overallFeeling === option.id
                                        ? `2px solid ${option.color}`
                                        : '1px solid var(--color-border)',
                                    background: debrief.overallFeeling === option.id
                                        ? `${option.color}20`
                                        : 'var(--color-bg-secondary)',
                                    cursor: 'pointer',
                                    fontSize: '1rem',
                                }}
                            >
                                {option.label}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Questions They Asked */}
                <div style={{ marginBottom: '24px' }}>
                    <label>Questions They Asked</label>
                    <div style={{ display: 'flex', gap: '8px', marginBottom: '12px' }}>
                        <input
                            type="text"
                            placeholder="Add a question they asked..."
                            value={newQuestion}
                            onChange={(e) => setNewQuestion(e.target.value)}
                            onKeyPress={(e) => e.key === 'Enter' && addQuestion()}
                        />
                        <button className="btn btn-secondary" onClick={addQuestion}>+</button>
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                        {debrief.questionsAsked.map((q, idx) => (
                            <div
                                key={idx}
                                style={{
                                    padding: '12px',
                                    background: 'var(--color-bg-secondary)',
                                    borderRadius: 'var(--radius-sm)',
                                }}
                            >
                                <p style={{ margin: 0, fontWeight: '500' }}>"{q.text}"</p>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Reflections */}
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: '1fr 1fr',
                    gap: '16px',
                    marginBottom: '24px',
                }}>
                    <div>
                        <label>✅ What Went Well</label>
                        <textarea
                            rows={3}
                            placeholder="What were your strengths in this interview?"
                            value={debrief.whatWentWell}
                            onChange={(e) => setDebrief(prev => ({ ...prev, whatWentWell: e.target.value }))}
                        />
                    </div>
                    <div>
                        <label>🔄 What Could Improve</label>
                        <textarea
                            rows={3}
                            placeholder="What would you do differently?"
                            value={debrief.whatCouldImprove}
                            onChange={(e) => setDebrief(prev => ({ ...prev, whatCouldImprove: e.target.value }))}
                        />
                    </div>
                    <div>
                        <label>🚩 Red Flags</label>
                        <textarea
                            rows={3}
                            placeholder="Any concerns about the role/company?"
                            value={debrief.redFlags}
                            onChange={(e) => setDebrief(prev => ({ ...prev, redFlags: e.target.value }))}
                        />
                    </div>
                    <div>
                        <label>💚 Green Flags</label>
                        <textarea
                            rows={3}
                            placeholder="Positive signals about the opportunity"
                            value={debrief.greenFlags}
                            onChange={(e) => setDebrief(prev => ({ ...prev, greenFlags: e.target.value }))}
                        />
                    </div>
                </div>

                {/* Next Steps */}
                <div style={{ marginBottom: '24px' }}>
                    <label>Next Steps</label>
                    <textarea
                        rows={2}
                        placeholder="What are the next steps in the process?"
                        value={debrief.nextSteps}
                        onChange={(e) => setDebrief(prev => ({ ...prev, nextSteps: e.target.value }))}
                    />
                </div>

                {/* Follow-up */}
                <div style={{ marginBottom: '24px' }}>
                    <button
                        type="button"
                        onClick={() => setDebrief(prev => ({ ...prev, followUpSent: !prev.followUpSent }))}
                        style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '12px',
                            padding: '12px 16px',
                            background: debrief.followUpSent
                                ? 'rgba(16, 185, 129, 0.15)'
                                : 'var(--color-bg-secondary)',
                            border: debrief.followUpSent
                                ? '1px solid var(--color-accent-success)'
                                : '1px solid var(--color-border)',
                            borderRadius: 'var(--radius-sm)',
                            cursor: 'pointer',
                            width: '100%',
                        }}
                    >
                        <div style={{
                            width: '24px',
                            height: '24px',
                            borderRadius: '6px',
                            background: debrief.followUpSent ? 'var(--color-accent-success)' : 'transparent',
                            border: debrief.followUpSent ? 'none' : '2px solid var(--color-border)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            color: 'white',
                            fontWeight: 'bold',
                        }}>
                            {debrief.followUpSent && '✓'}
                        </div>
                        <span style={{ color: 'var(--color-text-primary)' }}>
                            Thank-you / follow-up email sent
                        </span>
                    </button>
                </div>

                {/* Actions */}
                <div style={{
                    display: 'flex',
                    gap: '12px',
                }}>
                    <button className="btn btn-primary" onClick={handleSave} style={{ flex: 1 }}>
                        💾 Save Debrief
                    </button>
                    <button className="btn btn-secondary" onClick={onClose}>
                        Cancel
                    </button>
                </div>
            </div>
        </div>
    );
}
