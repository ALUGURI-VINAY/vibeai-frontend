// VibeAI Interactive Chat Engine

// State Management
let activePersona = 'Apple Concierge';
let empathyLevel = 90;
let humorLevel = 10;
let professionalismLevel = 85;

// Persona Configurations
const personas = {
    'Apple Concierge': {
        title: 'Apple Concierge',
        subtitle: 'Protocol w4.2.1 Stable',
        avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=256',
        welcome: "Welcome to <span class='text-primary-container font-bold'>VibeAI</span>. I'm currently running the Apple Concierge persona. Build human-like AI experiences for customer support, coaching, therapy, and brand engagement. How can I assist you today?",
        defaultTone: 'Premium, calm, elegant, helpful',
        defaultIntent: 'Product Inquiry',
        defaults: { empathy: 90, humor: 10, professionalism: 85 },
        responses: {
            frustrated: "I understand how frustrating delays can be, especially when you're looking forward to receiving your order. Let help investigate the issue and provide the best possible resolution.",
            positive: "It's my absolute pleasure to assist you. I'm glad I could make your experience seamless and delightful.",
            neutral: "I would be happy to guide you through that. Let me look up the exact details to ensure you have the best possible experience."
        }
    },
    'Nike Coach': {
        title: 'Nike Coach',
        subtitle: 'Core v1.0.9 Beta',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=256',
        welcome: "Ready to push your boundaries today? <span class='text-primary-container font-bold'>Nike Coach</span> is online. Let's design a performance routine, analyze stats, or get that motivation flowing. What is our goal today?",
        defaultTone: 'Motivational, energetic, confident',
        defaultIntent: 'Fitness Goal',
        defaults: { empathy: 75, humor: 25, professionalism: 80 },
        responses: {
            frustrated: "Hey, I hear you. Setbacks are just setups for a comeback. Let's redirect that energy into hitting your next target. Tell me what's holding you back, and we'll break through it!",
            positive: "Boom! That's what I'm talking about! Great work today. Keep that momentum going and crush the next session!",
            neutral: "Alright, let's draw up a game plan. What kind of training or performance details are we looking at today?"
        }
    },
    'Friendly Therapist': {
        title: 'Friendly Therapist',
        subtitle: 'MentalCare v3.1.0',
        avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=256',
        welcome: "Hello, I am here as your <span class='text-primary-container font-bold'>Friendly Therapist</span>. This is a warm, emotionally safe space to reflect, share your stress, or talk about how you're feeling. How has your day been?",
        defaultTone: 'Warm, supportive, emotionally safe',
        defaultIntent: 'Emotional Vent',
        defaults: { empathy: 100, humor: 15, professionalism: 75 },
        responses: {
            frustrated: "It sounds like you're carrying a lot of frustration right now, and that is completely valid. Would you like to talk more about what's causing this feeling, or can we explore some ways to ease the stress?",
            positive: "I'm so glad to hear that you're feeling positive today. Celebrating these moments of peace and gratitude is a wonderful step.",
            neutral: "Thank you for sharing that with me. Let's take a moment to look at that together. What thoughts are coming up for you right now?"
        }
    },
    'Customer Support': {
        title: 'Customer Support',
        subtitle: 'Service w2.0.4 Active',
        avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=256',
        welcome: "Hello, welcome to <span class='text-primary-container font-bold'>Customer Support</span>. I am ready to help you with product queries, order tracking, or technical troubleshooting. How may I serve you today?",
        defaultTone: 'Patient, clear, solution-focused',
        defaultIntent: 'General Support',
        defaults: { empathy: 90, humor: 10, professionalism: 95 },
        responses: {
            frustrated: "I apologize for the inconvenience this has caused. Let me look up your order status immediately to resolve this issue for you as quickly as possible. Can you please provide your order ID?",
            positive: "You're very welcome! I'm happy to help. Let me know if there's anything else I can assist you with today.",
            neutral: "Certainly, I can help you with that request. Please give me a moment to pull up the relevant files and options."
        }
    }
};

// DOM Elements
const personaSelect = document.getElementById('persona-select');
const chatFeed = document.getElementById('chat-feed');
const chatInput = document.getElementById('chat-input');
const sendBtn = document.getElementById('send-btn');
const newSessionBtn = document.getElementById('new-session-btn');

// Persona Card Elements
const profileTitle = document.getElementById('profile-title');
const profileSubtitle = document.getElementById('profile-subtitle');
const profileImage = document.getElementById('profile-img');

// Insights Elements
const insightTone = document.getElementById('insight-tone');
const insightIntent = document.getElementById('insight-intent');
const insightCSat = document.getElementById('insight-csat');

const empathyScoreDisplay = document.getElementById('empathy-score');
const empathyBar = document.getElementById('empathy-bar');

const humorScoreDisplay = document.getElementById('humor-score');
const humorBar = document.getElementById('humor-bar');

const profScoreDisplay = document.getElementById('prof-score');
const profBar = document.getElementById('prof-bar');

// Settings Modal DOM Elements
const settingsBtn = document.getElementById('settings-btn');
const settingsModal = document.getElementById('settings-modal');
const closeSettingsBtn = document.getElementById('close-settings-btn');
const saveSettingsBtn = document.getElementById('save-settings-btn');

// Initialize App
let initialized = false;
function init() {
    if (initialized) return;
    initialized = true;
    setupSliders();
    setupPersonaSelector();
    setupChatHandler();
    setupCardsGlow();
    setupSettingsModal();
    newSession();
}

// Sliders Setup
function setupSliders() {
    const empathySlider = document.getElementById('empathy-slider');
    const humorSlider = document.getElementById('humor-slider');
    const profSlider = document.getElementById('professionalism-slider');
    
    const empathyVal = document.getElementById('empathy-val');
    const humorVal = document.getElementById('humor-val');
    const profVal = document.getElementById('prof-val');

    if (empathySlider && empathyVal) {
        empathySlider.addEventListener('input', (e) => {
            const val = e.target.value;
            empathyVal.textContent = val + '%';
            empathyLevel = parseInt(val);
            if (empathyScoreDisplay) empathyScoreDisplay.textContent = val;
            if (empathyBar) empathyBar.style.width = val + '%';
            updateInsightsTone();
        });
    }

    if (humorSlider && humorVal) {
        humorSlider.addEventListener('input', (e) => {
            const val = e.target.value;
            humorVal.textContent = val + '%';
            humorLevel = parseInt(val);
            if (humorScoreDisplay) humorScoreDisplay.textContent = val;
            if (humorBar) humorBar.style.width = val + '%';
            updateInsightsTone();
        });
    }

    if (profSlider && profVal) {
        profSlider.addEventListener('input', (e) => {
            const val = e.target.value;
            profVal.textContent = val + '%';
            professionalismLevel = parseInt(val);
            if (profScoreDisplay) profScoreDisplay.textContent = val;
            if (profBar) profBar.style.width = val + '%';
            updateInsightsTone();
        });
    }
}

// Update Tone based on Slider Values and Default Persona Tones
function updateInsightsTone() {
    if (!insightTone) return;

    const config = personas[activePersona];
    
    // Check if slider values are equal to default configuration
    const diffEmpathy = Math.abs(empathyLevel - config.defaults.empathy);
    const diffHumor = Math.abs(humorLevel - config.defaults.humor);
    const diffProf = Math.abs(professionalismLevel - config.defaults.professionalism);

    if (diffEmpathy < 3 && diffHumor < 3 && diffProf < 3) {
        insightTone.textContent = config.defaultTone;
    } else {
        // Dynamic description of changed tone
        let toneDesc = [];
        if (empathyLevel > 80) toneDesc.push(activePersona === 'Nike Coach' ? 'Inspiring' : 'Compassionate');
        else if (empathyLevel < 40) toneDesc.push('Objective');

        if (humorLevel > 60) toneDesc.push('Playful');
        else if (humorLevel < 15) toneDesc.push('Calm');

        if (professionalismLevel > 80) toneDesc.push('Formal');
        else if (professionalismLevel < 50) toneDesc.push('Casual');

        if (toneDesc.length > 0) {
            insightTone.textContent = toneDesc.join(', ');
        } else {
            insightTone.textContent = 'Balanced';
        }
    }
}

// Persona Selector Setup
function setupPersonaSelector() {
    if (!personaSelect) return;
    personaSelect.addEventListener('change', (e) => {
        activePersona = e.target.value;
        updatePersonaProfile();
        newSession();
    });
}

// Update Right Sidebar Profile
function updatePersonaProfile() {
    const config = personas[activePersona];
    if (!config) return;

    if (profileTitle) profileTitle.textContent = config.title;
    if (profileSubtitle) profileSubtitle.textContent = config.subtitle;
    if (profileImage) profileImage.src = config.avatar;

    // Reset default insights
    if (insightTone) insightTone.textContent = config.defaultTone;
    if (insightIntent) insightIntent.textContent = config.defaultIntent;
}

// Chat Event Handlers
function setupChatHandler() {
    if (sendBtn) {
        sendBtn.addEventListener('click', sendMessage);
    }
    if (chatInput) {
        chatInput.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') {
                sendMessage();
            }
        });
    }
    if (newSessionBtn) {
        newSessionBtn.addEventListener('click', newSession);
    }
}

// Settings Modal Setup
function setupSettingsModal() {
    if (settingsBtn && settingsModal) {
        settingsBtn.addEventListener('click', () => {
            settingsModal.classList.remove('opacity-0', 'pointer-events-none');
        });
    }

    const closeSettings = () => {
        if (settingsModal) {
            settingsModal.classList.add('opacity-0', 'pointer-events-none');
        }
    };

    if (closeSettingsBtn) closeSettingsBtn.addEventListener('click', closeSettings);
    if (saveSettingsBtn) saveSettingsBtn.addEventListener('click', closeSettings);

    if (settingsModal) {
        settingsModal.addEventListener('click', (e) => {
            if (e.target === settingsModal) {
                closeSettings();
            }
        });
    }
}

// New Session Reset to Persona Defaults
function newSession() {
    if (!chatFeed) return;
    chatFeed.innerHTML = '';

    // Append Welcome Message
    const config = personas[activePersona];
    appendWelcomeCard(config.welcome, config.title, config.avatar);
    scrollToBottom();

    // Reset Sliders UI values to Persona Defaults
    const empathySlider = document.getElementById('empathy-slider');
    const humorSlider = document.getElementById('humor-slider');
    const profSlider = document.getElementById('professionalism-slider');

    if (empathySlider && config.defaults) {
        empathySlider.value = config.defaults.empathy;
        empathySlider.dispatchEvent(new Event('input'));
    }
    if (humorSlider && config.defaults) {
        humorSlider.value = config.defaults.humor;
        humorSlider.dispatchEvent(new Event('input'));
    }
    if (profSlider && config.defaults) {
        profSlider.value = config.defaults.professionalism;
        profSlider.dispatchEvent(new Event('input'));
    }
}

// Send Message Flow
function sendMessage() {
    if (!chatInput) return;
    const text = chatInput.value.trim();
    if (text === '') return;

    // Append User Message
    appendChatMessage('user', text);
    chatInput.value = '';
    scrollToBottom();

    // Show Typing Indicator
    showTypingIndicator();
    scrollToBottom();

    // Sentiment Analysis
    const sentiment = analyzeSentiment(text);
    updateSentimentInsights(text, sentiment);

    // Disable send temporarily
    sendBtn.disabled = true;
    sendBtn.innerHTML = '<span class="material-symbols-outlined animate-spin text-[20px]">sync</span>';

    // Post to FastAPI backend
    fetch('https://vibeai-backend-production.up.railway.app/chat', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            message: text,
            persona: activePersona,
            empathy: empathyLevel,
            humor: humorLevel,
            professionalism: professionalismLevel
        })
    })
    .then(response => {
        if (!response.ok) {
            throw new Error('Network response was not ok');
        }
        return response.json();
    })
    .then(data => {
        removeTypingIndicator();
        appendChatMessage('ai', data.reply);
        
        // Reset send button
        sendBtn.disabled = false;
        sendBtn.innerHTML = '<span class="material-symbols-outlined font-bold">send</span>';
        scrollToBottom();
    })
    .catch(error => {
        console.error('Error fetching chat response:', error);
        
        // Show simulated response after a minor delay
        setTimeout(() => {
            removeTypingIndicator();
            const aiResponse = getPersonaResponse(sentiment);
            appendChatMessage('ai', aiResponse);
            
            // Reset send button
            sendBtn.disabled = false;
            sendBtn.innerHTML = '<span class="material-symbols-outlined font-bold">send</span>';
            scrollToBottom();
        }, 1000);
    });
}

// Append Chat Message HTML
function appendChatMessage(sender, text) {
    if (!chatFeed) return;

    const messageDiv = document.createElement('div');
    if (sender === 'user') {
        messageDiv.className = 'flex gap-4 max-w-3xl ml-auto flex-row-reverse';
        messageDiv.innerHTML = `
            <div class="w-10 h-10 rounded-full bg-accent-purple/20 flex items-center justify-center border border-accent-purple/30 flex-shrink-0">
                <span class="material-symbols-outlined text-accent-purple" style="font-variation-settings: 'FILL' 1;">person</span>
            </div>
            <div class="glass-surface p-6 rounded-2xl rounded-tr-none border-r-2 border-r-accent-purple neon-purple-glow">
                <p class="font-body-md text-on-surface leading-relaxed">${text}</p>
            </div>
        `;
    } else {
        messageDiv.className = 'flex gap-4 max-w-3xl';
        messageDiv.innerHTML = `
            <div class="w-10 h-10 rounded-full bg-surface-container flex items-center justify-center border border-white/10 flex-shrink-0">
                <span class="material-symbols-outlined text-primary-container">psychology</span>
            </div>
            <div class="glass-surface p-6 rounded-2xl rounded-tl-none border-l-2 border-l-primary-container neon-blue-glow">
                <p class="font-body-md text-on-surface leading-relaxed">${text}</p>
            </div>
        `;
    }
    chatFeed.appendChild(messageDiv);
}

// Append Welcome Card HTML
function appendWelcomeCard(text, title, avatar) {
    if (!chatFeed) return;

    const welcomeDiv = document.createElement('div');
    welcomeDiv.id = 'welcome-card-container';
    welcomeDiv.className = 'w-full flex justify-center py-6';
    welcomeDiv.innerHTML = `
        <div class="w-full max-w-xl glass-surface-transparent p-8 rounded-xxl border border-white/10 flex flex-col items-center text-center space-y-6 shadow-2xl relative overflow-hidden transition-all duration-300 hover:border-primary-container/30 mt-4 mb-8">
            <div class="absolute -top-12 -left-12 w-24 h-24 bg-primary-container/10 rounded-full blur-2xl"></div>
            <div class="absolute -bottom-12 -right-12 w-24 h-24 bg-accent-purple/10 rounded-full blur-2xl"></div>
            
            <div class="w-16 h-16 rounded-full overflow-hidden border-2 border-primary-container/30 neon-blue-glow flex-shrink-0">
                <img class="w-full h-full object-cover" src="${avatar}" alt="${title}">
            </div>
            
            <div class="space-y-2">
                <h3 class="font-headline-md text-xl font-bold text-primary">${title} Persona</h3>
                <span class="px-3 py-1 rounded-full bg-primary-container/10 border border-primary-container/20 text-[10px] text-primary-container uppercase font-bold tracking-widest">Active Partner</span>
            </div>
            
            <p class="font-body-md text-on-surface/90 leading-relaxed text-sm">${text}</p>
        </div>
    `;
    chatFeed.appendChild(welcomeDiv);
}

// Show/Hide Typing Indicator
function showTypingIndicator() {
    if (!chatFeed) return;
    const indicatorDiv = document.createElement('div');
    indicatorDiv.id = 'typing-indicator';
    indicatorDiv.className = 'flex gap-4 items-center animate-pulse';
    indicatorDiv.innerHTML = `
        <div class="w-10 h-10 rounded-full bg-surface-container flex items-center justify-center border border-white/10 flex-shrink-0">
            <span class="material-symbols-outlined text-primary-container/40">psychology</span>
        </div>
        <div class="flex gap-1.5 px-4 py-3 rounded-full glass-surface">
            <div class="w-2 h-2 rounded-full bg-primary-container animate-bounce [animation-delay:-0.3s]"></div>
            <div class="w-2 h-2 rounded-full bg-primary-container animate-bounce [animation-delay:-0.15s]"></div>
            <div class="w-2 h-2 rounded-full bg-primary-container animate-bounce"></div>
        </div>
    `;
    chatFeed.appendChild(indicatorDiv);
}

// Remove Typing Indicator
function removeTypingIndicator() {
    const indicator = document.getElementById('typing-indicator');
    if (indicator) indicator.remove();
}

// Client-Side Sentiment Logic
function analyzeSentiment(text) {
    const t = text.toLowerCase();
    if (t.match(/(frustrated|angry|annoyed|mad|broken|delayed|worst|bad|disappointed|hate|slow|error)/)) {
        return 'frustrated';
    } else if (t.match(/(thanks|thank you|happy|great|awesome|perfect|good|love|appreciate|wonderful)/)) {
        return 'positive';
    } else {
        return 'neutral';
    }
}

// Get AI Response based on persona, sentiment, and current metrics
function getPersonaResponse(sentiment) {
    const config = personas[activePersona];
    let baseResponse = config.responses[sentiment] || config.responses.neutral;

    // Apply modifiers based on controls
    if (humorLevel > 60) {
        if (sentiment === 'frustrated') {
            baseResponse += " (And hey, look at the bright side: at least your patience is getting a world-class workout today! 😉)";
        } else if (sentiment === 'positive') {
            baseResponse += " High five! We're practically a dynamic duo now. 🚀";
        } else {
            baseResponse += " Just keeping it light and breezy over here!";
        }
    }

    if (professionalismLevel > 90) {
        baseResponse = "[Authorized Protocol] " + baseResponse.replace("Hey, I hear you.", "I acknowledge your statement.");
    }

    return baseResponse;
}

// Update Insights Cards on Right Sidebar
function updateSentimentInsights(text, sentiment) {
    const emotionText = document.getElementById('emotion-detected');
    const emotionConfidence = document.getElementById('emotion-confidence');
    const emotionBar = document.getElementById('emotion-bar');

    let emotionStr = 'Neutral';
    let confInt = 75;

    if (sentiment === 'frustrated') {
        emotionStr = 'Frustrated';
        confInt = 92;
    } else if (sentiment === 'positive') {
        emotionStr = 'Pleased';
        confInt = 88;
    } else {
        if (text.includes('?')) {
            emotionStr = 'Inquisitive';
            confInt = 85;
        }
    }

    if (emotionText) emotionText.textContent = emotionStr;
    if (emotionConfidence) emotionConfidence.textContent = confInt + '% Conf.';
    if (emotionBar) {
        emotionBar.style.width = confInt + '%';
        if (sentiment === 'frustrated') {
            emotionBar.style.backgroundColor = '#8B5CF6'; 
        } else if (sentiment === 'positive') {
            emotionBar.style.backgroundColor = '#00f5ff'; 
        } else {
            emotionBar.style.backgroundColor = '#e9feff';
        }
    }

    // Intent Identification
    if (insightIntent) {
        const t = text.toLowerCase();
        if (t.match(/(order|delivery|shipping|package|delay|tracking)/)) {
            insightIntent.textContent = 'Order Support';
        } else if (t.match(/(workout|run|training|fitness|gym|healthy)/)) {
            insightIntent.textContent = 'Fitness Goal';
        } else if (t.match(/(feel|sad|happy|lonely|mind|think)/)) {
            insightIntent.textContent = 'Emotional Vent';
        } else {
            insightIntent.textContent = personas[activePersona].defaultIntent;
        }
    }

    // CSat Prediction
    if (insightCSat) {
        if (sentiment === 'frustrated') {
            insightCSat.textContent = 'Critical';
            insightCSat.className = 'text-error font-bold';
        } else if (sentiment === 'positive') {
            insightCSat.textContent = 'High';
            insightCSat.className = 'text-primary-container font-bold';
        } else {
            insightCSat.textContent = 'Medium';
            insightCSat.className = 'text-primary-container/80 font-bold';
        }
    }
}

// Hover effects for card borders
function setupCardsGlow() {
    document.querySelectorAll('.glass-surface').forEach(card => {
        card.addEventListener('mouseenter', () => {
            card.style.borderColor = 'rgba(0, 245, 255, 0.2)';
        });
        card.addEventListener('mouseleave', () => {
            card.style.borderColor = 'rgba(255, 255, 255, 0.1)';
        });
    });
}

// Robust scroll to bottom using setTimeout to ensure layout rendering finishes
function scrollToBottom() {
    if (chatFeed) {
        setTimeout(() => {
            chatFeed.scrollTop = chatFeed.scrollHeight;
        }, 50);
    }
}

// Run init when DOM content is ready
document.addEventListener('DOMContentLoaded', init);
if (document.readyState === 'interactive' || document.readyState === 'complete') {
    init();
}
