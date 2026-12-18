export type SeasonKey = '2025' | '2026' | '2027';

export type RouteTheme = 'boot' | 'dashboard' | 's1' | 's2' | 's3' | 'finale';

export type MediaKind = 'image' | 'video' | 'audio';

export interface MediaAsset {
  /** Leave empty ('') if you have not added a file yet. Placeholders render cleanly. */
  src: string;
  alt: string;
  kind: MediaKind;
  caption?: string;
  poster?: string;
}

export interface MemoryItem {
  id: string;
  season: SeasonKey;
  title: string;
  date: string;
  location?: string;
  tag: string;
  summary: string;
  details: string;
  media?: MediaAsset;
  /** Used in Season 2 "Memory Recovery" interface (0-100 initial integrity) */
  initialIntegrity?: number;
  /** Used for Polaroid tilt in Season 1 */
  tiltDeg?: number;
}

export interface ConversationMessage {
  id: string;
  sender: 'me' | 'them' | 'system';
  senderLabel: string;
  time: string;
  text: string;
  reaction?: string;
}

export interface ConversationThread {
  id: string;
  season: '2025' | '2026';
  title: string;
  date: string;
  statusLabel: string;
  messages: ConversationMessage[];
}

export interface PhotoItem {
  id: string;
  season: SeasonKey;
  title: string;
  date: string;
  caption: string;
  /** Leave src empty ('') to show an elegant placeholder frame */
  src: string;
  alt: string;
  aspect?: 'portrait' | 'landscape' | 'square';
  tiltDeg?: number;
}

export interface AudioTrackConfig {
  title: string;
  artist: string;
  /** Example: '/media/audio/season-2025.mp3'. Leave empty if not provided. */
  src: string;
}

export interface ReleaseNote {
  version: string;
  date: string;
  headline: string;
  highlights: string[];
  knownChanges: string[];
}

export interface SeasonConfig {
  key: SeasonKey;
  code: 'S01' | 'S02' | 'S03';
  year: string;
  title: string;
  subtitle: string;
  status: string;
  version: string;
  osName: string;
  route: string;
  letterFileName: string;
  letterHeading: string;
  letterDate: string;
  /** Original birthday wish — preserved verbatim with whitespace-pre-wrap */
  birthdayWish: string;
  birthdayWishIsPlaceholder: boolean;
  optionalAudioNote?: AudioTrackConfig;
  releaseNote: ReleaseNote;
  track: AudioTrackConfig;
}

export interface GitCommitEntry {
  hash: string;
  season: SeasonKey;
  branch: string;
  tag?: string;
  date: string;
  author: string;
  message: string;
  details: string;
  diffLines: { type: 'add' | 'remove' | 'context'; text: string }[];
}

export interface TimeCapsuleItem {
  id: string;
  year: SeasonKey;
  label: string;
  unlockDate: string;
  status: 'sealed' | 'unlocked' | 'archived';
  prompt: string;
  message: string;
}

export interface SpecialDate {
  id: string;
  date: string;
  season: SeasonKey;
  label: string;
  note: string;
}

export interface SignalDataPoint {
  month: string;
  stability: number;
  label: string;
}

export interface CreditEntry {
  role: string;
  name: string;
}

export interface FeatureToggles {
  enableBootSequence: boolean;
  enableCustomCursor: boolean;
  enableParticles: boolean;
  enableDigitalRain: boolean;
  enableFireworks: boolean;
  enableAudio: boolean;
  enableEasterEgg: boolean;
  enableFullscreenControl: boolean;
}

export interface StoryConfig {
  projectTitle: string;
  projectSubtitle: string;
  taglineLines: [string, string];
  recipientName: string;
  senderName: string;
  birthdayDate: string;
  closingMessage: string;
  footerLines: [string, string];
  bootLines: string[];
  finaleTerminalLines: string[];
  season2SystemLogs: string[];
  season2SignalTimeline: SignalDataPoint[];
  easterEgg: {
    triggerCode: string;
    title: string;
    subtitle: string;
    commitHash: string;
    message: string;
    media?: MediaAsset;
  };
  seasons: Record<SeasonKey, SeasonConfig>;
  memories: MemoryItem[];
  conversations: ConversationThread[];
  photos: PhotoItem[];
  gitHistory: GitCommitEntry[];
  timeCapsule: TimeCapsuleItem[];
  specialDates: SpecialDate[];
  finaleTrack: AudioTrackConfig;
  credits: CreditEntry[];
  features: FeatureToggles;
}
