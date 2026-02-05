// Local storage utilities for persisting application state
const STORAGE_KEYS = {
    APPLICATIONS: 'job_hub_applications',
    LEARNED_PATTERNS: 'job_hub_patterns',
    REVIEW_COMMENTS: 'job_hub_reviews',
    GENERATED_ARTIFACTS: 'job_hub_artifacts',
    PREFERENCES: 'job_hub_preferences',
};

/**
 * Save data to localStorage
 */
export function saveToStorage(key, data) {
    if (typeof window === 'undefined') return;
    try {
        localStorage.setItem(key, JSON.stringify(data));
        return true;
    } catch (error) {
        console.error(`Error saving to localStorage:`, error);
        return false;
    }
}

/**
 * Load data from localStorage
 */
export function loadFromStorage(key, defaultValue = null) {
    if (typeof window === 'undefined') return defaultValue;
    try {
        const data = localStorage.getItem(key);
        return data ? JSON.parse(data) : defaultValue;
    } catch (error) {
        console.error(`Error loading from localStorage:`, error);
        return defaultValue;
    }
}

/**
 * Clear specific storage key
 */
export function clearStorage(key) {
    if (typeof window === 'undefined') return;
    try {
        localStorage.removeItem(key);
        return true;
    } catch (error) {
        console.error(`Error clearing localStorage:`, error);
        return false;
    }
}

// Application-specific storage functions
export const storage = {
    // Applications
    getApplications: () => loadFromStorage(STORAGE_KEYS.APPLICATIONS, []),
    saveApplications: (apps) => saveToStorage(STORAGE_KEYS.APPLICATIONS, apps),

    // Learned Patterns
    getPatterns: () => loadFromStorage(STORAGE_KEYS.LEARNED_PATTERNS, []),
    savePatterns: (patterns) => saveToStorage(STORAGE_KEYS.LEARNED_PATTERNS, patterns),

    // Review Comments
    getReviews: () => loadFromStorage(STORAGE_KEYS.REVIEW_COMMENTS, []),
    saveReviews: (reviews) => saveToStorage(STORAGE_KEYS.REVIEW_COMMENTS, reviews),

    // Generated Artifacts
    getArtifacts: () => loadFromStorage(STORAGE_KEYS.GENERATED_ARTIFACTS, []),
    saveArtifacts: (artifacts) => saveToStorage(STORAGE_KEYS.GENERATED_ARTIFACTS, artifacts),

    // User Preferences
    getPreferences: () => loadFromStorage(STORAGE_KEYS.PREFERENCES, {
        defaultFormats: ['md', 'html'],
        enableReview: true,
        theme: 'dark',
    }),
    savePreferences: (prefs) => saveToStorage(STORAGE_KEYS.PREFERENCES, prefs),

    // Clear all app data
    clearAll: () => {
        Object.values(STORAGE_KEYS).forEach(key => clearStorage(key));
    },
};

export default storage;
