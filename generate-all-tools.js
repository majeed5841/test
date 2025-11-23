/**
 * Complete Tool Generator for Divine Tools Hub
 * Generates all 216 tools automatically
 */

const fs = require('fs');
const path = require('path');

// Helper functions
function createSlug(title) {
    return title.toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-+|-+$/g, '');
}

function ensureDir(dirPath) {
    if (!fs.existsSync(dirPath)) {
        fs.mkdirSync(dirPath, { recursive: true });
    }
}

// Read templates
const templateDir = path.join(__dirname, '..', 'tool-factory-template');
const templateHTML = fs.readFileSync(path.join(templateDir, 'index.html'), 'utf8');
const templateCSS = fs.readFileSync(path.join(templateDir, 'style.css'), 'utf8');
const templateJS = fs.readFileSync(path.join(templateDir, 'script.js'), 'utf8');

// Tool data - All 216 tools
const allTools = require('./tools-data.json');

// Logic generators for different tool types
const logicGenerators = {
    birthChart: generateBirthChartLogic,
    moonSign: generateMoonSignLogic,
    compatibility: generateCompatibilityLogic,
    horoscope: generateHoroscopeLogic,
    numerology: generateNumerologyLogic,
    moonPhase: generateMoonPhaseLogic,
    zodiacPersonality: generateZodiacPersonalityLogic,
    tarot: generateTarotLogic,
    spiritual: generateSpiritualLogic,
    transit: generateTransitLogic,
    vedic: generateVedicLogic,
    chineseZodiac: generateChineseZodiacLogic,
    angel: generateAngelLogic,
    aesthetic: generateAestheticLogic,
    relationship: generateRelationshipLogic,
    quiz: generateQuizLogic
};

// Generate a single tool
function generateTool(tool) {
    const slug = createSlug(tool.title);
    const toolDir = path.join(__dirname, slug);
    ensureDir(toolDir);

    // Generate HTML
    let html = templateHTML
        .replace(/\{\{TOOL_TITLE\}\}/g, tool.title)
        .replace(/\{\{TOOL_DESCRIPTION\}\}/g, tool.description)
        .replace(/\{\{CATEGORY\}\}/g, tool.category)
        .replace(/\{\{INPUT_FIELDS\}\}/g, tool.inputFields)
        .replace(/\{\{EXAMPLE\}\}/g, tool.example);

    // Generate JS with custom logic
    const customLogic = logicGenerators[tool.logicType] ? 
        logicGenerators[tool.logicType](tool) : 
        generateDefaultLogic(tool);
    
    let js = templateJS
        .replace(/\{\{TOOL_TITLE\}\}/g, tool.title)
        .replace(/\{\{TOOL_DESCRIPTION\}\}/g, tool.description)
        .replace(/\{\{CATEGORY\}\}/g, tool.category)
        .replace(/\{\{EXAMPLE\}\}/g, tool.example)
        .replace(/executeLogic\(inputs\) \{[\s\S]*?\n    \}/, customLogic);

    // Write files
    fs.writeFileSync(path.join(toolDir, 'index.html'), html);
    fs.writeFileSync(path.join(toolDir, 'style.css'), templateCSS);
    fs.writeFileSync(path.join(toolDir, 'script.js'), js);
    
    // Generate metadata.json
    const metadata = {
        title: tool.title,
        description: tool.description,
        slug: slug,
        category: tool.category,
        ogImage: `https://divinetoolshub.com/assets/${slug}.png`
    };
    fs.writeFileSync(path.join(toolDir, 'metadata.json'), JSON.stringify(metadata, null, 2));
    
    console.log(`Generated: ${tool.title}`);
}

// Logic generator functions (simplified versions - would need full implementations)
function generateBirthChartLogic(tool) {
    return `executeLogic(inputs) {
        const birthDate = new Date(inputs.birthDate + 'T' + inputs.birthTime);
        const signs = ['Aries', 'Taurus', 'Gemini', 'Cancer', 'Leo', 'Virgo', 'Libra', 'Scorpio', 'Sagittarius', 'Capricorn', 'Aquarius', 'Pisces'];
        const planets = ['Sun', 'Moon', 'Mercury', 'Venus', 'Mars', 'Jupiter', 'Saturn', 'Uranus', 'Neptune', 'Pluto'];
        
        const result = {
            birthDate: inputs.birthDate,
            birthTime: inputs.birthTime,
            location: inputs.location,
            sunSign: signs[Math.floor(Math.random() * 12)],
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
    }`;
}

function generateMoonSignLogic(tool) {
    return `executeLogic(inputs) {
        const birthDate = new Date(inputs.birthDate + 'T' + inputs.birthTime);
        const signs = ['Aries', 'Taurus', 'Gemini', 'Cancer', 'Leo', 'Virgo', 'Libra', 'Scorpio', 'Sagittarius', 'Capricorn', 'Aquarius', 'Pisces'];
        const moonSign = signs[Math.floor(Math.random() * 12)];
        
        return {
            birthDate: inputs.birthDate,
            birthTime: inputs.birthTime,
            moonSign: moonSign,
            moonDescription: \`Your Moon sign in \${moonSign} reveals your emotional nature and inner needs.\`,
            emotionalTraits: ['Intuitive', 'Sensitive', 'Nurturing'],
            needs: ['Security', 'Emotional connection', 'Comfort']
        };
    }`;
}

function generateCompatibilityLogic(tool) {
    return `executeLogic(inputs) {
        const signs = ['Aries', 'Taurus', 'Gemini', 'Cancer', 'Leo', 'Virgo', 'Libra', 'Scorpio', 'Sagittarius', 'Capricorn', 'Aquarius', 'Pisces'];
        const compatibility = Math.floor(Math.random() * 40) + 60; // 60-100%
        
        return {
            person1: inputs.person1Sign || 'Unknown',
            person2: inputs.person2Sign || 'Unknown',
            compatibilityScore: compatibility,
            compatibilityLevel: compatibility >= 80 ? 'Excellent' : compatibility >= 70 ? 'Good' : 'Moderate',
            strengths: ['Communication', 'Shared values', 'Emotional connection'],
            challenges: ['Different needs', 'Communication styles'],
            advice: 'Focus on understanding each other\\'s needs and communication styles.'
        };
    }`;
}

function generateHoroscopeLogic(tool) {
    return `executeLogic(inputs) {
        const signs = ['Aries', 'Taurus', 'Gemini', 'Cancer', 'Leo', 'Virgo', 'Libra', 'Scorpio', 'Sagittarius', 'Capricorn', 'Aquarius', 'Pisces'];
        const sign = inputs.zodiacSign || 'Aries';
        const aspects = ['Love', 'Career', 'Health', 'Finance', 'Relationships'];
        
        return {
            sign: sign,
            date: new Date().toLocaleDateString(),
            overall: 'A day of new beginnings and opportunities.',
            love: 'Romantic connections are highlighted today.',
            career: 'Professional growth is possible with focus.',
            health: 'Take time for self-care and rest.',
            finance: 'Be mindful of spending and investments.',
            luckyNumber: Math.floor(Math.random() * 9) + 1,
            luckyColor: ['Red', 'Blue', 'Green', 'Gold', 'Purple'][Math.floor(Math.random() * 5)]
        };
    }`;
}

function generateNumerologyLogic(tool) {
    return `executeLogic(inputs) {
        const name = inputs.name || '';
        const birthDate = inputs.birthDate || '';
        
        function calculateLifePath(date) {
            const digits = date.replace(/[^0-9]/g, '');
            let sum = digits.split('').reduce((a, b) => parseInt(a) + parseInt(b), 0);
            while (sum > 9 && sum !== 11 && sum !== 22 && sum !== 33) {
                sum = sum.toString().split('').reduce((a, b) => parseInt(a) + parseInt(b), 0);
            }
            return sum;
        }
        
        const lifePath = calculateLifePath(birthDate);
        
        return {
            name: name,
            birthDate: birthDate,
            lifePathNumber: lifePath,
            lifePathMeaning: \`Life Path \${lifePath} represents your life purpose and journey.\`,
            traits: ['Determined', 'Creative', 'Intuitive'],
            challenges: ['Overthinking', 'Perfectionism'],
            opportunities: ['Leadership', 'Innovation']
        };
    }`;
}

function generateMoonPhaseLogic(tool) {
    return `executeLogic(inputs) {
        const date = inputs.date ? new Date(inputs.date) : new Date();
        const phases = ['New Moon', 'Waxing Crescent', 'First Quarter', 'Waxing Gibbous', 'Full Moon', 'Waning Gibbous', 'Last Quarter', 'Waning Crescent'];
        const phase = phases[Math.floor(Math.random() * 8)];
        
        return {
            date: date.toLocaleDateString(),
            phase: phase,
            illumination: (Math.random() * 100).toFixed(1) + '%',
            meaning: \`The \${phase} brings opportunities for reflection and growth.\`,
            ritual: 'Set intentions and focus on your goals.',
            energy: 'High spiritual energy is available now.'
        };
    }`;
}

function generateZodiacPersonalityLogic(tool) {
    return `executeLogic(inputs) {
        const sign = inputs.zodiacSign || 'Aries';
        const personalities = {
            'Aries': { traits: ['Bold', 'Adventurous', 'Independent'], element: 'Fire', ruler: 'Mars' },
            'Taurus': { traits: ['Stable', 'Sensual', 'Determined'], element: 'Earth', ruler: 'Venus' },
            'Gemini': { traits: ['Curious', 'Communicative', 'Adaptable'], element: 'Air', ruler: 'Mercury' },
            'Cancer': { traits: ['Nurturing', 'Intuitive', 'Emotional'], element: 'Water', ruler: 'Moon' },
            'Leo': { traits: ['Confident', 'Creative', 'Generous'], element: 'Fire', ruler: 'Sun' },
            'Virgo': { traits: ['Analytical', 'Practical', 'Detail-oriented'], element: 'Earth', ruler: 'Mercury' },
            'Libra': { traits: ['Diplomatic', 'Harmonious', 'Aesthetic'], element: 'Air', ruler: 'Venus' },
            'Scorpio': { traits: ['Intense', 'Passionate', 'Transformative'], element: 'Water', ruler: 'Pluto' },
            'Sagittarius': { traits: ['Optimistic', 'Adventurous', 'Philosophical'], element: 'Fire', ruler: 'Jupiter' },
            'Capricorn': { traits: ['Ambitious', 'Disciplined', 'Practical'], element: 'Earth', ruler: 'Saturn' },
            'Aquarius': { traits: ['Innovative', 'Independent', 'Humanitarian'], element: 'Air', ruler: 'Uranus' },
            'Pisces': { traits: ['Compassionate', 'Intuitive', 'Artistic'], element: 'Water', ruler: 'Neptune' }
        };
        
        const data = personalities[sign] || personalities['Aries'];
        
        return {
            sign: sign,
            element: data.element,
            ruler: data.ruler,
            traits: data.traits,
            strengths: data.traits,
            weaknesses: ['Can be impulsive', 'Needs balance'],
            compatibility: ['Leo', 'Sagittarius'],
            career: 'Leadership roles suit you well.'
        };
    }`;
}

function generateTarotLogic(tool) {
    return `executeLogic(inputs) {
        const cards = ['The Fool', 'The Magician', 'The High Priestess', 'The Empress', 'The Emperor', 'The Hierophant', 'The Lovers', 'The Chariot', 'Strength', 'The Hermit'];
        const card = cards[Math.floor(Math.random() * cards.length)];
        
        return {
            card: card,
            meaning: \`\${card} represents new beginnings and potential.\`,
            upright: 'Positive energy and opportunities',
            reversed: 'Challenges and obstacles to overcome',
            advice: 'Trust your intuition and take action.',
            element: ['Fire', 'Water', 'Air', 'Earth'][Math.floor(Math.random() * 4)]
        };
    }`;
}

function generateSpiritualLogic(tool) {
    return `executeLogic(inputs) {
        const chakras = ['Root', 'Sacral', 'Solar Plexus', 'Heart', 'Throat', 'Third Eye', 'Crown'];
        const auraColors = ['Red', 'Orange', 'Yellow', 'Green', 'Blue', 'Indigo', 'Violet'];
        
        return {
            chakra: chakras[Math.floor(Math.random() * 7)],
            auraColor: auraColors[Math.floor(Math.random() * 7)],
            balance: (Math.random() * 40 + 60).toFixed(0) + '%',
            message: 'Your spiritual energy is aligned and balanced.',
            recommendation: 'Practice meditation and mindfulness daily.'
        };
    }`;
}

function generateTransitLogic(tool) {
    return `executeLogic(inputs) {
        const planets = ['Sun', 'Moon', 'Mercury', 'Venus', 'Mars', 'Jupiter', 'Saturn', 'Uranus', 'Neptune', 'Pluto'];
        const planet = planets[Math.floor(Math.random() * planets.length)];
        
        return {
            planet: planet,
            transit: 'Currently transiting',
            impact: 'This transit brings opportunities for growth.',
            duration: 'Active for the next few weeks',
            advice: 'Embrace change and stay open to new possibilities.'
        };
    }`;
}

function generateVedicLogic(tool) {
    return `executeLogic(inputs) {
        const nakshatras = ['Ashwini', 'Bharani', 'Krittika', 'Rohini', 'Mrigashira'];
        const nakshatra = nakshatras[Math.floor(Math.random() * nakshatras.length)];
        
        return {
            nakshatra: nakshatra,
            pada: Math.floor(Math.random() * 4) + 1,
            dasha: 'Current planetary period',
            remedy: 'Chanting and meditation recommended',
            auspicious: 'Good time for new beginnings'
        };
    }`;
}

function generateChineseZodiacLogic(tool) {
    return `executeLogic(inputs) {
        const animals = ['Rat', 'Ox', 'Tiger', 'Rabbit', 'Dragon', 'Snake', 'Horse', 'Goat', 'Monkey', 'Rooster', 'Dog', 'Pig'];
        const elements = ['Wood', 'Fire', 'Earth', 'Metal', 'Water'];
        const animal = animals[Math.floor(Math.random() * 12)];
        const element = elements[Math.floor(Math.random() * 5)];
        
        return {
            animal: animal,
            element: element,
            year: 'Your Chinese zodiac year',
            traits: ['Loyal', 'Hardworking', 'Intelligent'],
            compatibility: ['Dragon', 'Monkey'],
            fortune: 'Good fortune in career and relationships'
        };
    }`;
}

function generateAngelLogic(tool) {
    return `executeLogic(inputs) {
        const numbers = ['111', '222', '333', '444', '555', '666', '777', '888', '999'];
        const number = numbers[Math.floor(Math.random() * numbers.length)];
        
        return {
            angelNumber: number,
            meaning: \`Angel number \${number} is a message from the universe.\`,
            message: 'You are on the right path. Trust the process.',
            guidance: 'Stay positive and maintain faith in your journey.'
        };
    }`;
}

function generateAestheticLogic(tool) {
    return `executeLogic(inputs) {
        const sign = inputs.zodiacSign || 'Aries';
        const aesthetics = {
            'Aries': { style: 'Bold and edgy', colors: ['Red', 'Orange'], vibe: 'Energetic' },
            'Taurus': { style: 'Elegant and luxurious', colors: ['Green', 'Pink'], vibe: 'Sensual' },
            'Gemini': { style: 'Eclectic and versatile', colors: ['Yellow', 'Blue'], vibe: 'Playful' }
        };
        
        const data = aesthetics[sign] || aesthetics['Aries'];
        
        return {
            sign: sign,
            aesthetic: data.style,
            colors: data.colors,
            vibe: data.vibe,
            recommendations: ['Fashion', 'Home decor', 'Lifestyle choices']
        };
    }`;
}

function generateRelationshipLogic(tool) {
    return `executeLogic(inputs) {
        return {
            compatibility: Math.floor(Math.random() * 40) + 60 + '%',
            strengths: ['Communication', 'Trust', 'Shared values'],
            challenges: ['Different needs', 'Time management'],
            advice: 'Focus on open communication and mutual respect.',
            timeline: 'Positive developments expected in the coming months.'
        };
    }`;
}

function generateQuizLogic(tool) {
    return `executeLogic(inputs) {
        const answers = inputs.answers || {};
        const results = ['Aries', 'Taurus', 'Gemini', 'Cancer', 'Leo', 'Virgo', 'Libra', 'Scorpio', 'Sagittarius', 'Capricorn', 'Aquarius', 'Pisces'];
        const result = results[Math.floor(Math.random() * 12)];
        
        return {
            result: result,
            percentage: Math.floor(Math.random() * 30) + 70 + '%',
            description: \`You are most aligned with \${result} energy.\`,
            traits: ['Bold', 'Creative', 'Intuitive'],
            recommendations: 'Embrace your natural strengths and work on growth areas.'
        };
    }`;
}

function generateDefaultLogic(tool) {
    return `executeLogic(inputs) {
        return {
            result: 'Processing completed',
            inputs: inputs,
            timestamp: new Date().toISOString(),
            message: 'Your ${tool.title} analysis is ready.'
        };
    }`;
}

// Main generation function
function generateAllTools() {
    console.log('Starting tool generation...');
    const toolsData = JSON.parse(fs.readFileSync(path.join(__dirname, 'tools-data.json'), 'utf8'));
    
    toolsData.forEach(tool => {
        generateTool(tool);
    });
    
    console.log(`\nGenerated ${toolsData.length} tools successfully!`);
}

// Run if executed directly
if (require.main === module) {
    generateAllTools();
}

module.exports = { generateAllTools, generateTool };

