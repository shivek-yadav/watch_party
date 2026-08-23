import { Pause, Play, SkipBack, SkipForward } from "lucide-react";

function PlaybackControls() {
  return (
    <div className="space-y-4">
      {/* Progress */}
      <div className="w-full">
        <div className="flex justify-between text-xs text-white/40 mb-2">
          <span>02:15</span>
          <span>10:42</span>
        </div>

        <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
          <div className="h-full w-[22%] bg-purple-500 rounded-full" />
        </div>
      </div>

      {/* Controls */}
      <div className="flex items-center justify-center gap-3">
        <button
          className="w-10 h-10 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center transition"
          title="Previous"
        >
          <SkipBack size={18} />
        </button>

        <button
          className="w-12 h-12 rounded-full bg-purple-600 hover:bg-purple-700 flex items-center justify-center transition"
          title="Play"
        >
          <Play size={20} fill="currentColor" />
        </button>

        <button
          className="w-10 h-10 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center transition"
          title="Pause"
        >
          <Pause size={18} />
        </button>

        <button
          className="w-10 h-10 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center transition"
          title="Next"
        >
          <SkipForward size={18} />
        </button>
      </div>
    </div>
  );
}

export default PlaybackControls;
