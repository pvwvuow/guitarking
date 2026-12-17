"use client";

import { useCallback, useRef, useState } from "react";
import { CloudUpload, FileAudio, AudioLines, KeyRound, ListMusic } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";
import { useEnNames } from "@/lib/name-mode";
import { tx } from "@/lib/ui-text";

const ALLOWED_EXT = ["mp3", "wav", "m4a", "ogg", "oga", "flac", "aac", "mp4", "webm"];
const MAX_SIZE = 30 * 1024 * 1024;

interface Props {
  onFile: (file: File) => void;
  disabled?: boolean;
}

const FEATURES = [
  {
    icon: ListMusic,
    title: "آکورد هر بخش",
    titleEn: "Chords for every section",
    desc: "آهنگ بخش‌بندی می‌شود و آکورد تک‌تک بخش‌ها با زمان دقیقشان نمایش داده می‌شود.",
    descEn: "The song is split into sections and each section's chords are shown with their exact timing.",
  },
  {
    icon: KeyRound,
    title: "کلید و تمپو",
    titleEn: "Key and tempo",
    desc: "گام (ماژور/مینور) و سرعت آهنگ به‌طور خودکار تشخیص داده می‌شود.",
    descEn: "The scale (major/minor) and the song's tempo are detected automatically.",
  },
  {
    icon: AudioLines,
    title: "پخش همگام",
    titleEn: "Synced playback",
    desc: "همان لحظه که آهنگ پخش می‌شود، آکوردِ همین حالا هایلایت می‌شود.",
    descEn: "As the song plays, the chord of the moment is highlighted live.",
  },
];

export function UploadZone({ onFile, disabled }: Props) {
  const en = useEnNames();
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragOver, setDragOver] = useState(false);
  const { toast } = useToast();

  const validate = useCallback(
    (f: File): boolean => {
      const ext = f.name.split(".").pop()?.toLowerCase() ?? "";
      if (!ALLOWED_EXT.includes(ext)) {
        toast({
          title: tx(en, "فرمت پشتیبانی نمی‌شود", "Unsupported format"),
          description: tx(en, "فایل باید MP3، WAV، M4A، OGG یا FLAC باشد.", "The file must be MP3, WAV, M4A, OGG or FLAC."),
          variant: "destructive",
        });
        return false;
      }
      if (f.size === 0) {
        toast({ title: tx(en, "فایل خالی است", "The file is empty"), variant: "destructive" });
        return false;
      }
      if (f.size > MAX_SIZE) {
        toast({
          title: tx(en, "حجم فایل زیاد است", "File is too large"),
          description: tx(en, "حداکثر حجم مجاز ۳۰ مگابایت است.", "The maximum allowed size is 30 MB."),
          variant: "destructive",
        });
        return false;
      }
      return true;
    },
    [toast, en]
  );

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    if (disabled) return;
    const f = e.dataTransfer.files?.[0];
    if (f && validate(f)) onFile(f);
  };

  const handlePick = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    if (f && validate(f)) onFile(f);
    e.target.value = "";
  };

  return (
    <div className="w-full max-w-2xl mx-auto">
      <button
        type="button"
        disabled={disabled}
        onClick={() => inputRef.current?.click()}
        onDragOver={(e) => {
          e.preventDefault();
          if (!disabled) setDragOver(true);
        }}
        onDragLeave={(e) => { if (!e.currentTarget.contains(e.relatedTarget as Node)) setDragOver(false); }}
        onDrop={handleDrop}
        className={cn(
          "w-full rounded-2xl border-2 border-dashed p-8 sm:p-12 text-center transition-all",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
          dragOver
            ? "border-primary bg-primary/10 scale-[1.01]"
            : "border-border bg-card/60 hover:border-primary/60 hover:bg-card",
          disabled && "opacity-60 cursor-not-allowed"
        )}
        aria-label={tx(en, "انتخاب فایل صوتی برای تحلیل آکورد", "Choose an audio file for chord analysis")}
      >
        <div className="mx-auto w-16 h-16 rounded-full bg-primary/15 flex items-center justify-center mb-5">
          <CloudUpload className="w-8 h-8 text-primary" aria-hidden />
        </div>
        <p className="text-lg font-bold mb-2">{tx(en, "فایل صوتی را اینجا رها کن یا کلیک کن", "Drop your audio file here or click")}</p>
        <p className="text-sm text-muted-foreground mb-1">
          {tx(en, "MP3، WAV، M4A، OGG یا FLAC — حداکثر ۳۰ مگابایت", "MP3, WAV, M4A, OGG or FLAC — up to 30 MB")}
        </p>
        <p className="text-xs text-muted-foreground">
          {tx(en, "فایل مستقیم به سرور پردازش می‌شود و هیچ‌جا ذخیره نمی‌ماند.", "The file goes straight to the processing server and is not stored anywhere.")}
        </p>
        <input
          ref={inputRef}
          type="file"
          className="sr-only"
          accept=".mp3,.wav,.m4a,.ogg,.oga,.flac,.aac,.mp4,.webm,audio/*,video/mp4,video/webm"
          onChange={handlePick}
          disabled={disabled}
        />
      </button>

      <div className="grid sm:grid-cols-3 gap-3 mt-6">
        {FEATURES.map((f) => (
          <div
            key={f.title}
            className="rounded-xl border bg-card/60 p-4 text-right"
          >
            <div className="w-9 h-9 rounded-lg bg-primary/15 flex items-center justify-center mb-3">
              <f.icon className="w-5 h-5 text-primary" aria-hidden />
            </div>
            <p className="font-bold text-sm mb-1">{tx(en, f.title, f.titleEn)}</p>
            <p className="text-xs text-muted-foreground leading-6">{tx(en, f.desc, f.descEn)}</p>
          </div>
        ))}
      </div>

      <p className="flex items-center justify-center gap-2 text-xs text-muted-foreground mt-6">
        <FileAudio className="w-4 h-4" aria-hidden />
        {tx(en, "پردازش با تحلیل طیف هارمونیک صدا انجام می‌شود؛ برای نتیجه‌ی بهتر از آهنگ‌های با گیتار یا پیانوی واضح استفاده کن.", "Processing uses harmonic spectrum analysis; for the best result, use songs with clear guitar or piano.")}
      </p>
    </div>
  );
}
