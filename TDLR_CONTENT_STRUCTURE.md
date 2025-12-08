# 📚 TDLR CONTENT STRUCTURE — FINAL 1209 V 009

**Purpose:** Clarify Hour/Content mapping per TDLR requirements and confirm data structure.

---

## Content Mapping (Confirmed)

### Hour 1: Sanitation (TAC §83.100 only)
- **TDLR Citation:** Texas Administrative Code §83.100 (Health and Safety Definitions)
- **External Content:** 0% (all original)
- **Duration:** 60 minutes (hard lock: 4 hours total, evenly distributed)
- **Lessons:** 
  - Lesson 1.1: Sanitation Fundamentals (intro)
  - Lesson 1.2: Hand Hygiene Standards
  - Lesson 1.3: Equipment Sanitation
  - Lesson 1.4: Product Safety & Storage
  - *[to be expanded from plan 1205v003]*

**Content Layers (L1-L5):**
- **L1 (Course):** Full LMS Course (240 min, 4 hours)
- **L2 (Hour):** Hour 1 - Sanitation (60 min)
- **L3 (Lesson):** 4-5 lessons per hour (12-15 min each)
- **L4 (Tier/Curriculum):** 2-3 tiers per lesson (Intro, Core, Summary; optional Advanced)
- **L5 (Media Sequence):** Text-based sequence (AUD+TXT mandatory fallback)
  - Audio track (narration, 12-15 min)
  - Text transcript with word-level sync
  - Visual overlay (images if available, Video-Free fallback)

**Quiz:** 5-7 questions covering §83.100 concepts

---

### Hour 2: Human Trafficking Awareness (External Content 75%)
- **TDLR Citation:** Texas Labor Code §1603.0061 (Trafficking Awareness)
- **External Content:** ~75% (sourced from Blue Campaign, HHS, UNODC, etc.)
- **Duration:** 60 minutes (hard lock)
- **Lessons:**
  - Lesson 2.1: Trafficking Fundamentals (HHS source)
  - Lesson 2.2: Recognition & Reporting (Blue Campaign)
  - Lesson 2.3: Client Safety & Trauma-Informed Care (UNODC)
  - Lesson 2.4: Resources & Hotlines (NCMEC, NHTRC)

**External Source Attribution (Required):**
```json
{
  "lesson": "Lesson 2.1",
  "title": "Trafficking Fundamentals",
  "sourceAttribution": {
    "primary_source": "HHS Human Trafficking Hotline",
    "url": "https://www.humantraffickinghotline.org/",
    "usage": "Educational content, definitions, victim signs",
    "percentage": "75%"
  }
}
```

**Content Layers (L1-L5):**
- **L1 (Course):** Full LMS Course (240 min, 4 hours)
- **L2 (Hour):** Hour 2 - Trafficking (60 min)
- **L3 (Lesson):** 4 lessons per hour
- **L4 (Tier/Curriculum):** 2-3 tiers per lesson (Intro, Core + External, Summary)
- **L5 (Media Sequence):** Mixed media sequences
  - AUD+TXT (mandatory fallback for all)
  - AUD+IMG (with images from Blue Campaign/HHS when available)
  - VID (embedded YouTube, HHS videos)

**Quiz:** 5-7 questions on trafficking recognition & response

---

### Hour 3: Health & Safety Standards (TAC §83.101-114)
- **TDLR Citation:** Texas Administrative Code §83.101-114 (Health and Safety Standards)
- **External Content:** 0% (all original; based on TDLR regulations)
- **Duration:** 60 minutes (hard lock)
- **Lessons:**
  - Lesson 3.1: Department-Approved Disinfectants (§83.101)
  - Lesson 3.2: Sanitation Requirements for Tools (§83.102-103)
  - Lesson 3.3: Personal Hygiene Standards (§83.104-108)
  - Lesson 3.4: Workspace Sanitation (§83.109-114)

**Content Layers (L1-L5):**
- **L1 (Course):** Full LMS Course (240 min, 4 hours)
- **L2 (Hour):** Hour 3 - Safety Standards (60 min)
- **L3 (Lesson):** 4 lessons per hour
- **L4 (Tier/Curriculum):** 2-3 tiers per lesson
- **L5 (Media Sequence):** Text-based with regulatory references
  - AUD+TXT (mandatory; contains regulation citations)
  - AUD+IMG (diagrams, compliance charts)

**Quiz:** 5-7 questions on §83.101-114 standards

---

### Hour 4: Professional Conduct & Ethics (Texas Occ. Code §1603.XXX)
- **TDLR Citation:** Texas Occupations Code §1603.001-1603.2314 (Board Rules & Ethics)
- **External Content:** ~25% (sourced from Texas Legislature Online, TDLR advisory boards)
- **Duration:** 60 minutes (hard lock)
- **Lessons:**
  - Lesson 4.1: Professional Conduct Standards (§1603.200+)
  - Lesson 4.2: Ethical Practice & Client Relations (§1603.2001+)
  - Lesson 4.3: Regulatory Compliance & Licensing (§1603.100+)
  - Lesson 4.4: Complaint Procedures & Consumer Protection (§1603.151+)

**Content Layers (L1-L5):**
- **L1 (Course):** Full LMS Course (240 min, 4 hours)
- **L2 (Hour):** Hour 4 - Professional Conduct (60 min)
- **L3 (Lesson):** 4 lessons per hour
- **L4 (Tier/Curriculum):** 2-3 tiers per lesson
- **L5 (Media Sequence):** Regulatory reference material
  - AUD+TXT (with regulatory citations)
  - AUD+IMG (ethics flowcharts, compliance diagrams)

**Quiz:** 5-7 questions on professional conduct & ethics

---

## Data Structure in lms_content.json

### Schema Template (L1-L5)

```json
{
  "l1_course": {
    "id": "lms-course-001",
    "title": "Cosmetology Continuing Education",
    "duration_minutes": 240,
    "description": "TDLR-compliant 4-hour continuing education course",
    "l2_hours": [
      {
        "id": "hour-1",
        "hour_number": 1,
        "title": "Sanitation (TAC §83.100)",
        "duration_minutes": 60,
        "tdlr_citation": "TAC §83.100",
        "external_content_percentage": 0,
        "l3_lessons": [
          {
            "id": "h1-lesson-1",
            "title": "Sanitation Fundamentals",
            "duration_minutes": 12,
            "tiers": [
              {
                "id": "h1-l1-tier-intro",
                "tier_type": "introduction",
                "title": "What is Sanitation?",
                "duration_minutes": 4,
                "l5_media_sequence": [
                  {
                    "id": "h1-l1-tier-intro-seq-1",
                    "media_type": "AUD+TXT",
                    "is_fallback": true,
                    "audio_file": "hour1/lesson1/intro_audio.mp3",
                    "text_transcript": "Sanitation is the practice of maintaining cleanliness...",
                    "word_level_sync": [
                      {"word": "Sanitation", "timestamp": 0.0},
                      {"word": "is", "timestamp": 0.3},
                      ...
                    ]
                  },
                  {
                    "id": "h1-l1-tier-intro-seq-2",
                    "media_type": "AUD+IMG",
                    "image_file": "hour1/lesson1/intro_image.jpg",
                    "audio_file": "hour1/lesson1/intro_audio.mp3"
                  }
                ]
              },
              {
                "id": "h1-l1-tier-core",
                "tier_type": "core",
                "title": "Sanitation Standards",
                "duration_minutes": 6
              },
              {
                "id": "h1-l1-tier-summary",
                "tier_type": "summary",
                "title": "Key Takeaways",
                "duration_minutes": 2
              }
            ]
          }
        ],
        "quiz": {
          "id": "quiz-hour-1",
          "questions": [
            {
              "id": "q1-1",
              "question": "What is the primary purpose of sanitation in cosmetology?",
              "options": ["A", "B", "C", "D"],
              "correct_answer": "A"
            }
          ]
        }
      }
    ]
  }
}
```

### Current lms_content.json Status
- **Hour 1:** ✅ Fully populated (from plan 1205v003; 12,885 lines example)
- **Hour 2:** ⏳ PENDING population from plan 1203 content (PHASE 4)
- **Hour 3:** ⏳ PENDING population from plan 1203 content (PHASE 4)
- **Hour 4:** ⏳ PENDING population from plan 1203 content (PHASE 4)

---

## TDLR Compliance Verification Checklist

### Duration & Time Compliance
- [ ] **Total Course:** Exactly 240 minutes (4 hours)
  - [ ] Hour 1: 60 minutes (TAC §83.100)
  - [ ] Hour 2: 60 minutes (Trafficking awareness)
  - [ ] Hour 3: 60 minutes (TAC §83.101-114)
  - [ ] Hour 4: 60 minutes (Texas Occ. Code §1603.XXX)
- [ ] **Content Duration:** 50 minutes minimum
- [ ] **Education Credit:** 60 minutes calculated per TDLR formula
- [ ] **Quiz:** Minimum 5 questions per hour (25+ total)

### Content Compliance
- [ ] **Hour 1:** All TAC §83.100 topics covered
- [ ] **Hour 2:** Human trafficking awareness + client safety (external sources attributed)
- [ ] **Hour 3:** All TAC §83.101-114 topics covered
- [ ] **Hour 4:** All Texas Occ. Code §1603 ethics topics covered
- [ ] **External Content:** Hour 2 sources clearly attributed (75% external marked)

### Media Compliance
- [ ] **Fallback Mode:** AUD+TXT (audio + text transcript) for every lesson (mandatory)
- [ ] **Accessibility:** Text transcripts available for all audio
- [ ] **Sync:** Word-level sync between audio and text for accessibility
- [ ] **Media Types:** Mix of AUD+TXT, AUD+IMG, VID as available (AUD+TXT always present)

### Regulatory References
- [ ] **Hour 1:** All lessons cite TAC §83.100 sections
- [ ] **Hour 3:** All lessons cite specific TAC §83.101-114 sections
- [ ] **Hour 4:** All lessons cite Texas Occ. Code §1603.XXX sections
- [ ] **Hour 2:** External sources (Blue Campaign, HHS) clearly attributed

### SCORM Export
- [ ] **Metadata:** TDLR compliance info in SCORM package
- [ ] **Completion:** Track 240 min + 50 min content = 60 min credit
- [ ] **Score:** Quiz completion required (or flexible per TDLR)
- [ ] **Certification:** Include completion certificate with TDLR compliance statement

---

## Media Type Definitions (L5 Level)

| Media Type | Mandatory | Fallback | Use Case | Example |
|-----------|-----------|----------|----------|---------|
| **AUD+TXT** | ✅ YES | ✅ YES (Default) | Audio narration + synchronized text | "Sanitation basics: 12 min audio with word-sync transcript" |
| **AUD+IMG** | ❌ Optional | ❌ No | Audio + still images (diagrams, photos) | "Safety standards with chart diagrams" |
| **VID** | ❌ Optional | ❌ No | Video (if available; falls back to AUD+TXT) | "YouTube: HHS trafficking awareness video" |
| **PRACTICUM** | ❌ Optional | ❌ No | Interactive practice (not implemented yet) | Future: drag-drop sanitizer matching |
| **QUIZ** | ✅ Required | ✅ Optional | Knowledge check (5-7 per hour) | "Which is approved for nail disinfection?" |

---

## Next Steps (PHASE 2 & 4)

1. **PHASE 2:** Verify this structure with user (Freeza) — confirm hour mapping is correct
2. **PHASE 4:** Extract all content from plan 1203 and populate lms_content.json
3. **PHASE 4:** Ensure Hour 2 external sources are clearly attributed in data
4. **PHASE 19:** Run TDLR compliance check against final export

---

## Sign-Off

- **Created:** 2025-12-08 14:45
- **Owner:** Freeza
- **Status:** ✅ READY FOR VERIFICATION (PHASE 2)
- **Next Review:** After user confirmation of hour/content mapping

