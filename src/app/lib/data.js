// Utility library for loading and transforming CV maker data
// This connects the Next.js app with the existing data files

/**
 * Load profile data from the parent data directory
 * In production, this will be fetched from a JSON file
 */
export const profileData = {
    personal: {
        fullName: "Fabiano Pessôa",
        headline: "UX Architect & Strategist | Ex-Moët Hennessy - LVMH Group",
        location: {
            current: "Sagliano Micca, Biella, Italy",
            region: "Piedmont",
            workMode: "Remote Global"
        },
        contact: {
            email: "fabiano@fabianopessoa.com",
            phone: "+39 351 435 2617",
            linkedin: "https://www.linkedin.com/in/fabiano-pessoa/"
        },
        websites: {
            main: "https://fabianopessoa.com",
            portfolio: "https://fabpessoa.contra.com"
        },
        languages: [
            { language: "Portuguese", level: "Native" },
            { language: "English", level: "Fluent (C2)" },
            { language: "Italian", level: "Intermediate (B1/B2)" },
            { language: "French", level: "Beginner (A1)" },
            { language: "Spanish", level: "Beginner (A1)" }
        ],
        citizenships: ["Brazilian", "Italian", "Portuguese"],
        availability: "Immediately available for Freelance or Fixed roles"
    },
    summary: "UX/CX professional working since 1999 (26 years) in digital design, strategy, and implementation of cutting-edge solutions. Specialized in creating digital experiences that add immediate value and generate tangible results.",
    stats: {
        careerStart: 1999,
        yearsExperience: 26,
        projectsCompleted: 200,
        industriesServed: 10,
        countriesWorked: 10
    }
};

/**
 * Form filler fields with quick copy functionality
 */
export const formFillerFields = [
    { label: 'Full Name', value: profileData.personal.fullName, category: 'personal' },
    { label: 'Email', value: profileData.personal.contact.email, category: 'contact' },
    { label: 'Phone', value: profileData.personal.contact.phone, category: 'contact' },
    { label: 'Location', value: profileData.personal.location.current, category: 'personal' },
    { label: 'LinkedIn URL', value: profileData.personal.contact.linkedin, category: 'links' },
    { label: 'Portfolio URL', value: profileData.personal.websites.portfolio, category: 'links' },
    { label: 'Website URL', value: profileData.personal.websites.main, category: 'links' },
    { label: 'Years of Experience', value: `${profileData.stats.yearsExperience} years`, category: 'stats' },
    { label: 'Current Title', value: profileData.personal.headline.split('|')[0].trim(), category: 'professional' },
    { label: 'Work Authorization', value: 'EU Citizen (Italian, Portuguese)', category: 'legal' },
    { label: 'Availability', value: profileData.personal.availability, category: 'professional' },
    { label: 'Preferred Work Mode', value: profileData.personal.location.workMode, category: 'professional' },
];

/**
 * Sample applications data
 */
export const sampleApplications = [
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
];

/**
 * Default learned patterns for the memory system
 */
export const defaultLearnedPatterns = [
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
    {
        id: 'lp-004',
        pattern: 'Cross-Functional Collaboration',
        description: 'Highlight collaboration with 25+ markets at LVMH for roles requiring stakeholder management',
        appliedCount: 10,
        successRate: 78,
    },
];

/**
 * Analyze job requirements against profile
 * @param {Object} jobData - Job posting data
 * @returns {Object} Compatibility analysis
 */
export function analyzeCompatibility(jobData) {
    // This would be replaced with actual AI analysis in production
    const mockKeyRequirements = [
        { requirement: '7+ years UX experience', match: true, score: 100, note: '26 years of experience' },
        { requirement: 'eCommerce expertise', match: true, score: 95, note: 'LVMH Clos19 eCommerce' },
        { requirement: 'Design System leadership', match: true, score: 90, note: 'Built DS at LVMH' },
        { requirement: 'User Research', match: true, score: 90, note: 'Extensive qualitative/quantitative' },
        { requirement: 'Figma proficiency', match: true, score: 100, note: 'Daily tool usage' },
    ];

    const avgScore = mockKeyRequirements.reduce((sum, r) => sum + r.score, 0) / mockKeyRequirements.length;

    return {
        compatibility: Math.round(avgScore),
        company: jobData.company || 'Company',
        role: jobData.title || 'Role',
        location: jobData.location || 'Location',
        keyRequirements: mockKeyRequirements,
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
    };
}

/**
 * Generate artifact content based on type and job analysis
 * @param {string} type - Artifact type (cv, coverLetter, etc)
 * @param {Object} analysis - Job analysis data
 * @param {string} format - Output format (md, html, pdf)
 */
export function generateArtifactContent(type, analysis, format) {
    const timestamp = new Date().toISOString();

    return {
        id: `${type}-${format}-${Date.now()}`,
        type,
        format,
        name: `${type}_${analysis?.company?.toLowerCase().replace(/\s+/g, '_') || 'generic'}.${format}`,
        generatedAt: timestamp,
        status: 'generated',
        content: `Generated ${type} for ${analysis?.company || 'company'} in ${format} format`,
    };
}

/**
 * Utility to copy text to clipboard
 * @param {string} text - Text to copy
 */
export async function copyToClipboard(text) {
    try {
        await navigator.clipboard.writeText(text);
        return true;
    } catch (err) {
        console.error('Failed to copy:', err);
        return false;
    }
}
