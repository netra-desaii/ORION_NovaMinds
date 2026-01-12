const ALL_TRANSLATIONS = {
    en: {
        appName: "PCTS India",
        nav: {
            login: "Login",
            register: "Register",
            dashboard: "Dashboard",
            logout: "Logout",
            home: "Home"
        },
        hero: {
            title_prefix: "Empowering",
            title_highlight: "Citizens",
            title_suffix: "Transforming India",
            description: "A transparent, AI-powered platform for reporting civic issues. Join thousands of citizens in building a cleaner, safer, and smarter India together.",
            getStarted: "Get Started",
            login: "Login",
            stats: {
                issues: "Issues Reported",
                rate: "Verification Rate",
                response: "Avg Response"
            }
        },
        auth: {
            registerTitle: "Citizen Registration",
            fullName: "Full Name",
            aadhaar: "12-Digit Aadhaar Number",
            mobile: "Mobile Number",
            locationAuto: "Location (Auto-Detected)",
            fetchingLoc: "Fetching location...",
            locDetected: "✓ Location Detected",
            verifyRegister: "Verify & Register",
            alreadyAccount: "Already have an account? Login",
            welcomeBack: "Welcome Back",
            selectRole: "Please select your role to continue.",
            roles: {
                citizen: "Citizen",
                authority: "Authority"
            },
            officerId: "Officer ID",
            secureKey: "Secure Access Key",
            sendCode: "Send Verification Code",
            secureLogin: "Secure Login",
            citizenTip: "If you don't have an account, please Register first.",
            adminTip: "Admin ID: <strong>admin</strong> | Key: <strong>1234</strong>",
            citizenSideTitle: "Your Voice,<br>Our Action.",
            citizenSideText: "Join 10,000+ citizens participating in the mission for a cleaner, safer India.",
            authoritySideTitle: "Governance<br>At Speed.",
            authoritySideText: "Secure access for municipal authorities to manage and resolve civic grievances.",
            features: [
                "📸 Snap & Report Issues",
                "📡 Real-time Tracking",
                "🤖 AI-Powered Verification"
            ],
            alerts: {
                invalidAadhaar: "Invalid Aadhaar Number",
                userExists: "User already exists",
                regSuccess: "Registration Successful! Please Login.",
                invalidCreds: "Invalid Credentials. Try: admin / 1234",
                userNotFound: "User not found. Please Register first.",
                blocked: "Account Blocked due to multiple fake complaints.",
                otpSent: "OTP sent to",
                enterOtp: "Enter OTP:",
                invalidOtp: "Invalid OTP",
                loginSuccess: "Login Successful"
            },
            email: "Email Address",
            captcha: "Captcha Answer",
            strikesInfo: "Strikes are warnings for fake or irrelevant complaints. 3 strikes will result in a permanent account block."
        },
        complaint: {
            raiseTitle: "Raise New Complaint",
            category: "Category",
            photo: "Photo Evidence (Camera/Upload)",
            desc: "Description",
            descPlaceholder: "Describe the problem...",
            submit: "Submit Complaint",
            verifying: "Verifying...",
            blocked: "You are blocked from raising complaints.",
            duplicate: "Duplicate Image Detected!",
            fakeWarning: "AI Warning: This looks unrelated. Strike added.",
            fakeBlocked: "Account Blocked!",
            probationWarning: "Due to previous account strikes, this complaint requires 20 community votes to be processed.",
            success: "Complaint Submitted",
            categories: {
                roads: "Roads & Potholes",
                garbage: "Garbage / Sanitation",
                electricity: "Electricity / Street Lights",
                water: "Water Supply"
            }
        },
        dashboard: {
            profile: "Profile",
            strikes: "Strikes",
            blocked: "Account Blocked",
            feed: "Complaint Feed",
            raise: "Raise Complaint",
            myComplaints: "Complaints",
            areaComplaints: "Area Complaints (Priority View)",
            noComplaints: "No complaints found.",
            myRegion: "My Region",
            allIndia: "All India Feed",
            citizensSupport: "Citizens Support",
            probationMsg: "Community Validated Only",
            probationDesc: "This user has low trust score. Needs 20 votes.",
            status: {
                submitted: "Submitted",
                progress: "In Progress",
                resolved: "Resolved",
                fake: "Fake",
                probation: "Probation"
            },
            actions: {
                progress: "In Progress",
                resolve: "Resolve",
                markFake: "Mark Fake"
            }
        },
        chat: {
            title: "Validation Assistant",
            greeting: "👋 Hi! I can help you with app issues.",
            faq1: "How do I register?",
            faq2: "I cannot login?",
            faq3: "Complaint Status?",
            placeholder: "Ask something...",
            support: "Support",
            email: "Email"
        }
    },
    hi: {
        appName: "PCTS भारत",
        nav: {
            login: "लॉग इन",
            register: "पंजीकरण",
            dashboard: "डैशबोर्ड",
            logout: "लॉग आउट",
            home: "होम"
        },
        hero: {
            title_prefix: "नागरिकों को",
            title_highlight: "सशक्त बनाना",
            title_suffix: "भारत को बदलना",
            description: "नागरिक समस्याओं की रिपोर्टिंग के लिए एक पारदर्शी, एआई-संचालित मंच। स्वच्छ, सुरक्षित और स्मार्ट भारत बनाने में हजारों नागरिकों के साथ शामिल हों।",
            getStarted: "शुरू करें",
            login: "लॉग इन",
            stats: {
                issues: "रिपोर्ट किए गए मुद्दे",
                rate: "सत्यापन दर",
                response: "औसत प्रतिक्रिया"
            }
        },
        auth: {
            registerTitle: "नागरिक पंजीकरण",
            fullName: "पूरा नाम",
            aadhaar: "12-अंकीय आधार संख्या",
            mobile: "मोबाइल नंबर",
            locationAuto: "स्थान (स्वतः पता लगाया गया)",
            fetchingLoc: "स्थान लाया जा रहा है...",
            locDetected: "✓ स्थान का पता चला",
            verifyRegister: "सत्यापित करें और पंजीकरण करें",
            alreadyAccount: "पहले से खाता है? लॉग इन करें",
            welcomeBack: "वापस स्वागत है",
            selectRole: "जारी रखने के लिए कृपया अपनी भूमिका चुनें।",
            roles: {
                citizen: "नागरिक",
                authority: "प्राधिकरण"
            },
            officerId: "अधिकारी आईडी",
            secureKey: "सुरक्षित एक्सेस कुंजी",
            sendCode: "सत्यापन कोड भेजें",
            secureLogin: "सुरक्षित लॉगिन",
            citizenTip: "पंजीकरण/लॉगिन के लिए कोई भी मोबाइल नंबर दर्ज करें।",
            adminTip: "व्यवस्थापक आईडी: <strong>admin</strong> | कुंजी: <strong>1234</strong>",
            citizenSideTitle: "आपकी आवाज़,<br>हमारी कार्रवाई।",
            citizenSideText: "स्वच्छ, सुरक्षित भारत के मिशन में भाग लेने वाले 10,000+ नागरिकों के साथ शामिल हों।",
            authoritySideTitle: "शासन<br>गति पर।",
            authoritySideText: "नागरिक शिकायतों के प्रबंधन और समाधान के लिए नगरपालिका अधिकारियों के लिए सुरक्षित पहुंच।",
            features: [
                "📸 फोटो खींचें और रिपोर्ट करें",
                "📡 रीयल-टाइम ट्रैकिंग",
                "🤖 एआई-संचालित सत्यापन"
            ],
            alerts: {
                invalidAadhaar: "अमान्य आधार संख्या",
                userExists: "उपयोगकर्ता पहले से मौजूद है",
                regSuccess: "पंजीकरण सफल! कृपया लॉग इन करें।",
                invalidCreds: "अमान्य क्रेडेंशियल्स. प्रयास करें: admin / 1234",
                userNotFound: "उपयोगकर्ता नहीं मिला। कृपया पहले पंजीकरण करें।",
                blocked: "कई फर्जी शिकायतों के कारण खाता अवरुद्ध है।",
                otpSent: "ओटीपी भेजा गया",
                enterOtp: "ओटीपी दर्ज करें:",
                invalidOtp: "अमान्य ओटीपी",
                loginSuccess: "लॉगिन सफल"
            },
            email: "ईमेल पता",
            captcha: "कैप्चा उत्तर",
            strikesInfo: "फर्जी या अप्रासंगिक शिकायतों के लिए स्ट्राइक चेतावनी हैं। 3 स्ट्राइक के परिणामस्वरूप स्थायी रूप से खाता ब्लॉक कर दिया जाएगा।"
        },
        complaint: {
            raiseTitle: "नई शिकायत दर्ज करें",
            category: "श्रेणी",
            photo: "फोटो प्रमाण (कैमरा/अपलोड)",
            desc: "विवरण",
            descPlaceholder: "समस्या का वर्णन करें...",
            submit: "शिकायत दर्ज करें",
            verifying: "सत्यापन हो रहा है...",
            blocked: "आपको शिकायत दर्ज करने से रोक दिया गया है।",
            duplicate: "डुप्लिकेट छवि का पता चला!",
            fakeWarning: "एआई चेतावनी: यह असंबंधित लग रहा है। एक स्ट्राइक जोड़ी गई।",
            fakeBlocked: "खाता अवरुद्ध!",
            probationWarning: "पिछले खाते के स्ट्राइक के कारण, इस शिकायत को संसाधित करने के लिए 20 सामुदायिक वोटों की आवश्यकता है।",
            success: "शिकायत दर्ज की गई",
            categories: {
                roads: "सड़कें और गड्ढे",
                garbage: "कचरा / स्वच्छता",
                electricity: "बिजली / स्ट्रीट लाइट",
                water: "जल आपूर्ति"
            }
        },
        dashboard: {
            profile: "प्रोफ़ाइल",
            strikes: "स्ट्राइक",
            blocked: "खाता अवरुद्ध",
            feed: "शिकायत फ़ीड",
            raise: "शिकायत दर्ज करें",
            myComplaints: "शिकायतें",
            areaComplaints: "क्षेत्र की शिकायतें (प्राथमिकता दृश्य)",
            noComplaints: "कोई शिकायत नहीं मिली।",
            myRegion: "मेरा क्षेत्र",
            allIndia: "अखिल भारतीय फीड",
            citizensSupport: "नागरिक समर्थन",
            probationMsg: "केवल समुदाय द्वारा मान्य",
            probationDesc: "इस उपयोगकर्ता का विश्वास स्कोर कम है। 20 वोटों की आवश्यकता है।",
            status: {
                submitted: "जमा किया गया",
                progress: "प्रगति पर",
                resolved: "हल किया गया",
                fake: "फर्जी",
                probation: "परिवीक्षा"
            },
            actions: {
                progress: "प्रगति पर",
                resolve: "हल करें",
                markFake: "फर्जी चिह्नित करें"
            }
        },
        chat: {
            title: "सत्यापन सहायक",
            greeting: "👋 नमस्ते! मैं ऐप संबंधी समस्याओं में आपकी मदद कर सकता हूं।",
            faq1: "मैं पंजीकरण कैसे करूँ?",
            faq2: "मैं लॉगिन नहीं कर पा रहा हूँ?",
            faq3: "शिकायत की स्थिति?",
            placeholder: "कुछ पूछें...",
            support: "सहायता",
            email: "ईमेल"
        }
    },
    ta: {
        appName: "PCTS இந்தியா",
        nav: {
            login: "உள்நுழைய",
            register: "பதிவு",
            dashboard: "டாஷ்போர்டு",
            logout: "வெளியேறு",
            home: "முகப்பு"
        },
        hero: {
            title_prefix: "குடிமக்களை",
            title_highlight: "வலுப்படுத்துதல்",
            title_suffix: "இந்தியாவை மாற்றுதல்",
            description: "பொதுப் பிரச்சினைகளைப் புகாரளிக்க ஒரு வெளிப்படையான, AI-ஆதரவு தளம்.",
            getStarted: "தொடங்குங்கள்",
            login: "உள்நுழைய",
            stats: {
                issues: "புகாரளிக்கப்பட்ட பிரச்சினைகள்",
                rate: "சரிபார்ப்பு விகிதம்",
                response: "சராசரி பதில்"
            }
        },
        auth: {
            registerTitle: "குடிமக்கள் பதிவு",
            fullName: "முழு பெயர்",
            aadhaar: "12-இலக்க ஆதார் எண்",
            mobile: "மொபைல் எண்",
            locationAuto: "இடம் (தானாக கண்டறியப்பட்டது)",
            fetchingLoc: "இடத்தைப் பெறுகிறது...",
            locDetected: "✓ இடம் கண்டறியப்பட்டது",
            verifyRegister: "சரிபார்த்து பதிவு செய்யவும்",
            alreadyAccount: "ஏற்கனவே கணக்கு உள்ளதா? உள்நுழையவும்",
            welcomeBack: "மீண்டும் வருக",
            selectRole: "தொடர உங்கள் பங்கைத் தேர்ந்தெடுக்கவும்.",
            roles: {
                citizen: "குடிமகன்",
                authority: "அதிகாரி"
            },
            officerId: "அதிகாரி ஐடி",
            secureKey: "பாதுகாப்பான அணுகல் சாவி",
            sendCode: "சரிபார்ப்பு குறியீட்டை அனுப்பவும்",
            secureLogin: "பாதுகாப்பான உள்நுழைவு",
            citizenTip: "பதிவு செய்ய/உள்நுழைய எந்த மொபைல் எண்ணையும் உள்ளிடவும்.",
            adminTip: "நிர்வாகி ஐடி: <strong>admin</strong> | சாவி: <strong>1234</strong>",
            citizenSideTitle: "உங்கள் குரல்,<br>எங்கள் செயல்.",
            citizenSideText: "தூய்மையான, பாதுகாப்பான இந்தியாவின் பணிகளில் 10,000+ குடிமக்களுடன் இணையுங்கள்.",
            authoritySideTitle: "நிர்வாகம்<br>விரைவாக.",
            authoritySideText: "குறைகளைத் தீர்க்க நகராட்சி அதிகாரிகளுக்கான பாதுகாப்பான அணுகல்.",
            features: [
                "📸 படம் எடுத்து புகாரளிக்கவும்",
                "📡 நிகழ்நேர கண்காணிப்பு",
                "🤖 AI-ஆதரவு சரிபார்ப்பு"
            ],
            alerts: {
                invalidAadhaar: "தவறான ஆதார் எண்",
                userExists: "பயனர் ஏற்கனவே உள்ளார்",
                regSuccess: "பதிவு வெற்றிகரமாக முடிந்தது! உள்நுழையவும்.",
                invalidCreds: "தவறான சான்றுகள். முயற்சிக்கவும்: admin / 1234",
                userNotFound: "பயனர் காணப்படவில்லை. முதலில் பதிவு செய்யவும்.",
                blocked: "பல போலி புகார்களால் கணக்கு முடக்கப்பட்டது.",
                otpSent: "OTP அனுப்பப்பட்டது",
                enterOtp: "OTP ஐ உள்ளிடவும்:",
                invalidOtp: "தவறான OTP",
                loginSuccess: "உள்நுழைவு வெற்றியடைந்தது"
            },
            email: "மின்னஞ்சல் முகவரி",
            captcha: "கேப்ட்சா பதில்",
            strikesInfo: "போலி புகார்களுக்கான எச்சரிக்கைகள். 3 முறை எச்சரிக்கை கிடைத்தால் கணக்கு முடக்கப்படும்."
        },
        complaint: {
            raiseTitle: "புதிய புகாரைப் பதிவு செய்யவும்",
            category: "வகை",
            photo: "புகைப்பட ஆதாரம்",
            desc: "விளக்கம்",
            descPlaceholder: "பிரச்சினையை விவரிக்கவும்...",
            submit: "புகாரைச் சமர்ப்பிக்கவும்",
            verifying: "சரிபார்க்கிறது...",
            blocked: "புகார் செய்வதிலிருந்து நீங்கள் தடுக்கப்பட்டுள்ளீர்கள்.",
            duplicate: "நகல் படம் கண்டறியப்பட்டது!",
            fakeWarning: "AI எச்சரிக்கை: இது தொடர்பற்றதாகத் தெரிகிறது.",
            fakeBlocked: "கணக்கு முடக்கப்பட்டது!",
            probationWarning: "முந்தைய நடவடிக்கைகளால், இதற்கு 20 வாக்குகள் தேவை.",
            success: "புகார் சமர்ப்பிக்கப்பட்டது",
            categories: {
                roads: "சாலைகள் & பள்ளங்கள்",
                garbage: "குப்பை / சுகாதாரம்",
                electricity: "மின்சாரம் / தெரு விளக்குகள்",
                water: "நீர் வழங்கல்"
            }
        },
        dashboard: {
            profile: "சுயவிவரம்",
            strikes: "ஸ்ட்ரைக்ஸ்",
            blocked: "கணக்கு முடக்கப்பட்டது",
            feed: "புகார் பட்டியல்",
            raise: "புகாரைப் பதிவு செய்",
            myComplaints: "எனது புகார்கள்",
            areaComplaints: "பகுதி புகார்கள்",
            noComplaints: "புகார்கள் எதுவும் இல்லை.",
            citizensSupport: "குடிமக்கள் ஆதரவு",
            probationMsg: "சமூக சரிபார்ப்பு மட்டும்",
            probationDesc: "நம்பகத்தன்மை குறைவு. 20 வாக்குகள் தேவை.",
            status: {
                submitted: "சமர்ப்பிக்கப்பட்டது",
                progress: "செயல்பாட்டில் உள்ளது",
                resolved: "தீர்க்கப்பட்டது",
                fake: "போலி",
                probation: "நன்னடத்தை"
            },
            actions: {
                progress: "செயல்பாட்டில்",
                resolve: "தீர்க்கப்பட்டது",
                markFake: "போலி என குறிக்கவும்"
            }
        },
        chat: {
            title: "சரிபார்ப்பு உதவியாளர்",
            greeting: "👋 வணக்கம்! ஆப்ஸ் தொடர்பான சிக்கல்களில் நான் உங்களுக்கு உதவ முடியும்.",
            faq1: "நான் எப்படி பதிவு செய்வது?",
            faq2: "என்னால் உள்நுழைய முடியவில்லை?",
            faq3: "புகார் நிலை?",
            placeholder: "ஏதாவது கேளுங்கள்...",
            support: "ஆதரவு",
            email: "மின்னஞ்சல்"
        }
    },
    mr: {
        appName: "PCTS महाराष्ट्र",
        nav: { login: "लॉग इन", register: "नोंदणी", dashboard: "डॅशबोर्ड", logout: "बाहेर पडा", home: "होम" },
        hero: { title_prefix: "नागरिकांना", title_highlight: "सक्षम करणे", title_suffix: "भारत बदलणे", description: "नागरी समस्या मांडण्यासाठी एक पारदर्शक, एआय-आधारित प्लॅटफॉर्म.", getStarted: "सुरू करा", login: "लॉग इन", stats: { issues: "तक्रारी", rate: "पडताळणी दर", response: "सरासरी प्रतिसाद" } },
        auth: { registerTitle: "नागरिक नोंदणी", fullName: "पूर्ण नाव", aadhaar: "आधार क्रमांक", mobile: "मोबाईल नंबर", locationAuto: "स्थान (ऑटो)", fetchingLoc: "स्थान मिळवत आहे...", locDetected: "✓ स्थान सापडले", verifyRegister: "पडताळणी करा आणि नोंदणी करा", alreadyAccount: "खाते आहे? लॉग इन करा", welcomeBack: "पुन्हा स्वागत", selectRole: "कृपया आपली भूमिका निवडा.", roles: { citizen: "नागरिक", authority: "अधिकारी" }, officerId: "अधिकारी आयडी", secureKey: "पासवर्ड", sendCode: "कोड पाठवा", secureLogin: "सुरक्षित लॉगिन", citizenTip: "लॉगिन करण्यासाठी कोणताही मोबाईल नंबर टाका.", adminTip: "Admin ID: admin | Key: 1234", citizenSideTitle: "तुमचा आवाज,<br>आमची कृती.", citizenSideText: "स्वच्छ, सुरक्षित भारतासाठी सामील व्हा.", authoritySideTitle: "प्रशासन<br>गतीने.", authoritySideText: "तक्रार निवारणासाठी सुरक्षित ऍक्सेस.", features: ["📸 फोटो काढा आणि रिपोर्ट करा", "📡 रिअल-टाइम ट्रॅकिंग", "🤖 एआय पडताळणी"], alerts: { invalidAadhaar: "अवैध आधार क्रमांक", userExists: "वापरकर्ता आधीच अस्तित्वात आहे", regSuccess: "नोंदणी यशस्वी! कृपया लॉग इन करा.", invalidCreds: "चुकीची माहिती.admin / 1234", userNotFound: "वापरकर्ता सापडला नाही.", blocked: "खाते ब्लॉक केले आहे.", otpSent: "OTP पाठवला", enterOtp: "OTP टाका:", invalidOtp: "चुकीचा OTP", loginSuccess: "लॉगिन यशस्वी" }, email: "ईमेल पत्ता", captcha: "कॅप्चा उत्तर", strikesInfo: "बोगस तक्रारींसाठी ही ताकीद आहे. ३ ताकीद मिळाल्यास खाते कायमचे बंद केले जाईल." },
        complaint: { raiseTitle: "नवीन तक्रार करा", category: "श्रेणी", photo: "फोटो पुरावा", desc: "वर्णन", descPlaceholder: "समस्या सांगा...", submit: "तक्रार जमा करा", verifying: "तपासत आहे...", blocked: "तुम्ही ब्लॉक आहात.", duplicate: "डुप्लिकेट फोटो!", fakeWarning: "AI चेतावणी: हे असंबद्ध आहे.", fakeBlocked: "खाते ब्लॉक!", probationWarning: "यासाठी 20 मतांची गरज आहे.", success: "तक्रार जमा केली", categories: { roads: "रस्ते आणि खड्डे", garbage: "कचरा", electricity: "वीज", water: "पाणी" } },
        dashboard: {
            profile: "प्रोफाइल", strikes: "स्ट्राइक", blocked: "ब्लॉक", feed: "फीड", raise: "तक्रार करा", myComplaints: "माझ्या तक्रारी", areaComplaints: "क्षेत्र तक्रारी", noComplaints: "तक्रारी नाहीत.", citizensSupport: "नागरिक समर्थन", probationMsg: "कम्युनिटी व्हॅलिडेशन", probationDesc: "कमी ट्रस्ट स्कोर. 20 मते आवश्यक.",
            status: { submitted: "जमा केले", progress: "प्रगतीपथावर", resolved: "सोडवले", fake: "खोटे", probation: "प्रोबेशन" }, actions: { progress: "प्रगतीवर करा", resolve: "सोडवा", markFake: "खोटे मार्क करा" }
        },
        chat: {
            title: "पडताळणी मदतनीस",
            greeting: "👋 नमस्कार! मी तुम्हाला अ‍ॅप समस्यांमध्ये मदत करू शकतो.",
            faq1: "नोंदणी कशी करावी?",
            faq2: "मी लॉग इन करू शकत नाही?",
            faq3: "तक्रार स्थिती?",
            placeholder: "काहीतरी विचारा...",
            support: "मदत",
            email: "ईमेल"
        }
    },
    gu: {
        appName: "PCTS ગુજરાત",
        nav: { login: "લોગ ઇન", register: "નોંધણી", dashboard: "ડેશબોર્ડ", logout: "લોગ આઉટ", home: "હોમ" },
        hero: { title_prefix: "નાગરિકોને", title_highlight: "સશક્તિકરણ", title_suffix: "ભારત", description: "નાગરિક સમસ્યાઓ માટે પારદર્શક platform.", getStarted: "શરૂ કરો", login: "લોગ ઇન", stats: { issues: "ફરિયાદો", rate: "ચકાસણી દર", response: "પ્રતિસાદ" } },
        auth: { registerTitle: "નાગરિક નોંધણી", fullName: "પૂરું નામ", aadhaar: "આધાર નંબર", mobile: "મોબાઇલ નંબર", locationAuto: "સ્થાન", fetchingLoc: "શોધી રહ્યું છે...", locDetected: "✓ સ્થાન મળ્યું", verifyRegister: "નોંધણી કરો", alreadyAccount: "ખાતું છે? લોગ ઇન", welcomeBack: "સ્વાગત છે", selectRole: "રોલ પસંદ કરો.", roles: { citizen: "નાગરિક", authority: "અધિકારી" }, officerId: "ઓફિસર ID", secureKey: "કી", sendCode: "કોડ મોકલો", secureLogin: "સુરક્ષિત લોગિન", citizenTip: "કોઈપણ નંબર દાખલ કરો.", adminTip: "Admin: admin | Key: 1234", citizenSideTitle: "તમારો અવાજ,<br>અમારું કાર્ય.", citizenSideText: "સ્વચ્છ ભારત મિશન.", authoritySideTitle: "પ્રશાસન<br>ઝડપી.", authoritySideText: "ફરિયાદ નિવારણ.", features: ["📸 ફોટો પાડો", "📡 ટ્રેકિંગ", "🤖 AI ચકાસણી"], alerts: { invalidAadhaar: "અમાન્ય આધાર", userExists: "વપરાશકર્તા છે", regSuccess: "સફળ! લોગ ઇન કરો.", invalidCreds: "ખોટું. admin / 1234", userNotFound: "વપરાશકર્તા નથી.", blocked: "બ્લોક છે.", otpSent: "OTP મોકલ્યો", enterOtp: "OTP લખો:", invalidOtp: "ખોટો OTP", loginSuccess: "સફળ" }, email: "ઈમેઈલ સરનામું", captcha: "કેપ્ચા ઉત્તર", strikesInfo: "નકલી ફરિયાદો માટે આ ચેતવણી છે. 3 સ્ટ્રાઈક પછી ખાતું કાયમ માટે બંધ થઈ જશે." },
        complaint: { raiseTitle: "નવી ફરિયાદ", category: "શ્રેણી", photo: "ફોટો", desc: "વર્ણન", descPlaceholder: "સમસ્યા...", submit: "જમા કરો", verifying: "ચકાસે છે...", blocked: "બ્લોક થયા છો.", duplicate: "નકલ ફોટો!", fakeWarning: "AI ચેતવણી.", fakeBlocked: "બ્લોક!", probationWarning: "20 મતો જોઈએ.", success: "જમા થઈ ગયું", categories: { roads: "રસ્તા", garbage: "કચરો", electricity: "વીજળી", water: "પાણી" } },
        dashboard: {
            profile: "પ્રોફાઇલ", strikes: "સ્ટ્રાઇક", blocked: "બ્લોક", feed: "ફીડ", raise: "ਫરિયાદ કરો", myComplaints: "મારી ફરિયાદો", areaComplaints: "વિસ્તાર ફરિયાદો", noComplaints: "કોઈ ફરિયાદ નથી.", citizensSupport: "સમર્થન", probationMsg: "માન્યતા જરૂરી", probationDesc: "20 મતો જરૂરી.",
            status: { submitted: "જમા", progress: "ચાલુ", resolved: "ઉકેલાયેલ", fake: "ખોટું", probation: "પ્રોબેશન" }, actions: { progress: "ચાલુ કરો", resolve: "ઉકેલો", markFake: "ફેક" }
        },
        chat: {
            title: "ચકાસણી મદદનીશ",
            greeting: "👋 નમસ્તે! હું તમને એપ્લિકેશન સમસ્યાઓમાં મદદ કરી શકું છું.",
            faq1: "ನೋಂಧಣಿ કેવી રીતે કરવી?",
            faq2: "હું લોગિન કરી શકતો નથી?",
            faq3: "ફરિયાદ સ્થિતિ?",
            placeholder: "કંઈક પૂછો...",
            support: "સપોર્ટ",
            email: "ઈમેલ"
        }
    },
    bn: {
        appName: "PCTS বাংলা",
        nav: { login: "লগইন", register: "নিবন্ধন", dashboard: "ড্যাশবোর্ড", logout: "লগআউট", home: "হোম" },
        hero: { title_prefix: "নাগরিকদের", title_highlight: "ক্ষমতায়ন", title_suffix: "ভারত রূপান্তর", description: "নাগরিক সমস্যা রিপোর্টিং অ্যাপ।", getStarted: "শুরু করুন", login: "লগইন", stats: { issues: "অভিযোগ", rate: "যাচাই হার", response: "সাড়া" } },
        auth: { registerTitle: "নাগরিক নিবন্ধন", fullName: "পুরো নাম", aadhaar: "আধার নম্বর", mobile: "মোবাইল নম্বর", locationAuto: "অবস্থান", fetchingLoc: "খুঁজছে...", locDetected: "✓ পাওয়া গেছে", verifyRegister: "নিবন্ধন করুন", alreadyAccount: "অ্যাকাউন্ট আছে?", welcomeBack: "স্বাগতম", selectRole: "ভূমিকা বাছুন", roles: { citizen: "নাগরিক", authority: "কর্তৃপক্ষ" }, officerId: "অফিসার আইডি", secureKey: "কী", sendCode: "কোড পাঠান", secureLogin: "লগইন", citizenTip: "যেকোনো নম্বর দিন।", adminTip: "Admin: admin | Key: 1234", citizenSideTitle: "আপনার কণ্ঠ,<br>আমাদের কাজ।", citizenSideText: "স্বচ্ছ ভারতের জন্য।", authoritySideTitle: "প্রশাসন<br>দ্রুত।", authoritySideText: "অভিযোগ সমাধান।", features: ["📸 ছবি তুলুন", "📡 ট্রাস্কিং", "🤖 AI যাচাই"], alerts: { invalidAadhaar: "ভুল আধার", userExists: "আছে", regSuccess: "সফল!", invalidCreds: "ভুল।", userNotFound: "নেই।", blocked: "ব্লক করা হয়েছে।", otpSent: "OTP গেছে", enterOtp: "OTP দিন:", invalidOtp: "ভুল OTP", loginSuccess: "সফল" }, email: "ইমেল ঠিকানা", captcha: "ক্যাপচা উত্তর", strikesInfo: "ভুয়ো অভিযোগের জন্য এই সতর্কতা। ৩টি স্ট্রাইক হলে অ্যাকাউন্ট স্থায়ীভাবে ব্লক করা হবে।" },
        complaint: { raiseTitle: "অভিযোগ করুন", category: "বিভাগ", photo: "ছবি", desc: "বিবরণ", descPlaceholder: "লিখুন...", submit: "জমা দিন", verifying: "যাচাই হচ্ছে...", blocked: "ব্লক।", duplicate: "ডুপ্লিকেট!", fakeWarning: "AI সতর্কবার্তা।", fakeBlocked: "ব্লক!", probationWarning: "২০ ভোট প্রয়োজন।", success: "জমা হয়েছে", categories: { roads: "রাস্তা", garbage: "আবর্জনা", electricity: "বিদ্যুৎ", water: "জল" } },
        dashboard: {
            profile: "প্রোফাইল", strikes: "স্ট্রাইক", blocked: "ব্লক", feed: "ফিড", raise: "অভিযোগ করুন", myComplaints: "আমার অভিযোগ", areaComplaints: "এলাকার অভিযোগ", noComplaints: "নেই।", citizensSupport: "সমর্থন", probationMsg: "যাচাই প্রয়োজন", probationDesc: "২০ ভোট দরকার।",
            status: { submitted: "জমা", progress: "চলছে", resolved: "সমাধান", fake: "ভুয়ো", probation: "প্রবেশন" }, actions: { progress: "শুরু করুন", resolve: "সমাধান", markFake: "ভুয়ো" }
        },
        chat: {
            title: "যাচাই সহকারী",
            greeting: "👋 নমস্কার! আমি আপনাকে অ্যাপের সমস্যাগুলিতে সহায়তা করতে পারি।",
            faq1: "কিভাবে নিবন্ধন করব?",
            faq2: "লগইন করতে পারছি না?",
            faq3: "অভিযোগের স্থিতি?",
            placeholder: "কিছু জিজ্ঞাসা করুন...",
            support: "সহায়তা",
            email: "ইমেল"
        }
    },
    te: {
        appName: "PCTS తెలుగు",
        nav: { login: "లాగిన్", register: "రిజిస్టర్", dashboard: "డ్యాష్‌బోర్డ్", logout: "లాగౌట్", home: "హోమ్" },
        hero: { title_prefix: "పౌరులకు", title_highlight: "సాధికారత", title_suffix: "భారత్ మార్పు", description: "పౌర సమస్యల పరిష్కార వేదిక.", getStarted: "ప్రారంభించండి", login: "లాగిన్", stats: { issues: "ఫిర్యాదులు", rate: "ధృవీకరణ", response: "స్పందన" } },
        auth: { registerTitle: "రిజిస్ట్రేషన్", fullName: "పూర్తి పేరు", aadhaar: "ఆధార్ సంఖ్య", mobile: "మొబైల్", locationAuto: "నగర", fetchingLoc: "చూస్తోంది...", locDetected: "✓ దొరికింది", verifyRegister: "రిజిస్టర్", alreadyAccount: "ఖాతా ఉందా?", welcomeBack: "స్వాగతం", selectRole: "పాత్ర ఎంచుకోండి", roles: { citizen: "పౌరుడు", authority: "అధికారి" }, officerId: "ఐడి", secureKey: "కీ", sendCode: "కోడ్ పంపు", secureLogin: "లాగిన్", citizenTip: "ఏదైనా నంబర్ ఇవ్వండి.", adminTip: "Admin: admin | 1234", citizenSideTitle: "మీ గొంతు,<br>మా పని.", citizenSideText: "స్వచ్ఛ భారత్.", authoritySideTitle: "పాలన<br>వేగంగా.", authoritySideText: "ఫిర్యాదుల పరిష్కారం.", features: ["📸 ఫోటో తీయండి", "📡 ట్రాకింగ్", "🤖 AI క్లారిటీ"], alerts: { invalidAadhaar: "చెల్లని ఆధార్", userExists: "ఉన్నారు", regSuccess: "విజయం!", invalidCreds: "తప్పు.", userNotFound: "లేరు.", blocked: "బ్లాక్ చేయబడింది.", otpSent: "OTP పంపబడింది", enterOtp: "OTP:", invalidOtp: "తప్పు OTP", loginSuccess: "విజయం" }, email: "ఈమెయిల్ చిరునామా", captcha: "క్యాప్చా సమాధానం", strikesInfo: "నకిలీ ఫిర్యాదుల కోసం ఈ హెచ్చరికలు. 3 స్ట్రైక్స్ వస్తే ఖాతా శాశ్వతంగా బ్లాక్ చేయబడుతుంది." },
        complaint: { raiseTitle: "ఫిర్యాదు చేయండి", category: "వర్గం", photo: "ఫోటో", desc: "వి వివరణ", descPlaceholder: "రాయండి...", submit: "సమర్పించు", verifying: "చూస్తోంది...", blocked: "బ్లాక్.", duplicate: "నకలు!", fakeWarning: "AI హెచ్చరిక.", fakeBlocked: "బ్లాక్!", probationWarning: "20 ఓట్లు కావాలి.", success: "సమర్పించబడింది", categories: { roads: "రోడ్లు", garbage: "చెత్త", electricity: "కరెంట్", water: "నీరు" } },
        dashboard: {
            profile: "ప్రొఫైల్", strikes: "స్ట్రైక్స్", blocked: "బ్లాక్", feed: "ఫీలడ్", raise: "ఫిర్యాదు చేయి", myComplaints: "నావి", areaComplaints: "ఏరియా", noComplaints: "లేవు.", citizensSupport: "మద్దతు", probationMsg: "ధృవీకరణ", probationDesc: "20 ఓట్లు అవసరం.",
            status: { submitted: "సమర్పించారు", progress: "జరుగుతోంది", resolved: "పరిష్కరించారు", fake: "నకిలీ", probation: "పరిశీలన" }, actions: { progress: "రన్", resolve: "ఫిక్స్", markFake: "ఫేక్" }
        },
        chat: {
            title: "ధృవీకరణ సహాయకుడు",
            greeting: "👋 నమస్కారం! యాప్ సమస్యలలో నేను మీకు సహాయం చేయగలను.",
            faq1: "రిజిస్టర్ ఎలా చేయాలి?",
            faq2: "లాగిన్ అవ్వలేకపోతున్నారా?",
            faq3: "ఫిర్యాదు స్థితి?",
            placeholder: "ఏదైనా అడగండి...",
            support: "మద్దతు",
            email: "ఈమెయిల్"
        }
    },
    pa: {
        appName: "PCTS ਪੰਜਾਬੀ",
        nav: { login: "ਲੌਗਇਨ", register: "ਰਜਿਸਟਰ", dashboard: "ਡੈਸ਼ਬੋਰਡ", logout: "ਬਾਹਰ", home: "ਹੋਮ" },
        hero: { title_prefix: "ਨਾਗਰਿਕਾਂ ਨੂੰ", title_highlight: "ਸ਼ਕਤੀ", title_suffix: "ਭਾਰਤ", description: "ਸਿਵਿਕ ਸਮੱਸਿਆਵਾਂ ਲਈ ਪਲੇਟਫਾਰਮ.", getStarted: "ਸ਼ੁਰੂ ਕਰੋ", login: "ਲੌਗਇਨ", stats: { issues: "ਸ਼ਿਕਾਇਤਾਂ", rate: "ਦਰ", response: "ਜਵਾਬ" } },
        auth: { registerTitle: "ਰਜਿਸਟਰੇਸ਼ਨ", fullName: "ਨਾਮ", aadhaar: "ਅਧਾਰ", mobile: "ਮੋਬਾਈਲ", locationAuto: "ਸਥਾਨ", fetchingLoc: "ਲੱਭ ਰਿਹਾ...", locDetected: "✓ ਮਿਲਿਆ", verifyRegister: "ਰਜਿਸਟਰ", alreadyAccount: "ਖਾਤਾ ਹੈ?", welcomeBack: "ਜੀ ਆਇਆਂ ਨੂੰ", selectRole: "ਰੋਲ ਚੁਣੋ", roles: { citizen: "ਨਾਗਰਿਕ", authority: "ਅਧਿਕਾਰੀ" }, officerId: "ID", secureKey: "Key", sendCode: "ਕੋਡ", secureLogin: "ਲੌਗਇਨ", citizenTip: "ਨੰਬਰ ਭਰੋ", adminTip: "admin / 1234", citizenSideTitle: "ਤੁਹਾਡੀ ਆਵਾਜ਼", citizenSideText: "ਸਾਫ਼ ਭਾਰਤ", authoritySideTitle: "ਪ੍ਰਸ਼ਾਸਨ", authoritySideText: "ਹੱਲ", features: ["📸 ਫੋਟੋ", "📡 ਟਰੈਕਿੰਗ", "🤖 AI"], alerts: { invalidAadhaar: "ਗਲਤ", userExists: "ਹੈ", regSuccess: "ਸਫਲ", invalidCreds: "ਗਲਤ", userNotFound: "ਨਹੀਂ ਲੱਭਿਆ", blocked: "ਬਲੌਕ", otpSent: "ਭੇਜਿਆ", enterOtp: "ਭਰੋ:", invalidOtp: "ਗਲਤ", loginSuccess: "ਸਫਲ" }, email: "ਈਮੇਲ ਪਤਾ", captcha: "ਕੈਪਚਾ ਜਵਾਬ", strikesInfo: "ਫਰਜ਼ੀ ਸ਼ਿਕਾਇਤਾਂ ਲਈ ਇਹ ਚੇਤਾਵਨੀਆਂ ਹਨ। 3 ਸਟ੍ਰਾਈਕ ਹੋਣ 'ਤੇ ਖਾਤਾ ਪੱਕੇ ਤੌਰ 'ਤੇ ਬਲੌਕ ਕਰ ਦਿੱਤਾ ਜਾਵੇਗਾ।" },
        complaint: { raiseTitle: "ਸ਼ਿਕਾਇਤ ਕਰੋ", category: "ਸ਼੍ਰੇਣੀ", photo: "ਫੋਟो", desc: "ਵੇਰਵਾ", descPlaceholder: "ਲਿਖੋ...", submit: "ਭੇਜੋ", verifying: "ਜਾਂਚ...", blocked: "ਬਲੌਕ", duplicate: "ਨਕਲੀ", fakeWarning: "AI ਚੇਤਾਵਨੀ", fakeBlocked: "ਬਲੌਕ!", probationWarning: "20 ਵੋਟਾਂ", success: "ਹੋ ਗਿਆ", categories: { roads: "ਸੜਕਾਂ", garbage: "ਕੂੜਾ", electricity: "ਬਿਜਲੀ", water: "ਪਾਣੀ" } },
        dashboard: {
            profile: "ਪ੍ਰੋਫਾਈਲ", strikes: "ਸਟਰਾਈਕ", blocked: "ਬਲੌਕ", feed: "ਫੀਡ", raise: "ਸ਼ਿਕਾਇਤ", myComplaints: "ਮੇਰੀਆਂ", areaComplaints: "ਏਰੀਆ", noComplaints: "ਕੋਈ ਨਹੀਂ", citizensSupport: "ਸਮਰਥਨ", probationMsg: "ਜਾਂਚ", probationDesc: "20 ਵੋਟਾਂ ਚਾਹੀਦੀਆਂ",
            status: { submitted: "ਜਮ੍ਹਾ", progress: "ਜਾਰੀ", resolved: "ਹੱਲ", fake: "ਨਕਲੀ", probation: "ਪ੍ਰੋਬੇਸ਼ਨ" }, actions: { progress: "ਸ਼ੁਰੂ", resolve: "ਹੱਲ", markFake: "ਨਕਲੀ" }
        },
        chat: {
            title: "ਪੁਸ਼ਟੀ ਕਰਨ ਵਾਲਾ ਸਹਾਇਕ",
            greeting: "👋 ਸਤਿ ਸ੍ਰੀ ਅਕਾਲ! ਮੈਂ ਐਪ ਦੀਆਂ ਸਮੱਸਿਆਵਾਂ ਵਿੱਚ ਤੁਹਾਡੀ ਮਦਦ ਕਰ ਸਕਦਾ ਹਾਂ।",
            faq1: "ਰਜਿਸਟਰ ਕਿਵੇਂ ਕਰੀਏ?",
            faq2: "ਲੌਗਇਨ ਨਹੀਂ ਕਰ ਸਕਦੇ?",
            faq3: "ਸ਼ਿਕਾਇਤ ਦੀ ਸਥਿਤੀ?",
            placeholder: "ਕੁਝ ਪੁੱਛੋ...",
            support: "ਸਹਾਇਤਾ",
            email: "ਈਮੇਲ"
        }
    },
    kn: {
        appName: "PCTS ಕನ್ನಡ",
        nav: { login: "ಲಾಗಿನ್", register: "ನೋಂದಣಿ", dashboard: "ಡ್ಯಾಶ್‌ಬೋರ್ಡ್", logout: "ಹೊರಗೆ", home: "ಮುಖಪುಟ" },
        hero: { title_prefix: "ನಾಗರೀಕರಿಗೆ", title_highlight: "ಸಬಲೀಕರಣ", title_suffix: "ಭಾರತ", description: "ನಾಗರಿಕ ಸಮಸ್ಯೆಗಳ ವೇದಿಕೆ.", getStarted: "ಪ್ರಾರಂಭಿಸಿ", login: "ಲಾಗಿನ್", stats: { issues: "ದೂರುಗಳು", rate: "ದರ", response: "ಪ್ರತಿಕ್ರಿಯೆ" } },
        auth: { registerTitle: "ನೋಂದಣಿ", fullName: "ಹೆಸರು", aadhaar: "ಆಧಾರ್", mobile: "ಮೊಬೈಲ್", locationAuto: "ಸ್ಥಳ", fetchingLoc: "ಹುಡುಕುತ್ತಿದೆ...", locDetected: "✓ ಸಿಕ್ಕಿದೆ", verifyRegister: "ನೋಂದಣಿ", alreadyAccount: "ಖಾತೆ ಇದೆಯೇ?", welcomeBack: "ಸ್ವಾಗತ", selectRole: "ಪಾತ್ರ", roles: { citizen: "ನಾಗರಿಕ", authority: "ಅಧಿಕಾರಿ" }, officerId: "ID", secureKey: "Key", sendCode: "ಕೋಡ್", secureLogin: "ಲಾಗಿನ್", citizenTip: "ಸಂಖ್ಯೆ ಹಾಕಿ", adminTip: "admin / 1234", citizenSideTitle: "ನಿಮ್ಮ ದನಿ", citizenSideText: "ಸ್ವಚ್ಛ ಭಾರತ", authoritySideTitle: "ಆಡಳಿತ", authoritySideText: "ಪರಿಹಾರ", features: ["📸 ಫೋಟೋ", "📡 ಟ್ರ್ಯಾಕಿಂಗ್", "🤖 AI"], alerts: { invalidAadhaar: "ತಪ್ಪು", userExists: "ಇದೆ", regSuccess: "ಯಶಸ್ವಿ", invalidCreds: "ತಪ್ಪು", userNotFound: "ಇಲ್ಲ", blocked: "ಬ್ಲಾಕ್", otpSent: "ಕಳಿಸಲಾಗಿದೆ", enterOtp: "OTP:", invalidOtp: "ತಪ್ಪು", loginSuccess: "ಯಶಸ್ವಿ" }, email: "ಇಮೇಲ್ ವಿಳಾಸ", captcha: "ಕ್ಯಾಪ್ಚಾ ಉತ್ತರ", strikesInfo: "ನಕಲಿ ದೂರುಗಳಿಗಾಗಿ ಈ ಎಚ್ಚರಿಕೆಗಳು. 3 ಸ್ಟ್ರೈಕ್‌ಗಳು ಬಂದರೆ ಖಾತೆಯನ್ನು ಶಾಶ್ವತವಾಗಿ ನಿರ್ಬಂಧಿಸಲಾಗುತ್ತದೆ." },
        complaint: { raiseTitle: "ದೂರು ನೀಡಿ", category: "ವರ್ಗ", photo: "ಫೋಟೋ", desc: "ವಿವರಣೆ", descPlaceholder: "ಬರೆಯಿರಿ...", submit: "ಸಲ್ಲಿಸಿ", verifying: "ಪರಿಶೀಲನೆ...", blocked: "ಬ್ಲಾಕ್", duplicate: "ನಕಲು", fakeWarning: "AI ಎಚ್ಚರಿಕೆ", fakeBlocked: "ಬ್ಲಾಕ್!", probationWarning: "20 ಮತಗಳು", success: "ಸಲ್ಲಿಸಲಾಗಿದೆ", categories: { roads: "ರಸ್ತೆ", garbage: "ಕಸ", electricity: "ವಿದ್ಯುತ್", water: "ನೀರು" } },
        dashboard: {
            profile: "ಪ್ರೊಫೈಲ್", strikes: "ಸ್ಟ್ರೈಕ್", blocked: "ಬ್ಲಾಕ್", feed: "ಫೀಡ್", raise: "ದೂರು", myComplaints: "ನನ್ನ ದೂರು", areaComplaints: "ಪ್ರದೇಶ", noComplaints: "ಇಲ್ಲ", citizensSupport: "ಬೆಂಬಲ", probationMsg: "ಪರಿಶೀಲನೆ", probationDesc: "20 ಮತಗಳು ಬೇಕು",
            status: { submitted: "ಸಲ್ಲಿಸಿದ", progress: "ಪ್ರಗತಿಯಲ್ಲಿದೆ", resolved: "ಪರಿಹರಿಸಲಾಗಿದೆ", fake: "ನಕಲಿ", probation: "ಪರಿಶೀಲನೆ" }, actions: { progress: "ಪ್ರಗತಿ", resolve: "ಪರಿಹರಿಸಿ", markFake: "ನಕಲಿ" }
        },
        chat: {
            title: "ಪರಿಶೀಲನಾ ಸಹಾಯಕ",
            greeting: "👋 ನಮಸ್ಕಾರ! ಅಪ್ಲಿಕೇಶನ್ ಸಮಸ್ಯೆಗಳಲ್ಲಿ ನಾನು ನಿಮಗೆ ಸಹಾಯ ಮಾಡಬಲ್ಲೆ.",
            faq1: "ನೋಂದಾಯಿಸುವುದು ಹೇಗೆ?",
            faq2: "ಲಾಗಿನ್ ಮಾಡಲು ಸಾಧ್ಯವಾಗುತ್ತಿಲ್ಲವೇ?",
            faq3: "ದೂರಿನ ಸ್ಥಿತಿ?",
            placeholder: "ಏನನ್ನಾದರೂ ಕೇಳಿ...",
            support: "ಬೆಂಬಲ",
            email: "ಇಮೇಲ್"
        }
    },
    ml: {
        appName: "PCTS കേരളം",
        nav: { login: "ലോഗിൻ", register: "രജിസ്റ്റർ", dashboard: "ഡാഷ്ബോർഡ്", logout: "പുറത്ത്", home: "ഹോം" },
        hero: { title_prefix: "പൗരന്മാർക്ക്", title_highlight: "ശാക്തീകരണം", title_suffix: "ഇന്ത്യ", description: "പൗര പ്രശ്നങ്ങൾക്കുള്ള വേദി.", getStarted: "തുടങ്ങാം", login: "ലോഗിൻ", stats: { issues: "പരാതികൾ", rate: "നിരക്ക്", response: "മറുപടി" } },
        auth: { registerTitle: "രജിസ്ട്രേഷൻ", fullName: "പേര്", aadhaar: "ആധാർ", mobile: "മൊബൈൽ", locationAuto: "സ്ഥലം", fetchingLoc: "തിരയുന്നു...", locDetected: "✓ കണ്ടെത്തി", verifyRegister: "രജിസ്റ്റർ", alreadyAccount: "അക്കൗണ്ട് ഉണ്ടോ?", welcomeBack: "സ്വാഗതം", selectRole: "റോൾ", roles: { citizen: "പൗരൻ", authority: "അധികാരി" }, officerId: "ID", secureKey: "Key", sendCode: "കോడ్", secureLogin: "ലോഗിൻ", citizenTip: "നമ്പർ നൽകുക", adminTip: "admin / 1234", citizenSideTitle: "നിങ്ങളുടെ ശബ്ദം", citizenSideText: "സ്വച്ഛ് ഭാരത്", authoritySideTitle: "ഭരണം", authoritySideText: "പരിഹാരം", features: ["📸 ഫോട്ടോ", "📡 ട്രാക്കിംഗ്", "🤖 AI"], alerts: { invalidAadhaar: "തെറ്റ്", userExists: "ഉണ്ട്", regSuccess: "വിജയിച്ചു", invalidCreds: "തെറ്റ്", userNotFound: "ഇല്ല", blocked: "ബ്ലോക്ക്", otpSent: "അയച്ചു", enterOtp: "OTP:", invalidOtp: "തെറ്റ്", loginSuccess: "വിജയിച്ചു" }, email: "ഇമെയിൽ വിലാസം", captcha: "ക്യാപ്ച ഉത്തര", strikesInfo: "വ്യാజ പരാതികൾക്കുള്ള മുന്നറിയിപ്പുകളാണിത്. 3 സ്ട്രൈക്കുകൾ ലഭിച്ചാൽ അക്കൗണ്ട് ശാശ്വതമായി ബ്ലോക്ക് ചെയ്യപ്പെടും." },
        complaint: { raiseTitle: "പരാതി നൽകുക", category: "വിഭാഗം", photo: "ഫോട്ടോ", desc: "വിവരണം", descPlaceholder: "എഴുതുക...", submit: "സമർപ്പിക്കുക", verifying: "പരിശോധിക്കുന്നു...", blocked: "ബ്ലോക്ക്", duplicate: "ഡ്യൂപ്ലിക്കേറ്റ്", fakeWarning: "AI മുന്നറിയിപ്പ്", fakeBlocked: "ബ്ലോക്ക്!", probationWarning: "20 വോട്ട്", success: "സമർപ്പിച്ചു", categories: { roads: "റോഡ്", garbage: "മാലിന്യം", electricity: "വൈദ്യുതി", water: "വെള്ളം" } },
        dashboard: {
            profile: "പ്രൊഫൈൽ", strikes: "സ്ട്രൈക്ക്", blocked: "ബ്ലോക്ക്", feed: "ഫീഡ്", raise: "പരാതി", myComplaints: "എന്റെ പരാതികൾ", areaComplaints: "প্রദേശം", noComplaints: "ഇല്ല", citizensSupport: "പിന്തുണ", probationMsg: "പരിശോധന", probationDesc: "20 വോട്ട് വേണം",
            status: { submitted: "സമർപ്പിച്ചു", progress: "നടക്കുന്നു", resolved: "പരിഹരിച്ചു", fake: "വ്യാജം", probation: "നിരീക്ഷണം" }, actions: { progress: "തുടങ്ങുക", resolve: "പരിഹരിക്കുക", markFake: "വ്യാജം" }
        },
        chat: {
            title: "പരിശോധന സഹായി",
            greeting: "👋 നമസ്കാരം! ആപ്പ് സംബന്ധമായ പ്രശ്നങ്ങളിൽ എനിക്ക് നിങ്ങളെ സഹായിക്കാം.",
            faq1: "എങ്ങനെ രജിസ്റ്റർ ചെയ്യാം?",
            faq2: "ലോഗിൻ ചെയ്യാൻ സാധിക്കുന്നില്ലേ?",
            faq3: "പരാതിയുടെ സ്ഥിതി?",
            placeholder: "എന്തെങ്കിലും ചോദിക്കൂ...",
            support: "പിന്തുണ",
            email: "ഇമെയിൽ"
        }
    },
    or: {
        appName: "PCTS ଓଡ଼ିଶା",
        nav: { login: "ଲଗଇନ୍", register: "ପଞ୍ಜିକରଣ", dashboard: "ଡ୍ୟାସବୋର୍ଡ", logout: "ଲଗଆଉଟ୍", home: "ହୋମ୍" },
        hero: { title_prefix: "ନାଗରିକଙ୍କୁ", title_highlight: "ସଶକ୍ତ", title_suffix: "ଭାରତ", description: "ନିର୍ମଳ ଭାରତ ପାଇଁ.", getStarted: "ଆରମ୍ଭ", login: "ଲଗଇନ୍", stats: { issues: "ଅଭିଯୋଗ", rate: "ହାର", response: "ଉତ୍ତର" } },
        auth: { registerTitle: "ପଞ୍ଜିକରଣ", fullName: "ନାମ", aadhaar: "ଆଧାର", mobile: "ମୋବାଇଲ", locationAuto: "ସ୍ଥାନ", fetchingLoc: "ଖୋଜୁଛି...", locDetected: "✓ ମିଳିଲା", verifyRegister: "ପଞ୍જିକରଣ", alreadyAccount: "ଆକାଉଣ୍ଟ୍?", welcomeBack: "ସ୍ୱାగତ", selectRole: "ଭୂମିକା", roles: { citizen: "ନାଗରିକ", authority: "ଅଧିକାରୀ" }, officerId: "ID", secureKey: "Key", sendCode: "കോଡ୍", secureLogin: "ଲଗଇନ୍", citizenTip: "ନମ୍ବର ଦିଅନ୍ତୁ", adminTip: "admin / 1234", citizenSideTitle: "ସ୍ୱର", citizenSideText: "ମିଶନ", authoritySideTitle: "ଶାସନ", authoritySideText: "ସମାଧାନ", features: ["📸 ଫଟୋ", "📡 ଟ୍ରାକିଂ", "🤖 AI"], alerts: { invalidAadhaar: "ଭୁଲ", userExists: "ଅଛି", regSuccess: "ସଫଳ", invalidCreds: "ଭୁଲ", userNotFound: "ନାହିଁ", blocked: "ବ୍ଲକ୍", otpSent: "ପଠାଗଲା", enterOtp: "OTP:", invalidOtp: "ଭୁଲ", loginSuccess: "ସଫଳ" }, email: "ଇମେଲ୍ ଠିକଣା", captcha: "କ୍ୟାପଚା ଉତ୍ତର", strikesInfo: "ନକଲି ଅଭିଯୋଗ ପାଇଁ ଏହି ଚେତାବନୀ। ୩ଟି ଷ୍ଟ୍ରାଇକ୍ ହେଲେ ଆକାଉଣ୍ଟ୍ ସ୍ଥାୟୀ ଭାବରେ ବ୍ଲକ୍ ହେବ ।" },
        complaint: { raiseTitle: "ଅଭିଯୋଗ", category: "ବିଭାଗ", photo: "ଫଟୋ", desc: "ବିବରଣୀ", descPlaceholder: "ଲେଖନ୍ତୁ...", submit: "ଦାଖଲ", verifying: "ଯାଞ୍ચ...", blocked: "ବ୍ଲକ୍", duplicate: "ନକଲି", fakeWarning: "AI", fakeBlocked: "ବ୍ଲକ୍!", probationWarning: "20 ଭୋଟ୍", success: "ଦାଖଲ ହେଲା", categories: { roads: "ରାସ୍ତା", garbage: "ଅଳିଆ", electricity: "ବିଜୁଳି", water: "ପାଣି" } },
        dashboard: {
            profile: "ପ୍ରୋଫାଇଲ୍", strikes: "ଷ୍ଟ୍ରାଇକ୍", blocked: "ବ୍ଲକ୍", feed: "ଫିଡ୍", raise: "ଅଭିଯୋଗ", myComplaints: "ମୋର", areaComplaints: "ଅଞ୍ଚଳ", noComplaints: "ନାହିଁ", citizensSupport: "ସମର୍ଥନ", probationMsg: "ଯାଞ୍ଚ", probationDesc: "20 ଭୋଟ୍ ଦରକାର",
            status: { submitted: "ଦାଖଲ", progress: "ଚାଲିଛି", resolved: "ସମାଧାନ", fake: "ନକଲି", probation: "ଯାଞ୍ચ" }, actions: { progress: "ଚାଲୁ", resolve: "ସମାଧାନ", markFake: "ନକଲି" }
        },
        chat: {
            title: "ଯାଞ୍ଚ ସହାୟକ",
            greeting: "👋 ନମସ୍କାର! ମୁଁ ଆପଣଙ୍କୁ ଆପ୍ ସମସ୍ୟାରେ ସାହାଯ୍ୟ କରିପାରିବି ।",
            faq1: "ପଞ୍ଜିକରଣ କିପରି କରିବେ?",
            faq2: "ଲଗଇନ୍ କରିପାରୁ ନାହାଁନ୍ତି?",
            faq3: "ଅଭିଯୋଗର ସ୍ଥିତି?",
            placeholder: "କିଛି ପଚାରନ୍ତୁ...",
            support: "ସହାୟତା",
            email: "ଇମେଲ୍"
        }
    },
    ur: {
        appName: "PCTS انڈیا",
        nav: { login: "لاگ ان", register: "رجسٹر", dashboard: "ڈیش بورڈ", logout: "لاگ آؤٹ", home: "ہوم" },
        hero: { title_prefix: "شہریوں کو", title_highlight: "بااختیار", title_suffix: "بھارت نامہ", description: "شہری مسائل کے حل کے لیے پلیٹ فارم।", getStarted: "شروع کریں", login: "لاگ ان", stats: { issues: "مسائل", rate: "تصدیق", response: "جواب" } },
        auth: { registerTitle: "رجسٹریشن", fullName: "پورا نام", aadhaar: "آدھار نمبر", mobile: "موبائل", locationAuto: "مقام", fetchingLoc: "تلاش...", locDetected: "✓ مل گیا", verifyRegister: "رجسٹر کریں", alreadyAccount: "اکاؤنٹ ہے؟", welcomeBack: "خوش آمدید", selectRole: "رول منتخب کریں", roles: { citizen: "شہری", authority: "افسر" }, officerId: "ID", secureKey: "کلید", sendCode: "کوڈ بھیجیں", secureLogin: "لاگ ان", citizenTip: "نمبر درج کریں", adminTip: "admin / 1234", citizenSideTitle: "آپ کی آواز", citizenSideText: "صاف بھارت", authoritySideTitle: "انتظامیہ", authoritySideText: "حل", features: ["📸 تصویر", "📡 ٹریکنگ", "🤖 AI"], alerts: { invalidAadhaar: "غلط", userExists: "موجود ہے", regSuccess: "کامیاب", invalidCreds: "غلط", userNotFound: "نہیں ملا", blocked: "بلاک", otpSent: "بھیجا گیا", enterOtp: "OTP:", invalidOtp: "غلط", loginSuccess: "کامیاب" }, email: "ای میل پتہ", captcha: "کیپچا جواب", strikesInfo: "فرضی شکایات کے لیے یہ انتباہات ہیں۔ 3 اسٹرائیکس کی صورت میں اکاؤنٹ مستقل طور پر بلاک کر دیا جائے گا۔" },
        complaint: { raiseTitle: "شکایت درج کریں", category: "زمرہ", photo: "تصویر", desc: "تفصیل", descPlaceholder: "لکھیں...", submit: "جمع کریں", verifying: "تصدیق...", blocked: "بلاک", duplicate: "ڈپلیکیٹ", fakeWarning: "AI انتباہ", fakeBlocked: "بلاک!", probationWarning: "20 ووٹ", success: "جمع ہو گئی", categories: { roads: "سڑکیں", garbage: "کوڑا", electricity: "بجلی", water: "پانی" } },
        dashboard: {
            profile: "پروفائل", strikes: "اسٹرائیک", blocked: "بلاک", feed: "فیڈ", raise: "شکایت", myComplaints: "میری شکایات", areaComplaints: "علاقہ", noComplaints: "कोई नहीं", citizensSupport: "حمایت", probationMsg: "تصدیق", probationDesc: "20 ووٹ درکار",
            status: { submitted: "جمع شدہ", progress: "جاری", resolved: "حل شدہ", fake: "جعلی", probation: "جانچ" }, actions: { progress: "شروع", resolve: "حل", markFake: "جعلی" }
        },
        chat: {
            title: "تصدیقی معاون",
            greeting: "👋 آداب! میں ایپ کے مسائل میں آپ کی مدد کر سکتا ہوں۔",
            faq1: "رجسٹریشن کیسے کریں؟",
            faq2: "لاگ ان نہیں کر سکتے؟",
            faq3: "شکایت کی صورتحال؟",
            placeholder: "کچھ پوچھیں...",
            support: "حمایت",
            email: "ای میل"
        }
    },
    kok: {
        appName: "PCTS गोंय",
        nav: { login: "लॉग इन", register: "नोंदणी", dashboard: "डॅशबोर्ड", logout: "भायर", home: "घर" },
        hero: { title_prefix: "नागरिकांक", title_highlight: "सक्षम", title_suffix: "भारत", description: "नागरी समस्यां खातीर.", getStarted: "सुरू करा", login: "लॉग इन", stats: { issues: "तक्रार", rate: "दर", response: "जाप" } },
        auth: { registerTitle: "नोंदणी", fullName: "पुराय नांव", aadhaar: "आधार", mobile: "मोबाईल", locationAuto: "जागो", fetchingLoc: "सोदता...", locDetected: "✓ मेळ्ळो", verifyRegister: "नोंदणी करा", alreadyAccount: "खातें आसा?", welcomeBack: "येवकार", selectRole: "भूमिका", roles: { citizen: "नागरिक", authority: "अधिकारी" }, officerId: "ID", secureKey: "Key", sendCode: "कोड", secureLogin: "लॉग इन", citizenTip: "नंबर घालात", adminTip: "admin / 1234", citizenSideTitle: "तुमचो आवाज", citizenSideText: "निवळ भारत", authoritySideTitle: "प्रशासन", authoritySideText: "सोडावणूक", features: ["📸 फोटो", "📡 ट्रॅकिंग", "🤖 AI"], alerts: { invalidAadhaar: "चुकीचो", userExists: "आसा", regSuccess: "यशस्वी", invalidCreds: "चुकीचो", userNotFound: "ना", blocked: "ब्लॉक", otpSent: "धाडला", enterOtp: "OTP:", invalidOtp: "चुकीचो", loginSuccess: "यशस्वी" }, email: "ईमेल पत्तो", captcha: "कॅप्चा जाप", strikesInfo: "बोगस तक्रारीं खातीर ह्यो शिटकावण्यो. ३ शिटकावण्यो मेळ्ळ्यार खाते कायमचें बंद जातले." },
        complaint: { raiseTitle: "तक्रार करा", category: "वर्ग", photo: "फोटो", desc: "वर्णन", descPlaceholder: "बरयात...", submit: "जमा करा", verifying: "तपासता...", blocked: "ब्लॉक", duplicate: "नकल", fakeWarning: "AI", fakeBlocked: "ब्लॉक!", probationWarning: "20 मतां", success: "जमा जाली", categories: { roads: "रस्ते", garbage: "कचरो", electricity: "वीज", water: "उदक" } },
        dashboard: {
            profile: "प्रोफायल", strikes: "स्ट्राइक", blocked: "ब्लॉक", feed: "फीड", raise: "तक्रार", myComplaints: "म्हज्यो कागाळी", areaComplaints: "वाठार", noComplaints: "ना", citizensSupport: "तेको", probationMsg: "तपासणी", probationDesc: "20 मतां जाय",
            status: { submitted: "जमा", progress: "चलू", resolved: "सोडयली", fake: "फटी", probation: "नदर" }, actions: { progress: "चलू", resolve: "सोडय", markFake: "फटी" }
        },
        chat: {
            title: "तपासणी सवायकारी",
            greeting: "👋 नमस्कार! हांव तुमकां ॲप समस्यांनी मदत करूंक शकता.",
            faq1: "नोंदणी कशी करची?",
            faq2: "लॉग इन करूंक शकना?",
            faq3: "तक्रारीची स्थिती?",
            placeholder: "किदें तरी विचारात...",
            support: "तेको",
            email: "ईमेल"
        }
    }
};
