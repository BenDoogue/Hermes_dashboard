/**
 * HERMES DASHBOARD — DAILY BRIEFING & WELLINGTON MAP CONFIG
 * =========================================================
 * Updated for Saturday, 5 December 2026
 * Schedule: AI career applications, ongoing software development, and dashboard sync.
 */
window.BRIEFING_DATA = {
    version: "2026-12-05-v1",
    dateLabel: "Saturday, 5 Dec 2026 (NZDT)",

    animation: {
        defaultLoopSeconds: 24,
        startHour: 9.0,
        mapCenter: [-41.2895, 174.7815],
        mapZoom: 13.5
    },

    weather: {
        autoFetchLive: true,
        summary: "Warm early summer Saturday in Wellington with clear skies and moderate nor'wester winds, reaching a high of 20°C in the afternoon.",
        sunriseHour: 5.60,
        sunsetHour: 20.45,
        timeline: [
            { hour: 0,  tempC: 14, condition: "Clear Night",           type: "clear",         cloudCover: 10, windKmh: 25, windDirDeg: 320, windLabel: "NW",  precipMm: 0 },
            { hour: 4,  tempC: 13, condition: "Cool Pre-Dawn",          type: "clear",         cloudCover: 10, windKmh: 24, windDirDeg: 320, windLabel: "NW",  precipMm: 0 },
            { hour: 7,  tempC: 16, condition: "Sunny Morning",          type: "clear",         cloudCover: 15, windKmh: 28, windDirDeg: 315, windLabel: "NW",  precipMm: 0 },
            { hour: 10, tempC: 18, condition: "Bright Nor'wester",      type: "partly_cloudy", cloudCover: 20, windKmh: 32, windDirDeg: 320, windLabel: "NW",  precipMm: 0 },
            { hour: 13, tempC: 20, condition: "Warm Afternoon Peak",    type: "partly_cloudy", cloudCover: 25, windKmh: 35, windDirDeg: 310, windLabel: "NW",  precipMm: 0 },
            { hour: 15, tempC: 20, condition: "Breezy Sunshine",        type: "partly_cloudy", cloudCover: 25, windKmh: 38, windDirDeg: 320, windLabel: "NW",  precipMm: 0 },
            { hour: 17, tempC: 19, condition: "Pleasant Evening",       type: "clear",         cloudCover: 15, windKmh: 32, windDirDeg: 320, windLabel: "NW",  precipMm: 0 },
            { hour: 20, tempC: 17, condition: "Clear Dusk",             type: "clear",         cloudCover: 10, windKmh: 28, windDirDeg: 325, windLabel: "NW",  precipMm: 0 },
            { hour: 23, tempC: 16, condition: "Calm Night",             type: "clear",         cloudCover: 10, windKmh: 25, windDirDeg: 330, windLabel: "NNW", precipMm: 0 }
        ]
    },

    locations: [
        { id: "home",          name: "Home Base (14 Essex Street)",    lat: -41.2995, lng: 174.7735, icon: "🏠", color: "#1a73e8", category: "Home",        showPin: true },
        { id: "cbd",           name: "Wellington CBD & Victoria Univ", lat: -41.2890, lng: 174.7770, icon: "🏛️", color: "#34a853", category: "Work/Study",  showPin: true }
    ],

    dayPlan: [
        { start: "00:00", end: "08:30", locationId: "home",          title: "Rest & Weekend Morning Routine at 14 Essex St", type: "rest",    showOnCalendar: false },
        { start: "08:30", end: "13:00", locationId: "cbd",           title: "AI & Software Engineering Portfolio Work", type: "career",  showOnCalendar: true },
        { start: "13:00", end: "17:00", locationId: "cbd",           title: "Dashboard Refinement & Agent Automation", type: "dev",     showOnCalendar: true },
        { start: "17:00", end: "24:00", locationId: "home",          title: "Weekend Evening Routine & Personal Projects", type: "personal",showOnCalendar: true }
    ],

    todos: [
        { id: "t0", text: "Submit AI/Software Engineering graduate job applications in Wellington", tag: "Career", done: false },
        { id: "t1", text: "Prepare StudyLink 2027 student loan & allowance documentation (Due Dec 16)", tag: "Admin", done: false },
        { id: "t2", text: "Update Hermes dashboard briefing data and push to GitHub repository", tag: "Dev", done: true },
        { id: "t3", text: "Review morning tech news and AI research papers", tag: "Learning", done: true }
    ],

    dailySpotlight: {
        interestTopic: "Artificial Intelligence & Distributed Agent Systems",
        morningTask: "Execute weekend project updates, review technical portfolio, and polish code repositories.",
        factOfTheDay: "Wellington's high winds are caused by its location right in the path of the Roaring Forties wind belt compressed through the Cook Strait.",
        historyFact: "On 5 December 1933, Prohibition in the United States ended with the ratification of the Twenty-first Amendment.",
        wordOfTheDay: {
            term: "Resilience",
            pronunciation: "/rɪˈzɪliəns/",
            definition: "The capacity to recover quickly from difficulties; toughness."
        }
    },

    emailSummary: [
        { date: "5 Dec 2026, 16:00 NZDT", title: "Hermes Cron: Automated Daily Sync", description: "Dashboard updated with Saturday briefing data and verified on GitHub.", important: false },
        { date: "25 Nov 2026, 00:01 NZST", title: "StudyLink: 2027 Application Reminder", description: "Reminder to apply for your student allowance and loan before 16 December.", important: true }
    ]
};
