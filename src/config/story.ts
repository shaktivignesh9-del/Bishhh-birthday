import type { StoryConfig } from '@/types/story';

/**
 * ============================================================================
 * CENTRALIZED STORY CONFIGURATION — src/config/story.ts
 * ============================================================================
 * Edit this single file to personalize names, dates, original birthday wishes,
 * memories, photographs, videos, audio tracks, and feature toggles.
 *
 * IMPORTANT:
 * - Birthday wishes are rendered with `whitespace-pre-wrap`, preserving your
 *   exact wording, line breaks, punctuation, and emojis verbatim.
 * - Any missing photo, video, or audio file degrades gracefully to a styled
 *   placeholder — nothing breaks if you leave `src: ''` while reviewing.
 * ============================================================================
 */

export const storyConfig: StoryConfig = {
  projectTitle: 'THE LAST DEPLOYMENT',
  projectSubtitle: '2025 — 2027',
  taglineLines: [
    'Not every connection lasts forever.',
    'Some memories remain permanently archived.',
  ],

  // ── Personal Details (Replace placeholders before publishing) ─────────────
  recipientName: '[RECIPIENT NAME]',
  senderName: '[SENDER NAME]',
  birthdayDate: '[BIRTHDAY DATE, e.g., DD Month YYYY]',

  // ── Closing & Footer ──────────────────────────────────────────────────────
  closingMessage:
    '[OPTIONAL CLOSING MESSAGE — Replace with a short closing line wishing them happiness, health, and a wonderful year ahead.]',
  footerLines: ['Built with memories.', 'Deployed with good wishes.'],

  // ── Intro Boot Sequence (Exact lines) ─────────────────────────────────────
  bootLines: [
    '> Initializing MemoryOS...',
    '> Establishing connection...',
    '> Accessing archived memories...',
    '> Loading Season 01 [2025]',
    '> Loading Season 02 [2026]',
    '> Loading Season 03 [2027]',
    '> Birthday event detected.',
    '> All systems operational.',
    '> Deployment successful.',
  ],

  // ── Final Deployment Terminal Sequence ────────────────────────────────────
  finaleTerminalLines: [
    '> Compiling birthday wishes...',
    '> Packaging happiness...',
    '> Uploading success.zip...',
    '> Uploading beautiful_memories.json...',
    '> Deploying good wishes...',
    '> Deployment successful.',
  ],

  // ── Season 02 System Logs ─────────────────────────────────────────────────
  season2SystemLogs: [
    '[INFO] Previous connection recovered.',
    '[NOTICE] Communication patterns changed.',
    '[WARN] Connection becoming intermittent.',
    '[INFO] Previous memories preserved.',
  ],

  // ── Season 02 Connection Graph (Illustrative trend — adjust freely) ───────
  season2SignalTimeline: [
    { month: 'Jan', stability: 92, label: 'Strong link' },
    { month: 'Feb', stability: 86, label: 'Warm check-ins' },
    { month: 'Mar', stability: 78, label: 'Busy routines' },
    { month: 'Apr', stability: 72, label: 'Longer gaps' },
    { month: 'May', stability: 64, label: 'Shifting schedules' },
    { month: 'Jun', stability: 58, label: 'Intermittent signal' },
    { month: 'Jul', stability: 49, label: 'Quiet stretch' },
    { month: 'Aug', stability: 45, label: 'Brief reconnect' },
    { month: 'Sep', stability: 38, label: 'Fading frequency' },
    { month: 'Oct', stability: 31, label: 'Gentle distance' },
    { month: 'Nov', stability: 26, label: 'Low signal' },
    { month: 'Dec', stability: 22, label: 'Memories archived' },
  ],

  // ── Hidden Easter Egg (Unlocked by typing "2025" anywhere on keyboard) ────
  easterEgg: {
    triggerCode: '2025',
    title: 'Hidden Archive Unlocked',
    subtitle: 'Secret Snapshot · Commit #001',
    commitHash: 'c0ff3e1',
    message:
      '[OPTIONAL EASTER EGG MESSAGE — Replace this with a tiny inside joke, favorite quote, or hidden memory from 2025 that only you two would recognize.]',
    media: {
      src: '',
      alt: 'Hidden memory from 2025',
      kind: 'image',
      caption: 'Optional secret photo or clip (add src in src/config/story.ts)',
    },
  },

  // ── Three Seasons ─────────────────────────────────────────────────────────
  seasons: {
    '2025': {
      key: '2025',
      code: 'S01',
      year: '2025',
      title: 'Connection Established',
      subtitle: 'Closeness, laughter, warmth, and effortless conversations.',
      status: 'Online',
      version: 'v1.0.0',
      osName: 'FriendshipOS 1.0',
      route: '/season/2025',
      letterFileName: 'Birthday_Wish_2025.txt',
      letterHeading: 'Birthday Wish — 2025',
      letterDate: '[2025 BIRTHDAY DATE]',
      birthdayWish: `[INSERT MY ORIGINAL 2025 BIRTHDAY WISH HERE]

Your exact wording, line breaks, punctuation, and emojis will be preserved verbatim inside this window.`,
      birthdayWishIsPlaceholder: true,
      optionalAudioNote: {
        title: 'Optional Voice Note — 2025',
        artist: '[SENDER NAME]',
        src: '',
      },
      track: {
        title: 'Season 01 — Golden Hour Loop',
        artist: 'Optional Track (configure in story.ts)',
        src: '', // e.g. '/media/audio/season-2025.mp3'
      },
      releaseNote: {
        version: 'v1.0.0',
        date: '2025',
        headline: 'Initial Release — Everything Felt Easy',
        highlights: [
          'Established low-latency, high-trust connection.',
          'Daily conversations shipped without friction.',
          'Core memories safely backed up across every season.',
        ],
        knownChanges: [
          'Zero timeout errors recorded.',
          'Warm sunset theme permanently preserved in archive.',
        ],
      },
    },

    '2026': {
      key: '2026',
      code: 'S02',
      year: '2026',
      title: 'Connection Unstable',
      subtitle: 'Life shifted, routines changed, and distance quietly grew.',
      status: 'Intermittent',
      version: 'v2.0.0',
      osName: 'FriendshipOS 2.0',
      route: '/season/2026',
      letterFileName: 'Birthday_Wish_2026.txt',
      letterHeading: 'Birthday Wish — 2026',
      letterDate: '[2026 BIRTHDAY DATE]',
      birthdayWish: `[INSERT MY ORIGINAL 2026 BIRTHDAY WISH HERE]

Your exact wording, line breaks, punctuation, and emojis will be preserved verbatim inside this terminal letter.`,
      birthdayWishIsPlaceholder: true,
      track: {
        title: 'Season 02 — Midnight Telemetry',
        artist: 'Optional Track (configure in story.ts)',
        src: '', // e.g. '/media/audio/season-2026.mp3'
      },
      releaseNote: {
        version: 'v2.0.0',
        date: '2026',
        headline: 'Network Drift — Memories Remained Intact',
        highlights: [
          'Observed changing communication intervals over the year.',
          'All prior snapshots verified and kept safe in cold storage.',
          'No blame assigned — just two paths moving at different speeds.',
        ],
        knownChanges: [
          'Connection state transitioned from Online to Intermittent.',
          'Added Memory Recovery utility to revisit archived fragments.',
        ],
      },
    },

    '2027': {
      key: '2027',
      code: 'S03',
      year: '2027',
      title: 'Repository Archived',
      subtitle: 'Acceptance, gratitude, respect, and quiet good wishes.',
      status: 'Read Only',
      version: 'v3.0.0',
      osName: 'FriendshipOS 3.0',
      route: '/season/2027',
      letterFileName: 'Final_Birthday_Letter_2027.txt',
      letterHeading: 'Final Birthday Letter — 2027',
      letterDate: '[2027 BIRTHDAY DATE]',
      birthdayWish: `[INSERT MY ORIGINAL 2027 BIRTHDAY WISH HERE]

Your exact wording, line breaks, punctuation, and emojis will be preserved verbatim inside this final letter.`,
      birthdayWishIsPlaceholder: true,
      track: {
        title: 'Season 03 — Quiet Archive',
        artist: 'Optional Track (configure in story.ts)',
        src: '', // e.g. '/media/audio/season-2027.mp3'
      },
      releaseNote: {
        version: 'v3.0.0',
        date: '2027',
        headline: 'Final Archive — Read-Only, Preserved With Respect',
        highlights: [
          'Repository cleanly transitioned to Read Only archive mode.',
          'All previous memories preserved without modification.',
          'Respect remains unchanged; good wishes continue forward.',
        ],
        knownChanges: [
          'No further commits expected or requested.',
          'Wishing genuine peace, growth, and happiness ahead.',
        ],
      },
    },
  },

  // ── Personal Memories (Replace with your real memories & media paths) ─────
  memories: [
    {
      id: 'mem-2025-01',
      season: '2025',
      title: '[MEMORY TITLE #1 — 2025]',
      date: '2025 · Placeholder Date',
      location: '[Optional Location]',
      tag: 'Core Memory',
      summary: 'Replace with a short summary of a favorite 2025 memory.',
      details:
        '[Replace with your full story for this 2025 memory. You can also attach an optional photo or video clip via the media property in src/config/story.ts.]',
      tiltDeg: -3,
      media: {
        src: '',
        alt: '2025 memory placeholder 1',
        kind: 'image',
        caption: 'Add photo/video path in src/config/story.ts',
      },
    },
    {
      id: 'mem-2025-02',
      season: '2025',
      title: '[MEMORY TITLE #2 — 2025]',
      date: '2025 · Placeholder Date',
      location: '[Optional Location]',
      tag: 'Favorite Day',
      summary: 'Replace with a moment that always made you both laugh.',
      details:
        '[Replace with the memory details from 2025. Missing images automatically render a warm Polaroid placeholder card.]',
      tiltDeg: 2.5,
      media: {
        src: '',
        alt: '2025 memory placeholder 2',
        kind: 'image',
        caption: 'Optional photo — /media/photos/...',
      },
    },
    {
      id: 'mem-2025-03',
      season: '2025',
      title: '[MEMORY TITLE #3 — 2025]',
      date: '2025 · Placeholder Date',
      location: '[Optional Location]',
      tag: 'Late Night',
      summary: 'Replace with a late-night talk, playlist, or spontaneous plan.',
      details:
        '[Replace with the full memory description or attach a short video clip by setting kind: "video" and src: "/media/videos/your-clip.mp4".]',
      tiltDeg: -1.5,
      media: {
        src: '',
        alt: '2025 memory placeholder 3',
        kind: 'image',
        caption: 'Supports image, video, or audio',
      },
    },
    {
      id: 'mem-2026-01',
      season: '2026',
      title: '[MEMORY FRAGMENT #1 — 2026]',
      date: '2026 · Placeholder Date',
      tag: 'Packet Recovered',
      summary: 'A quiet snapshot from when things were beginning to shift.',
      details:
        '[Replace with a real memory fragment from 2026 — neutral, honest, and respectful.]',
      initialIntegrity: 42,
      media: {
        src: '',
        alt: '2026 memory placeholder 1',
        kind: 'image',
        caption: 'Optional 2026 photo path',
      },
    },
    {
      id: 'mem-2026-02',
      season: '2026',
      title: '[MEMORY FRAGMENT #2 — 2026]',
      date: '2026 · Placeholder Date',
      tag: 'Signal Flicker',
      summary: 'A brief check-in that reminded us how much had changed.',
      details:
        '[Replace with a real reflection or moment from 2026 that you want archived here.]',
      initialIntegrity: 28,
      media: {
        src: '',
        alt: '2026 memory placeholder 2',
        kind: 'image',
        caption: 'Optional 2026 photo path',
      },
    },
    {
      id: 'mem-2026-03',
      season: '2026',
      title: '[MEMORY FRAGMENT #3 — 2026]',
      date: '2026 · Placeholder Date',
      tag: 'Cached Snapshot',
      summary: 'A good memory that stayed intact even as replies slowed.',
      details:
        '[Replace with a memory from 2026 you still look back on fondly.]',
      initialIntegrity: 61,
      media: {
        src: '',
        alt: '2026 memory placeholder 3',
        kind: 'image',
        caption: 'Optional 2026 photo path',
      },
    },
    {
      id: 'mem-2027-01',
      season: '2027',
      title: '[ARCHIVE REFLECTION — 2027]',
      date: '2027 · Final Entry',
      tag: 'Read Only',
      summary: 'A peaceful closing note preserved without expectation.',
      details:
        '[Replace with a short reflection about what you learned or appreciate from the years you shared.]',
      media: {
        src: '',
        alt: '2027 archive placeholder',
        kind: 'image',
        caption: 'Optional closing photograph',
      },
    },
  ],

  // ── Conversations (Replace with real snippets you have permission to use) ─
  conversations: [
    {
      id: 'chat-2025-1',
      season: '2025',
      title: 'Placeholder Thread — 2025',
      date: '2025 · Example Format',
      statusLabel: 'Active · Instant Replies',
      messages: [
        {
          id: 'm1',
          sender: 'system',
          senderLabel: 'FriendshipOS',
          time: '—',
          text: 'Replace these placeholder lines with real messages you want preserved (or leave empty).',
        },
        {
          id: 'm2',
          sender: 'them',
          senderLabel: '[RECIPIENT NAME]',
          time: '00:00',
          text: '[Insert a favorite snippet from 2025 here]',
        },
        {
          id: 'm3',
          sender: 'me',
          senderLabel: '[SENDER NAME]',
          time: '00:01',
          text: '[Insert your reply snippet here]',
        },
      ],
    },
    {
      id: 'chat-2026-1',
      season: '2026',
      title: 'Archived Thread — 2026',
      date: '2026 · Example Format',
      statusLabel: 'Archived · Intermittent',
      messages: [
        {
          id: 'm4',
          sender: 'system',
          senderLabel: 'Network Monitor',
          time: '—',
          text: 'This archived view supports real message snippets you supply in src/config/story.ts.',
        },
        {
          id: 'm5',
          sender: 'me',
          senderLabel: '[SENDER NAME]',
          time: '—',
          text: '[Optional 2026 check-in snippet]',
        },
        {
          id: 'm6',
          sender: 'them',
          senderLabel: '[RECIPIENT NAME]',
          time: '—',
          text: '[Optional 2026 reply snippet]',
        },
      ],
    },
  ],

  // ── Photo Archive Gallery ─────────────────────────────────────────────────
  photos: [
    {
      id: 'photo-2025-1',
      season: '2025',
      title: '[PHOTO 01 — 2025]',
      date: '2025',
      caption: 'Replace src in src/config/story.ts with /media/photos/...',
      src: '',
      alt: '2025 photograph slot 1',
      aspect: 'portrait',
      tiltDeg: -3,
    },
    {
      id: 'photo-2025-2',
      season: '2025',
      title: '[PHOTO 02 — 2025]',
      date: '2025',
      caption: 'Recommended format: WebP or AVIF, max width 1600px.',
      src: '',
      alt: '2025 photograph slot 2',
      aspect: 'landscape',
      tiltDeg: 2,
    },
    {
      id: 'photo-2025-3',
      season: '2025',
      title: '[PHOTO 03 — 2025]',
      date: '2025',
      caption: 'Optional caption for this moment.',
      src: '',
      alt: '2025 photograph slot 3',
      aspect: 'square',
      tiltDeg: -1.5,
    },
    {
      id: 'photo-2025-4',
      season: '2025',
      title: '[PHOTO 04 — 2025]',
      date: '2025',
      caption: 'Optional caption for this moment.',
      src: '',
      alt: '2025 photograph slot 4',
      aspect: 'portrait',
      tiltDeg: 3,
    },
    {
      id: 'photo-2026-1',
      season: '2026',
      title: '[PHOTO 05 — 2026]',
      date: '2026',
      caption: 'Optional 2026 snapshot.',
      src: '',
      alt: '2026 photograph slot 1',
      aspect: 'landscape',
    },
    {
      id: 'photo-2027-1',
      season: '2027',
      title: '[PHOTO 06 — ARCHIVE]',
      date: '2027',
      caption: 'Optional timeless favorite for the archive.',
      src: '',
      alt: 'Archive photograph slot',
      aspect: 'landscape',
    },
  ],

  // ── Git-Style Friendship History ──────────────────────────────────────────
  gitHistory: [
    {
      hash: 'a10f25c',
      season: '2025',
      branch: 'main',
      tag: 'v1.0.0',
      date: '2025 · Season 01',
      author: 'MemoryOS',
      message: 'feat(friendship): initial stable connection established',
      details:
        'Launched FriendshipOS 1.0 with warm defaults, high availability, and memories worth keeping forever.',
      diffLines: [
        { type: 'add', text: '+ connection.status = "Online"' },
        { type: 'add', text: '+ communication.frequency = "Active"' },
        { type: 'add', text: '+ archive.backupEnabled = true' },
      ],
    },
    {
      hash: 'b20e25d',
      season: '2025',
      branch: 'main',
      date: '2025 · Birthday Event',
      author: '[SENDER NAME]',
      message: 'chore(birthday): shipped Birthday_Wish_2025.txt',
      details: 'Preserved the original 2025 birthday wish in the Season 01 desktop archive.',
      diffLines: [
        { type: 'context', text: '  archive/2025/' },
        { type: 'add', text: '+ Birthday_Wish_2025.txt' },
        { type: 'add', text: '+ respect = "permanent"' },
      ],
    },
    {
      hash: 'c72a26b',
      season: '2026',
      branch: 'drift/2026',
      tag: 'v2.0.0',
      date: '2026 · Season 02',
      author: 'NetworkMonitor',
      message: 'refactor(connection): transition to intermittent mode',
      details:
        'Documented changing communication patterns neutrally, without blame. Every prior memory passed integrity checks.',
      diffLines: [
        { type: 'remove', text: '- connection.status = "Online"' },
        { type: 'add', text: '+ connection.status = "Intermittent"' },
        { type: 'context', text: '  memories.preserved = true' },
      ],
    },
    {
      hash: 'd84b26f',
      season: '2026',
      branch: 'main',
      date: '2026 · Birthday Event',
      author: '[SENDER NAME]',
      message: 'chore(birthday): archived Birthday_Wish_2026.txt',
      details: 'Committed the 2026 birthday message alongside recovered memory snapshots.',
      diffLines: [
        { type: 'context', text: '  archive/2026/' },
        { type: 'add', text: '+ Birthday_Wish_2026.txt' },
      ],
    },
    {
      hash: 'e99f27a',
      season: '2027',
      branch: 'main',
      tag: 'v3.0.0',
      date: '2027 · Season 03',
      author: 'MemoryOS',
      message: 'release(archive): mark repository read-only with gratitude',
      details:
        'Finalized the archive in peaceful Read Only mode. No further writes required; respect remains unchanged.',
      diffLines: [
        { type: 'remove', text: '- repository.state = "Active"' },
        { type: 'add', text: '+ repository.state = "Archived (Read Only)"' },
        { type: 'context', text: '  memories = "Preserved"' },
        { type: 'context', text: '  respect = "Unchanged"' },
      ],
    },
    {
      hash: 'f00b27d',
      season: '2027',
      branch: 'release/final',
      tag: 'final-deployment',
      date: '2027 · The Last Deployment',
      author: '[SENDER NAME]',
      message: 'deploy(birthday): ship final wishes with zero expectations',
      details: 'Compiled happiness, memories, and sincere birthday wishes into one static archive.',
      diffLines: [
        { type: 'add', text: '+ package: success.zip' },
        { type: 'add', text: '+ package: beautiful_memories.json' },
        { type: 'add', text: '+ status: "Deployment successful."' },
      ],
    },
  ],

  // ── Digital Time Capsule ──────────────────────────────────────────────────
  timeCapsule: [
    {
      id: 'cap-2025',
      year: '2025',
      label: 'Capsule 01 — The Loud Year',
      unlockDate: '2025',
      status: 'unlocked',
      prompt: 'What defined 2025?',
      message: '[Replace with a short time-capsule note capturing 2025 in your own words.]',
    },
    {
      id: 'cap-2026',
      year: '2026',
      label: 'Capsule 02 — The Quiet Shift',
      unlockDate: '2026',
      status: 'unlocked',
      prompt: 'What changed in 2026?',
      message: '[Replace with a gentle, honest note reflecting on how life shifted in 2026.]',
    },
    {
      id: 'cap-2027',
      year: '2027',
      label: 'Capsule 03 — Forward Wishes',
      unlockDate: '2027',
      status: 'archived',
      prompt: 'What do you wish for them next?',
      message: '[Replace with a timeless wish for the chapters ahead.]',
    },
  ],

  // ── Special Dates ─────────────────────────────────────────────────────────
  specialDates: [
    {
      id: 'date-1',
      date: '[DATE PLACEHOLDER]',
      season: '2025',
      label: 'First snapshot in the archive',
      note: 'Edit specialDates inside src/config/story.ts.',
    },
    {
      id: 'date-2',
      date: '[BIRTHDAY DATE]',
      season: '2025',
      label: 'Birthday Deployment — v1.0.0',
      note: 'Season 01 celebration.',
    },
    {
      id: 'date-3',
      date: '[BIRTHDAY DATE]',
      season: '2026',
      label: 'Birthday Deployment — v2.0.0',
      note: 'Season 02 check-in.',
    },
    {
      id: 'date-4',
      date: '[BIRTHDAY DATE]',
      season: '2027',
      label: 'The Last Deployment — v3.0.0',
      note: 'Final archived birthday edition.',
    },
  ],

  // ── Finale Audio Track (Optional) ─────────────────────────────────────────
  finaleTrack: {
    title: 'Finale — Golden Fireworks',
    artist: 'Optional Track (configure in story.ts)',
    src: '', // e.g. '/media/audio/finale.mp3'
  },

  // ── End Credits ───────────────────────────────────────────────────────────
  credits: [
    { role: 'Archive Dedicated To', name: '[RECIPIENT NAME]' },
    { role: 'Curated & Deployed By', name: '[SENDER NAME]' },
    { role: 'Season 01 · 2025', name: 'Connection Established (v1.0.0)' },
    { role: 'Season 02 · 2026', name: 'Connection Unstable (v2.0.0)' },
    { role: 'Season 03 · 2027', name: 'Repository Archived (v3.0.0)' },
    { role: 'Engine', name: 'MemoryOS · Static Archive' },
    { role: 'Status', name: 'Memories Preserved · Respect Unchanged' },
  ],

  // ── Feature Toggles ───────────────────────────────────────────────────────
  features: {
    enableBootSequence: true,
    enableCustomCursor: true,
    enableParticles: true,
    enableDigitalRain: true,
    enableFireworks: true,
    enableAudio: true,
    enableEasterEgg: true,
    enableFullscreenControl: true,
  },
};
