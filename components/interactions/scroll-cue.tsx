import { ArrowDown } from "lucide-react";

export function ScrollCue({ label, aria }: { label: string; aria: string }) { return <a href="#services" className="scroll-cue" aria-label={aria}><span>{label}</span><ArrowDown size={14} /></a>; }
