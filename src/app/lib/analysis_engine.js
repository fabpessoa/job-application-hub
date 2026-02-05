import { COMPLETE_PROFILE, ANALYSIS_KEYWORDS } from './profile_data';

export function analyzeJobReal(jobText, jobInfo = {}) {
    const text = (jobText + " " + (jobInfo.title || "") + " " + (jobInfo.company || "")).toLowerCase();

    let matches = [];
    let score = 0;
    let strengths = [];
    let gaps = [];

    // 1. Experience Check (The 26 years factor)
    const yearMatch = text.match(/(\d+)\+?\s*years?/);
    if (yearMatch) {
        const requiredYears = parseInt(yearMatch[1]);
        if (COMPLETE_PROFILE.personal.experienceYears >= requiredYears) {
            score += 30;
            strengths.push(`Experience: You have 26 years, job requires ${requiredYears}+`);
        } else {
            score += 10;
        }
    } else {
        score += 20; // Default score if not specified
    }

    // 2. Industry & Keyword Match
    Object.keys(ANALYSIS_KEYWORDS).forEach(category => {
        const keywords = ANALYSIS_KEYWORDS[category];
        const categoryMatches = keywords.filter(kw => text.includes(kw));

        if (categoryMatches.length > 0) {
            score += (categoryMatches.length * 5);
            matches.push({ category, keywords: categoryMatches });

            if (category === 'luxury' && categoryMatches.length > 1) {
                strengths.push("High Match: Luxury & LVMH background is highly relevant here.");
            }
            if (category === 'ecommerce') {
                strengths.push("Strong Match: Your Clos19/eD2C experience fits perfectly.");
            }
        }
    });

    // 3. Role Seniority Match
    const seniorityKeywords = ["senior", "lead", "head of", "director", "manager", "architect", "strategist"];
    const foundSeniority = seniorityKeywords.filter(kw => text.includes(kw));
    if (foundSeniority.length > 0) {
        score += 15;
        strengths.push(`Seniority: Match for ${foundSeniority.join(", ")} levels.`);
    }

    // 4. Stakeholder Needs Identification
    const stakeholderNeeds = {
        recruiter: [
            "26 years of career stability and growth.",
            "LVMH / Moët Hennessy prestige on the resume.",
            "Global project management experience."
        ],
        hiringManager: [
            text.includes("design system") ? "Ability to lead Design Systems from zero (like at LVMH)." : "Technical UX Architecture leadership.",
            text.includes("research") ? "Strategic research matrix implementation." : "Process definition and optimization.",
            "Measurable results (e.g., 200+ improvements identified)."
        ],
        team: [
            "Mentorship based on university teaching background.",
            "Collaborative approach with Engineering/Product.",
            "Accessibility expertise (QualiBooth experience)."
        ]
    };

    // Cap score at 100
    const finalScore = Math.min(Math.max(Math.round(score), 40), 98);

    return {
        compatibility: finalScore,
        company: jobInfo.company || "Target Company",
        role: jobInfo.title || "UX Role",
        location: jobInfo.location || "Remote",
        keyRequirements: matches.map(m => ({
            requirement: m.category.toUpperCase(),
            match: true,
            score: 90,
            note: `Matched: ${m.keywords.slice(0, 3).join(", ")}`
        })),
        stakeholderNeeds,
        recommendations: strengths.slice(0, 4),
        suggestedArtifacts: ['cv', 'coverLetter', 'analysis'],
    };
}
