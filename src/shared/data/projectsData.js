
import image from "../../assets/collage-gallery.png";
import cinatrack from "../../assets/cinetrack.png";

//https://329zmtlr-5173.inc1.devtunnels.ms/

const projects = [
  {
    slug: "cinetrack",
    title: "CineTrack",
    date: "2026-07-14",
    description:
      "Full-stack movie & series tracker with watchlists and update notifications.",
    stack: ["React", "Node.js", "Express", "MySQL"],
    order: 2,
    image: cinatrack,
    liveUrl: "https://cine-track-eight.vercel.app/",
    githubUrl: "https://github.com/nikhil-nextbyts/CineTrack.git",
    sections: [
      {
        heading: "Why I built it",
        paragraphs: [
          "CineTrack started as my final-year MCA project, but the goal was to make something I'd actually use — a place to track what I'm watching across movies and series without juggling three different apps for it.",
          "The core idea: search a title once, save it to a watchlist, and get notified automatically when something changes — a new season drops, a release date moves — instead of having to check back manually.",
        ],
      },
      {
        heading: "Architecture",
        paragraphs: [
          "The frontend is a React + Vite app styled with Tailwind, talking to a Node/Express API over REST. Auth is handled with JWTs — access tokens issued on login, verified on protected routes via middleware.",
          "Search and metadata come from a combination of the TMDB, OMDB, and Guardian APIs, normalized into one internal shape so the frontend doesn't need to know which source a given title came from.",
          "For notifications, a node-cron job runs on a schedule, checks tracked titles for changes, and pushes updates through Firebase Cloud Messaging — so users get notified without needing the tab open. Email fallback goes through Nodemailer.",
        ],
      },
    ],
  },
  {
    slug: "AI-Telegram-Chatbot",
    title: "AI Telegram Chatbot",
    date: "2026-07-14",
    description:
      "Webhook-based Telegram bot with per-user conversation memory.",
    stack: ["Node.js", "Express", "Gemini API"],
    order: 4,
    image: cinatrack,
    liveUrl: "#",
    githubUrl: "https://github.com/nikhil-nextbyts/Currency-Converter.git",
    sections: [
      {
        heading: "Why I built it",
        paragraphs: [
          "[Describe the problem — most simple bots treat every message as a fresh start. What made you want per-user memory instead?]",
        ],
      },
      {
        heading: "Architecture",
        paragraphs: [
          "Built with an MVC structure — routes receive Telegram's webhook payloads, controllers handle the Gemini API calls, and models manage per-user conversation state.",
          "[Add detail on how conversation history is stored and windowed, and how rate limiting is implemented — in-memory, Redis, a DB table?]",
        ],
      },
      {
        heading: "What I'd do differently",
        paragraphs: ["[Retrospective notes here.]"],
      },
    ],
  },
  {
    slug: "college-gallery",
    title: "College Gallery",
    date: "2026-07-14",
    description:
      "Invite-only photo archive for a graduating class, with a public gallery view.",
    stack: ["React", "Firebase", "Cloudinary"],
    order: 5,
    image: image,
    liveUrl: "https://collage-gallery.web.app/",
    githubUrl: "https://github.com/nikhil-nextbyts/Currency-Converter.git",
    sections: [
      {
        heading: "Why I built it",
        paragraphs: [
          "College photos scattered across everyone's phones tend to just disappear after graduation. The idea was one shared, permanent gallery — public to browse, but only classmates with an invite code can post.",
        ],
      },
      {
        heading: "Architecture",
        paragraphs: [
          "Firebase Auth handles classmate accounts (email + invite code at signup, with email verification enforced before posting via Firestore security rules). Photos upload to Cloudinary; metadata and the one-note-per-photo field live in Firestore.",
          "The gallery homepage uses a CSS-columns masonry layout for an uneven, phone-gallery feel rather than a rigid grid.",
        ],
      },
      {
        heading: "Status",
        paragraphs: ["In progress."],
      },
    ],
  },
];

const projectData = [
  {
    slug: "cinetrack",
    title: "CineTrack",
    date: "2026-07-14",
    description:
      "Full-stack movie & series tracker with watchlists and update notifications.",
    stack: ["React", "Node.js", "Express", "MySQL"],
    order: 2,
    image: cinatrack,
    liveUrl: "https://cine-track-eight.vercel.app/",
    githubUrl: "https://github.com/nikhil-nextbyts/CineTrack.git",
    sections: [
      {
        heading: "Why I built it",
        paragraphs: [
          "CineTrack started as my final-year MCA project, but the goal was to make something I'd actually use — a place to track what I'm watching across movies and series without juggling three different apps for it.",
          "The core idea: search a title once, save it to a watchlist, and get notified automatically when something changes — a new season drops, a release date moves — instead of having to check back manually.",
        ],
      },
      {
        heading: "Architecture",
        paragraphs: [
          "The frontend is a React + Vite app styled with Tailwind, talking to a Node/Express API over REST. Auth is handled with JWTs — access tokens issued on login, verified on protected routes via middleware.",
          "Search and metadata come from a combination of the TMDB, OMDB, and Guardian APIs, normalized into one internal shape so the frontend doesn't need to know which source a given title came from.",
          "For notifications, a node-cron job runs on a schedule, checks tracked titles for changes, and pushes updates through Firebase Cloud Messaging — so users get notified without needing the tab open. Email fallback goes through Nodemailer.",
        ],
      },
    ],
  },
  {
    slug: "AI-Telegram-Chatbot",
    title: "AI Telegram Chatbot",
    date: "2026-07-14",
    description:
      "Webhook-based Telegram bot with per-user conversation memory.",
    stack: ["Node.js", "Express", "Gemini API"],
    order: 4,
    image: cinatrack,
    liveUrl: "#",
    githubUrl: "https://github.com/nikhil-nextbyts/Currency-Converter.git",
    sections: [
      {
        heading: "Why I built it",
        paragraphs: [
          "[Describe the problem — most simple bots treat every message as a fresh start. What made you want per-user memory instead?]",
        ],
      },
      {
        heading: "Architecture",
        paragraphs: [
          "Built with an MVC structure — routes receive Telegram's webhook payloads, controllers handle the Gemini API calls, and models manage per-user conversation state.",
          "[Add detail on how conversation history is stored and windowed, and how rate limiting is implemented — in-memory, Redis, a DB table?]",
        ],
      },
      {
        heading: "What I'd do differently",
        paragraphs: ["[Retrospective notes here.]"],
      },
    ],
  },
  {
    slug: "college-gallery",
    title: "College Gallery",
    date: "2026-07-14",
    description:
      "Invite-only photo archive for a graduating class, with a public gallery view.",
    stack: ["React", "Firebase", "Cloudinary"],
    order: 5,
    image: image,
    liveUrl: "https://collage-gallery.web.app/",
    githubUrl: "https://github.com/nikhil-nextbyts/Currency-Converter.git",
    sections: [
      {
        heading: "Why I built it",
        paragraphs: [
          "College photos scattered across everyone's phones tend to just disappear after graduation. The idea was one shared, permanent gallery — public to browse, but only classmates with an invite code can post.",
        ],
      },
      {
        heading: "Architecture",
        paragraphs: [
          "Firebase Auth handles classmate accounts (email + invite code at signup, with email verification enforced before posting via Firestore security rules). Photos upload to Cloudinary; metadata and the one-note-per-photo field live in Firestore.",
          "The gallery homepage uses a CSS-columns masonry layout for an uneven, phone-gallery feel rather than a rigid grid.",
        ],
      },
      {
        heading: "Status",
        paragraphs: ["In progress."],
      },
    ],
  },
  {
    slug: "face_attendance",
    title: "Face attendance System",
    date: "2025-07-14",
    description:
      "Storefront + React Native app for a real business, with Razorpay checkout.",
    stack: ["React", "Python", "Node.js"],
    order: 1,
    image: image,
    liveUrl: "#",
    githubUrl: "https://github.com/nikhil-nextbyts/face_attendance.git",
    sections: [
      {
        heading: "Why I built it",
        paragraphs: [
          "[What drew you to computer vision here — form correction, rep counting, something else?]",
        ],
      },
      {
        heading: "Architecture",
        paragraphs: [
          "MediaPipe handles pose landmark detection from the camera feed in real time; Streamlit provides the interactive UI layer on top.",
          "[Describe the modular service split you mentioned working on — what are the services, how do they talk to each other?]",
        ],
      },
      {
        heading: "Status",
        paragraphs: [
          "Still in active development — currently refining the service architecture.",
        ],
      },
    ],
  },
];

export function getProjectBySlug(slug) {
  return projectData.find((p) => p.slug === slug);
}

export function estimateReadTime(project) {
  const words = project.sections
    .flatMap((s) => s.paragraphs)
    .join(" ")
    .split(/\s+/).length;
  return Math.max(1, Math.round(words / 200));
}

export { projectData, projects };

