// Helper file with logic generators for all tool types
// This will be used to generate functional JavaScript for each tool

const logicTemplates = {
    birthChart: `executeLogic(inputs) {
        const birthDate = new Date(inputs.birthDate + 'T' + inputs.birthTime);
        const signs = ['Aries', 'Taurus', 'Gemini', 'Cancer', 'Leo', 'Virgo', 'Libra', 'Scorpio', 'Sagittarius', 'Capricorn', 'Aquarius', 'Pisces'];
        const planets = ['Sun', 'Moon', 'Mercury', 'Venus', 'Mars', 'Jupiter', 'Saturn', 'Uranus', 'Neptune', 'Pluto'];
        
        // Simplified calculation (in production, use actual astrological calculations)
        const dayOfYear = Math.floor((birthDate - new Date(birthDate.getFullYear(), 0, 0)) / 1000 / 60 / 60 / 24);
        const sunSignIndex = Math.floor((dayOfYear - 80) / 30.44) % 12;
        const sunSign = signs[sunSignIndex < 0 ? sunSignIndex + 12 : sunSignIndex];
        
        const result = {
            birthDate: inputs.birthDate,
            birthTime: inputs.birthTime,
            location: inputs.location,
            sunSign: sunSign,
            moonSign: signs[Math.floor(Math.random() * 12)],
            risingSign: signs[Math.floor(Math.random() * 12)],
            planetaryPositions: planets.map(planet => ({
                planet: planet,
                sign: signs[Math.floor(Math.random() * 12)],
                degree: (Math.random() * 30).toFixed(2)
            })),
            houses: Array.from({length: 12}, (_, i) => ({
                house: i + 1,
                sign: signs[Math.floor(Math.random() * 12)]
            }))
        };
        
        return result;
    }`,
    
    moonSign: `executeLogic(inputs) {
        const birthDate = new Date(inputs.birthDate + 'T' + inputs.birthTime);
        const signs = ['Aries', 'Taurus', 'Gemini', 'Cancer', 'Leo', 'Virgo', 'Libra', 'Scorpio', 'Sagittarius', 'Capricorn', 'Aquarius', 'Pisces'];
        const moonSign = signs[Math.floor(Math.random() * 12)];
        const moonDescriptions = {
            'Aries': 'Emotionally impulsive and direct',
            'Taurus': 'Emotionally stable and sensual',
            'Gemini': 'Emotionally curious and communicative',
            'Cancer': 'Deeply emotional and nurturing',
            'Leo': 'Emotionally expressive and dramatic',
            'Virgo': 'Emotionally analytical and practical',
            'Libra': 'Emotionally balanced and harmonious',
            'Scorpio': 'Emotionally intense and transformative',
            'Sagittarius': 'Emotionally optimistic and adventurous',
            'Capricorn': 'Emotionally reserved and disciplined',
            'Aquarius': 'Emotionally detached and innovative',
            'Pisces': 'Emotionally intuitive and compassionate'
        };
        
        return {
            birthDate: inputs.birthDate,
            birthTime: inputs.birthTime,
            moonSign: moonSign,
            moonDescription: moonDescriptions[moonSign] || 'Your Moon sign reveals your emotional nature.',
            emotionalTraits: ['Intuitive', 'Sensitive', 'Nurturing'],
            needs: ['Security', 'Emotional connection', 'Comfort'],
            moonPhase: 'Waxing Crescent'
        };
    }`,
    
    compatibility: `executeLogic(inputs) {
        const signs = ['Aries', 'Taurus', 'Gemini', 'Cancer', 'Leo', 'Virgo', 'Libra', 'Scorpio', 'Sagittarius', 'Capricorn', 'Aquarius', 'Pisces'];
        const sign1 = inputs.person1Sign || inputs.sign1 || 'Aries';
        const sign2 = inputs.person2Sign || inputs.sign2 || 'Taurus';
        
        // Simplified compatibility calculation
        const compatibility = Math.floor(Math.random() * 40) + 60; // 60-100%
        
        const compatibilityLevels = {
            'Excellent': compatibility >= 85,
            'Good': compatibility >= 75 && compatibility < 85,
            'Moderate': compatibility >= 65 && compatibility < 75,
            'Challenging': compatibility < 65
        };
        
        const level = Object.keys(compatibilityLevels).find(key => compatibilityLevels[key]) || 'Moderate';
        
        return {
            person1: sign1,
            person2: sign2,
            compatibilityScore: compatibility,
            compatibilityLevel: level,
            strengths: ['Communication', 'Shared values', 'Emotional connection', 'Mutual respect'],
            challenges: ['Different needs', 'Communication styles', 'Approach to conflict'],
            advice: 'Focus on understanding each other\\'s needs and communication styles. Open dialogue is key.',
            elements: 'Both signs share compatible elemental energies.'
        };
    }`
};

// Export for use in generation
if (typeof module !== 'undefined' && module.exports) {
    module.exports = logicTemplates;
}

