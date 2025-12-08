# 📚 LMS V009 — API Documentation

**Version:** FINAL 1209 V 009  
**Last Updated:** 2025-12-08  
**Purpose:** Comprehensive API reference for all JavaScript modules  

---

## Table of Contents

1. [Overview](#overview)
2. [app.js - Main Application Controller](#appjs---main-application-controller)
3. [auth.js - Google OAuth Module](#authjs---google-oauth-module)
4. [debug.js - Debug Logger](#debugjs---debug-logger)
5. [director.js - Director Mode Timeline](#directorjs---director-mode-timeline)
6. [export.js - Export/Import Module](#exportjs---exportimport-module)
7. [factory.js - Gemini AI Content Factory](#factoryjs---gemini-ai-content-factory)
8. [images.js - AI Image Generation](#imagesjs---ai-image-generation)
9. [player.js - Video-Free Lesson Player](#playerjs---video-free-lesson-player)
10. [roadmap.js - Curriculum Roadmap](#roadmapjs---curriculum-roadmap)
11. [settings_data.js - Settings Manager](#settings_datajs---settings-manager)
12. [theme.js - Theme Manager](#themejs---theme-manager)
13. [views.js - Architect Views Helper](#viewsjs---architect-views-helper)
14. [Global Data Objects](#global-data-objects)
15. [localStorage Keys](#localstorage-keys)

---

## Overview

The LMS application is built with vanilla JavaScript using a modular architecture. Each module handles a specific domain:

| Module | Purpose | Global Instance |
|--------|---------|-----------------|
| app.js | Main controller, view switching, all UI logic | `window.app` |
| auth.js | Google OAuth + Drive API | `window.LMSAuth` |
| debug.js | Production-safe logging | `window.LMSDebug` |
| director.js | Timeline asset editor | `window.director` |
| export.js | JSON/ZIP export/import | `window.LMSExport` |
| factory.js | Gemini AI generation | `window.Factory` |
| images.js | AI image generation | `window.LMSImages` |
| player.js | Video-free player | `window.player` |
| roadmap.js | Visual curriculum map | `window.roadmap` |
| settings_data.js | User settings | `window.LMSSettings` |
| theme.js | Theme switching | `window.LMSTheme` |
| views.js | W1 view helpers | `window.LMSViews` |

---

## app.js - Main Application Controller

**Class:** `LMSApp`  
**Global Instance:** `window.app`  
**Lines:** ~2300  

### Core Methods

| Method | Parameters | Description |
|--------|-----------|-------------|
| `init()` | none | Initializes app: loads content, builds nav, sets up events |
| `hideAllViews()` | none | Hides all view sections |
| `setView(viewName)` | `viewName` string | Switches active view |
| `goHome()` | none | Returns to dashboard |

### Navigation Methods

| Method | Parameters | Description |
|--------|-----------|-------------|
| `buildNavigation()` | none | Builds sidebar nav from LMS_CONTENT |
| `buildHoursGrid()` | none | Builds dashboard hour cards |
| `toggleHour(hourId)` | `hourId` string | Toggles hour expansion in nav |
| `expandHour(hourId)` | `hourId` string | Expands hour (one-way) |
| `selectLesson(hourId, lessonId)` | strings | Selects and displays lesson |
| `navigateLesson(direction)` | `+1` or `-1` | Next/prev lesson |
| `flattenContent()` | none | Creates flat lesson array |
| `openInPlayer(hourId, lessonId)` | strings | Opens in player (new tab) |

### Dashboard Methods

| Method | Parameters | Description |
|--------|-----------|-------------|
| `refreshDashboard()` | none | Updates dashboard stats |
| `calculateStats()` | none | Returns completion statistics |
| `renderMissingContent(items)` | array | Shows incomplete items |
| `renderIntegrityBadge(status)` | object | Returns integrity badge HTML |

### Architect View Methods (W1)

| Method | Parameters | Description |
|--------|-----------|-------------|
| `renderAllModules()` | none | All Modules grid view |
| `renderHourPlanner()` | none | Hour-by-hour planner |
| `renderCourseOverview()` | none | Course statistics view |
| `renderCurriculumBuilder(filter)` | optional string | Kanban board view |
| `updateCurriculumStatus(lessonId, status)` | strings | Updates lesson status |
| `setCurriculumStatus(lessonId, status)` | strings | Persists status change |

### Script Editor Methods (W2)

| Method | Parameters | Description |
|--------|-----------|-------------|
| `initScriptEditor()` | none | Initializes script editor |
| `loadScriptForLesson(hourId, lessonId)` | strings | Loads script into editor |
| `generateScript()` | none | AI-generates script (async) |
| `refineScript(instruction)` | string | AI-refines script (async) |
| `saveScript()` | none | Saves script to content |
| `previewScript()` | none | TTS preview in browser |

### Sequencer Methods (W3)

| Method | Parameters | Description |
|--------|-----------|-------------|
| `initSequencer()` | none | Initializes sequencer |
| `loadLessonIntoSequencer(value)` | "hourId\|lessonId" | Loads lesson |
| `renderTimeline()` | none | Renders timeline UI |
| `addSlide(asset)` | object | Adds slide to timeline |
| `saveSequence()` | none | Saves to localStorage |
| `exportSequence()` | none | Downloads as JSON |

### Quiz Methods (W3)

| Method | Parameters | Description |
|--------|-----------|-------------|
| `initQuizView()` | none | Initializes quiz |
| `loadQuiz(hourId)` | string | Loads hour's questions |
| `renderQuestion()` | none | Renders current question |
| `submitAnswer()` | none | Submits and shows feedback |
| `nextQuestion()` | none | Advances to next |
| `resetQuiz()` | none | Restarts quiz |

### Google Drive Methods

| Method | Parameters | Description |
|--------|-----------|-------------|
| `saveToDrive()` | none | Saves to Google Drive (async) |
| `loadFromDrive()` | none | Loads from Google Drive (async) |
| `getUserProgress()` | none | Gets localStorage data |
| `restoreUserProgress(data)` | object | Restores localStorage |

### UI Helpers

| Method | Parameters | Description |
|--------|-----------|-------------|
| `showToast(msg, type, duration)` | string, string, number | Shows notification |
| `renderGlobalSettings()` | none | Settings view |
| `dismissWelcome()` | none | Hides welcome screen |
| `clickDownToFactory()` | none | W1→W2 transition |

---

## auth.js - Google OAuth Module

**Object:** `LMSAuth`  
**Global Instance:** `window.LMSAuth`  

| Method | Parameters | Description |
|--------|-----------|-------------|
| `init()` | none | Loads OAuth config, initializes GSI |
| `signIn()` | none | Triggers OAuth sign-in |
| `signOut()` | none | Revokes token, signs out |
| `listFiles()` | none | Lists JSON files on Drive |
| `saveFile(filename, data, fileId?)` | string, object, string? | Saves/updates Drive file |
| `loadFile(fileId)` | string | Downloads file from Drive |
| `deleteFile(fileId)` | string | Deletes file from Drive |
| `findFiles(pattern)` | string | Searches Drive files |

**Properties:**
- `isSignedIn` - boolean
- `accessToken` - string

---

## debug.js - Debug Logger

**Object:** `LMSDebug`  
**Global Instance:** `window.LMSDebug`  

| Method | Parameters | Description |
|--------|-----------|-------------|
| `init()` | none | Loads state from localStorage/URL |
| `setDebug(enabled)` | boolean | Toggles debug mode |
| `log(...args)` | any | console.log (when enabled) |
| `warn(...args)` | any | console.warn (when enabled) |
| `error(...args)` | any | console.error (always) |
| `info(...args)` | any | console.info (when enabled) |
| `group(label, fn)` | string, function | Console group |
| `table(data)` | any | Console table |
| `time(label)` | string | Start timer |
| `timeEnd(label)` | string | End timer |
| `notify(msg, type)` | string, string | Toast notification |
| `status()` | none | Prints debug status |

**Production Toggle:**
- `LMSDebug.setDebug(false)` - Disable all debug output
- URL: `?debug=false` - Disable via URL param

---

## director.js - Director Mode Timeline

**Class:** `LMSDirector`  
**Global Instance:** `window.director`  

| Method | Parameters | Description |
|--------|-----------|-------------|
| `init()` | none | Initializes Director Mode |
| `loadLesson(lesson)` | object | Loads lesson for editing |
| `render()` | none | Renders director UI |
| `renderTimeMarkers(duration, container)` | number, element | Time markers |
| `renderTranscript(script, container)` | string, element | Transcript chunks |
| `handleDrop(file, e, container)` | File, event, element | Handles asset drop |
| `renderAsset(asset)` | object | Renders timeline asset |
| `saveTimeline()` | none | Saves to localStorage |
| `loadTimeline()` | none | Loads from localStorage |
| `parseDuration(str)` | string | Parses "15m" to seconds |

**Properties:**
- `currentLesson` - object
- `timelineAssets` - array

---

## export.js - Export/Import Module

**Object:** `LMSExport`  
**Global Instance:** `window.LMSExport`  

| Method | Parameters | Description |
|--------|-----------|-------------|
| `exportCourseJSON()` | none | Downloads as JSON |
| `exportCourseZIP()` | none | Downloads as ZIP |
| `importCourseJSON(file)` | File | Imports from JSON |
| `importCourseZIP(file)` | File | Imports from ZIP |
| `importFile()` | none | Opens file picker |
| `getUserData()` | none | Gets localStorage data |
| `restoreUserData(data)` | object | Restores localStorage |
| `quickSave()` | none | Quick save to localStorage |
| `quickRestore()` | none | Restore from quick save |
| `getTotalLessons()` | none | Counts all lessons |
| `getDateString()` | none | Formatted date |
| `generateReadme()` | none | README text |

---

## factory.js - Gemini AI Content Factory

**Class:** `Factory`  
**Global Instance:** `window.Factory`  

| Method | Parameters | Description |
|--------|-----------|-------------|
| `init()` | none | Loads API key, initializes |
| `setDryRunMode(enabled)` | boolean | Toggle dry-run |
| `getDryRunLog()` | none | Get simulated calls log |
| `generateScript(lesson, options)` | object, object | Generate TTS script |
| `generateVisualPrompt(lesson, style)` | object, string | Generate image prompt |
| `generateQuizQuestions(lesson, count)` | object, number | Generate quiz |
| `refineScript(lesson, instruction)` | object, string | Refine script |
| `callGemini(prompt)` | string | Raw API call |
| `getLessonText(lesson)` | object | Extract tier content |
| `estimateDuration(script, wpm)` | string, number | Estimate audio length |
| `formatDuration(seconds)` | number | Format as "MM:SS" |
| `batchGenerateScripts(lessons)` | array | Batch generation |
| `generateAssetManifest(lesson)` | object | Create production manifest |

**Properties:**
- `ready` - boolean
- `dryRunMode` - boolean

---

## images.js - AI Image Generation

**Object:** `LMSImages`  
**Global Instance:** `window.LMSImages`  

| Method | Parameters | Description |
|--------|-----------|-------------|
| `init()` | none | Loads API key |
| `generateImage(prompt)` | string | Generate via Gemini |
| `generateLessonImage(lessonId)` | string | Generate + save for lesson |
| `generateAllForHour(hour, preview)` | object, boolean | Batch for hour |
| `getImage(lessonId)` | string | Get saved image |
| `showPreview(imageData, title)` | string, string | Modal preview |
| `downloadImage(imageData, filename)` | string, string | Download PNG |
| `test(prompt?)` | string? | Quick test |

---

## player.js - Video-Free Lesson Player

**Class:** `LMSPlayer`  
**Global Instance:** `window.player`  

| Method | Parameters | Description |
|--------|-----------|-------------|
| `init()` | none | Loads data, sets up player |
| `loadLesson(lessonId)` | string | Loads lesson |
| `prepareAudio()` | none | Sets up audio source |
| `play()` | none | Play/pause toggle |
| `stop()` | none | Stop and reset |
| `seekTo(percent)` | number | Seek to position |
| `prevLesson()` | none | Previous lesson |
| `nextLesson()` | none | Next lesson |
| `updateOverlays(progress)` | number | Update visuals |
| `setupAudioEvents()` | none | Wire audio events |

**Properties:**
- `currentLesson` - object
- `isPlaying` - boolean
- `timeline` - array

**Audio Priority:**
1. Real audio file (`gen_options.audio_path`)
2. localStorage saved audio
3. Web Speech API (TTS fallback)

---

## roadmap.js - Curriculum Roadmap

**Class:** `Roadmap`  
**Global Instance:** `window.roadmap`  

| Method | Parameters | Description |
|--------|-----------|-------------|
| `init()` | none | Initialize view |
| `render()` | none | Render roadmap |
| `renderHourTrack(hour, index)` | object, number | Render hour track |
| `getLessonClass(lesson)` | object | Get CSS class |
| `parseDuration(str)` | string | Parse to minutes |

---

## settings_data.js - Settings Manager

**Object:** `LMSSettings`  
**Global Instance:** `window.LMSSettings`  

| Method | Parameters | Description |
|--------|-----------|-------------|
| `init()` | none | Load config + settings |
| `save()` | none | Persist to localStorage |
| `get(key)` | string | Get setting value |
| `set(key, value)` | string, any | Set + save |
| `getStyleConfig()` | none | Get style config |
| `getSelectedAudioStyle()` | none | Get audio style |
| `getSelectedVisualStyle()` | none | Get visual style |
| `formatPrompt(template)` | string | Format prompt |

**Properties:**
- `current` - object
- `styleConfig` - object
- `defaults` - object

---

## theme.js - Theme Manager

**Object:** `LMSTheme`  
**Global Instance:** `window.LMSTheme`  

| Method | Parameters | Description |
|--------|-----------|-------------|
| `init()` | none | Initialize from localStorage |
| `setTheme(name, persist)` | string, boolean | Set active theme |
| `cycleTheme()` | none | Cycle to next |
| `createToggle()` | none | Create toggle button |
| `updateToggle()` | none | Update toggle icon |
| `getTheme()` | none | Get current name |
| `getThemeInfo()` | none | Get theme info |

**Available Themes:**
- `stitch-dark` - Dark mode (default)
- `papyrus` - Light parchment
- `fuschia` - Pink accent

---

## views.js - Architect Views Helper

**Class:** `LMSViews`  
**Global Instance:** `window.LMSViews`  

| Method | Parameters | Description |
|--------|-----------|-------------|
| `renderViewA()` | none | All Modules placeholder |
| `renderViewB()` | none | Hour Planner placeholder |
| `renderViewC()` | none | Course Overview placeholder |

> **Note:** Primary rendering is in app.js. This module has placeholder implementations.

---

## Global Data Objects

| Variable | Type | Description |
|----------|------|-------------|
| `window.LMS_CONTENT` | Object | Course content (hours, lessons, tiers) |
| `window.QUIZ_DATA` | Object | Quiz questions by hour |
| `window.CONTENT_ASSETS` | Object | Assets manifest |
| `window.INTEGRITY_REPORT` | Object | Lesson integrity reports |

---

## localStorage Keys

| Key Pattern | Description |
|-------------|-------------|
| `lms-curriculum` | Full course backup |
| `lms-curriculum-{lessonId}` | Lesson curriculum status |
| `lms-timeline-{lessonId}` | Director timeline assets |
| `lms-image-{lessonId}` | Generated images |
| `lms-audio-{lessonId}` | Generated audio |
| `lms-sequence-{lessonId}` | Sequencer state |
| `lms_settings` | User settings |
| `lms_theme` | Current theme |
| `lms-debug-mode` | Debug state |
| `lms-w1-locked` | W1→W2 transition flag |
| `lms-quicksave` | Quick save backup |
| `lms-drive-file-{filename}` | Drive file IDs |
| `lms-welcome-seen` | Welcome dismissed |

---

## Quick Reference

### Initialize App
```javascript
// App auto-initializes on DOMContentLoaded
// Access via: window.app
```

### Switch Views
```javascript
app.setView('dashboard');    // Main dashboard
app.setView('director');     // Director Mode
app.setView('quiz');         // Quiz View
app.setView('global-settings'); // Settings
```

### Generate Content
```javascript
// AI Script Generation
await Factory.generateScript(lesson, { style: 'professional' });

// AI Image Generation
await LMSImages.generateLessonImage(lessonId);

// AI Quiz Generation
await Factory.generateQuizQuestions(lesson, 5);
```

### Save/Load
```javascript
// Google Drive
await app.saveToDrive();
await app.loadFromDrive();

// Local Export
LMSExport.exportCourseJSON();
LMSExport.exportCourseZIP();

// Quick Save
LMSExport.quickSave();
LMSExport.quickRestore();
```

### Debug Mode
```javascript
LMSDebug.setDebug(true);   // Enable
LMSDebug.setDebug(false);  // Disable (production)
LMSDebug.status();         // Show status
```

---

**Document Version:** 1.0  
**Signed:** Freeza | 2025-12-08
