import React from 'react';
import { getDirectDriveUrl } from '../../utils/media';

export const PapelitoCaseCard: React.FC = () => {
  return (
    <div className="custom-glass border border-neutral-200/80 rounded-2xl p-5 sm:p-6 shadow-xs w-full text-left flex flex-col sm:flex-row gap-6 sm:items-center">
      <div className="w-full sm:w-64 shrink-0 overflow-hidden rounded-xl border border-neutral-200 bg-neutral-900 aspect-video">
        <img
          src={getDirectDriveUrl("https://drive.google.com/file/d/1xN0fZzNMSZKh5252z38-m09XZokC0_Qf/view?usp=share_link")}
          alt="Papelito game interface preview"
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
      </div>
      <div className="flex-1 space-y-3">
        <h3 className="font-headline text-lg sm:text-xl font-bold text-neutral-900 tracking-tight">Papelito, a multiplayer party game</h3>
        <p className="font-sans text-sm text-neutral-600 leading-relaxed">
          A playable experiment with round-based play, real-time shared rooms and optional AI-generated cards.
        </p>
        <a href="/game.html" className="inline-block font-sans text-sm font-semibold text-neutral-900 underline underline-offset-4 decoration-neutral-300 hover:decoration-neutral-900 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-neutral-900">
          Play the demo →
        </a>
      </div>
    </div>
  );
};
