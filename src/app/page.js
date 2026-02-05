"use client";

import { useState } from 'react';
import Header from './components/Header';
import JobInput from './components/JobInput';
import CompatibilityAnalysis from './components/CompatibilityAnalysis';
import ArtifactGenerator from './components/ArtifactGenerator';
import ApplicationTracker from './components/ApplicationTracker';
import ReviewSession from './components/ReviewSession';
import Auth from './components/Auth';
import { analyzeJobReal } from './lib/analysis_engine';

export default function Home() {
  const [activeTab, setActiveTab] = useState('analyze');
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

    // Realistic delay for perceived intelligence
    await new Promise(resolve => setTimeout(resolve, 1500));

    // REAL Analysis based on pasted description or title/company
    const result = analyzeJobReal(data.description || "", {
      title: data.title,
      company: data.company,
      location: data.location
    });

    setAnalysisResult(result);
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
