"use client";

import { useState } from 'react';
import Header from './components/Header';
import JobInput from './components/JobInput';
import CompatibilityAnalysis from './components/CompatibilityAnalysis';
import ArtifactGenerator from './components/ArtifactGenerator';
import ApplicationTracker from './components/ApplicationTracker';
import ReviewSession from './components/ReviewSession';
import Auth from './components/Auth';

export default function Home() {
  const [activeTab, setActiveTab] = useState('analyze');
  // ... rest of state
  const [jobData, setJobData] = useState(null);
  const [analysisResult, setAnalysisResult] = useState(null);
  const [generatedArtifacts, setGeneratedArtifacts] = useState([]);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const tabs = [
    { id: 'analyze', label: 'Analyze Job', icon: '🔍' },
    { id: 'generate', label: 'Generate Artifacts', icon: '📄' },
    { id: 'tracker', label: 'Application Tracker', icon: '📋' },
    { id: 'review', label: 'Review & Learn', icon: '💡' },
  ];

  const handleJobSubmit = async (data) => {
    setJobData(data);
    setIsAnalyzing(true);

    // Simulate API call for analysis
    await new Promise(resolve => setTimeout(resolve, 2000));

    // Mock analysis result - in production this would call your API
    const mockAnalysis = {
      compatibility: 85,
      company: data.company || 'Company Name',
      role: data.title || 'UX Designer Role',
      location: data.location || 'Remote',
      keyRequirements: [
        { requirement: '7+ years UX experience', match: true, score: 100, note: '26 years of experience' },
        { requirement: 'eCommerce expertise', match: true, score: 95, note: 'LVMH Clos19 eCommerce' },
        { requirement: 'Design System leadership', match: true, score: 90, note: 'Built DS at LVMH' },
        { requirement: 'User Research', match: true, score: 90, note: 'Extensive qualitative/quantitative' },
        { requirement: 'Figma proficiency', match: true, score: 100, note: 'Daily tool usage' },
      ],
      stakeholderNeeds: {
        recruiter: [
          'Clear career progression',
          'Relevant industry experience',
          'Communication skills evidence',
          'Cultural fit indicators',
        ],
        hiringManager: [
          'Technical depth & breadth',
          'Leadership examples',
          'Problem-solving approach',
          'Measurable impact',
        ],
        team: [
          'Collaboration style',
          'Mentorship capability',
          'Complementary skills',
        ]
      },
      recommendations: [
        'Emphasize LVMH luxury/eCommerce experience',
        'Highlight Design System creation',
        'Include quantifiable metrics (200+ improvements)',
        'Mention cross-functional collaboration',
      ],
      suggestedArtifacts: ['cv', 'coverLetter', 'portfolio'],
    };

    setAnalysisResult(mockAnalysis);
    setIsAnalyzing(false);
    setActiveTab('generate');
  };

  const handleArtifactGenerated = (artifact) => {
    setGeneratedArtifacts(prev => [...prev, artifact]);
  };

  return (
    <Auth>
      <main className="min-h-screen pb-20">
        <Header />

        <div className="container" style={{ marginTop: '32px' }}>
          {/* Tab Navigation */}
          <nav className="tabs" style={{ marginBottom: '32px' }}>
            {tabs.map(tab => (
              <button
                key={tab.id}
                className={`tab ${activeTab === tab.id ? 'active' : ''}`}
                onClick={() => setActiveTab(tab.id)}
              >
                <span style={{ marginRight: '8px' }}>{tab.icon}</span>
                {tab.label}
              </button>
            ))}
          </nav>

          {/* Tab Content */}
          <div className="animate-fade-in" key={activeTab}>
            {activeTab === 'analyze' && (
              <div>
                <JobInput onSubmit={handleJobSubmit} isLoading={isAnalyzing} />
                {analysisResult && (
                  <CompatibilityAnalysis
                    analysis={analysisResult}
                    onProceed={() => setActiveTab('generate')}
                  />
                )}
              </div>
            )}

            {activeTab === 'generate' && (
              <ArtifactGenerator
                jobData={jobData}
                analysis={analysisResult}
                onGenerated={handleArtifactGenerated}
                generatedArtifacts={generatedArtifacts}
              />
            )}

            {activeTab === 'tracker' && (
              <ApplicationTracker
                generatedArtifacts={generatedArtifacts}
              />
            )}

            {activeTab === 'review' && (
              <ReviewSession
                artifacts={generatedArtifacts}
                analysis={analysisResult}
              />
            )}
          </div>
        </div>
      </main>
    </Auth>
  );
}
