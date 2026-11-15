/**
 * HERMES DASHBOARD — DAILY BRIEFING & WELLINGTON MAP CONFIG
 * =========================================================
 * Demo data for the public portfolio page. Personal details have been removed.
 */
window.BRIEFING_DATA = {
    version: "2026-12-07-demo",
    dateLabel: "Monday, 7 Dec 2026 (NZDT)",

    animation: {
        defaultLoopSeconds: 24,
        startHour: 9.0,
        mapCenter: [-41.2865, 174.7762],
        mapZoom: 13.5
    },

    weather: {
        autoFetchLive: true,
        summary: "Windy and warm early summer Sunday in Wellington with sunny intervals and strong nor'wester winds, reaching a high of 20°C in the afternoon.",
        sunriseHour: 5.70,
        sunsetHour: 20.70,
        timeline: [
            { hour: 0,  tempC: 15, condition: "Windy Night",           type: "clear",         cloudCover: 30, windKmh: 30, windDirDeg: 330, windLabel: "NNW", precipMm: 0 },
            { hour: 4,  tempC: 15, condition: "Breezy Pre-Dawn",        type: "clear",         cloudCover: 30, windKmh: 30, windDirDeg: 340, windLabel: "N",   precipMm: 0 },
            { hour: 7,  tempC: 16, condition: "Sunny Intervals",        type: "partly_cloudy", cloudCover: 40, windKmh: 35, windDirDeg: 330, windLabel: "NNW", precipMm: 0 },
            { hour: 10, tempC: 17, condition: "Strong Nor'wester",      type: "partly_cloudy", cloudCover: 50, windKmh: 42, windDirDeg: 330, windLabel: "NNW", precipMm: 0 },
            { hour: 13, tempC: 18, condition: "Warm Gusty Afternoon",   type: "partly_cloudy", cloudCover: 45, windKmh: 48, windDirDeg: 330, windLabel: "NNW", precipMm: 0 },
            { hour: 15, tempC: 20, condition: "Peak Warmth & Wind",     type: "partly_cloudy", cloudCover: 40, windKmh: 52, windDirDeg: 330, windLabel: "NNW", precipMm: 0 },
            { hour: 17, tempC: 18, condition: "Breezy Late Afternoon",  type: "partly_cloudy", cloudCover: 50, windKmh: 52, windDirDeg: 330, windLabel: "NNW", precipMm: 0 },
            { hour: 20, tempC: 17, condition: "Windy Dusk",             type: "clear",         cloudCover: 30, windKmh: 48, windDirDeg: 330, windLabel: "NNW", precipMm: 0 },
            { hour: 23, tempC: 17, condition: "Breezy Night",           type: "clear",         cloudCover: 25, windKmh: 45, windDirDeg: 330, windLabel: "NNW", precipMm: 0 }
        ]
    },

    locations: [
        { id: "home",          name: "Wellington CBD",                 lat: -41.2865, lng: 174.7762, icon: "🏠", color: "#1a73e8", category: "Home",        showPin: true },
        { id: "cbd",           name: "Wellington Waterfront",          lat: -41.2847, lng: 174.7794, icon: "🏛️", color: "#34a853", category: "Work/Study",  showPin: true }
    ],

    dayPlan: [
        { start: "00:00", end: "08:30", locationId: "home",          title: "Rest & morning routine", type: "rest",    showOnCalendar: false },
        { start: "08:30", end: "13:00", locationId: "cbd",           title: "Portfolio and project work", type: "career",  showOnCalendar: true },
        { start: "13:00", end: "17:00", locationId: "cbd",           title: "Dashboard refinement and documentation", type: "dev",     showOnCalendar: true },
        { start: "17:00", end: "24:00", locationId: "home",          title: "Evening routine and personal projects", type: "personal",showOnCalendar: true }
    ],

    todos: [
        { id: "t0", text: "Review pull requests", tag: "Dev", done: false },
        { id: "t1", text: "Prepare weekly standup notes", tag: "Work", done: false },
        { id: "t2", text: "Update project documentation", tag: "Dev", done: true },
        { id: "t3", text: "Read a design case study", tag: "Learning", done: true }
    ],

    dailySpotlight: {
        interestTopic: "Artificial Intelligence & Distributed Agent Systems",
        morningTask: "Review today's project list, update the dashboard, and catch up on messages.",
        factOfTheDay: "Wellington's high winds are caused by its location right in the path of the Roaring Forties wind belt compressed through the Cook Strait.",
        historyFact: "On 6 December 1877, The Washington Post newspaper was first published in Washington, D.C.",
        wordOfTheDay: {
            term: "Momentum",
            pronunciation: "/məˈmɛntəm/",
            definition: "The impetus gained by a moving object; strength or force gained by motion or series of events."
        }
    },

    emailSummary: [
        { date: "7 Dec 2026, 09:15 NZDT", title: "Weekly standup notes", description: "Agenda for Monday's team standup, including project status and open questions.", important: false },
        { date: "7 Dec 2026, 08:02 NZDT", title: "Project update: dashboard demo", description: "A reminder that the public demo build is ready for review this afternoon.", important: true }
    ]
};
