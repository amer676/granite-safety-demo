import { Play } from 'lucide-react';

interface VideoPlaceholderProps {
  duration: string;
  description: string;
  narration?: string;
  onComplete: () => void;
}

export function VideoPlaceholder({ duration, description, narration, onComplete }: VideoPlaceholderProps) {
  return (
    <div className="space-y-6">
      <div
        className="relative aspect-video bg-gradient-to-br from-[#1a1a2e] to-[#16213e] rounded-2xl overflow-hidden flex items-center justify-center cursor-pointer group"
        onClick={onComplete}
      >
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI0MCIgaGVpZ2h0PSI0MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAwIDEwIEwgNDAgMTAgTSAxMCAwIEwgMTAgNDAiIGZpbGw9Im5vbmUiIHN0cm9rZT0icmdiYSgyNTUsMjU1LDI1NSwwLjAzKSIgc3Ryb2tlLXdpZHRoPSIxIi8+PC9wYXR0ZXJuPjwvZGVmcz48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSJ1cmwoI2dyaWQpIi8+PC9zdmc+')] opacity-50" />

        <div className="relative z-10 flex flex-col items-center gap-4">
          <div className="w-20 h-20 rounded-full bg-primary/90 flex items-center justify-center group-hover:bg-primary transition-colors group-hover:scale-110 duration-200">
            <Play className="w-8 h-8 text-white ml-1" fill="white" />
          </div>
          <div className="text-white/80 text-sm font-medium">
            AI Video Placeholder — {duration}
          </div>
          <div className="text-white/50 text-xs">
            Click to mark as watched
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-6">
          <div className="flex items-center gap-2 text-white/60 text-xs">
            <span className="px-2 py-0.5 rounded-full bg-white/10 font-mono">{duration}</span>
            <span>AI-Generated Video</span>
          </div>
        </div>
      </div>

      <div className="p-5 rounded-xl bg-bg-sidebar border border-border">
        <h4 className="font-heading font-medium text-sm text-text-muted uppercase tracking-wide mb-2">Video Description</h4>
        <p className="text-sm text-text-light leading-relaxed">{description}</p>
      </div>

      {narration && (
        <div className="p-5 rounded-xl bg-white border border-border">
          <h4 className="font-heading font-medium text-sm text-text-muted uppercase tracking-wide mb-2">Narration Script</h4>
          <p className="text-sm text-text-light italic leading-relaxed">{narration}</p>
        </div>
      )}
    </div>
  );
}
