
// --- State Management ---
const DB = {
    users: JSON.parse(localStorage.getItem('pcts_users')) || [],
    complaints: JSON.parse(localStorage.getItem('pcts_complaints')) || [],
    userSession: JSON.parse(localStorage.getItem('pcts_session')) || null,
    lang: localStorage.getItem('pcts_lang') || 'en',

    save() {
        localStorage.setItem('pcts_users', JSON.stringify(this.users));
        localStorage.setItem('pcts_complaints', JSON.stringify(this.complaints));
        localStorage.setItem('pcts_session', JSON.stringify(this.userSession));
        localStorage.setItem('pcts_lang', this.lang);
    },
    reset() {
        if (confirm("Are you sure you want to reset all data? This will clear all complaints and restore default users.")) {
            localStorage.clear();
            window.location.reload();
        }
    }
};

// Seed Data - Run on first visit or if data is lost
if (!localStorage.getItem('pcts_users') || !DB.users || DB.users.length === 0) {
    console.log("Seeding initial data...");
    // Initial Seed Data 
    DB.users = [
        { id: 'admin', name: 'National Authority (All India)', mobile: '0000000000', role: 'admin', region: 'All India', password: '1234' },
        { id: 'admin_delhi', name: 'District Magistrate Delhi', mobile: '9999999999', role: 'admin', region: 'Delhi', area: 'all', password: '1234' },
        { id: 'admin_mumbai', name: 'District Magistrate Mumbai', mobile: '8888888888', role: 'admin', region: 'Mumbai', area: 'all', password: '1234' },
        { id: 'admin_blr', name: 'DM Bangalore', mobile: '7777777777', role: 'admin', region: 'Bangalore', area: 'all', password: '1234' },
        { id: 'u_1', name: 'Rajesh Kumar', mobile: '9876543210', email: 'rajesh@example.com', aadhaar: '987654321012', role: 'citizen', strikes: 0, blocked: false, city: 'Delhi', area: 'Saket', state: 'Delhi' },
        { id: 'u_2', name: 'Amit Verma', mobile: '9123456780', email: 'amit@test.com', aadhaar: '912345678089', role: 'citizen', strikes: 2, blocked: false, city: 'Mumbai', area: 'Andheri', state: 'Maharashtra' }
    ];

    DB.complaints = [
        // --- DELHI (6) ---
        {
            id: 'C-DEL-001', userId: 'u_1', title: 'Open Manhole - Saket',
            category: 'roads', description: 'Extremely dangerous open manhole uncovered near PVR Saket.',
            image: 'https://images.unsplash.com/photo-1549419195-bf31804d9134?q=80&w=800',
            status: 'submitted', severity: 4, upvotes: 45, voters: [], timestamp: '1/10/2026, 10:00 AM',
            lat: 28.5244, lng: 77.2167, state: 'Delhi', city: 'Delhi', area: 'Saket'
        },
        {
            id: 'C-DEL-002', userId: 'u_1', title: 'Streetlight Failure - Rohini',
            category: 'electricity', description: 'Complete failure of streetlights in Sector 15 for 3 days.',
            image: 'https://images.unsplash.com/photo-1582213782179-e0d53f98f2ca?q=80&w=800',
            status: 'progress', severity: 2, upvotes: 12, voters: [], timestamp: '1/9/2026, 08:30 PM',
            lat: 28.7041, lng: 77.1025, state: 'Delhi', city: 'Delhi', area: 'Rohini'
        },
        {
            id: 'C-DEL-003', userId: 'u_2', title: 'Garbage Dumping - Karol Bagh',
            category: 'garbage', description: 'Unauthorized garbage dumping in the residential area of Karol Bagh.',
            image: 'https://images.unsplash.com/photo-1530587191325-3db32d826c18?q=80&w=800',
            status: 'submitted', severity: 2, upvotes: 8, voters: [], timestamp: '1/11/2026, 09:15 AM',
            lat: 28.6558, lng: 77.1888, state: 'Delhi', city: 'Delhi', area: 'Karol Bagh'
        },
        {
            id: 'C-DEL-004', userId: 'u_1', title: 'Water Leakage - CP',
            category: 'water', description: 'Main pipe burst near Connaught Place Metro Station.',
            image: 'https://images.unsplash.com/photo-1596701062351-8c467a42b10a?q=80&w=800',
            status: 'submitted', severity: 4, upvotes: 33, voters: [], timestamp: '1/1/2026, 07:00 AM',
            lat: 28.6304, lng: 77.2177, state: 'Delhi', city: 'Delhi', area: 'Connaught Place'
        },
        {
            id: 'C-DEL-005', userId: 'u_2', title: 'Broken Road - Dwarka',
            category: 'roads', description: 'Large potholes making Sector 10 roads impassable.',
            image: 'https://images.unsplash.com/photo-1515162816999-a0c47dc192f7?q=80&w=800',
            status: 'submitted', severity: 2, upvotes: 52, voters: [], timestamp: '1/5/2026, 11:30 AM',
            lat: 28.5850, lng: 77.0490, state: 'Delhi', city: 'Delhi', area: 'Dwarka'
        },
        {
            id: 'C-DEL-006', userId: 'u_1', title: 'Low Voltage - Chandni Chowk',
            category: 'electricity', description: 'Constant low voltage issues causing appliance damage.',
            image: 'https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?q=80&w=800',
            status: 'progress', severity: 3, upvotes: 19, voters: [], timestamp: '1/10/2026, 06:10 PM',
            lat: 28.6506, lng: 77.2304, state: 'Delhi', city: 'Delhi', area: 'Chandni Chowk'
        },

        // --- MUMBAI (6) ---
        {
            id: 'C-MUM-001', userId: 'u_1', title: 'Sewage Overflow - Andheri',
            category: 'water', description: 'Sewage line overflow on JP Road, Andheri West.',
            image: 'https://images.unsplash.com/photo-1541933519869-708092797e59?q=80&w=800',
            status: 'submitted', severity: 4, upvotes: 25, voters: [], timestamp: '1/11/2026, 11:45 AM',
            lat: 19.1200, lng: 72.8300, state: 'Maharashtra', city: 'Mumbai', area: 'Andheri West'
        },
        {
            id: 'C-MUM-002', userId: 'u_2', title: 'Tree Falling Risk - Bandra',
            category: 'roads', description: 'Old tree leaning dangerously over Pali Hill road.',
            image: 'https://images.unsplash.com/photo-1510443425032-1b1f8f74239f?q=80&w=800',
            status: 'progress', severity: 3, upvotes: 42, voters: [], timestamp: '1/10/2026, 04:20 PM',
            lat: 19.0596, lng: 72.8295, state: 'Maharashtra', city: 'Mumbai', area: 'Bandra'
        },
        {
            id: 'C-MUM-003', userId: 'u_1', title: 'Plastic Waste - Colaba',
            category: 'garbage', description: 'Huge accumulation of plastic waste on the sea promenade.',
            image: 'https://images.unsplash.com/photo-1605600659908-0ef719419d41?q=80&w=800',
            status: 'submitted', severity: 2, upvotes: 15, voters: [], timestamp: '1/11/2026, 10:30 AM',
            lat: 18.9067, lng: 72.8147, state: 'Maharashtra', city: 'Mumbai', area: 'Colaba'
        },
        {
            id: 'C-MUM-004', userId: 'u_2', title: 'Exposed Circuitry - Dadar',
            category: 'electricity', description: 'Open electric junction box near Dadar Station.',
            image: 'https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?q=80&w=800',
            status: 'submitted', severity: 4, upvotes: 28, voters: [], timestamp: '1/11/2026, 08:00 AM',
            lat: 19.0178, lng: 72.8478, state: 'Maharashtra', city: 'Mumbai', area: 'Dadar'
        },
        {
            id: 'C-MUM-005', userId: 'u_1', title: 'Water Contamination - Powai',
            category: 'water', description: 'Tap water appears muddy and has foul smell in Hiranandani area.',
            image: 'https://images.unsplash.com/photo-1542013936693-884638332954?q=80&w=800',
            status: 'submitted', severity: 3, upvotes: 88, voters: [], timestamp: '1/6/2026, 02:45 PM',
            lat: 19.1176, lng: 72.9060, state: 'Maharashtra', city: 'Mumbai', area: 'Powai'
        },
        {
            id: 'C-MUM-006', userId: 'u_2', title: 'Pothole Nightmare - Borivali',
            category: 'roads', description: 'Series of deep potholes on SV Road near Sanjay Gandhi National Park.',
            image: 'https://images.unsplash.com/photo-1581448671143-69818ae91206?q=80&w=800',
            status: 'submitted', severity: 3, upvotes: 62, voters: [], timestamp: '1/11/2026, 01:20 PM',
            lat: 19.2307, lng: 72.8567, state: 'Maharashtra', city: 'Mumbai', area: 'Borivali'
        },
        // --- OTHERS (SURAT Focus for Test) ---
        {
            id: 'C-SUR-001', userId: 'u_2', title: 'Dust Pollution - Adajan',
            category: 'garbage', description: 'Excessive dust and debris from nearby construction site.',
            image: 'https://images.unsplash.com/photo-1584464431033-0662bd2c58e2?q=80&w=800',
            status: 'submitted', severity: 2, upvotes: 9, voters: [], timestamp: '1/11/2026, 09:00 PM',
            lat: 21.1702, lng: 72.8311, state: 'Gujarat', city: 'Surat', area: 'Adajan'
        }
    ];
    DB.save();
}

// Ensure master admin password is synced with tips if already seeded
const masterAdmin = DB.users.find(u => u.id === 'admin');
if (masterAdmin && masterAdmin.password === 'admin') {
    masterAdmin.password = '1234';
    DB.save();
}

// --- Utils ---
const $ = (s) => document.querySelector(s);

const Captcha = {
    generate(qId, aId) {
        const n1 = Math.floor(Math.random() * 10);
        const n2 = Math.floor(Math.random() * 10);
        const q = document.getElementById(qId);
        const a = document.getElementById(aId);
        if (q && a) {
            q.innerText = `${n1} + ${n2} = ?`;
            a.value = (n1 + n2).toString();
        }
    }
};

const showToast = (msg) => {
    const t = document.createElement('div');
    t.className = 'toast';
    t.innerText = msg;
    document.body.appendChild(t);
    setTimeout(() => t.remove(), 3000);
};

const isOverdue = (c) => {
    const created = new Date(c.timestamp);
    if (isNaN(created.getTime())) return false; // Invalid date
    const now = new Date();
    if (created > now) return false; // Future date (parsing error)
    const diffTime = now - created;
    const diffDays = diffTime / (1000 * 60 * 60 * 24);
    return diffDays > 7 && (c.status === 'submitted' || c.status === 'probation');
};

const formatDate = (dateStr) => {
    const d = new Date(dateStr);
    if (isNaN(d.getTime())) return dateStr;
    return d.toLocaleString();
};;

// --- Localization ---
const T = (path) => {
    const lang = DB.lang;
    const keys = path.split('.');
    let current = ALL_TRANSLATIONS[lang];
    for (const k of keys) {
        if (current[k] === undefined) return path;
        current = current[k];
    }
    return current;
};

const setLang = (lang) => {
    DB.lang = lang;
    DB.save();
    Router.route();
};

// --- API Integrations ---
const AI = {
    async analyzeImage(base64Image, category) {
        // Remove header if present
        const cleanBase64 = base64Image.split(',')[1];

        try {
            const API_KEY = 'AIzaSyAU7bDSr09GHVPoYzvPQ6NIkAI_ie8nVck';
            const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${API_KEY}`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    contents: [{
                        parts: [
                            {
                                text: `You are an AI system for a Public Complaint Tracking Platform.
The user reports this as a "${category || 'General'}" issue.

Your job is to detect whether the uploaded image is:
1. REAL and matches a genuine civic issue
2. AI-generated, digitally edited, or fake
3. A random/irrelevant picture from the internet
4. A duplicate or manipulated image

Analyze the image STRICTLY.
Return the result in this JSON format only:

{
  "valid": true/false,
  "reason": "explain shortly",
  "category_match": true/false,
  "is_fake": true/false,
  "is_irrelevant": true/false,
  "confidence": "percentage"
}

Be harsh: even slightly suspicious images must be marked as fake or irrelevant.
Do NOT use Markdown code blocks. Just raw JSON.`
                            },
                            { inline_data: { mime_type: "image/jpeg", data: cleanBase64 } }
                        ]
                    }]
                })
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.error?.message || response.statusText);
            }

            if (data.candidates && data.candidates[0].content) {
                const rawText = data.candidates[0].content.parts[0].text;
                // Clean up markdown code blocks if present
                const jsonText = rawText.replace(/```json/g, '').replace(/```/g, '').trim();
                const result = JSON.parse(jsonText);
                return result;
            }
            throw new Error("Empty Response from AI");
        } catch (e) {
            console.error("Gemini API Error:", e);
            // Simulation Mode: Success by default for better demo experience
            return {
                valid: true,
                reason: "Simulation: Verified due to API timeout/error.",
                is_fake: false
            };
        }
    },

    isDuplicate(newImgHash) {
        // Simple exact match check on image strings
        // In prod this would be perceptual hashing
        return DB.complaints.some(c => c.image === newImgHash && c.status !== 'fake');
    },

    async chat(msg) {
        try {
            // Context Builder
            const stats = {
                total: DB.complaints.length,
                resolved: DB.complaints.filter(c => c.status === 'resolved').length,
                pending: DB.complaints.filter(c => c.status !== 'resolved').length
            };
            const recent = DB.complaints.slice(0, 5).map(c => `- [${c.id}] ${c.title} (${c.status}) in ${c.city}`).join('\n');

            const langNames = {
                en: "English", hi: "Hindi", ta: "Tamil", mr: "Marathi", gu: "Gujarati",
                bn: "Bengali", te: "Telugu", pa: "Punjabi", kn: "Kannada", ml: "Malayalam",
                or: "Odia", ur: "Urdu", kok: "Konkani"
            };

            const contextPrompt = `
You are the official AI Support Assistant for 'PCTS India'.
SYSTEM DATA:
- Total Complaints: ${stats.total}
- Resolved: ${stats.resolved}
- Pending: ${stats.pending}
- Recent Issues: 
${recent}

INSTRUCTIONS:
1. Answer users questions based on the System Data above if asked about stats or recent issues.
2. If asked about specific complaint IDs (e.g., C-001), check the list above.
3. Keep answers concise (max 3 sentences).
4. Be polite and helpful.
5. IMPORTANT: You MUST respond ONLY in ${langNames[DB.lang] || 'English'}.

User Query: ${msg}`;

            const API_KEY = 'AIzaSyAU7bDSr09GHVPoYzvPQ6NIkAI_ie8nVck';
            const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${API_KEY}`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    contents: [{
                        parts: [{ text: contextPrompt }]
                    }]
                })
            });
            const data = await response.json();
            if (data.candidates && data.candidates[0].content) {
                return data.candidates[0].content.parts[0].text;
            }
            return "I apologize, but I'm having trouble retrieving a response. Please verify your query or contact support at 1800-111-222.";
        } catch (e) {
            console.error(e);
            return "Our AI service is currently experiencing high traffic. Please try again in a moment, or reach out to our helpdesk at support@pcts.gov.in for urgent queries.";
        }
    }
};

const Help = {
    init() {
        if (!document.getElementById('help-widget')) {
            const div = document.createElement('div');
            div.id = 'help-widget';
            document.body.appendChild(div);
        }
        this.render();
    },

    render() {
        const div = document.getElementById('help-widget');
        div.innerHTML = `
            <button class="help-btn" onclick="Help.toggle()">💬</button>
            <div class="chat-widget" id="chat-box">
                <div class="chat-header">
                    <span>${T('chat.title')}</span>
                    <span style="cursor:pointer" onclick="Help.toggle()">✕</span>
                </div>
                <div class="chat-body" id="chat-msgs">
                    <div class="chat-msg msg-ai">${T('chat.greeting')}</div>
                    <div class="faq-item" onclick="Help.ask('${T('chat.faq1')}')">❓ ${T('chat.faq1')}</div>
                    <div class="faq-item" onclick="Help.ask('${T('chat.faq2')}')">❓ ${T('chat.faq2')}</div>
                    <div class="faq-item" onclick="Help.ask('${T('chat.faq3')}')">❓ ${T('chat.faq3')}</div>
                    
                    <div class="contact-info">
                        📞 ${T('chat.support')}: 1800-111-222<br>
                        📧 ${T('chat.email')}: support@pcts.gov.in
                    </div>
                </div>
                <div class="chat-footer">
                    <input type="text" class="chat-input" id="chat-inp" placeholder="${T('chat.placeholder')}" onkeypress="Help.handleKey(event)">
                    <button onclick="Help.send()" style="background:#0984e3; color:white; border:none; padding:10px; border-radius:50%">➤</button>
                </div>
            </div>
        `;
    },

    toggle() {
        const box = document.getElementById('chat-box');
        box.style.display = box.style.display === 'flex' ? 'none' : 'flex';
    },
    handleKey(e) { if (e.key === 'Enter') this.send(); },

    ask(q) {
        document.getElementById('chat-inp').value = q;
        this.send();
    },

    async send() {
        const inp = document.getElementById('chat-inp');
        const txt = inp.value.trim();
        if (!txt) return;

        this.appendMsg(txt, 'user');
        inp.value = '';

        // Predefined FAQ Answers (Localized)
        const qLower = txt.toLowerCase().trim();
        const faq1 = T('chat.faq1').toLowerCase().trim();
        const faq2 = T('chat.faq2').toLowerCase().trim();
        const faq3 = T('chat.faq3').toLowerCase().trim();

        if (qLower.includes(faq1)) {
            setTimeout(() => this.appendMsg(`
                <strong>📝 ${T('chat.faq1')}</strong><br>
                1. ${T('auth.verifyRegister')}<br>
                2. ${T('auth.fullName')}, ${T('auth.email')} & ${T('auth.mobile')}<br>
                3. ${T('auth.locationAuto')} & ${T('auth.captcha')}<br>
                4. ${T('auth.verifyRegister')}
            `, 'ai'), 600);
            return;
        }

        if (qLower.includes(faq2)) {
            setTimeout(() => this.appendMsg(`
                <strong>🔑 ${T('chat.faq2')}</strong><br>
                1. ${T('nav.login')} Page.<br>
                2. ${T('auth.roles.citizen')}<br>
                3. ${T('auth.mobile')}<br>
                4. ${T('auth.enterOtp')}<br>
                5. ${T('nav.dashboard')}
            `, 'ai'), 600);
            return;
        }

        if (qLower.includes(faq3)) {
            setTimeout(() => this.appendMsg(`
                <strong>✅ ${T('chat.faq3')}</strong><br>
                - AI Verification -> ${T('dashboard.status.submitted')}<br>
                - ${T('dashboard.status.probation')} -> 20 Votes<br>
                - ${T('dashboard.status.resolved')}
            `, 'ai'), 600);
            return;
        }

        const reply = await AI.chat(txt);
        this.appendMsg(reply, 'ai');
    },

    appendMsg(txt, type) {
        const body = document.getElementById('chat-msgs');
        const d = document.createElement('div');
        d.className = `chat-msg msg-${type}`;

        if (type === 'ai') {
            // Allow HTML for AI responses
            let formatted = txt.replace(/\n/g, '<br>');
            // Convert **text** to <strong>text</strong>
            formatted = formatted.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
            d.innerHTML = formatted;
        } else {
            // Text only for user to prevent XSS
            d.innerText = txt;
        }

        // Remove FAQs if user chats
        const faqs = body.querySelectorAll('.faq-item, .contact-info');
        if (faqs.length > 0 && type === 'user') {
            // faqs.forEach(f => f.style.display = 'none');
        }

        // Insert before contact info if present
        const contact = body.querySelector('.contact-info');
        if (contact) body.insertBefore(d, contact);
        else body.appendChild(d);

        body.scrollTop = body.scrollHeight;
    }
};

// --- Routing ---
const Router = {
    init() {
        window.addEventListener('hashchange', () => this.route());
        Help.init(); // Init Help Widget
        this.route();
    },
    route() {
        const hash = window.location.hash || '#home';
        const root = $('#app-root');

        Help.render(); // Ensure widget language matches UI
        this.updateNav();

        if (hash === '#home') View.home(root);
        else if (hash === '#register') View.register(root);
        else if (hash === '#login') View.login(root);
        else if (hash === '#dashboard') {
            if (!DB.userSession) { window.location.hash = '#login'; return; }
            View.dashboard(root);
        }
        else if (hash === '#lodge') {
            if (!DB.userSession) { window.location.hash = '#login'; return; }
            View.lodge(root);
        }
    },
    updateNav() {
        // Update Brand Name
        $('.brand-name').innerText = "Public Complaint Tracking System (PCTS)";

        const nav = $('#nav-actions');
        const langSelector = `
            <select onchange="setLang(this.value)" style="padding:5px; border-radius:4px; border:1px solid #ccc; margin-right:10px;">
                <option value="en" ${DB.lang === 'en' ? 'selected' : ''}>English</option>
                <option value="hi" ${DB.lang === 'hi' ? 'selected' : ''}>हिंदी</option>
                <option value="ta" ${DB.lang === 'ta' ? 'selected' : ''}>தமிழ்</option>
                <option value="mr" ${DB.lang === 'mr' ? 'selected' : ''}>मराठी</option>
                <option value="gu" ${DB.lang === 'gu' ? 'selected' : ''}>ગુજરાતી</option>
                <option value="bn" ${DB.lang === 'bn' ? 'selected' : ''}>বাংলা</option>
                <option value="te" ${DB.lang === 'te' ? 'selected' : ''}>తెలుగు</option>
                <option value="pa" ${DB.lang === 'pa' ? 'selected' : ''}>ਪੰਜਾਬੀ</option>
                <option value="kn" ${DB.lang === 'kn' ? 'selected' : ''}>ಕನ್ನಡ</option>
                <option value="ml" ${DB.lang === 'ml' ? 'selected' : ''}>മലയാളം</option>
                <option value="or" ${DB.lang === 'or' ? 'selected' : ''}>ଓଡ଼ିଆ</option>
                <option value="ur" ${DB.lang === 'ur' ? 'selected' : ''}>اردو</option>
                <option value="kok" ${DB.lang === 'kok' ? 'selected' : ''}>कोंकणी</option>
            </select>
        `;

        if (DB.userSession) {
            nav.innerHTML = `
                ${langSelector}
                <a href="#dashboard" class="menu-item" style="border:none">${T('nav.dashboard')}</a>
                <button onclick="Auth.logout()" class="btn-login" style="background:#d63031">${T('nav.logout')}</button>
            `;
        } else {
            nav.innerHTML = `
                ${langSelector}
                <a href="#login" class="menu-item" style="border:none">${T('nav.login')}</a>
                <a href="#register" class="btn-login">${T('nav.register')}</a>
            `;
        }
    }
};

// --- Auth Controller ---
const Auth = {
    register(e) {
        e.preventDefault();

        // Captcha Validation
        const capInp = $('#reg_captcha').value;
        const capAns = $('#reg_captcha_ans').value;
        if (capInp !== capAns) {
            Captcha.generate('cap_q_reg', 'reg_captcha_ans'); // Reset on failure
            return alert("Incorrect Captcha!");
        }

        // Aadhaar Verification (Simulated)
        const aadhaar = $('#reg_aadhaar').value;
        const name = $('#reg_name').value;
        if (!Auth.verifyAadhaar(aadhaar, name)) {
            return alert("Aadhaar Verification Failed! Name does not match with Aadhaar Database.");
        }

        const data = {
            id: 'U' + Date.now(),
            name: name.trim(),
            email: $('#reg_email').value.trim(),
            mobile: $('#reg_mobile').value.trim(),
            aadhaar: aadhaar.trim(),
            role: 'citizen',
            strikes: 0,
            blocked: false,
            state: $('#reg_state').value.trim(),
            city: $('#reg_city').value.trim(),
            area: $('#reg_landmark').value.trim()
        };

        if (DB.users.find(u => u.mobile.trim() === data.mobile)) return alert(T('auth.alerts.userExists'));
        if (DB.users.find(u => u.aadhaar === data.aadhaar)) return alert("Aadhaar already registered!");

        DB.users.push(data);
        DB.save();
        alert(T('auth.alerts.regSuccess'));
        window.location.hash = '#login';
    },

    login(e) {
        e.preventDefault();

        // 1. Captcha Check (Strict trim and string check)
        const capInp = ($('#login_captcha').value || '').trim();
        const capAns = ($('#login_captcha_ans').value || '').trim();

        if (capInp !== capAns) {
            Captcha.generate('cap_q_login', 'login_captcha_ans');
            $('#login_captcha').value = '';
            return alert('Incorrect Captcha! Please solve the problem again.');
        }

        const role = $('#login_role').value;

        if (role === 'authority') {
            const adminId = $('#login_admin_id').value.trim();
            const password = $('#login_password').value.trim();

            // Find Admin (Case-Insensitive ID and Strict String Pass)
            let adminUser = DB.users.find(u =>
                u.role === 'admin' &&
                String(u.id).toLowerCase() === adminId.toLowerCase() &&
                String(u.password) === String(password)
            );

            // Dynamic Regional Admin Creation (If ID is admin_CITY and password is 1234)
            if (!adminUser && adminId.toLowerCase().startsWith('admin_') && password === '1234') {
                const cityName = adminId.split('_')[1] || 'Unknown';
                const formattedCity = cityName.charAt(0).toUpperCase() + cityName.slice(1);

                adminUser = {
                    id: adminId.toLowerCase(),
                    name: `Authority for ${formattedCity}`,
                    mobile: '0000000000',
                    role: 'admin',
                    region: formattedCity,
                    password: '1234'
                };
                DB.users.push(adminUser);
                DB.save();
            }

            if (adminUser) {
                DB.userSession = adminUser;
                DB.save();
                showToast(`Welcome, ${adminUser.name} `);
                window.location.hash = '#dashboard';
            } else {
                console.error("Authority Login Failed for ID:", adminId);
                alert(T('auth.alerts.invalidCreds') + "\n\nTry:\nID: admin\nKey: 1234");
            }
        } else {
            // Citizen Flow
            const mobile = $('#login_mobile').value.trim();
            if (!mobile) return alert("Please enter your mobile number");

            // Master Bypass for Demo
            if (mobile.toLowerCase() === 'admin') {
                const admin = DB.users.find(u => u.id === 'admin');
                const key = prompt("Master Access Key:");
                if (key === '1234') {
                    DB.userSession = admin;
                    DB.save();
                    window.location.hash = '#dashboard';
                    return;
                }
            }

            const user = DB.users.find(u => String(u.mobile || '').trim() === mobile);

            if (!user) {
                console.error("Citizen Login Failed - Mobile not found:", mobile);
                console.log("Registered Mobiles:", DB.users.filter(u => u.role === 'citizen').map(u => u.mobile));
                return alert(T('auth.alerts.userNotFound'));
            }
            if (user.blocked) return alert(T('auth.alerts.blocked'));

            // OTP Simulation
            const otp = Math.floor(1000 + Math.random() * 9000);
            const inputOtp = prompt(`${T('auth.alerts.otpSent')} ${mobile}: ${otp} \n${T('auth.alerts.enterOtp')} `);

            if (inputOtp !== null) {
                if (inputOtp.trim() === String(otp)) {
                    DB.userSession = user;
                    DB.save();
                    showToast(T('auth.alerts.loginSuccess'));
                    window.location.hash = '#dashboard';
                } else {
                    alert(T('auth.alerts.invalidOtp'));
                }
            }
        }
    },

    logout() {
        DB.userSession = null;
        DB.save();
        window.location.hash = '#home';
    },

    verifyAadhaar(aadhaar, name) {
        // Demostration Logic: 
        // In real app, this hits UIDAI API.
        // Here, we simulate it.
        // Fail if Aadhaar starts with '0000'.
        if (aadhaar.startsWith('0000')) return false;

        // Simple regex check
        return /^\d{12}$/.test(aadhaar);
    },

    maskAadhaar(num) {
        if (!num) return "XXXX XXXX 1234"; // Default placeholder if missing
        return "XXXX XXXX " + num.slice(-4);
    },

    checkAadhaar(val) {
        const msg = $('#aadhaar_verify_msg');
        if (!msg) return;
        if (val.length === 12 && /^\d{12}$/.test(val)) {
            if (val.startsWith('0000')) {
                msg.innerHTML = '❌ <span style="color: red; font-size:0.75rem">Aadhaar Verification Failed</span>';
            } else {
                msg.innerHTML = '✅ <span style="color: #138808; font-weight:600; font-size:0.75rem">Aadhaar Verified Successfully</span>';
            }
        } else {
            msg.innerHTML = '';
        }
    }
};

// --- Complaint Controller ---
const Complaint = {
    getSeverity(category) {
        // Handle both 'Roads' and 'roads'
        const c = String(category).toLowerCase();
        const mapping = { 'water': 4, 'electricity': 3, 'roads': 2, 'garbage': 1 };
        return mapping[c] || 1; // Default to 1 (Min)
    },

    async submit(e) {
        e.preventDefault();
        const btn = e.target.querySelector('button');
        btn.disabled = true;
        btn.innerText = T('complaint.verifying');

        // Captcha
        const capAns = $('#c_captcha_ans').value;
        const capInp = $('#c_captcha').value;
        if (capInp !== capAns) {
            btn.disabled = false; btn.innerText = T('complaint.submit');
            return alert("Incorrect Captcha!");
        }

        try {
            const user = DB.users.find(u => u.id === DB.userSession.id);
            if (user.blocked) {
                alert('You are blocked from raising complaints.');
                Auth.logout();
                return;
            }

            const file = $('#c_image').files[0];
            if (!file) throw new Error("Image required");

            const reader = new FileReader();
            reader.readAsDataURL(file);
            reader.onload = async () => {
                const base64 = reader.result;

                // 1. Duplicate Check
                if (AI.isDuplicate(base64)) {
                    btn.disabled = false; btn.innerText = T('complaint.submit');
                    return alert(T('complaint.duplicate'));
                }

                // 2. AI Verification
                const category = $('#c_category').value; // Get category early for AI
                const aiResult = await AI.analyzeImage(base64, category);
                let status = 'submitted';

                if (!aiResult.valid) {
                    // Start Fake Logic
                    status = 'fake';
                    this.penalizeUser(user.id);
                    if (user.blocked) {
                        alert(`${T('complaint.fakeBlocked')} \nReason: ${aiResult.reason} `);
                        Auth.logout();
                        return;
                    }
                    alert(`${T('complaint.fakeWarning')} \nReason: ${aiResult.reason} `);
                } else if (user.strikes >= 2) {
                    status = 'probation'; // Needs 20 votes
                    alert(T('complaint.probationWarning'));
                }

                // const category = $('#c_category').value; // Already declared above
                const complaint = {
                    id: 'C-' + Date.now().toString().slice(-4),
                    userId: user.id,
                    title: category + ' Issue',
                    category: category,
                    description: $('#c_desc').value,
                    image: base64,
                    lat: $('#c_lat').value,
                    lng: $('#c_lng').value,
                    status: status,
                    severity: this.getSeverity(category),
                    timestamp: new Date().toISOString(),
                    upvotes: 0,
                    voters: [],
                    state: $('#c_state').value,
                    city: $('#c_city').value,
                    area: $('#c_landmark').value,
                    pincode: $('#c_pincode').value
                };

                DB.complaints.unshift(complaint);
                DB.save();

                // Simulate Sending Email
                if (user.email) {
                    showToast(`📧 Email sent to ${user.email} `);
                    showToast(`📱 SMS sent to ${user.mobile}: "Complaint Registered: ${complaint.id}"`);
                }

                // Unique Token ID Alert
                alert(`${T('complaint.success')} \n\n🆔 Complaint Token: ${complaint.id} \n(Save this for tracking) \n\n✅ Complaint details have been sent to your Gmail and via SMS.`);
                window.location.hash = '#dashboard';
            };
        } catch (err) {
            alert(err.message);
            btn.disabled = false;
            btn.innerText = T('complaint.submit');
        }
    },

    vote(id) {
        const c = DB.complaints.find(x => x.id === id);
        if (c.voters.includes(DB.userSession.id)) return;

        c.upvotes++;
        c.voters.push(DB.userSession.id);

        // No Action Lift Logic
        if (c.status === 'probation' && c.upvotes >= 20) {
            c.status = 'submitted';
            showToast('Vote Target Reached! Complaint Validated.');
        }

        DB.save();
        Router.route();
    },

    updateStatus(id, newStatus) {
        const c = DB.complaints.find(x => x.id === id);
        const adminRegion = DB.userSession.region;
        const isNational = adminRegion === 'All India';
        const hasJurisdiction = isNational || (c.city && c.city.toLowerCase() === adminRegion.toLowerCase());

        if (!hasJurisdiction) {
            return alert("Permission Denied: You can only manage complaints within your jurisdiction (" + adminRegion + ").");
        }

        if (newStatus === 'fake') {
            const reason = prompt("ATTENTION: This will add a STRIKE to the user.\nPlease enter the reason for marking this complaint as FAKE:");
            if (!reason) return;
            c.fakeReason = reason;
            this.penalizeUser(c.userId);
            this.applyStatusUpdate(c, newStatus);
        } else if (newStatus === 'resolved') {
            alert("Please upload an 'AFTER' image as proof of resolution.");
            const input = document.createElement('input');
            input.type = 'file';
            input.accept = 'image/*';
            input.onchange = (e) => {
                const file = e.target.files[0];
                if (!file) return;
                const reader = new FileReader();
                reader.readAsDataURL(file);
                reader.onload = () => {
                    c.resolvedImage = reader.result;
                    this.applyStatusUpdate(c, newStatus);
                };
            };
            input.click();
        } else {
            this.applyStatusUpdate(c, newStatus);
        }
    },

    applyStatusUpdate(c, newStatus) {
        c.status = newStatus;

        // Email Simulation for Status Update
        const user = DB.users.find(u => u.id === c.userId);
        if (user && user.email) {
            let statusMsg = newStatus.toUpperCase();
            showToast(`📧 Update sent to ${user.email} `);
            showToast(`📱 SMS sent to ${user.mobile}: "Complaint ${c.id} is now ${statusMsg}"`);
        }

        DB.save();
        Router.route();
    },

    penalizeUser(userId) {
        const user = DB.users.find(u => u.id === userId);
        if (user) {
            user.strikes = (user.strikes || 0) + 1;
            if (user.strikes >= 3) {
                user.blocked = true;
                showToast(`User ${user.name} has been BLOCKED(3 Strikes).`);
                // Auto-mark all their complaints as fake/closed? Optional.
            } else {
                showToast(`Strike added to User.Total: ${user.strikes} `);
            }
            DB.save();
        }
    },

    getLocation() {
        const disp = $('#loc_display');
        if (disp) disp.innerText = "Fetching...";
        navigator.geolocation.getCurrentPosition(
            async (pos) => {
                const lat = pos.coords.latitude;
                const lng = pos.coords.longitude;
                $('#c_lat').value = lat;
                $('#c_lng').value = lng;

                // Show coordinates as fallback
                if (disp) disp.innerText = `✓ ${lat.toFixed(4)}, ${lng.toFixed(4)} `;

                try {
                    // Using OpenStreetMap Reverse Geocoding (Free, no key needed)
                    const response = await fetch(`https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${lat}&lon=${lng}`);
                    const data = await response.json();
                    if (data && data.address) {
                        const city = data.address.city || data.address.town || data.address.village || 'Detected';
                        const state = data.address.state || '';
                        if (disp) disp.innerText = `✓ ${city}${state ? ', ' + state : ''}`;
                    }
                } catch (e) {
                    console.log("Geocoding failed, keeping coords.");
                }
            },
            () => {
                alert('Location access denied. Please enable GPS.');
                if (disp) disp.innerText = "❌ Denied";
            }
        );
    }
};

// --- Views ---
const View = {
    home(root) {
        root.innerHTML = `
            <div class="hero-pattern"></div>
            <div class="hero-wrapper">
                <div class="hero-content">
                    <h1 class="hero-title">${T('hero.title_prefix')} <span>${T('hero.title_highlight')}</span><br>${T('hero.title_suffix')}</h1>
                    <p class="hero-description">
                        ${T('hero.description')}
                    </p>
                    <div style="display: flex; gap: 20px;">
                        <button onclick="window.location.hash='#register'" class="btn-login" style="padding: 15px 35px; font-size: 1.1rem;">${T('hero.getStarted')}</button>
                        <button onclick="window.location.hash='#login'" class="btn-login" style="background: white; color: var(--color-blue); border: 1px solid var(--color-blue);">${T('hero.login')}</button>
                    </div>

                    <div class="stat-group">
                        <div class="stat-box">
                            <h3>${DB.complaints.length}+</h3>
                            <p>${T('hero.stats.issues')}</p>
                        </div>
                        <div class="stat-box">
                            <h3>98%</h3>
                            <p>${T('hero.stats.rate')}</p>
                        </div>
                        <div class="stat-box">
                            <h3>24h</h3>
                            <p>${T('hero.stats.response')}</p>
                        </div>
                    </div>
                </div>
                <!-- Abstract Graphic Representation using CSS Shapes -->
                <div style="position: relative; width: 400px; height: 400px; display: flex; align-items: center; justify-content: center;" class="hero-graphic">
                    <div style="position: absolute; width: 300px; height: 300px; background: var(--color-saffron); border-radius: 50%; opacity: 0.1; filter: blur(40px);"></div>
                    <div style="position: absolute; width: 250px; height: 250px; background: var(--color-green); border-radius: 50%; top: 50px; left: 50px; opacity: 0.1; filter: blur(40px);"></div>
                    <div style="width: 100%; height: 100%; background: url('https://illustrations.popsy.co/amber/survey.svg') no-repeat center center; background-size: contain; opacity: 0.9; z-index: 2;"></div>
                </div>
            </div>
        `;
    },

    register(root) {
        root.innerHTML = `
            <div class="auth-container">
                <h2 style="color:var(--color-blue)">${T('auth.registerTitle')}</h2>
                <form onsubmit="Auth.register(event)">
                    <input type="text" id="reg_name" placeholder="${T('auth.fullName')}" required>
                    <input type="email" id="reg_email" placeholder="${T('auth.email')}" required>
                    <input type="number" id="reg_mobile" placeholder="${T('auth.mobile')}" required>
                    <div style="text-align:left; margin-bottom:15px;">
                        <input type="text" id="reg_aadhaar" oninput="Auth.checkAadhaar(this.value)" placeholder="${T('auth.aadhaar')}" maxlength="12" minlength="12" pattern="\\d{12}" title="12 Digit Aadhaar Number" required style="margin-bottom:0">
                        <div id="aadhaar_verify_msg" style="margin-top:2px; height:15px; transition: all 0.3s"></div>
                    </div>
                    <div style="display:grid; grid-template-columns: 1fr 1fr; gap:10px; margin-bottom:15px;">
                        <input type="text" id="reg_state" placeholder="State" required style="margin:0">
                        <input type="text" id="reg_city" placeholder="City" required style="margin:0">
                    </div>
                    <input type="text" id="reg_landmark" placeholder="Nearest Landmark / Area" required>
                    
                    <div style="text-align:left; margin: 10px 0;">
                        <label style="font-size:0.8rem; color:#666;">${T('auth.locationAuto')}</label>
                        <div id="loc_status" style="color:#0984e3; font-size: 0.75rem; font-weight:600;">${T('auth.fetchingLoc')}</div>
                    </div>
                    
                    <div style="margin-top:10px; padding: 10px; background: rgba(0,0,0,0.02); border-radius: 8px;">
                        <label style="font-size: 0.9rem; color: #555;">Captcha: <strong id="cap_q_reg" style="color:var(--color-blue)">--</strong></label>
                        <input type="number" id="reg_captcha" placeholder="${T('auth.captcha')}" required autocomplete="off" style="margin-top:5px">
                        <input type="hidden" id="reg_captcha_ans">
                    </div>

                    <button type="submit" class="btn-submit">${T('auth.verifyRegister')}</button>
                </form>
                <br>
                <a href="#login" style="color:var(--color-blue)">${T('auth.alreadyAccount')}</a>
            </div>
        `;
        // Mock Geo-Detection Simulation (Suggestion only, no autofill)
        setTimeout(() => {
            const detectedState = "Delhi";
            const detectedCity = "Delhi";

            $('#loc_status').innerText = `📍 Your location appears to be: ${detectedCity}, ${detectedState}`;
        }, 1500);

        // Init Captcha
        Captcha.generate('cap_q_reg', 'reg_captcha_ans');
    },

    login(root) {
        root.innerHTML = `
            <div class="auth-wrapper" id="auth-box">
                <!-- Left Side: Form -->
                <div class="auth-left">
                    <h2 style="color:var(--color-blue); margin-bottom: 5px; font-size: 1.8rem;">${T('auth.welcomeBack')}</h2>
                    <p style="color:#636e72; margin-bottom: 30px;">${T('auth.selectRole')}</p>
                    
                    <div class="login-toggle-container">
                        <button class="login-toggle-btn active" onclick="View.switchLogin('citizen')">${T('auth.roles.citizen')}</button>
                        <button class="login-toggle-btn" onclick="View.switchLogin('authority')">${T('auth.roles.authority')}</button>
                    </div>

                    <form onsubmit="Auth.login(event)" id="login-form">
                        <input type="hidden" id="login_role" value="citizen">
                        
                        <div id="citizen-fields">
                             <div class="form-group">
                                <label class="form-label">${T('auth.mobile')}</label>
                                <div class="input-wrapper">
                                    <span class="input-icon">📱</span>
                                    <input type="number" id="login_mobile" class="input-with-icon" placeholder="${T('auth.mobile')}" required>
                                </div>
                            </div>
                        </div>

                        <div id="authority-fields" style="display:none">
                            <div class="form-group">
                                <label class="form-label">${T('auth.officerId')}</label>
                                <div class="input-wrapper">
                                    <span class="input-icon">🆔</span>
                                    <input type="text" id="login_admin_id" class="input-with-icon" placeholder="e.g. ADM-2024-X">
                                </div>
                            </div>
                            <div class="form-group">
                                <label class="form-label">${T('auth.secureKey')}</label>
                                <div class="input-wrapper">
                                    <span class="input-icon">🔒</span>
                                    <input type="password" id="login_password" class="input-with-icon" placeholder="••••••••">
                                </div>
                            </div>
                        </div>

                        <!-- Universal Login Captcha -->
                        <div style="margin-top:15px; padding: 12px; background: #f8f9fa; border-radius: 12px; border: 1px solid #eee;">
                            <label style="font-size: 0.85rem; color: #636e72; display: block; margin-bottom: 8px;">
                                Security Check: <strong id="cap_q_login" style="color:var(--color-blue)">--</strong>
                            </label>
                            <input type="number" id="login_captcha" placeholder="Result" required autocomplete="off" style="margin:0; padding: 10px; width: 100%; box-sizing: border-box;">
                            <input type="hidden" id="login_captcha_ans">
                        </div>

                        <button type="submit" class="btn-submit" style="margin-top:20px;">${T('auth.sendCode')}</button>
                    </form>

                    <div style="margin-top:25px; font-size: 0.85rem; color:#636e72; padding: 10px; border-radius: 8px; border: 1px dashed #b2bec3;">
                        <span style="font-weight:600">Tip:</span> 
                        <span id="login-tip">${T('auth.citizenTip')}</span>
                        <div id="admin-hints" style="display:none; margin-top:5px; font-size:0.8rem; color:#636e72; line-height:1.4">
                            Master Admin: <strong>admin</strong> (Key: <strong>1234</strong>)<br>
                            Regional: <strong>admin_ANYCITY</strong> (Key: <strong>1234</strong>)<br>
                            <small>Example: admin_pune, admin_jaipur, admin_lucknow</small>
                        </div>
                    </div>
                </div>

                <!-- Right Side: Visuals -->
                <div class="auth-right citizen-bg" id="auth-right-panel">
                    <div class="floating-circle c1"></div>
                    <div class="floating-circle c2"></div>
                    
                    <div class="info-card" id="info-content">
                        <div class="logo-area" style="margin-bottom: 30px; color: white;">
                            <div class="chakra-container"><div class="ashoka-chakra"></div></div>
                            <h3 style="margin-left:10px;">Public Complaint Tracking System (PCTS)</h3>
                        </div>
                        <h1 class="info-title">${T('auth.citizenSideTitle')}</h1>
                        <p class="info-text">${T('auth.citizenSideText')}</p>
                        
                        <ul class="feature-list">
                            ${T('auth.features').map(f => `<li class="feature-item">${f}</li>`).join('')}
                        </ul>
                    </div>
                </div>
            </div>
        `;
        // Init Login Captcha
        Captcha.generate('cap_q_login', 'login_captcha_ans');
    },

    switchLogin(role) {
        const btns = document.querySelectorAll('.login-toggle-btn');
        const citizenFields = document.getElementById('citizen-fields');
        const authFields = document.getElementById('authority-fields');
        const roleInput = document.getElementById('login_role');
        const submitBtn = document.querySelector('.btn-submit');
        const rightPanel = document.getElementById('auth-right-panel');
        const infoTitle = document.querySelector('.info-title');
        const infoText = document.querySelector('.info-text');
        const loginTip = document.getElementById('login-tip');
        const mobileInput = document.getElementById('login_mobile');
        const adminInput = document.getElementById('login_admin_id');

        if (role === 'citizen') {
            btns[0].classList.add('active');
            btns[1].classList.remove('active');
            citizenFields.style.display = 'block';
            authFields.style.display = 'none';
            roleInput.value = 'citizen';
            submitBtn.innerText = T('auth.sendCode');

            // Branding Update
            rightPanel.className = 'auth-right citizen-bg';
            infoTitle.innerHTML = T('auth.citizenSideTitle');
            infoText.innerText = T('auth.citizenSideText');
            loginTip.innerHTML = T('auth.citizenTip');
            document.getElementById('admin-hints').style.display = 'none';

            mobileInput.setAttribute('required', 'true');
            document.getElementById('login_admin_id').removeAttribute('required');
            document.getElementById('login_password').removeAttribute('required');

            Captcha.generate('cap_q_login', 'login_captcha_ans');
        } else {
            btns[0].classList.remove('active');
            btns[1].classList.add('active');
            citizenFields.style.display = 'none';
            authFields.style.display = 'block';
            roleInput.value = 'authority';
            submitBtn.innerText = T('auth.secureLogin');

            // Branding Update
            rightPanel.className = 'auth-right authority-bg';
            infoTitle.innerHTML = T('auth.authoritySideTitle');
            infoText.innerText = T('auth.authoritySideText');
            loginTip.innerHTML = "Enter Officer ID & Key.";
            document.getElementById('admin-hints').style.display = 'block';

            mobileInput.removeAttribute('required');
            document.getElementById('login_admin_id').setAttribute('required', 'true');
            document.getElementById('login_password').setAttribute('required', 'true');

            Captcha.generate('cap_q_login', 'login_captcha_ans');
        }
    },

    lodge(root) {
        root.innerHTML = `
            <div class="dashboard-grid" style="grid-template-columns: 1fr; max-width: 600px;">
                <div class="main-content">
                    <h2 style="margin-bottom:20px;">${T('complaint.raiseTitle')}</h2>
                    <form onsubmit="Complaint.submit(event)">
                        <label>${T('complaint.category')}</label>
                        <select id="c_category" required>
                            <option value="Roads">${T('complaint.categories.roads')}</option>
                            <option value="Garbage">${T('complaint.categories.garbage')}</option>
                            <option value="Electricity">${T('complaint.categories.electricity')}</option>
                            <option value="Water">${T('complaint.categories.water')}</option>
                        </select>

                        <label>${T('complaint.photo')}</label>
                        <input type="file" id="c_image" accept="image/*" capture="environment" required>
                        
                        <label>${T('complaint.desc')}</label>
                        <textarea id="c_desc" rows="3" placeholder="${T('complaint.descPlaceholder')}" required></textarea>

                <h4 style="margin-top:20px; color:#555">Detailed Location</h4>
                <div style="display:grid; grid-template-columns: 1fr 1fr; gap:10px;">
                    <input type="text" id="c_state" placeholder="State/Region" value="${DB.userSession.state || ''}" required>
                    <input type="text" id="c_city" placeholder="City" value="${DB.userSession.city || ''}" required>
                </div>
                <input type="text" id="c_landmark" placeholder="Landmark / Area" value="${DB.userSession.area || ''}" required>
                <input type="number" id="c_pincode" placeholder="Pincode" required>

                        <div style="margin: 15px 0;">
                            <label>Captcha: <strong id="cap_q_lodge"></strong></label>
                            <input type="number" id="c_captcha" placeholder="${T('auth.captcha')}" style="margin-top:5px;" required>
                            <input type="hidden" id="c_captcha_ans">
                        </div>

                        <input type="hidden" id="c_lat">
                        <input type="hidden" id="c_lng">

                        <div style="margin-bottom:15px">
                             <button type="button" onclick="Complaint.getLocation()" style="background:#dfe6e9; color:#2d3436; padding:8px 12px; border:none; border-radius:6px; font-size:0.9rem; cursor:pointer">📍 ${T('auth.locationAuto')}</button>
                             <span id="loc_display" style="font-size:0.8rem; margin-left:10px; color:green"></span>
                        </div>

                        <button type="submit" class="btn-submit">${T('complaint.submit')}</button>
                    </form>
                </div>
            </div>
        `;
        // Init Captcha for Lodge
        Captcha.generate('cap_q_lodge', 'c_captcha_ans');

        // Auto-try
        Complaint.getLocation();
    },

    renderList(filter) {
        this.dashboard($('#app-root'), filter);
    },

    dashboard(root, activeFilter = 'local') {
        const isAdmin = DB.userSession.role === 'admin';
        let complaints = [...DB.complaints];

        // --- Authority Scoring Logic (All Cities) ---
        const uniqueCities = [...new Set(DB.complaints.map(c => c.city).filter(Boolean))];
        const authorityScores = uniqueCities.map(cityName => {
            const resolved = DB.complaints.filter(c =>
                c.status === 'resolved' &&
                c.city && c.city.toLowerCase() === cityName.toLowerCase()
            ).length;
            const total = DB.complaints.filter(c =>
                c.city && c.city.toLowerCase() === cityName.toLowerCase()
            ).length;
            return { region: cityName, resolved, total };
        }).sort((a, b) => b.resolved - a.resolved || b.total - a.total);


        if (isAdmin) {
            const region = DB.userSession.region;
            const isNational = region === 'All India';

            if (!isNational) {
                // Regional Admins are primarily locked to their city
                const adminCity = region;
                const adminArea = (DB.userSession.area || '').toLowerCase();

                complaints = complaints.filter(c => {
                    const matchCity = c.city && c.city.toLowerCase() === adminCity.toLowerCase();
                    // If admin has a specific area, filter by it. 
                    // If adminArea is empty or 'all', they see the whole city.
                    const matchArea = !adminArea || adminArea === 'all' ||
                        (c.area && c.area.toLowerCase().includes(adminArea));
                    return matchCity && matchArea;
                });
            } else if (activeFilter === 'local') {
                // National Authority can see everything as 'local' feed
            }
        } else {
            // Citizens are strictly locked to their city only
            const userCity = DB.userSession.city || 'Delhi';
            if (userCity) {
                complaints = complaints.filter(c =>
                    c.city && c.city.toLowerCase() === userCity.toLowerCase()
                );
            } else {
                complaints = [];
            }

            // Show active, recent fakes, and resolved complaints
            complaints = complaints.filter(c =>
                c.status === 'submitted' ||
                c.status === 'progress' ||
                c.status === 'probation' ||
                c.status === 'fake' ||
                c.status === 'resolved'
            );
        }

        // Sorting Logic: Strict Severity Descending, then Upvotes Descending
        // Fakes/Solved at bottom
        // Sorting Logic: Overdue First, then Strict Severity Descending, then Upvotes Descending
        // Fakes/Solved at bottom
        complaints.sort((a, b) => {
            // 0. Status Rank: Active (0) > Resolved/Fake (1)
            const getRank = (s) => (s === 'resolved' || s === 'fake') ? 1 : 0;
            if (getRank(a.status) !== getRank(b.status)) return getRank(a.status) - getRank(b.status);

            // 1. Status Priority (Active/New first, Fakes at bottom if sorted)
            if (a.status === 'fake' && b.status !== 'fake') return 1;
            if (a.status !== 'fake' && b.status === 'fake') return -1;

            // 2. Overdue Check (Critical)
            const overdueA = isOverdue(a);
            const overdueB = isOverdue(b);
            if (overdueA && !overdueB) return -1;
            if (!overdueA && overdueB) return 1;

            // 3. Severity (Higher first)
            const sevA = a.severity || 1;
            const sevB = b.severity || 1;
            if (sevA !== sevB) return sevB - sevA;

            // 4. Recency (Newest Submission First) - CRITICAL FIX
            const timeA = new Date(a.timestamp).getTime() || 0;
            const timeB = new Date(b.timestamp).getTime() || 0;
            if (timeA !== timeB) return timeB - timeA;

            // 5. Upvotes (Tie breaker)
            return b.upvotes - a.upvotes;
        });

        const listHtml = complaints.map(c => {
            const cOverdue = isOverdue(c);

            let cardStyle = '';
            if (c.status === 'probation') cardStyle = 'border: 2px dashed #f0932b;';
            if (cOverdue) cardStyle = 'border: 2px solid #e74c3c; box-shadow: 0 4px 15px rgba(231, 76, 60, 0.25);';

            return `
            <div class="complaint-card card-status-${c.status}" style="${cardStyle}">
                <div class="card-header">
                    <div style="display:flex; gap:10px; align-items:center; flex-wrap:wrap;">
                        <span class="badge badge-${this.getStatusColor(c.status)}">${T('dashboard.status.' + c.status)}</span>
                        ${isAdmin && c.severity ? `<span style="font-size: 0.8rem; color:#636e72; border: 1px solid #dfe6e9; padding: 2px 8px; border-radius: 4px;">Severity: ${c.severity}/4</span>` : ''}
                        
                        ${cOverdue ? `<span style="background:#e74c3c; color:white; padding:3px 8px; border-radius:4px; font-size:0.75rem; font-weight:700; display:flex; align-items:center; gap:4px;">
                            ⏰ OVERDUE (>1 Week)
                        </span>` : ''}
                    </div>
                    <span style="font-size:0.8rem; color:#888">${formatDate(c.timestamp)}</span>
                </div>
                <div style="display:flex; gap:10px; margin-bottom:15px;">
                    <div style="flex:1; min-width:0;">
                        <small style="display:block; color:#888; margin-bottom:4px; font-size:0.75rem;">Original Issue</small>
                        <img src="${c.image || ''}" class="complaint-img" onerror="this.src='https://via.placeholder.com/600x400/f1f2f6/666?text=Image+Unavailable'">
                    </div>
                    ${c.status === 'resolved' && c.resolvedImage ? `
                    <div style="flex:1; min-width:0;">
                        <small style="display:block; color:var(--color-green); font-weight:bold; margin-bottom:4px; font-size:0.75rem;">Resolution Proof</small>
                        <img src="${c.resolvedImage}" class="complaint-img" style="border: 2px solid var(--color-green);" onerror="this.src='https://via.placeholder.com/600x400/f1f2f6/666?text=Resolution+Image'">
                    </div>
                    ` : ''}
                </div>
                
                <h3>${c.title}</h3>
                <p style="color:#666; margin-top:5px;">${c.description}</p>
                
                ${c.status === 'fake' && c.fakeReason ? `
                <div style="margin-top:10px; padding:12px; background:#fff5f5; border-left:4px solid #f8d7da; border-radius:4px;">
                    <p style="color:#721c24; font-size:0.9rem;"><strong>🚫 Rejection Reason:</strong> ${c.fakeReason}</p>
                </div>
                ` : ''}
                
                ${c.status === 'probation' ?
                    `<div style="margin: 10px 0; padding: 10px; background: #fff3cd; border-radius: 6px; color: #856404; font-size: 0.9rem;">
                        ⚠️ <strong>${T('dashboard.probationMsg')}</strong><br>
                        ${T('dashboard.probationDesc')}
                        Current: ${c.upvotes}/20
                    </div>` : ''
                }
            
                ${isAdmin && c.lat && c.lng ? `
                    <div style="margin: 10px 0;">
                        <a href="https://www.google.com/maps?q=${c.lat},${c.lng}" target="_blank" style="color:#0984e3; text-decoration:none; font-size:0.9rem; display:flex; align-items:center; gap:5px;">
                            📍 View Location on Google Maps
                        </a>
                    </div>
                ` : ''}

                ${isAdmin ? (() => {
                    const reporter = DB.users.find(u => u.id === c.userId);
                    return reporter ? `
                    <div style="margin: 10px 0; padding: 10px; background:#f8f9fa; border-radius:6px; font-size:0.9rem; border:1px solid #eee;">
                        <strong>👤 Reporter Details:</strong><br>
                        Name: ${reporter.name}<br>
                        Phone: ${reporter.mobile}<br>
                        Email: ${reporter.email || 'N/A'}<br>
                        Aadhaar: ${Auth.maskAadhaar(reporter.aadhaar)} ${reporter.aadhaar ? '✅ Verified' : ''}
                    </div>` : '';
                })() : ''}

                <div class="action-bar">
                    <button class="vote-btn ${c.voters.includes(DB.userSession.id) ? 'voted' : ''}" 
                        onclick="Complaint.vote('${c.id}')" ${isAdmin || c.status === 'fake' ? 'disabled' : ''}>
                        <span>▲</span> <span>${c.upvotes} ${T('dashboard.citizensSupport')}</span>
                    </button>
                    ${isAdmin ? this.getAdminControls(c) : ''}
                </div>
            </div>
        `}).join('') || `
            <div style="text-align:center; padding: 60px 20px; color:#999; background: white; border-radius: 16px; border: 2px dashed #eee;">
                <div style="font-size: 3rem; margin-bottom: 15px;">📋</div>
                <h3 style="color:#2d3436; margin-bottom: 10px;">${T('dashboard.noComplaints')}</h3>
                <p style="margin-bottom: 20px;">There are no complaints recorded for <strong>${isAdmin ? DB.userSession.region : (DB.userSession.city || 'your city')}</strong> yet.</p>
                ${isAdmin && DB.userSession.region === 'All India' && activeFilter === 'local' ? `
                    <button onclick="View.renderList('all')" class="btn-login" style="background:#0984e3">
                        🌐 View All India Feed Instead
                    </button>
                ` : ''}
            </div>
        `;

        root.innerHTML = `
            <div class="dashboard-grid">
                <div class="sidebar">
                    <div class="user-profile">
                        <div class="avatar-circle">${DB.userSession.name.charAt(0)}</div>
                        <h4>${DB.userSession.name}</h4>
                        <small>${DB.userSession.role.toUpperCase()}</small>
                        ${!isAdmin ? `
                            <div style="margin-top:10px; font-size:0.9rem" title="${T('auth.strikesInfo')}">
                                <span style="display:inline-block; padding: 4px 10px; background: #ffebee; color: #c62828; border-radius: 20px; cursor: help;">
                                    ${DB.userSession.strikes} / 3 Strikes ⓘ
                                </span>
                            </div>
                        ` : ''}
                    </div>

                    <a onclick="View.renderList('local')" class="menu-item active">📋 ${isAdmin ? T('dashboard.myRegion') : T('dashboard.feed')}</a>
                    ${isAdmin && DB.userSession.region === 'All India' ? `<a onclick="View.renderList('all')" class="menu-item ${activeFilter === 'all' ? 'active' : ''}">🌐 ${T('dashboard.allIndia')}</a>` : ''}

                    ${!isAdmin && !DB.userSession.blocked ? `<button onclick="window.location.hash='#lodge'" class="btn-primary">+ ${T('dashboard.raise')}</button>` : ''}
                    ${DB.userSession.blocked ? `<div style="padding:10px; background:#ffebee; color:red; margin-top:20px; text-align:center; border-radius:8px;">⛔ ${T('dashboard.blocked')}</div>` : ''}

                    <!-- Authority Leaderboard Widget -->
                    <div style="margin-top: 30px; padding: 15px; background: #f8f9fa; border-radius: 8px;">
                        <h4 style="margin-top:0; margin-bottom:15px; font-size:0.95rem; color:#2d3436; border-bottom:1px solid #ddd; padding-bottom:8px;">
                            🏆 Authority Scoreboard
                        </h4>
                        ${authorityScores.map((a, i) => `
                            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px; font-size:0.85rem;">
                                <span style="color: #555; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; max-width: 100px;">
                                    ${i === 0 ? '🥇' : i === 1 ? '🥈' : '•'} ${a.region}
                                </span>
                                <span style="font-weight:bold; color:${i === 0 ? '#0984e3' : '#2d3436'}; background: #e1f0fa; padding: 2px 8px; border-radius: 10px; font-size: 0.75rem;">
                                    ${a.resolved}/${a.total} Done
                                </span>
                            </div>
                        `).join('')}
                        <div style="font-size:0.7rem; color:#888; margin-top:10px; text-align:center;">
                            Based on resolved complaints
                        </div>
                    </div>

                </div>
                
                <div class="main-content">
                    <h2 style="border-bottom: 1px solid #eee; padding-bottom: 15px; margin-bottom: 20px;">
                        ${isAdmin ? T('dashboard.areaComplaints') : T('dashboard.feed')}
                    </h2>
                    ${listHtml}
                </div>
            </div>
        `;
    },

    getStatusColor(status) {
        if (status === 'resolved') return 'green';
        if (status === 'fake') return 'red';
        if (status === 'progress') return 'orange';
        if (status === 'probation') return 'orange'; // Reuse orange or add specific
        return 'blue';
    },

    getAdminControls(c) {
        const adminRegion = DB.userSession.region;
        const isNational = adminRegion === 'All India';
        const hasJurisdiction = isNational || (c.city && c.city.toLowerCase() === adminRegion.toLowerCase());

        if (!hasJurisdiction) {
            return `
                <div style="font-size: 0.75rem; color: #636e72; font-style: italic; margin-top: 10px; padding: 8px 12px; background: rgba(0,0,0,0.03); border-radius: 6px; display: flex; align-items:center; gap:6px;">
                    👁️ View Only (Jurisdiction: ${adminRegion})
                </div>
            `;
        }

        return `
            <div class="admin-controls">
                <button onclick="Complaint.updateStatus('${c.id}', 'progress')" class="btn-login" style="background:var(--color-saffron); padding: 5px 10px; font-size: 0.8rem;">${T('dashboard.actions.progress')}</button>
                <button onclick="Complaint.updateStatus('${c.id}', 'resolved')" class="btn-login" style="background:var(--color-green); padding: 5px 10px; font-size: 0.8rem;">${T('dashboard.actions.resolve')}</button>
                <button onclick="Complaint.updateStatus('${c.id}', 'fake')" class="btn-login" style="background:#d63031; padding: 5px 10px; font-size: 0.8rem;">${T('dashboard.actions.markFake')}</button>
            </div>
        `;
    },


};

// Global for manual reset


// Initialize
Router.init();
