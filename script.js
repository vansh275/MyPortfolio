// Project Data
const projects = [
    {
        id: 1,
        title: "Real-Time Collaborative Whiteboard Frontend",
        description: "A React/Socket.io frontend for a full-stack collaborative drawing application featuring real-time sync, diverse drawing tools (Rough.js, Perfect-freehand), and user/canvas management.",
        tech: ["React", "JavaScript", "Socket.io", "Rough.js", "Perfect-freehand", "Tailwind CSS"],
        link: "https://full-stack-white-board-front-end.vercel.app/",
        repo: "https://github.com/vansh275/FullStackWhiteBoardFrontEnd"
    },
    {
        id: 2,
        title: "Real-Time Collaborative Whiteboard Backend (API)",
        description: "Node.js/Express REST API using Socket.io for real-time canvas synchronization, MongoDB/Mongoose for data persistence, and secured with JWT authentication and Bcrypt hashing.",
        tech: ["Node.js", "Express", "Socket.io", "MongoDB/Mongoose", "JWT", "Bcrypt"],
        repo: "https://github.com/vansh275/FullStackWhiteBoardBackEnd",
    },
    {
        id: 3,
        title: "Provably-Fair Plinko Game (Commit-Reveal)",
        description: "Full-stack provably-fair Plinko game (Commit-Reveal protocol) using Next.js, Prisma, and a deterministic xorshift32 PRNG for verifiable outcomes.",
        tech: ["Next.js", "TypeScript", "Prisma", "xorshift32 PRNG", "SHA-256", "Jest"],
        link: "https://plinko-lab-388c.vercel.app/",
        repo: "https://github.com/vansh275/plinko_lab"
    },
    {
        id: 4,
        title: "Leaderboard Sorting Utility",
        description: "Node.js utility for multi-criteria leaderboard sorting (Points, Spending, and complex Countback tiebreaker) with Excel I/O.",
        tech: ["Node.js", "JavaScript", "ExcelJS", "CSV-Parser"],
        repo: "https://github.com/vansh275/sortLeaderBoard"
    },
    {
        id: 5,
        title: "Real-time Geofence Tracking API",
        description: "RESTful service to track vehicle GPS events and detect entry/exit from configured geographic zones.",
        tech: ["Node.js", "Express", "JavaScript"],
        repo: "https://github.com/vansh275/taskTrackerZone"
    },
    {
        id: 6,
        title: "AI Teacher Agent (Oligopoly Tutor)",
        description: "A specialized Next.js/Gemini AI chat application (RAG/prompt stuffing) featuring full Voice Conversation Mode (STT/TTS) and strict persona control.",
        tech: ["Next.js 16", "TypeScript", "Tailwind CSS", "Google Gemini API", "Web Speech API"],
        link: "https://ai-teacher-agent.vercel.app/",
        repo: "https://github.com/vansh275/AiTeacher-agent"
    },
    {
        id: 7,
        title: "Optimized Rubik's Cube Solver",
        description: "Highly optimized C++ solver implementing multiple algorithms (DFS, BFS, IDDFS, IDA*) and a specialized Bitboard state representation, utilizing a Corner Pattern Database heuristic for fast solutions.",
        tech: ["C++", "CMake", "IDA* Algorithm", "Bitboard Model", "Pattern Databases"],
        repo: "https://github.com/vansh275/getrubixmoves"
    },
    {
        id: 8,
        title: "Problem Helper AI Bot (Chrome Extension)",
        description: "A Chrome Extension using the Gemini API to analyze competitive programming problems and provide hints, complexity analysis, and solution explanations directly on-page.",
        tech: ["JavaScript", "Chrome Extension API", "HTML", "CSS", "Gemini API"],
        repo: "https://github.com/vansh275/problemhelperaibot"
    }

];

// Render project cards
document.addEventListener("DOMContentLoaded", () => {
    const container = document.getElementById("projects-container");

    projects.forEach(project => {
        const card = document.createElement("div");
        card.className =
            "bg-gray-800 p-6 rounded-xl shadow-xl hover:scale-[1.02] transition duration-300 flex flex-col h-full";

        card.innerHTML = `
            <h3 class="text-2xl font-semibold mb-3 text-white border-b border-gray-700 pb-2">
                ${project.title}
            </h3>
            <p class="text-gray-400 mb-4">${project.description}</p>

            <div class="flex flex-wrap gap-2 mb-6">
                ${project.tech
                .map(
                    t =>
                        `<span class="text-xs px-3 py-1 rounded-full bg-indigo-900/50 text-indigo-300">${t}</span>`
                )
                .join("")}
            </div>

            <div class="flex space-x-4 mt-auto">
            ${project.link
                ? `<a href="${project.link}" target="_blank"
                     class="flex-1 text-center px-4 py-2 bg-indigo-400 text-gray-900 font-medium rounded-lg hover:bg-indigo-300 transition">
                     Live Demo
                   </a>`
                : ""
            }  
                <a href="${project.repo}" target="_blank"
                   class="flex-1 text-center px-4 py-2 border border-gray-600 text-gray-300 font-medium rounded-lg hover:bg-gray-700">
                    GitHub Repo
                </a>
            </div>
        `;

        container.appendChild(card);
    });

    // Smooth scroll
    document.querySelectorAll('a[href^="#"]').forEach(a => {
        a.addEventListener("click", e => {
            e.preventDefault();
            document.querySelector(a.getAttribute("href")).scrollIntoView({
                behavior: "smooth"
            });
        });
    });
});
