/* ==========================================================================
   TOURNAMENT DATA
   ========================================================================== */

// Countdown Target: 15 Days from Current Time (2026-07-11T14:10:37+05:30)
const COUNTDOWN_TARGET = new Date("July 26, 2026 14:10:37 GMT+0530").getTime();

// Featured Grandmasters
const GRANDMASTERS = [
    {
        name: "Nishant Choudhary",
        elo: 2154,
        country: "India",
        flag: "in",
        title: "Regional Champion",
        bio: "A dominant force in the regional circuit. Nishant is known for his aggressive opening preparation and razor-sharp tactical instincts."
    },
    {
        name: "Mohit Jakhar",
        elo: 2087,
        country: "India",
        flag: "in",
        title: "State Finalist",
        bio: "Celebrated for his endgame precision and calm demeanor under pressure. Mohit is a consistent top performer in state-level tournaments."
    },
    {
        name: "Tanishq Soni",
        elo: 2043,
        country: "India",
        flag: "in",
        title: "Rising Star",
        bio: "One of the most promising young players in India. Tanishq combines deep positional understanding with creative tactical play."
    },
    {
        name: "Ankit",
        elo: 1985,
        country: "India",
        flag: "in",
        title: "Club Champion",
        bio: "A versatile player equally dangerous in classical and blitz formats. Ankit's unpredictable style keeps opponents constantly guessing."
    },
    {
        name: "Hardik Choudhary",
        elo: 1962,
        country: "India",
        flag: "in",
        title: "Tactical Specialist",
        bio: "Known for launching devastating kingside attacks. Hardik's bold, sacrificial play has earned him a reputation as a fan favourite."
    },
    {
        name: "Naman Yadav",
        elo: 1934,
        country: "India",
        flag: "in",
        title: "Positional Expert",
        bio: "A patient and methodical strategist. Naman excels in grinding opponents down in complex endgames with remarkable accuracy."
    },
    {
        name: "Junaid Khan",
        elo: 1910,
        country: "India",
        flag: "in",
        title: "Blitz Specialist",
        bio: "Lightning-fast in rapid and blitz formats. Junaid is renowned for his ability to generate counterplay from seemingly inferior positions."
    },
    {
        name: "Mehil Saini",
        elo: 1876,
        country: "India",
        flag: "in",
        title: "Qualifier Star",
        bio: "A determined competitor who excels in qualifying rounds. Mehil's fighting spirit and never-give-up attitude inspire players of all levels."
    }
];

// Leaderboard Standings (Group A)
const STANDINGS = [
    { rank: 1, name: "Nishant Choudhary", elo: 2154, country: "in", points: 4.5, wins: 3, draws: 3, losses: 0, sb: 13.75 },
    { rank: 2, name: "Mohit Jakhar", elo: 2087, country: "in", points: 4.0, wins: 2, draws: 4, losses: 0, sb: 12.00 },
    { rank: 3, name: "Tanishq Soni", elo: 2043, country: "in", points: 3.5, wins: 2, draws: 3, losses: 1, sb: 10.25 },
    { rank: 4, name: "Ankit", elo: 1985, country: "in", points: 3.0, wins: 1, draws: 4, losses: 1, sb: 9.50 },
    { rank: 5, name: "Hardik Choudhary", elo: 1962, country: "in", points: 3.0, wins: 1, draws: 4, losses: 1, sb: 8.75 },
    { rank: 6, name: "Naman Yadav", elo: 1934, country: "in", points: 2.5, wins: 0, draws: 5, losses: 1, sb: 7.50 },
    { rank: 7, name: "Junaid Khan", elo: 1910, country: "in", points: 2.0, wins: 0, draws: 4, losses: 2, sb: 6.00 },
    { rank: 8, name: "Mehil Saini", elo: 1876, country: "in", points: 1.5, wins: 0, draws: 3, losses: 3, sb: 4.50 }
];

// Tournament Schedule Timeline
const SCHEDULE = [
    {
        date: "July 26",
        hour: "12:00 UTC",
        title: "Opening Ceremony",
        desc: "Introduction of players, drawing of lots, and introductory press conference.",
        type: "media",
        status: "upcoming"
    },
    {
        date: "July 27",
        hour: "14:00 UTC",
        title: "Round 1 Matches",
        desc: "Classical games commence. Matchups drawn during opening ceremony.",
        type: "match",
        status: "upcoming"
    },
    {
        date: "July 28",
        hour: "14:00 UTC",
        title: "Round 2 Matches",
        desc: "Classical group matches continue.",
        type: "match",
        status: "upcoming"
    },
    {
        date: "July 29",
        hour: "18:00 UTC",
        title: "Masterclass & Press Conference",
        desc: "Grandmaster breakdown of Rounds 1 & 2. Q&A session with the press.",
        type: "media",
        status: "upcoming"
    },
    {
        date: "July 30",
        hour: "14:00 UTC",
        title: "Round 3 Matches",
        desc: "Classical group matches continue.",
        type: "match",
        status: "upcoming"
    },
    {
        date: "July 31",
        hour: "14:00 UTC",
        title: "Round 4 Matches",
        desc: "Classical group matches continue.",
        type: "match",
        status: "upcoming"
    }
];

/* ==========================================================================
   KASPAROV VS TOPALOV (1999) - GAME REPLAY DATA
   ========================================================================== */

// Initial board layout
const INITIAL_BOARD = [
    ['r', 'n', 'b', 'q', 'k', 'b', 'n', 'r'], // row 0 (black pieces)
    ['p', 'p', 'p', 'p', 'p', 'p', 'p', 'p'], // row 1 (black pawns)
    ['',  '',  '',  '',  '',  '',  '',  ''],
    ['',  '',  '',  '',  '',  '',  '',  ''],
    ['',  '',  '',  '',  '',  '',  '',  ''],
    ['',  '',  '',  '',  '',  '',  '',  ''],
    ['P', 'P', 'P', 'P', 'P', 'P', 'P', 'P'], // row 6 (white pawns)
    ['R', 'N', 'B', 'Q', 'K', 'B', 'N', 'R']  // row 7 (white pieces)
];

const GAME_MOVES = [
    { notation: "e4", from: [6, 4], to: [4, 4], comment: "Kasparov opens with his signature King's pawn move, signaling aggressive intentions." },
    { notation: "d6", from: [1, 3], to: [2, 3], comment: "Topalov replies with d6, setting up the robust Pirc Defense." },
    { notation: "d4", from: [6, 3], to: [4, 3], comment: "White grabs the center with d4, a standard response against the Pirc." },
    { notation: "Nf6", from: [0, 6], to: [2, 5], comment: "Black develops a knight, putting pressure on White's e4 pawn." },
    { notation: "Nc3", from: [7, 1], to: [5, 2], comment: "White defends e4 and develops the Queen's knight." },
    { notation: "g6", from: [1, 6], to: [2, 6], comment: "Topalov prepares to fianchetto his dark-squared bishop to g7." },
    { notation: "Be3", from: [7, 2], to: [5, 4], comment: "Kasparov develops the bishop to e3, aiming for the English Attack structure." },
    { notation: "Bg7", from: [0, 5], to: [1, 6], comment: "The bishop occupies the long diagonal, defending the king." },
    { notation: "Qd2", from: [7, 3], to: [6, 3], comment: "Prepares queenside castling and threatens Bh6 to trade off Black's key bishop." },
    { notation: "c6", from: [1, 2], to: [2, 2], comment: "Black controls d5 and prepares potential b5 expansion on the queenside." },
    { notation: "f3", from: [6, 5], to: [5, 5], comment: "Solidifies e4 and prevents any annoying Ng4 jumps by Black." },
    { notation: "b5", from: [1, 1], to: [3, 1], comment: "Topalov expands aggressively on the queenside, initiating counterplay." },
    { notation: "Nge2", from: [7, 6], to: [6, 4], comment: "Develops the knight to e2, maintaining flexibility for king safety." },
    { notation: "Nbd7", from: [0, 1], to: [2, 3], comment: "The knight is developed to d7, reinforcing the center." },
    { notation: "Bh6", from: [5, 4], to: [2, 7], comment: "Kasparov immediately challenges the key defender of the Black king." },
    { notation: "Bxh6", from: [1, 6], to: [2, 7], comment: "Topalov accepts the exchange of dark-squared bishops.", capture: 'B' },
    { notation: "Qxh6", from: [6, 3], to: [2, 7], comment: "The White queen occupies h6, creating weaknesses around the black king.", capture: 'b' },
    { notation: "Bb7", from: [0, 2], to: [1, 1], comment: "Topalov develops his remaining bishop, pointing directly at White's kingside." },
    { notation: "a3", from: [6, 0], to: [5, 0], comment: "A prophylactic move preventing a b4 push that could disrupt White's setup." },
    { notation: "e5", from: [1, 4], to: [3, 4], comment: "Topalov strikes in the center, challenging White's spatial advantage." },
    { notation: "O-O-O", from: [7, 4], to: [7, 2], special: "castle-white-queen", comment: "Kasparov castles queenside, signaling opposite side castling and an incoming tactical storm." },
    { notation: "Qe7", from: [0, 3], to: [1, 4], comment: "Unpins the d-pawn and prepares for castling queenside." },
    { notation: "Kb1", from: [7, 2], to: [7, 1], comment: "A classic safety move, moving the King off the semi-open c-file." },
    { notation: "a6", from: [1, 0], to: [2, 0], comment: "Topalov further secures his queenside pawns before castling." },
    { notation: "Nc1", from: [6, 4], to: [7, 2], comment: "A maneuvers redirecting the knight to b3 or d3, reinforcing the center." },
    { notation: "O-O-O", from: [0, 4], to: [0, 2], special: "castle-black-queen", comment: "Both kings now rest on the queenside. The battlefield is set." },
    { notation: "Nb3", from: [7, 2], to: [5, 1], comment: "The knight eyes a5 and c5, key squares in Black's territory." },
    { notation: "exd4", from: [3, 4], to: [4, 3], comment: "Topalov opens the e-file and d-file, initiating tactical skirmishes.", capture: 'P' },
    { notation: "Rxd4", from: [7, 3], to: [4, 3], comment: "Kasparov recaptures with the rook, actively placing it in the center.", capture: 'p' },
    { notation: "c5", from: [2, 2], to: [3, 2], comment: "Black drives the white rook back while gaining space." },
    { notation: "Rd1", from: [4, 3], to: [7, 3], comment: "The rook retreats, maintaining the defensive layout." },
    { notation: "Nb6", from: [2, 3], to: [2, 1], comment: "Topalov relocates the knight, preparing to contest the open d-file." },
    { notation: "g3", from: [6, 6], to: [5, 6], comment: "Kasparov clears the way for his light-squared bishop." },
    { notation: "Kb8", from: [0, 2], to: [0, 1], comment: "Topalov puts his king in a safer spot, matching Kasparov's earlier Kb1." },
    { notation: "Na5", from: [5, 1], to: [3, 0], comment: "The knight jumps forward, attacking c6 and b7." },
    { notation: "Ba8", from: [1, 1], to: [0, 0], comment: "The bishop retreats to safety, preserving the long-range pressure." },
    { notation: "Bh3", from: [7, 5], to: [5, 7], comment: "Develops the bishop to a strong diagonal pointing at d7." },
    { notation: "d5", from: [2, 3], to: [3, 3], comment: "Topalov pushes in the center, challenging White's spatial bind." },
    { notation: "Qf4+", from: [2, 7], to: [4, 5], comment: "Kasparov delivers a check, forcing the black king to a less secure square." },
    { notation: "Ka7", from: [0, 1], to: [1, 0], comment: "The king retreats to the corner file." },
    { notation: "Rhe1", from: [7, 7], to: [7, 4], comment: "Brings the final rook to the semi-open e-file. All white forces are active." },
    { notation: "d4", from: [3, 3], to: [4, 3], comment: "Topalov pushes, looking to block the white pieces." },
    { notation: "Nd5", from: [5, 2], to: [3, 3], comment: "A brilliant knight sacrifice in the center to open up the lines." },
    { notation: "Nbxd5", from: [2, 1], to: [3, 3], comment: "Topalov accepts the knight. The game reaches peak complexity.", capture: 'N' },
    { notation: "exd5", from: [4, 4], to: [3, 3], comment: "Kasparov recaptures, threatening Black's knight on d7.", capture: 'n' },
    { notation: "Qd6", from: [1, 4], to: [2, 3], comment: "The black queen moves to block the d-file and pressure White's center." },
    { notation: "Rxd4!!", from: [7, 3], to: [4, 3], comment: "The legendary sacrifice! Kasparov gives up a whole rook for structural destruction.", capture: 'p' },
    { notation: "cxd4", from: [3, 2], to: [4, 3], comment: "Topalov accepts the sacrifice. White's attack is now fully unlocked.", capture: 'R' },
    { notation: "Re7+!", from: [7, 4], to: [1, 4], comment: "The follow-up! A crushing rook invasion check, protected by the h3 bishop." },
    { notation: "Kb6", from: [1, 0], to: [2, 1], comment: "The black king has to run. Taking the rook with the queen is losing." },
    { notation: "Qxd4+", from: [4, 5], to: [4, 3], comment: "The queen recaptures with check, pulling the black king further out.", capture: 'p' },
    { notation: "Kxa5", from: [2, 1], to: [3, 0], comment: "The king is forced to capture the white knight on a5, exposed to the world.", capture: 'N' },
    { notation: "b4+", from: [6, 1], to: [4, 1], comment: "Another check. The king is driven into the white territory." },
    { notation: "Ka4", from: [3, 0], to: [4, 0], comment: "The king marches to a4, seeking safety behind white's lines." },
    { notation: "Qc3", from: [4, 3], to: [5, 2], comment: "Kasparov prepares mate threats on b3 and c5." },
    { notation: "Qxd5", from: [2, 3], to: [3, 3], comment: "Topalov tries to defend and take the d5 pawn.", capture: 'P' },
    { notation: "Ra7", from: [1, 4], to: [1, 0], comment: "Threatens mate on a6 or c7." },
    { notation: "Bb7", from: [0, 0], to: [1, 1], comment: "Topalov blocks the a-file and defends the key square." },
    { notation: "Rxb7", from: [1, 0], to: [1, 1], comment: "Kasparov eliminates the defender.", capture: 'b' },
    { notation: "Qc4", from: [3, 3], to: [4, 2], comment: "Topalov moves his queen to coordinate a counter-attack and defend." },
    { notation: "Qxf6", from: [5, 2], to: [2, 5], comment: "Kasparov captures the black knight, keeping up the pressure.", capture: 'n' },
    { notation: "Kxa3", from: [4, 0], to: [5, 0], comment: "The black king takes a pawn, now incredibly far down the board.", capture: 'P' },
    { notation: "Qxa6+", from: [2, 5], to: [2, 0], comment: "Check. The white queen keeps hunting.", capture: 'p' },
    { notation: "Kxb4", from: [5, 0], to: [4, 1], comment: "The king captures another pawn. A truly historic king march.", capture: 'P' },
    { notation: "c3+!", from: [6, 2], to: [5, 2], comment: "Defensive pawn check, pulling the king further in." },
    { notation: "Kxc3", from: [4, 1], to: [5, 2], comment: "The king takes the c3 pawn. The king is now on c3!", capture: 'P' },
    { notation: "Qa1+", from: [2, 0], to: [7, 0], comment: "The queen swings back to the 1st rank with check." },
    { notation: "Kd2", from: [5, 2], to: [6, 3], comment: "The king slips to d2." },
    { notation: "Qb2+", from: [7, 0], to: [6, 1], comment: "Check. Keeping the king pinned." },
    { notation: "Kd1", from: [6, 3], to: [7, 3], comment: "The king is driven all the way to d1." },
    { notation: "Bf1!", from: [5, 7], to: [7, 5], comment: "A brilliant quiet bishop retreat. Threatens mate in one with Rd7." },
    { notation: "Rd2", from: [0, 3], to: [6, 3], comment: "Topalov defends the mating square." },
    { notation: "Rd7!", from: [1, 1], to: [1, 3], comment: "The final blow. White sacrifices the rook to force Black's pieces away." },
    { notation: "Rxd7", from: [6, 3], to: [1, 3], comment: "Topalov recaptures, but now his defense falls.", capture: 'R' },
    { notation: "Bxc4", from: [7, 5], to: [4, 2], comment: "Kasparov captures the black queen! The king march ends.", capture: 'q' },
    { notation: "bxc4", from: [3, 1], to: [4, 2], comment: "Topalov recaptures the bishop.", capture: 'B' },
    { notation: "Qxh8", from: [6, 1], to: [0, 7], comment: "The white queen cleans up the rook. material balance is restored, but White wins.", capture: 'r' },
    { notation: "Rd3", from: [1, 3], to: [5, 3], comment: "Topalov moves the rook to support his c-pawns." },
    { notation: "Qa8", from: [0, 7], to: [0, 0], comment: "The queen targets the a-pawns." },
    { notation: "c3", from: [4, 2], to: [5, 2], comment: "Black pushes his c-pawn, trying to create counterplay." },
    { notation: "Qa4+", from: [0, 0], to: [4, 0], comment: "Check. Driving the black king further away." },
    { notation: "Ke1", from: [7, 3], to: [7, 4], comment: "The king steps to e1." },
    { notation: "f4", from: [5, 5], to: [4, 5], comment: "White expands on the kingside." },
    { notation: "f5", from: [1, 5], to: [3, 5], comment: "Black blocks White's push." },
    { notation: "Kc1", from: [7, 1], to: [7, 0], comment: "A quiet king safety move by Kasparov." },
    { notation: "Rd2", from: [5, 3], to: [6, 3], comment: "Black rook tries to get active on the second rank." },
    { notation: "Qa7", from: [4, 0], to: [1, 0], comment: "Kasparov plays Qa7. Topalov resigns! White has a completely winning endgame. A masterpiece." }
];

/* ==========================================================================
   APP CONTROLLER CODE
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
    // Initialization Calls
    initThemeToggle();
    initNavbarScroll();
    initCountdown();
    initFeaturedPlayers();
    initStandingsTable();
    initScheduleList();
    initScheduleFilters();
    initStandingsTabs();
    initModalEvents();
    initChessGameReplay();
});

/**
 * Sticky Navbar styling on scroll
 */
function initNavbarScroll() {
    const header = document.getElementById("header");
    window.addEventListener("scroll", () => {
        if (window.scrollY > 50) {
            header.classList.add("scrolled");
        } else {
            header.classList.remove("scrolled");
        }
    });
}

/**
 * Countdown timer logic
 */
function initCountdown() {
    const daysEl = document.getElementById("days");
    const hoursEl = document.getElementById("hours");
    const minutesEl = document.getElementById("minutes");
    const secondsEl = document.getElementById("seconds");

    function updateTimer() {
        const now = new Date().getTime();
        const distance = COUNTDOWN_TARGET - now;

        if (distance < 0) {
            clearInterval(timerInterval);
            document.getElementById("countdown-container").innerHTML = `
                <div class="tag-badge" style="background: rgba(0, 242, 254, 0.1); border-color: var(--accent-cyan); color: var(--accent-cyan);">
                    <span class="live-dot-pulse"></span> TOURNAMENT IS LIVE NOW
                </div>
            `;
            return;
        }

        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);

        daysEl.textContent = String(days).padStart(2, "0");
        hoursEl.textContent = String(hours).padStart(2, "0");
        minutesEl.textContent = String(minutes).padStart(2, "0");
        secondsEl.textContent = String(seconds).padStart(2, "0");
    }

    updateTimer(); // Initial call
    const timerInterval = setInterval(updateTimer, 1000);
}

/**
 * Renders Featured players grid with geometric SVG avatars (Clean, stable, no network required)
 */
function initFeaturedPlayers() {
    const grid = document.getElementById("players-grid");
    if (!grid) return;

    GRANDMASTERS.forEach(gm => {
        const initials = gm.name.split(" ").map(n => n[0]).join("");
        // Create an interesting colorful gradient SVG monogram as avatar
        const svgAvatar = `
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="100%" height="100%">
                <defs>
                    <linearGradient id="grad-${initials}" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" style="stop-color:#0E1420;stop-opacity:1" />
                        <stop offset="100%" style="stop-color:#1E293B;stop-opacity:1" />
                    </linearGradient>
                    <radialGradient id="glow-${initials}" cx="50%" cy="30%" r="50%">
                        <stop offset="0%" style="stop-color:#D4AF37;stop-opacity:0.25" />
                        <stop offset="100%" style="stop-color:#D4AF37;stop-opacity:0" />
                    </radialGradient>
                </defs>
                <rect width="100" height="100" fill="url(#grad-${initials})" />
                <circle cx="50" cy="50" r="35" fill="none" stroke="#D4AF37" stroke-width="1" stroke-dasharray="3 3" opacity="0.4"/>
                <circle cx="50" cy="50" r="42" fill="url(#glow-${initials})" />
                <text x="50" y="58" font-family="'Cinzel', serif" font-size="28" font-weight="bold" fill="#D4AF37" text-anchor="middle" letter-spacing="1">
                    ${initials}
                </text>
                <!-- Corner decorative lines -->
                <path d="M 5,5 L 15,5 M 5,5 L 5,15" stroke="rgba(212,175,55,0.3)" stroke-width="1"/>
                <path d="M 95,5 L 85,5 M 95,5 L 95,15" stroke="rgba(212,175,55,0.3)" stroke-width="1"/>
                <path d="M 5,95 L 15,95 M 5,95 L 5,85" stroke="rgba(212,175,55,0.3)" stroke-width="1"/>
                <path d="M 95,95 L 85,95 M 95,95 L 95,85" stroke="rgba(212,175,55,0.3)" stroke-width="1"/>
            </svg>
        `;

        const flagCode = gm.flag;
        const card = document.createElement("div");
        card.className = "player-card";
        card.innerHTML = `
            <div class="player-image-wrapper">
                <div class="player-card-img-placeholder">${svgAvatar}</div>
                <div class="player-card-badge">${gm.title}</div>
            </div>
            <div class="player-card-details">
                <h3 class="player-card-title">
                    <img src="https://flagcdn.com/w20/${flagCode}.png" alt="${gm.country}" class="flag-icon">
                    ${gm.name}
                </h3>
                <div class="player-card-meta">
                    <span>FIDE Elo: <strong>${gm.elo}</strong></span>
                    <span>${gm.country}</span>
                </div>
                <p class="player-card-bio">${gm.bio}</p>
            </div>
        `;
        grid.appendChild(card);
    });
}

/**
 * Dynamically fills Standings Leaderboard table
 */
function initStandingsTable() {
    const tbody = document.getElementById("standings-tbody");
    if (!tbody) return;

    STANDINGS.forEach(player => {
        const row = document.createElement("tr");
        row.innerHTML = `
            <td class="rank">#${player.rank}</td>
            <td>
                <div class="player-cell">
                    <div class="player-avatar-mini" style="width:28px; height:28px; display:inline-flex; align-items:center; justify-content:center; background:#161F33; border:1px solid #D4AF37; border-radius:50%; font-size:10px; font-weight:700; color:#D4AF37; margin-right:8px;">
                        ${player.name.split(" ").map(n=>n[0]).join("")}
                    </div>
                    <span class="player-name-bold">${player.name}</span>
                </div>
            </td>
            <td>${player.elo}</td>
            <td>
                <img src="https://flagcdn.com/w20/${player.country}.png" alt="Country Flag" class="flag-icon">
            </td>
            <td style="font-weight:700; color:var(--accent-gold);">${player.points}</td>
            <td>${player.wins}</td>
            <td>${player.draws}</td>
            <td>${player.losses}</td>
            <td style="color:var(--text-secondary);">${player.sb.toFixed(2)}</td>
        `;
        tbody.appendChild(row);
    });
}

/**
 * Dynamically renders Schedule matches & media events
 */
function initScheduleList() {
    const listEl = document.getElementById("schedule-list");
    if (!listEl) return;

    listEl.innerHTML = "";

    SCHEDULE.forEach(item => {
        const icon = item.type === "match" ? "fa-chess-board" : "fa-microphone-lines";
        const badgeClass = item.status;
        
        const card = document.createElement("div");
        card.className = "schedule-item";
        card.setAttribute("data-type", item.type);
        card.innerHTML = `
            <div class="schedule-time-box">
                <span class="schedule-date">${item.date}</span>
                <span class="schedule-hour"><i class="fa-regular fa-clock"></i> ${item.hour}</span>
            </div>
            <div class="schedule-info-box">
                <h4 class="schedule-event-title"><i class="fa-solid ${icon} icon-accent" style="color:var(--accent-gold); margin-right:8px;"></i> ${item.title}</h4>
                <p class="schedule-desc">${item.desc}</p>
            </div>
            <div class="schedule-status-box">
                <span class="status-badge ${badgeClass}">${item.status}</span>
            </div>
        `;
        listEl.appendChild(card);
    });
}

/**
 * Controls filter button switching for Schedule
 */
function initScheduleFilters() {
    const filters = document.querySelectorAll(".filter-btn");
    const scheduleItems = () => document.querySelectorAll(".schedule-item");

    filters.forEach(btn => {
        btn.addEventListener("click", () => {
            filters.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");

            const filterVal = btn.getAttribute("data-filter");

            scheduleItems().forEach(item => {
                const itemType = item.getAttribute("data-type");
                if (filterVal === "all" || itemType === filterVal) {
                    item.style.display = "grid";
                } else {
                    item.style.display = "none";
                }
            });
        });
    });
}

/**
 * Handles Tab navigation switching between Standings Group Table and Playoff Bracket
 */
function initStandingsTabs() {
    const tabBtns = document.querySelectorAll(".tab-btn");
    const tabContents = document.querySelectorAll(".tab-content");

    tabBtns.forEach(btn => {
        btn.addEventListener("click", () => {
            tabBtns.forEach(b => b.classList.remove("active"));
            tabContents.forEach(c => c.classList.remove("active"));

            btn.classList.add("active");
            const tabId = btn.getAttribute("data-tab");
            document.getElementById(tabId).classList.add("active");
        });
    });
}

/**
 * Setup modal interactions: Open/Close/Form Submit
 */
function initModalEvents() {
    const modal = document.getElementById("registration-modal");
    const openBtns = document.querySelectorAll(".open-modal-btn");
    const closeBtn = document.getElementById("modal-close-btn");
    const form = document.getElementById("registration-form");
    const successToast = document.getElementById("success-toast");

    const openModal = () => modal.classList.add("active");
    const closeModal = () => modal.classList.remove("active");

    openBtns.forEach(btn => btn.addEventListener("click", openModal));
    closeBtn.addEventListener("click", closeModal);

    // Close when clicking overlay backdrop
    modal.addEventListener("click", (e) => {
        if (e.target === modal) closeModal();
    });

    // Form Submission & Success Trigger
    form.addEventListener("submit", (e) => {
        e.preventDefault();
        closeModal();

        // Reset form
        form.reset();

        // Trigger Success Toast banner
        successToast.classList.add("active");
        setTimeout(() => {
            successToast.classList.remove("active");
        }, 4000);
    });

    // Newsletter footer form submit
    const newsletterForm = document.getElementById("newsletter-form");
    newsletterForm.addEventListener("submit", (e) => {
        e.preventDefault();
        alert("Thank you for subscribing to the Chess Championship newsletter!");
        newsletterForm.reset();
    });
}

/**
 * Dark/Light Mode Theme Toggle
 */
function initThemeToggle() {
    const toggleBtn = document.getElementById("theme-toggle-btn");
    if (!toggleBtn) return;

    // Check system preference or localStorage
    const savedTheme = localStorage.getItem("theme");
    const systemPrefersLight = window.matchMedia("(prefers-color-scheme: light)").matches;
    
    if (savedTheme === "light" || (!savedTheme && systemPrefersLight)) {
        document.body.classList.add("light-theme");
        toggleBtn.innerHTML = `<i class="fa-solid fa-sun"></i>`;
    } else {
        document.body.classList.remove("light-theme");
        toggleBtn.innerHTML = `<i class="fa-solid fa-moon"></i>`;
    }

    toggleBtn.addEventListener("click", () => {
        const isCurrentlyLight = document.body.classList.toggle("light-theme");
        if (isCurrentlyLight) {
            localStorage.setItem("theme", "light");
            toggleBtn.innerHTML = `<i class="fa-solid fa-sun"></i>`;
        } else {
            localStorage.setItem("theme", "dark");
            toggleBtn.innerHTML = `<i class="fa-solid fa-moon"></i>`;
        }
    });
}

/* ==========================================================================
   INTERACTIVE CHESSBOARD VIEWER ENGINE
   ========================================================================== */

function initChessGameReplay() {
    const boardEl = document.getElementById("chessboard");
    const notationPanel = document.getElementById("moves-list");
    const commentaryText = document.getElementById("commentary-text");
    
    // Controls Buttons
    const btnFirst = document.getElementById("ctrl-first");
    const btnPrev = document.getElementById("ctrl-prev");
    const btnPlay = document.getElementById("ctrl-play");
    const btnNext = document.getElementById("ctrl-next");
    const btnLast = document.getElementById("ctrl-last");

    // Board configuration history
    let boardHistory = [];
    let whiteCapturesHistory = []; // Captured Black pieces
    let blackCapturesHistory = []; // Captured White pieces
    let currentPlyIndex = 0; // Current step index
    let playIntervalId = null;

    // Piece character mapping to unicode Chess Symbols (Filled styled with CSS)
    const unicodePieces = {
        'k': '♚', 'q': '♛', 'r': '♜', 'b': '♝', 'n': '♞', 'p': '♟',
        'K': '♚', 'Q': '♛', 'R': '♜', 'B': '♝', 'N': '♞', 'P': '♟'
    };

    /**
     * Deep clones board matrix
     */
    function cloneBoard(matrix) {
        return matrix.map(row => [...row]);
    }

    /**
     * Executes move modifications on board matrix
     */
    function makeMove(board, move) {
        const nextBoard = cloneBoard(board);
        const [fRow, fCol] = move.from;
        const [tRow, tCol] = move.to;
        const piece = nextBoard[fRow][fCol];

        nextBoard[fRow][fCol] = '';
        nextBoard[tRow][tCol] = piece;

        // Custom Castling logic
        if (move.special === 'castle-white-queen') {
            nextBoard[7][3] = 'R'; // Rook to d1
            nextBoard[7][0] = '';  // Remove from a1
        } else if (move.special === 'castle-black-queen') {
            nextBoard[0][3] = 'r'; // Rook to d8
            nextBoard[0][0] = '';  // Remove from a8
        }

        return nextBoard;
    }

    /**
     * Generates fully calculated array history of board states & capture lists
     */
    function precalculateHistory() {
        boardHistory = [];
        whiteCapturesHistory = [];
        blackCapturesHistory = [];

        // Ply 0: Initial Board State
        let currentBoard = cloneBoard(INITIAL_BOARD);
        boardHistory.push(currentBoard);
        whiteCapturesHistory.push([]);
        blackCapturesHistory.push([]);

        let runningWhiteCaptures = [];
        let runningBlackCaptures = [];

        // Loop matches move-by-move
        GAME_MOVES.forEach((move, index) => {
            const isWhitePly = (index % 2 === 0);
            
            // Check capture
            const [tRow, tCol] = move.to;
            const capturedTarget = currentBoard[tRow][tCol];
            
            if (capturedTarget && capturedTarget !== '') {
                if (isWhitePly) {
                    // White captures Black piece
                    runningWhiteCaptures.push(capturedTarget);
                } else {
                    // Black captures White piece
                    runningBlackCaptures.push(capturedTarget);
                }
            }

            // In some rare cases, castling or custom moves capture, but here the 'capture' key tells us if a piece was traded
            if (move.capture) {
                // Double check if captures list missed it due to manual adjustments
                const isCapsWhite = (move.capture === move.capture.toLowerCase()); // black pieces are lowercase
                if (isWhitePly && isCapsWhite && !runningWhiteCaptures.includes(move.capture)) {
                    runningWhiteCaptures.push(move.capture);
                } else if (!isWhitePly && !isCapsWhite && !runningBlackCaptures.includes(move.capture)) {
                    runningBlackCaptures.push(move.capture);
                }
            }

            // Apply move changes
            currentBoard = makeMove(currentBoard, move);
            boardHistory.push(currentBoard);
            whiteCapturesHistory.push([...runningWhiteCaptures]);
            blackCapturesHistory.push([...runningBlackCaptures]);
        });
    }

    /**
     * Initializes visual elements inside the 8x8 grid chessboard
     */
    function drawBoardSkeleton() {
        boardEl.innerHTML = "";
        for (let row = 0; row < 8; row++) {
            for (let col = 0; col < 8; col++) {
                const sq = document.createElement("div");
                sq.className = `square ${(row + col) % 2 === 0 ? "light" : "dark"}`;
                sq.setAttribute("data-row", row);
                sq.setAttribute("data-col", col);
                boardEl.appendChild(sq);
            }
        }
    }

    /**
     * Updates actual board squares, pieces, coordinates, and highlighted moves
     */
    function updateBoardUI() {
        const boardState = boardHistory[currentPlyIndex];
        const squares = boardEl.querySelectorAll(".square");

        squares.forEach(sq => {
            const row = parseInt(sq.getAttribute("data-row"));
            const col = parseInt(sq.getAttribute("data-col"));
            const pieceChar = boardState[row][col];

            // Clear previous items
            sq.innerHTML = "";
            sq.classList.remove("highlight-last-move");

            // Put piece inside
            if (pieceChar && pieceChar !== "") {
                const pieceEl = document.createElement("span");
                const isWhite = (pieceChar === pieceChar.toUpperCase());
                pieceEl.className = `piece ${isWhite ? "white" : "black"}`;
                pieceEl.innerHTML = unicodePieces[pieceChar] || pieceChar;
                sq.appendChild(pieceEl);
            }
        });

        // Apply highlighting to active move
        if (currentPlyIndex > 0) {
            const lastMove = GAME_MOVES[currentPlyIndex - 1];
            const [fRow, fCol] = lastMove.from;
            const [tRow, tCol] = lastMove.to;

            const fromSquare = boardEl.querySelector(`[data-row="${fRow}"][data-col="${fCol}"]`);
            const toSquare = boardEl.querySelector(`[data-row="${tRow}"][data-col="${tCol}"]`);

            if (fromSquare) fromSquare.classList.add("highlight-last-move");
            if (toSquare) toSquare.classList.add("highlight-last-move");

            // Update Commentary Text panel
            commentaryText.innerHTML = `<strong>${Math.ceil(currentPlyIndex / 2)}. ${lastMove.notation}</strong> - ${lastMove.commentary}`;
        } else {
            commentaryText.innerHTML = "Click \"Play\" or use the arrow buttons to step through this legendary match. Read Grandmaster analysis on every key move.";
        }

        // Render Capture Boxes
        renderCaptures();

        // Highlight selected move in the sidebar panel
        updateMovesListHighlight();
    }

    /**
     * Renders captured pieces for both White & Black players
     */
    function renderCaptures() {
        const whiteCapturedBox = document.getElementById("white-captured"); // Captured by White (Black pieces)
        const blackCapturedBox = document.getElementById("black-captured"); // Captured by Black (White pieces)

        const blackCapturedPieces = whiteCapturesHistory[currentPlyIndex] || [];
        const whiteCapturedPieces = blackCapturesHistory[currentPlyIndex] || [];

        whiteCapturedBox.innerHTML = blackCapturedPieces.map(p => unicodePieces[p] || "").join(" ");
        blackCapturedBox.innerHTML = whiteCapturedPieces.map(p => unicodePieces[p] || "").join(" ");
    }

    /**
     * Renders game notation text into sidebar scrolling panel
     */
    function populateMovesNotationPanel() {
        notationPanel.innerHTML = "";
        
        let rowDiv = null;
        GAME_MOVES.forEach((move, index) => {
            const moveNum = Math.floor(index / 2) + 1;
            const isWhiteMove = (index % 2 === 0);

            if (isWhiteMove) {
                rowDiv = document.createElement("div");
                rowDiv.className = "move-row";
                
                const numSpan = document.createElement("span");
                numSpan.className = "move-number";
                numSpan.textContent = `${moveNum}.`;
                rowDiv.appendChild(numSpan);

                const whiteSpan = document.createElement("span");
                whiteSpan.className = "move-white";
                whiteSpan.setAttribute("data-ply", index + 1);
                whiteSpan.textContent = move.notation;
                whiteSpan.addEventListener("click", () => jumpToPly(index + 1));
                rowDiv.appendChild(whiteSpan);
                
                notationPanel.appendChild(rowDiv);
            } else {
                const blackSpan = document.createElement("span");
                blackSpan.className = "move-black";
                blackSpan.setAttribute("data-ply", index + 1);
                blackSpan.textContent = move.notation;
                blackSpan.addEventListener("click", () => jumpToPly(index + 1));
                rowDiv.appendChild(blackSpan);
            }
        });
    }

    /**
     * Highlights current active ply in notation list
     */
    function updateMovesListHighlight() {
        const allSpans = notationPanel.querySelectorAll("span.move-white, span.move-black");
        allSpans.forEach(span => {
            const plyVal = parseInt(span.getAttribute("data-ply"));
            if (plyVal === currentPlyIndex) {
                span.classList.add("active");
                // Scroll into view if needed
                span.scrollIntoView({ block: "nearest", behavior: "smooth" });
            } else {
                span.classList.remove("active");
            }
        });
    }

    /**
     * Jump board representation directly to specific ply index
     */
    function jumpToPly(ply) {
        if (ply < 0) ply = 0;
        if (ply > GAME_MOVES.length) ply = GAME_MOVES.length;

        currentPlyIndex = ply;
        updateBoardUI();

        // Pause autoplay on manual interactions
        if (playIntervalId) {
            toggleAutoplay();
        }
    }

    /**
     * Steps chessboard one move forward
     */
    function stepForward() {
        if (currentPlyIndex < GAME_MOVES.length) {
            currentPlyIndex++;
            updateBoardUI();
        } else {
            // Reached last move, stop autoplay
            if (playIntervalId) {
                toggleAutoplay();
            }
        }
    }

    /**
     * Steps chessboard one move backward
     */
    function stepBackward() {
        if (currentPlyIndex > 0) {
            currentPlyIndex--;
            updateBoardUI();
        }
    }

    /**
     * Toggles Autoplay loops
     */
    function toggleAutoplay() {
        if (playIntervalId) {
            clearInterval(playIntervalId);
            playIntervalId = null;
            btnPlay.innerHTML = `<i class="fa-solid fa-play"></i> Play`;
            btnPlay.classList.remove("playing");
        } else {
            // If already at end, reset first
            if (currentPlyIndex === GAME_MOVES.length) {
                currentPlyIndex = 0;
                updateBoardUI();
            }
            btnPlay.innerHTML = `<i class="fa-solid fa-pause"></i> Pause`;
            btnPlay.classList.add("playing");
            playIntervalId = setInterval(stepForward, 1800);
        }
    }

    // Bind controls interactions
    btnFirst.addEventListener("click", () => jumpToPly(0));
    btnPrev.addEventListener("click", () => {
        stepBackward();
        if (playIntervalId) toggleAutoplay(); // pause
    });
    btnPlay.addEventListener("click", toggleAutoplay);
    btnNext.addEventListener("click", () => {
        stepForward();
        if (playIntervalId) toggleAutoplay(); // pause
    });
    btnLast.addEventListener("click", () => jumpToPly(GAME_MOVES.length));

    // Precalculate, Draw, and Show Initial
    precalculateHistory();
    drawBoardSkeleton();
    populateMovesNotationPanel();
    updateBoardUI();
}
