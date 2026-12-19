import { Braces, Code2, Cpu, Database, GitBranch, Globe, Terminal, Trophy } from 'lucide-react';
import { ScrollAnimation } from '@/components/tactile/motion/GsapMotion';
import { DoodleSparkle } from './DoodleAccents';

const INTEGRATIONS = [
  { label: 'Pyodide Wasm', icon: Terminal, tone: 'text-[#0D6EFD] bg-[#DEEDFC]/70' },
  { label: 'TypeScript & JS', icon: Braces, tone: 'text-[#7C63F1] bg-[#EBE7FD]' },
  { label: 'PostgreSQL & SQL', icon: Database, tone: 'text-[#3C2996] bg-[#EBE7FD]' },
  { label: 'Git & Docker', icon: GitBranch, tone: 'text-[#049A51] bg-[#DEF7EB]' },
  { label: 'Remotive Jobs', icon: Globe, tone: 'text-[#0D6EFD] bg-[#DEEDFC]/70' },
  { label: 'Arbeitnow', icon: Cpu, tone: 'text-[#112C4D] bg-[#E5E9F0]/60' },
  { label: 'Devpost Hackathons', icon: Code2, tone: 'text-[#3C2996] bg-[#EBE7FD]' },
  { label: 'Codeforces Contests', icon: Trophy, tone: 'text-[#997700] bg-[#FFF8DE]' },
] as const;

export default function EcosystemStrip() {
  return (
    <section aria-label="Built-in runtimes and live opportunity feeds" className="border-y border-[#E5E9F0] bg-[#F6F8FA]/70 py-8">
      <div className="us-container">
        <div className="flex items-center justify-center gap-2 text-center">
          <DoodleSparkle className="h-4 w-4" delay={0.1} />
          <p className="text-[15px] font-bold text-[#0A192D] sm:text-[16px]">
            <span className="text-[#0D6EFD]">Powered</span> by Open Runtimes &amp; Live Career Feeds
          </p>
          <DoodleSparkle className="h-4 w-4" delay={0.6} />
        </div>

        <ScrollAnimation stagger className="mx-auto mt-5 grid max-w-[980px] grid-cols-2 gap-2.5 sm:grid-cols-4">
          {INTEGRATIONS.map((item) => (
            <div
              key={item.label}
              className="flex items-center gap-2.5 rounded-full border border-[#E5E9F0] bg-white px-3.5 py-2 text-[13px] font-semibold text-[#112C4D] shadow-[0_2px_8px_rgba(10,25,45,0.03)]"
            >
              <span className={`grid h-7 w-7 shrink-0 place-items-center rounded-full ${item.tone}`}>
                <item.icon className="h-3.5 w-3.5" aria-hidden />
              </span>
              <span className="truncate">{item.label}</span>
            </div>
          ))}
        </ScrollAnimation>
      </div>
    </section>
  );
}
