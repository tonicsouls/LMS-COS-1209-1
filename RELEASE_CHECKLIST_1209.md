# 🚀 RELEASE CHECKLIST — FINAL 1209 V 009

**Purpose:** Pre-release validation checklist for Texas Cosmetology CE LMS  
**Target Release Date:** 2025-12-10  
**Version:** 1209.009  

---

## Pre-Flight Checks

### 📁 File Structure
- [ ] All required folders present: `js/`, `css/`, `data/`, `assets/`
- [ ] All JS modules loading without errors
- [ ] All CSS files loading without 404s
- [ ] No placeholder/dummy data in production files

### 🔒 Security
- [ ] `data/secrets.json` NOT committed to repo (template only)
- [ ] `data/oauth_config.json` NOT committed to repo (template only)
- [ ] No API keys hardcoded in JS files
- [ ] `.gitignore` properly configured

---

## Core Functionality Tests

### 🏠 Dashboard & Navigation
- [ ] Dashboard loads without JS errors
- [ ] All stats display correctly (not 0/0)
- [ ] Hour cards expand with lessons
- [ ] Sidebar navigation builds dynamically
- [ ] Back/Home/Next buttons work

### 🏗️ W1 - Architect Views
- [ ] All Modules view renders 4 hours
- [ ] Hour Planner view shows progress
- [ ] Course Overview view shows stats
- [ ] Lesson editor opens and saves changes
- [ ] localStorage persists user edits

### 🏭 W2 - Factory Views
- [ ] Settings panel opens
- [ ] Style configuration loads
- [ ] Dry-run mode toggles correctly
- [ ] API key validation (when configured)

### 🎬 W3 - Player
- [ ] Player.html loads without errors
- [ ] TTS fallback works (Web Speech API)
- [ ] Progress bar updates
- [ ] Previous/Next navigation works
- [ ] Transcript displays

---

## Content Validation

### 📚 Hour Structure
- [ ] Hour 1: TAC §83.100 (Sanitation) - all lessons present
- [ ] Hour 2: Human Trafficking (75% external) - all lessons present
- [ ] Hour 3: TAC §83.101-114 (Health & Safety) - all lessons present
- [ ] Hour 4: Texas Occ. Code §1603 (Regulations) - all lessons present

### ❓ Quiz Data
- [ ] Quiz questions present for all 4 hours
- [ ] At least 5 questions per hour
- [ ] All questions have correct answer marked
- [ ] Quiz UI renders properly

### ⏱️ Time Compliance (TDLR)
- [ ] Total course = 240 minutes (4 hours)
- [ ] Content duration per hour documented
- [ ] Credit calculation: 50 min content = 60 min credit

---

## Integration Tests

### ☁️ Google Drive (if configured)
- [ ] OAuth login redirects correctly
- [ ] User profile displays after sign-in
- [ ] Save to Drive creates file
- [ ] Load from Drive restores progress
- [ ] Sign-out clears session

### 📤 Export Functions
- [ ] Export JSON generates valid file
- [ ] Import JSON restores course
- [ ] Quick save to localStorage works
- [ ] Quick restore from localStorage works

---

## Browser Compatibility

### Desktop Browsers
- [ ] Chrome (latest)
- [ ] Firefox (latest)
- [ ] Safari (latest)
- [ ] Edge (latest)

### Mobile Browsers
- [ ] Chrome Mobile (Android)
- [ ] Safari Mobile (iOS)

### Responsive Design
- [ ] Mobile view (320px) - no horizontal scroll
- [ ] Tablet view (768px) - sidebar collapses
- [ ] Desktop view (1440px) - full layout

---

## Accessibility

- [ ] Keyboard navigation works (Tab, Enter, Escape)
- [ ] Focus indicators visible
- [ ] Color contrast meets WCAG AA
- [ ] Screen reader compatible (basic)

---

## Performance

- [ ] Initial load < 3 seconds
- [ ] No memory leaks on view switch
- [ ] Large content JSON loads without freeze

---

## Final Signoffs

| Checkpoint | Verified By | Date | Notes |
|------------|-------------|------|-------|
| File Structure | | | |
| Security | | | |
| Core Functions | | | |
| Content | | | |
| Integration | | | |
| Browser Compat | | | |
| Accessibility | | | |
| Performance | | | |

---

## Release Approval

**☑️ Ready for Production:**  
**Approved By:** ________________  
**Date:** ________________  
**Version:** 1209.009  

---

*Last Updated: 2025-12-08*
