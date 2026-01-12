# Implementation Plan: Public Complaint Tracking System (India)

## Technology Stack
- **Frontend:** HTML5, JavaScript (ES6+), Vanilla CSS
- **Backend/Storage:** LocalStorage (Simulated Database for Users/Complaints)
- **AI/External Services:** 
    - Google Gemini API (Image Verification - Mocked fallback if key invalid)
    - Google Maps API (Location Services)

## Phase 1: Design & Identity (Indian Theme)
- [ ] **Theme:** Tricolor palette (Saffron, White, Green) with Ashoka Chakra Blue accents.
- [ ] **Assets:** CSS Gradients and Indian motifs.
- [ ] **Responsive Layout:** Mobile-first approach for easy citizen access.

## Phase 2: User Management (Auth)
- [ ] **Models:**
    - `Citizen`: { Aadhaar, Name, Mobile, Location, Strikes, Blocked }
    - `Authority`: { ID, Region, Role }
- [ ] **Features:**
    - Registration Form (Aadhaar, Location).
    - OTP Simulation for Login.
    - Role-based Dashboard redirection.

## Phase 3: Core Features
- [ ] **Complaint Registration:**
    - Live Photo Capture / Upload.
    - Geolocation (Auto-capture Lat/Lat).
    - AI Verification Stub (Gemini integration).
- [ ] **Voting System:**
    - Upvote logic.
    - Priority calculation based on votes.
    - Trust score impact.

## Phase 4: Dashboards
- [ ] **Citizen Dashboard:**
    - Track Status (Submitted -> In Progress -> Resolved).
    - View "Fake/Wrong" flagged items.
- [ ] **Authority Dashboard:**
    - Area-wise filtering.
    - Priority sorting (Votes/Severity).
    - Update Status controls.

## Phase 5: AI & Verification Logic
- [ ] **Fake Detection:** 
    - Check for duplicate images (hash comparison).
    - Analyze content relevance (Mock or API).
- [ ] **Trust System:**
    - 3 Fake complaints -> Auto-block user.
