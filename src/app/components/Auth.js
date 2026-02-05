"use client";

import { useState, useEffect } from 'react';

export default function Auth({ children }) {
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

    // Use a hash or just a simple string for now. 
    // In a real app we'd use environment variables, but for a static export, 
    // it will be visible in the JS bundle. Still, it's a good shield against robots and casual users.
    const CORRECT_PASSWORD = 'fabiano-design-hub';

    useEffect(() => {
        const savedAuth = localStorage.getItem('job_hub_auth');
        if (savedAuth === CORRECT_PASSWORD) {
            setIsAuthenticated(true);
        }
    }, []);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (password === CORRECT_PASSWORD) {
            setIsAuthenticated(true);
            localStorage.setItem('job_hub_auth', CORRECT_PASSWORD);
            setError('');
        } else {
            setError('Acesso negado. Senha incorreta.');
        }
    };

    if (!isAuthenticated) {
        return (
            <div style={{
                minHeight: '100vh',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                background: 'var(--color-bg-primary)',
                padding: '20px',
            }}>
                <div className="glass-card animate-fade-in" style={{
                    maxWidth: '400px',
                    width: '100%',
                    padding: '40px',
                    textAlign: 'center',
                }}>
                    <div style={{
                        fontSize: '48px',
                        marginBottom: '20px'
                    }}>🚀</div>
                    <h1 style={{
                        fontSize: '1.5rem',
                        marginBottom: '10px',
                        background: 'var(--gradient-primary)',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                    }}>
                        Job Application Hub
                    </h1>
                    <p style={{
                        color: 'var(--color-text-secondary)',
                        marginBottom: '30px',
                        fontSize: '0.9rem'
                    }}>
                        Esta é uma área restrita. Por favor, insira a senha para acessar suas ferramentas.
                    </p>

                    <form onSubmit={handleSubmit}>
                        <input
                            type="password"
                            placeholder="Digite sua senha"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            style={{
                                width: '100%',
                                padding: '12px 16px',
                                background: 'var(--color-bg-secondary)',
                                border: '1px solid var(--color-border)',
                                borderRadius: 'var(--radius-sm)',
                                color: 'white',
                                marginBottom: '16px',
                                textAlign: 'center',
                            }}
                            autoFocus
                        />
                        {error && (
                            <p style={{
                                color: 'var(--color-accent-danger)',
                                fontSize: '0.8rem',
                                marginBottom: '16px'
                            }}>
                                {error}
                            </p>
                        )}
                        <button className="btn btn-primary" style={{ width: '100%' }}>
                            Entrar
                        </button>
                    </form>

                    <p style={{
                        marginTop: '30px',
                        fontSize: '0.75rem',
                        color: 'var(--color-text-muted)'
                    }}>
                        UX Architect & Strategist Tools © 2026
                    </p>
                </div>
            </div>
        );
    }

    return children;
}
