import React, { useState } from 'react';
import { Image as ImageIcon, Music, Video } from 'lucide-react';
import type { MediaKind } from '@/types/story';

interface MediaFrameProps {
  src?: string;
  alt: string;
  kind?: MediaKind;
  caption?: string;
  poster?: string;
  aspectClass?: string;
  variant?: 's1' | 's2' | 's3' | 'neutral';
  className?: string;
}

const variantClasses = {
  s1: {
    box: 'bg-gradient-to-br from-amber-100 via-rose-100 to-violet-100 text-rose-900/70 border-rose-200/70',
    badge: 'bg-white/75 text-rose-800',
  },
  s2: {
    box: 'bg-gradient-to-br from-slate-950 via-indigo-950 to-slate-900 text-cyan-200/70 border-cyan-500/25',
    badge: 'bg-cyan-500/15 text-cyan-200 border border-cyan-400/25',
  },
  s3: {
    box: 'bg-gradient-to-br from-zinc-950 via-zinc-900 to-neutral-950 text-amber-200/70 border-amber-400/20',
    badge: 'bg-amber-400/10 text-amber-200 border border-amber-400/25',
  },
  neutral: {
    box: 'bg-zinc-900 text-zinc-400 border-white/10',
    badge: 'bg-white/10 text-zinc-200',
  },
};

export const MediaFrame: React.FC<MediaFrameProps> = ({
  src,
  alt,
  kind = 'image',
  caption,
  poster,
  aspectClass = 'aspect-[4/3]',
  variant = 'neutral',
  className = '',
}) => {
  const [failed, setFailed] = useState(false);
  const hasSrc = Boolean(src && src.trim().length > 0 && !failed);
  const style = variantClasses[variant];

  if (kind === 'audio') {
    return (
      <div className={`rounded-xl border p-4 ${style.box} ${className}`}>
        <div className="flex items-center gap-3 mb-2">
          <span className={`inline-flex h-8 w-8 items-center justify-center rounded-lg ${style.badge}`}>
            <Music className="h-4 w-4" />
          </span>
          <div className="min-w-0">
            <p className="text-xs font-medium truncate">{alt}</p>
            {caption && <p className="text-[11px] opacity-70 truncate">{caption}</p>}
          </div>
        </div>
        {hasSrc ? (
          <audio
            controls
            preload="metadata"
            src={src}
            onError={() => setFailed(true)}
            className="w-full h-9 mt-1"
          >
            Your browser does not support audio playback.
          </audio>
        ) : (
          <p className="font-mono text-[10px] uppercase tracking-widest opacity-65">
            Audio slot ready — configure src in src/config/story.ts
          </p>
        )}
      </div>
    );
  }

  return (
    <div
      className={`relative overflow-hidden rounded-xl border ${aspectClass} ${style.box} ${className}`}
    >
      {hasSrc && kind === 'image' && (
        <img
          src={src}
          alt={alt}
          loading="lazy"
          decoding="async"
          onError={() => setFailed(true)}
          className="h-full w-full object-cover transition-transform duration-500"
        />
      )}

      {hasSrc && kind === 'video' && (
        <video
          src={src}
          poster={poster}
          controls
          playsInline
          preload="metadata"
          onError={() => setFailed(true)}
          className="h-full w-full object-cover"
        >
          Your browser does not support video playback.
        </video>
      )}

      {!hasSrc && (
        <div className="absolute inset-0 flex flex-col items-center justify-center p-4 text-center">
          <div
            className={`mb-2.5 inline-flex h-10 w-10 items-center justify-center rounded-full ${style.badge}`}
          >
            {kind === 'video' ? (
              <Video className="h-4 w-4" />
            ) : (
              <ImageIcon className="h-4 w-4" />
            )}
          </div>
          <p className="text-xs font-medium tracking-wide">{alt}</p>
          <p className="mt-1 font-mono text-[10px] opacity-65 max-w-[220px]">
            {caption || 'Add asset path in src/config/story.ts'}
          </p>
        </div>
      )}
    </div>
  );
};
