import fs from 'fs';
import path from 'path';

const files = [
  "1_student_talent_ecosystem.html",
  "2_learn_curriculum_catalog.html",
  "3_practice_dsa_arena.html",
  "4_axel_ai_verifiable_credentials.html",
  "5_career_placement_intelligence.html",
  "6_compete_hackathons.html"
];

for (const f of files) {
  const content = fs.readFileSync(path.join("stitch-screens", f), "utf8");
  const comments = content.match(/<!--[\s\S]*?-->/g) || [];
  console.log(`\n=== ${f} ===`);
  console.log(`Size: ${content.length} bytes`);
  console.log("Sections / Comments:");
  comments
    .map(c => c.replace(/<!--\s*|\s*-->/g, '').trim())
    .filter(c => c.length > 0 && c.length < 100 && !c.includes('style') && !c.includes('tailwind'))
    .slice(0, 15)
    .forEach(c => console.log(`  - ${c}`));
}
