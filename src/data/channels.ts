// ============================================================
//  PORTFOLIO CONTENT
//  This is the only file you need to edit to update your portfolio.
//  No React knowledge required.
//
//  HOW TO:
//  • Add a project:   Add an object to the `items` array inside
//                     DISC_CONTENT.projects
//  • Change featured: Update FEATURED.project or FEATURED.experience
//  • Update links:    Change the `url` fields in DISC_CONTENT.contact
//  • Add a skill tag: Add a string to the relevant array in
//                     DISC_CONTENT.skills.groups
//  • Update resume:   Change DISC_CONTENT.resume.pdfUrl
// ============================================================

export type ChannelId =
  | 'about'
  | 'projects'
  | 'experience'
  | 'skills'
  | 'education'
  | 'contact'
  | 'resume';

// ---------- Channel Grid Slot Definitions ----------
// Controls what appears in the 4×3 grid.
// type: 'standard' | 'featured-project' | 'featured-experience' | 'placeholder'
// HOW TO use images instead of emojis:
//   1. Drop your image file in /public/icons/  (e.g. about.png)
//   2. Set iconImage: '/icons/about.png' on the slot below
//   3. Leave emoji as-is — it becomes the fallback if the image fails to load
//   Supported formats: PNG, JPG, WebP, SVG.
//   Recommended size: 52×52px or larger (rendered at 26–30px inside the cube).
export const CHANNEL_SLOTS = [
  // Row 1
  { id: 'about'      as ChannelId, label: 'About Me',       emoji: '👤', iconImage: undefined as string | undefined, iconColor: '#0277bd', type: 'standard'             as const },
  { id: 'projects'   as ChannelId, label: 'Projects',        emoji: '🗂️', iconImage: undefined as string | undefined, iconColor: '#2e7d32', type: 'standard'             as const },
  { id: 'experience' as ChannelId, label: 'Work Experience', emoji: '💼', iconImage: undefined as string | undefined, iconColor: '#e65100', type: 'standard'             as const },
  { id: 'skills'     as ChannelId, label: 'Tech Skills',     emoji: '⚡', iconImage: undefined as string | undefined, iconColor: '#6a1b9a', type: 'standard'             as const },
  // Row 2
  { id: 'education'  as ChannelId, label: 'Education',       emoji: '🎓', iconImage: undefined as string | undefined, iconColor: '#00838f', type: 'standard'             as const },
  { id: 'contact'    as ChannelId, label: 'Contact / Links', emoji: '🔗', iconImage: undefined as string | undefined, iconColor: '#1565c0', type: 'standard'             as const },
  { id: 'resume'     as ChannelId, label: 'Résumé',          emoji: '📄', iconImage: undefined as string | undefined, iconColor: '#37474f', type: 'standard'             as const },
  // Row 3 — featured tiles (open the corresponding panel on click)
  { id: 'projects'   as ChannelId, label: '', emoji: '', iconImage: undefined as string | undefined, iconColor: '', type: 'featured-project'    as const },
  { id: 'experience' as ChannelId, label: '', emoji: '', iconImage: undefined as string | undefined, iconColor: '', type: 'featured-experience' as const },
  // Decorative placeholders (not clickable)
  { id: null, label: 'Now Playing',  emoji: '♪',  iconImage: undefined as string | undefined, iconColor: '#3a4a60', type: 'placeholder' as const },
  { id: null, label: 'Reading List', emoji: '📖', iconImage: undefined as string | undefined, iconColor: '#3a4a60', type: 'placeholder' as const },
  { id: null, label: 'Guestbook',    emoji: '✎',  iconImage: undefined as string | undefined, iconColor: '#3a4a60', type: 'placeholder' as const },
];

export type ChannelSlot = typeof CHANNEL_SLOTS[number];

// ---------- Featured Tile Content ----------
// Highlighted cards that recruiters see first.
export const FEATURED = {
  project: {
    channelId: 'projects' as ChannelId,
    title: 'DistanceTracker.API',
    descriptor: 'Logistics tracker · .NET 10 + Angular',
    tags: ['C#', 'ASP.NET Core', 'Angular'],
  },
  experience: {
    channelId: 'experience' as ChannelId,
    title: 'Production SQL Audit',
    descriptor: '100% accuracy · 100+ users · legacy migration',
    tags: ['SQL', 'Data Integrity', 'Enterprise'],
  },
};

// ---------- Disc Panel Content ----------
// Everything shown inside each panel when a tile is clicked.
// Content components import directly from this file — no props needed.
export const DISC_CONTENT = {

  about: {
    title: 'George Postica',
    subtitle: "Software Engineering · York University CS '2029",
    bio: `I'm a Software Engineering student at York University with a 9.0/9.0 GPA and professional experience in enterprise full-stack development. I specialize in building robust business applications using .NET, Java, and React.`,
    highlights: [
      { emoji: '🚀', label: 'Currently Building', value: 'Logistics Distance Tracker — Angular + ASP.NET Core' },
      { emoji: '🎯', label: 'Focus', value: 'Advanced OOP patterns, system scalability, high-integrity enterprise software' },
      { emoji: '📍', label: 'Location', value: 'Toronto, Ontario — open to GTA and remote opportunities' },
    ],
  },

  projects: {
    title: 'Projects',
    subtitle: '5 builds · 2 open-source contributions',
    items: [
      {
        title: 'DistanceTracker.API',
        description: 'Logistics distance tracking application.',
        tags: ['C#', 'ASP.NET Core', '.NET 10'],
        url: 'https://github.com/GeorgePost/DistanceTracker.API',
      },
      {
        title: 'Schedule-FrontEnd',
        description: 'School schedule app for William Lyon Mackenzie students.',
        tags: ['JavaScript', 'React'],
        url: 'https://github.com/GeorgePost/Schedule-FrontEnd',
      },
      {
        title: 'ElectricFieldSim',
        description: 'Real-time electric field physics particle simulation.',
        tags: ['JavaScript', 'Canvas API'],
        url: 'https://github.com/GeorgePost/ElectricFieldSim',
      },
      {
        title: 'PuzzleQL',
        description: 'Open source SQL diagramming tool. (Contributor)',
        tags: ['TypeScript', 'Open Source'],
        url: 'https://github.com/squealql/PuzzleQL',
      },
      {
        title: 'Dubbify',
        description: 'Video dubbing application. (Contributor)',
        tags: ['TypeScript', 'Open Source'],
        url: 'https://github.com/malihashar/Dubbify',
      },
    ],
    footerAction: { label: 'View on GitHub →', url: 'https://github.com/GeorgePost' },
  },

  experience: {
    title: 'Work Experience',
    subtitle: 'Enterprise full-stack · production impact',
    items: [
      {
        title: 'Production SQL Audit',
        description: 'Spearheaded a month-long data integrity audit for 100+ users, achieving 100% accuracy during a critical legacy system migration.',
        tags: ['SQL', 'Data Integrity', 'Enterprise'],
      },
      {
        title: 'Concurrency Optimization',
        description: 'Identified and resolved high-concurrency UI race conditions that were silently causing database corruption in production.',
        tags: ['Concurrency', 'Debugging', '.NET'],
      },
      {
        title: 'Security Modernization',
        description: 'Led transition from legacy API protocols to OAuth/Bearer Token standards for internal enterprise tooling.',
        tags: ['OAuth', 'Security', 'API Design'],
      },
    ],
    footerAction: { label: 'LinkedIn Profile →', url: 'https://www.linkedin.com/in/george-postica-172458201/' },
  },

  skills: {
    title: 'Tech Skills',
    subtitle: 'Stack overview',
    groups: [
      { heading: 'Languages',    tags: ['C#', 'Java', 'Python', 'TypeScript', 'JavaScript', 'SQL'] },
      { heading: 'Frameworks',   tags: ['.NET / ASP.NET Core', 'Angular', 'React', 'FastAPI'] },
      { heading: 'Databases',    tags: ['PostgreSQL', 'Redis', 'SQL Server'] },
      { heading: 'Cloud & Auth', tags: ['Microsoft Azure', 'OAuth', 'Bearer Tokens', 'REST APIs'] },
      { heading: 'Concepts',     tags: ['Advanced OOP', 'High-concurrency systems', 'Legacy migration', 'Data integrity', 'System scalability'] },
    ],
  },

  education: {
    title: 'York University',
    subtitle: 'Bachelor of Software Engineering · Class of 2029',
    gpa: '9.0 / 9.0',
    focusAreas: ['Object-Oriented Design', 'Systems Architecture', 'Database Systems', 'Algorithms'],
  },

  contact: {
    title: 'Contact',
    subtitle: "Let's talk",
    links: [
      { label: 'LinkedIn', url: 'https://www.linkedin.com/in/george-postica-172458201/', icon: 'in' },
      { label: 'GitHub',   url: 'https://github.com/GeorgePost',                         icon: '◆' },
    ],
    infoRows: [
      { label: 'Open to',  value: 'Internships · Co-op placements · Open source collaboration' },
      { label: 'Location', value: 'Toronto, Ontario · Remote-friendly' },
    ],
  },

  resume: {
    title: 'Download Résumé',
    subtitle: 'Updated 2025',
    // Replace with your actual PDF path once uploaded to /public/
    pdfUrl: '/resume-george-postica-2025.pdf',
  },

} satisfies Record<ChannelId, unknown>;
