import {
  BriefcaseBusiness,
  Code2,
  Compass,
  Cpu,
  Database,
  Flame,
  GitBranch,
  Globe,
  GraduationCap,
  Layers,
  Megaphone,
  Palette,
  Rocket,
  Server,
  ShieldCheck,
  Terminal,
  Trophy,
  Zap,
} from 'lucide-react';
import type { OpportunityKind } from '@/lib/types';

type DomainVisual = {
  icon: typeof Code2;
  bg: string;
  border: string;
  fg: string;
  dot: string;
};

/** Picks a tailored icon & pastel badge theme for every Internship, Job, Hackathon, or Competition card. */
export function getOpportunityVisual(
  kind: OpportunityKind,
  title: string,
  tags: string[],
): DomainVisual {
  const text = `${title} ${tags.join(' ')}`.toLowerCase();

  if (kind === 'hackathon') {
    if (text.includes('ai') || text.includes('ml') || text.includes('llm')) {
      return {
        icon: Cpu,
        bg: 'bg-gradient-to-br from-[#EBE7FD] to-[#D8D1FB]',
        border: 'border-[#C1B6F8]',
        fg: 'text-[#3C2996]',
        dot: 'bg-[#7C63F1]',
      };
    }
    return {
      icon: Rocket,
      bg: 'bg-gradient-to-br from-[#DEEDFC] to-[#BFDCF9]',
      border: 'border-[#99C7F5]',
      fg: 'text-[#0B5ED7]',
      dot: 'bg-[#0D6EFD]',
    };
  }

  if (kind === 'competition') {
    return {
      icon: Trophy,
      bg: 'bg-gradient-to-br from-[#FFF8DE] to-[#FFEBA0]',
      border: 'border-[#FFD233]',
      fg: 'text-[#675000]',
      dot: 'bg-[#FFC700]',
    };
  }

  if (kind === 'internship') {
    if (text.includes('react') || text.includes('frontend') || text.includes('web') || text.includes('ui') || text.includes('design')) {
      return {
        icon: Palette,
        bg: 'bg-gradient-to-br from-[#FCE6EE] to-[#F9CFDE]',
        border: 'border-[#F6B3CA]',
        fg: 'text-[#A81346]',
        dot: 'bg-[#E9407A]',
      };
    }
    if (text.includes('software') || text.includes('dev') || text.includes('engineer') || text.includes('python') || text.includes('code') || text.includes('e-commerc') || text.includes('tech')) {
      return {
        icon: Terminal,
        bg: 'bg-gradient-to-br from-[#DEEDFC] to-[#BFDCF9]',
        border: 'border-[#99C7F5]',
        fg: 'text-[#0B5ED7]',
        dot: 'bg-[#0D6EFD]',
      };
    }
    if (text.includes('marketing') || text.includes('social') || text.includes('gtm') || text.includes('growth') || text.includes('sales') || text.includes('content')) {
      return {
        icon: Megaphone,
        bg: 'bg-gradient-to-br from-[#FEEEE1] to-[#FEDFC6]',
        border: 'border-[#FDCCA4]',
        fg: 'text-[#9E4C08]',
        dot: 'bg-[#FA801C]',
      };
    }
    return {
      icon: GraduationCap,
      bg: 'bg-gradient-to-br from-[#DEF7EB] to-[#C3F0DA]',
      border: 'border-[#9BE6C1]',
      fg: 'text-[#03743D]',
      dot: 'bg-[#05C165]',
    };
  }

  // Jobs
  if (text.includes('data') || text.includes('sql') || text.includes('analytics') || text.includes('ml') || text.includes('ai')) {
    return {
      icon: Database,
      bg: 'bg-gradient-to-br from-[#EBE7FD] to-[#D8D1FB]',
      border: 'border-[#C1B6F8]',
      fg: 'text-[#3C2996]',
      dot: 'bg-[#7C63F1]',
    };
  }
  if (text.includes('devops') || text.includes('cloud') || text.includes('backend') || text.includes('api') || text.includes('rails') || text.includes('stack')) {
    return {
      icon: Server,
      bg: 'bg-gradient-to-br from-[#DEEDFC] to-[#BFDCF9]',
      border: 'border-[#99C7F5]',
      fg: 'text-[#0B5ED7]',
      dot: 'bg-[#0D6EFD]',
    };
  }
  if (text.includes('frontend') || text.includes('wordpress') || text.includes('react') || text.includes('css') || text.includes('android') || text.includes('ios')) {
    return {
      icon: Code2,
      bg: 'bg-gradient-to-br from-[#DEF7EB] to-[#C3F0DA]',
      border: 'border-[#9BE6C1]',
      fg: 'text-[#03743D]',
      dot: 'bg-[#05C165]',
    };
  }
  if (text.includes('security') || text.includes('qa') || text.includes('test')) {
    return {
      icon: ShieldCheck,
      bg: 'bg-gradient-to-br from-[#FFF8DE] to-[#FFEBA0]',
      border: 'border-[#FFD233]',
      fg: 'text-[#675000]',
      dot: 'bg-[#FFC700]',
    };
  }
  return {
    icon: BriefcaseBusiness,
    bg: 'bg-gradient-to-br from-[#F2F8FE] to-[#DEEDFC]',
    border: 'border-[#BFDCF9]',
    fg: 'text-[#112C4D]',
    dot: 'bg-[#0D6EFD]',
  };
}

/** Expressive custom SVG doodle icon badge for Internship, Job, Hackathon & Competition cards. */
export function OpportunityCardBadge({
  kind,
  title,
  tags,
}: {
  kind: OpportunityKind;
  title: string;
  tags: string[];
}) {
  const v = getOpportunityVisual(kind, title, tags);
  const Icon = v.icon;

  return (
    <div
      className={`relative grid h-12 w-12 shrink-0 place-items-center rounded-[14px] border ${v.border} ${v.bg} shadow-[0_3px_10px_rgba(10,25,45,0.06)] transition-transform duration-200 group-hover:scale-105 group-hover:-rotate-3`}
      aria-hidden
    >
      <Icon className={`h-5 w-5 ${v.fg}`} strokeWidth={2.2} />
      {/* Playful corner doodle dot */}
      <span
        className={`absolute -right-1 -top-1 h-3 w-3 rounded-full border-2 border-white ${v.dot}`}
      />
    </div>
  );
}

/** Crisp tool chip icons for Practice Track cards */
export function ToolChipIcon({ tool }: { tool: string }) {
  const t = tool.toLowerCase();
  const cls = 'h-3.5 w-3.5 shrink-0';
  if (t.includes('python') || t.includes('pyodide') || t.includes('linux')) {
    return <Terminal className={`${cls} text-[#0D6EFD]`} aria-hidden />;
  }
  if (t.includes('algo')) {
    return <Zap className={`${cls} text-[#D4A500]`} aria-hidden />;
  }
  if (t.includes('typescript') || t.includes('react')) {
    return <Code2 className={`${cls} text-[#7C63F1]`} aria-hidden />;
  }
  if (t.includes('web') || t.includes('rest')) {
    return <Globe className={`${cls} text-[#049A51]`} aria-hidden />;
  }
  if (t.includes('sql')) {
    return <Database className={`${cls} text-[#3C2996]`} aria-hidden />;
  }
  if (t.includes('git')) {
    return <GitBranch className={`${cls} text-[#D63500]`} aria-hidden />;
  }
  if (t.includes('docker')) {
    return <Layers className={`${cls} text-[#0D6EFD]`} aria-hidden />;
  }
  return <Flame className={`${cls} text-[#0D6EFD]`} aria-hidden />;
}

/** Hand-crafted SVG card illustration thumbnail for Featured Track fallback/supplemental cards */
export function TrackDoodleArt({ kind }: { kind: 'python' | 'web' | 'cloud' | 'paths' }) {
  if (kind === 'python') {
    return (
      <svg viewBox="0 0 120 72" className="h-14 w-24 overflow-visible" fill="none" strokeLinecap="round" strokeLinejoin="round">
        <rect x="8" y="8" width="104" height="56" rx="10" fill="#112C4D" stroke="#73B2F1" strokeWidth="2" />
        <circle cx="20" cy="18" r="2.5" fill="#F396B6" />
        <circle cx="28" cy="18" r="2.5" fill="#FFC700" />
        <circle cx="36" cy="18" r="2.5" fill="#05C165" />
        <path d="M22 34 L30 40 L22 46" stroke="#FFC700" strokeWidth="2.6" />
        <path d="M36 46 H56" stroke="#73B2F1" strokeWidth="2.6" />
        <circle cx="92" cy="40" r="12" fill="#0D6EFD" stroke="#FFFFFF" strokeWidth="2" />
        <path d="M88 40 L91 43 L97 37" stroke="#FFC700" strokeWidth="2.4" />
      </svg>
    );
  }
  if (kind === 'web') {
    return (
      <svg viewBox="0 0 120 72" className="h-14 w-24 overflow-visible" fill="none" strokeLinecap="round" strokeLinejoin="round">
        <rect x="10" y="10" width="66" height="52" rx="10" fill="#FFFFFF" stroke="#0A192D" strokeWidth="2" />
        <path d="M10 24 H76" stroke="#0A192D" strokeWidth="1.8" />
        <rect x="18" y="31" width="26" height="22" rx="4" fill="#DEEDFC" stroke="#0D6EFD" strokeWidth="1.8" />
        <path d="M50 35 H68 M50 43 H64" stroke="#7C63F1" strokeWidth="2.4" />
        <ellipse cx="94" cy="24" rx="16" ry="7" fill="#FFC700" stroke="#0A192D" strokeWidth="2" />
        <path d="M78 24 V48 C78 52, 110 52, 110 48 V24" fill="#FFEBA0" stroke="#0A192D" strokeWidth="2" />
        <ellipse cx="94" cy="24" rx="16" ry="7" fill="#FFC700" stroke="#0A192D" strokeWidth="2" />
      </svg>
    );
  }
  if (kind === 'cloud') {
    return (
      <svg viewBox="0 0 120 72" className="h-14 w-24 overflow-visible" fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path d="M34 52 H88 C97 52, 102 45, 100 37 C98 30, 91 27, 85 28 C82 17, 70 11, 59 15 C51 17, 46 23, 45 29 C35 29, 28 36, 29 44 C29 49, 31 52, 34 52 Z" fill="#DEEDFC" stroke="#0A192D" strokeWidth="2.2" />
        <rect x="44" y="34" width="32" height="22" rx="5" fill="#0D6EFD" stroke="#0A192D" strokeWidth="2" />
        <path d="M52 45 H68 M60 39 V51" stroke="#FFC700" strokeWidth="2.4" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 120 72" className="h-14 w-24 overflow-visible" fill="none" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 54 C38 26, 68 50, 98 18" stroke="#FFC700" strokeWidth="3.5" strokeDasharray="6 5" />
      <circle cx="18" cy="54" r="8" fill="#FFFFFF" stroke="#0A192D" strokeWidth="2.2" />
      <circle cx="58" cy="36" r="8" fill="#DEEDFC" stroke="#0A192D" strokeWidth="2.2" />
      <circle cx="98" cy="18" r="10" fill="#05C165" stroke="#0A192D" strokeWidth="2.2" />
      <path d="M94 18 L97 21 L103 15" stroke="#FFFFFF" strokeWidth="2.4" />
    </svg>
  );
}

export { Compass };
