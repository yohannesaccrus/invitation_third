"use client";

import { useMusic } from "@/components/MusicProvider";
import { useState } from "react";
import { Play } from "lucide-react";

export default function Home() {
  const { playMusic, isStarted } = useMusic();
  const [isOpen, setIsOpen] = useState(false);

  const handleOpen = () => {
    playMusic();
    setIsOpen(true);
  };

  if (!isOpen && !isStarted) {
    return (
      <main className="flex min-h-screen flex-col items-center justify-center bg-neutral-950 p-6 text-white">
        <div className="z-10 flex flex-col items-center space-y-8 text-center">
          <div className="space-y-4">
            <h1 className="text-4xl font-light tracking-widest sm:text-6xl uppercase">
              WELCOME
            </h1>
            <p className="text-sm font-medium tracking-[0.3em] text-neutral-400 uppercase">
              You are invited to our special day
            </p>
          </div>

          <button
            onClick={handleOpen}
            className="group relative flex items-center space-x-3 overflow-visible rounded-full bg-white px-12 py-5 text-sm font-bold tracking-[0.2em] text-neutral-950 transition-all hover:scale-105 active:scale-95 shadow-[0_0_20px_rgba(255,255,255,0.3)]"
          >
            <span>OPEN INVITATION</span>
            <Play className="h-4 w-4 fill-current transition-transform group-hover:translate-x-1" />
            
            <div className="absolute inset-0 -z-10 animate-ping rounded-full bg-white/20" />
          </button>
        </div>
        
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.05),transparent)]" />
      </main>
    );
  }

  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24 bg-white dark:bg-neutral-950 text-neutral-900 dark:text-neutral-50 transition-colors duration-1000">
      <div className="z-10 max-w-5xl w-full items-center justify-between font-mono text-sm lg:flex mb-12">
        <p className="flex w-full justify-center border-b border-gray-300 bg-gradient-to-b from-zinc-200 pb-6 pt-8 backdrop-blur-2xl dark:border-neutral-800 dark:bg-zinc-800/30 dark:from-inherit lg:static lg:w-auto lg:rounded-xl lg:border lg:bg-gray-200 lg:p-4 lg:dark:bg-zinc-800/30">
          The music is now playing!&nbsp;
        </p>
      </div>

      <div className="relative flex place-items-center text-center flex-col space-y-6">
        <h2 className="text-5xl font-bold tracking-tight">Main Content Area</h2>
        <p className="text-neutral-500 dark:text-neutral-400 max-w-md">
          This is the main invitation content. The music context has been unlocked by your click and will now persist across the entire application.
        </p>
      </div>

      <div className="mt-16 text-center text-xs tracking-[0.2em] text-neutral-400 uppercase">
        Use the button in the bottom right to toggle mute
      </div>
    </main>
  );
}
