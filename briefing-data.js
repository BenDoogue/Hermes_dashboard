/**
 * HERMES DASHBOARD — DAILY BRIEFING & WELLINGTON MAP CONFIG
 * =========================================================
 * Updated for Tuesday, 1 December 2026
 * Schedule: AI career applications, ongoing software development, and dashboard sync.
 */
window.BRIEFING_DATA = {
    version: "2026-12-01-v1",
    dateLabel: "Tuesday, 1 Dec 2026 (NZDT)",

    animation: {
        defaultLoopSeconds: 24,
        startHour: 9.0,
        mapCenter: [-41.2895, 174.7815],
        mapZoom: 13.5
    },

    weather: {
        autoFetchLive: true,
        summary: "Fresh spring morning in Wellington with clear skies and moderate nor'wester winds, reaching a pleasant high of 19°C in the afternoon.",
        sunriseHour: 5.68,
        sunsetHour: 20.40,
        timeline: [
            { hour: 0,  tempC: 13, condition: "Clear Night",           type: "clear",         cloudCover: 10, windKmh: 28, windDirDeg: 320, windLabel: "NW",  precipMm: 0 },
            { hour: 4,  tempC: 12, condition: "Cool Pre-Dawn",          type: "clear",         cloudCover: 10, windKmh: 26, windDirDeg: 320, windLabel: "NW",  precipMm: 0 },
            { hour: 7,  tempC: 15, condition: "Sunny Morning",          type: "clear",         cloudCover: 15, windKmh: 32, windDirDeg: 315, windLabel: "NW",  precipMm: 0 },
            { hour: 10, tempC: 17, condition: "Bright Nor'wester",      type: "partly_cloudy", cloudCover: 20, windKmh: 36, windDirDeg: 320, windLabel: "NW",  precipMm: 0 },
            { hour: 13, tempC: 19, condition: "Warm Afternoon Peak",    type: "partly_cloudy", cloudCover: 25, windKmh: 38, windDirDeg: 310, windLabel: "NW",  precipMm: 0 },
            { hour: 15, tempC: 19, condition: "Breezy Sunshine",        type: "partly_cloudy", cloudCover: 25, windKmh: 40, windDirDeg: 320, windLabel: "NW",  precipMm: 0 },
            { hour: 17, tempC: 18, condition: "Pleasant Evening",       type: "clear",         cloudCover: 15, windKmh: 35, windDirDeg: 320, windLabel: "NW",  precipMm: 0 },
            { hour: 20, tempC: 16, condition: "Clear Dusk",             type: "clear",         cloudCover: 10, windKmh: 32, windDirDeg: 325, windLabel: "NW",  precipMm: 0 },
            { hour: 23, tempC: 15, condition: "Calm Night",             type: "clear",         cloudCover: 10, windKmh: 28, windDirDeg: 330, windLabel: "NNW", precipMm: 0 }
        ]
    },

    locations: [
        { id: "home",          name: "Home Base (14 Essex Street)",    lat: -41.2995, lng: 174.7735, icon: "🏠", color: "#1a73e8", category: "Home",        showPin: true },
        { id: "cbd",           name: "Wellington CBD & Victoria Univ", lat: -41.2890, lng: 174.7770, icon: "🏛️", color: "#34a853", category: "Work/Study",  showPin: true }
    ],

    dayPlan: [
        { start: "00:00", end: "08:30", locationId: "home",          title: "Rest & Morning Briefing Review at 14 Essex St", type: "rest",    showOnCalendar: false },
        { start: "08:30", end: "13:00", locationId: "cbd",           title: "AI Graduate Applications & Wellington Tech Networking", type: "career",  showOnCalendar: true },
        { start: "13:00", end: "17:00", locationId: "cbd",           title: "Dashboard Refinement & Agent Development", type: "dev",     showOnCalendar: true },
        { start: "17:00", end: "24:00", locationId: "home",          title: "Evening Routine & Personal Project Work", type: "personal",showOnCalendar: true }
    ],

    todos: [
        { id: "t0", text: "Submit AI/Software Engineering graduate job applications in Wellington", tag: "Career", done: false },
        { id: "t1", text: "Prepare StudyLink 2027 student loan & allowance documentation (Due Dec 16)", tag: "Admin", done: false },
        { id: "t2", text: "Update Hermes dashboard briefing data and push to GitHub repository", tag: "Dev", done: true },
        { id: "t3", text: "Review morning tech news and AI research papers", tag: "Learning", done: true }
    ],

    dailySpotlight: {
        interestTopic: "Artificial Intelligence & Distributed Agent Systems",
        morningTask: "Execute daily career applications, follow up on tech networking, and polish code repositories.",
        factOfTheDay: "Wellington's high winds are caused by its location right in the path of the Roaring Forties wind belt compressed through the Cook Strait.",
        historyFact: "On 1 December 1913, Ford Motor Company introduced the world's first moving assembly line for mass-producing the Model T.",
        wordOfTheDay: {
            term: "Catalyst",
            pronunciation: "/ˈkætəlɪst/",
            definition: "A person or thing that precipitates an event or change."
        }
    },

    emailSummary: [
        { date: "1 Dec 2026, 08:00 NZDT", title: "Hermes Cron: Automated Daily Sync", description: "Dashboard updated and verified on GitHub repository.", important: false },
        { date: "25 Nov 2026, 00:01 NZST", title: "StudyLink: 2027 Application Reminder", description: "Reminder to apply for your student allowance and loan before 16 December.", important: true }
    ]
};