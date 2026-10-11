import fs from 'fs';
import path from 'path';
import { execSync } from 'child_process';

const screens = [
  {
    num: 1,
    id: "2d31402766b7462cb407236cef30d568",
    title: "ASCI Academy - Student Talent & Learning Ecosystem",
    filePrefix: "1_student_talent_ecosystem",
    imageUrl: "https://lh3.googleusercontent.com/aida/AEtjO1V5KyZKtJatZDl5pyQ9CoSJp-SoR5MXEhKjHTZzbcHZdz5k-RfsCJ1BF6-RJDHlH1fG38zE4I8secyidbkYJ4ZF92yHQoMNVNQlKI9n-cR7SnKycUjTJ5wAhQT444rTZArVPBB-C-cvK5ZfgMNrj4g9JfGnPp10OQOEGUUl7NAynl_E9kHE7vLE5EuNwZtr_9VHWlNK_8nJuonzaM6juoCEI2_OQYkeem58YiB07jlZrWnuzTNjzFKsPA",
    htmlUrl: "https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ7Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpaCiVodG1sXzAwMDY1Y2EzNTg5YjQyMzMwMmE5OWE3MjljMDUwNTZlEgsSBxDix_atzQkYAZIBIwoKcHJvamVjdF9pZBIVQhM3NDE3NDExMzIxNzU2NDIxNjM4&filename=&opi=89354086"
  },
  {
    num: 2,
    id: "b659bc15bc374fb0a27fd05da4504f8c",
    title: "ASCI Academy - Learn & Curriculum Catalog",
    filePrefix: "2_learn_curriculum_catalog",
    imageUrl: "https://lh3.googleusercontent.com/aida/AEtjO1W5sUEQxh69edXvTGS3yPIA5Dy0efg8_UWdH8-qn2aFg0AzpKQyeYnSLtQ_CY0kfQNaiYt2tSqr1yLFbls7EkVy4EynDOEMYPX0xZCiHW8uuBHmnQZ4b0lOzHTC4v_TaLN08lBYjNYYnz0gQwL7CJCV7oglcLLuBaq9nw7yKSMevxOKR2bYmCL6oKfxq0CAkMxVTqC4XPY13SUDAbxOkfvj3Anoci5a-MiNw5hT1L8RrhEC3X9ZRbN_A_c",
    htmlUrl: "https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ7Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpaCiVodG1sXzAwMDY1Y2EzNTk4NDQwZjIwMWVlNWIyNTkyMWRkZDFmEgsSBxDix_atzQkYAZIBIwoKcHJvamVjdF9pZBIVQhM3NDE3NDExMzIxNzU2NDIxNjM4&filename=&opi=89354086"
  },
  {
    num: 3,
    id: "f5a87ac9eacb465fbd85fa56b40919a4",
    title: "ASCI Academy - Practice & DSA Arena",
    filePrefix: "3_practice_dsa_arena",
    imageUrl: "https://lh3.googleusercontent.com/aida/AEtjO1WG9W6fOl0PNX_VAoC7rHGzs8EkqcNMCmYLXtLMVEWrZM-vsHfhGVmvqw72ZlVGaEhY6Okmd8HUvm49d4fVbKHk-h5-rUy3tTemtz4ykE0cAfSkyXztalNvab8iOF51I9iX9kgODB4OshQLkQ-brk6G-4lElHd9MkluqQnHexosiR0GBbf6_4-GqbuIWC5lEESO2-KLW2Yrjtn6_FWNciM21JCet3Jpj0gbhJ82v7TeVPCsYFY_ysSYjJI",
    htmlUrl: "https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ7Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpaCiVodG1sXzAwMDY1Y2EzNTdlZjZkZDcwMWE2M2UwNTQyMWRjNDRkEgsSBxDix_atzQkYAZIBIwoKcHJvamVjdF9pZBIVQhM3NDE3NDExMzIxNzU2NDIxNjM4&filename=&opi=89354086"
  },
  {
    num: 4,
    id: "911e8ab7784b4cd289d132867c585c5c",
    title: "ASCI Academy - Axel AI & Verifiable Credentials",
    filePrefix: "4_axel_ai_verifiable_credentials",
    imageUrl: "https://lh3.googleusercontent.com/aida/AEtjO1WuGmBVdCulBxqJ_wyN5rWDFR77__iZod6c1DfRBZWtkT16OfgOGCva9jDxj3BSdc5-F9MjVyOckTfeSueSzsqBWP9RP55EeuJ7Zq8-zNqreM8GGrfl2RwdvRN-LTBrrW0xGDVQMFnd1AY7ssj5kpJwOKsBahn5LrtCuzLloa8grOnGVffTs23yt7cyRn0Fs4fGwYDO8iRPQZAE08D6UUbK1LT_Ki8adlm12Fg9QTL9dboTz696Ur45xdg",
    htmlUrl: "https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ7Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpaCiVodG1sXzAwMDY1Y2EzNTdhZWM2YmMwNWMyZmU0MWFhMzExMWRiEgsSBxDix_atzQkYAZIBIwoKcHJvamVjdF9pZBIVQhM3NDE3NDExMzIxNzU2NDIxNjM4&filename=&opi=89354086"
  },
  {
    num: 5,
    id: "2ce9939e074945adabc3723ac1bfe6dc",
    title: "ASCI Academy - Career & Placement Intelligence",
    filePrefix: "5_career_placement_intelligence",
    imageUrl: "https://lh3.googleusercontent.com/aida/AEtjO1VGEr53MjHPgMcK3WuJzNoOpDeZ6KgsQO3feqbEcsaWO0RArIjpmZMLu_6iDQHoKpimhYwRZ7qSD-A-_Ap3TCQ4--f-WzQfFLU8ZcFXbN2FeZIYII43CJS2oItnfV-cHffLR5MyV64CmZc-5Ap77l3zDhof5LIqCqgz-JCyu6q2AmoHO9Fffo-KWXqe0sPakCIf1EWfOmqSpvv2BENvv__9P_PIai9Rr-LsasFn6XodeP1-L28D_HN1vIg",
    htmlUrl: "https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ7Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpaCiVodG1sXzAwMDY1Y2EzNTlmMDI1M2IwN2M0ZDZmZGIzMzYzNDQ3EgsSBxDix_atzQkYAZIBIwoKcHJvamVjdF9pZBIVQhM3NDE3NDExMzIxNzU2NDIxNjM4&filename=&opi=89354086"
  },
  {
    num: 6,
    id: "d38e4c1d0f454b3f967e27e2ecfa88c0",
    title: "ASCI Academy - Compete & Hackathons",
    filePrefix: "6_compete_hackathons",
    imageUrl: "https://lh3.googleusercontent.com/aida/AEtjO1XNtHh1jUGQU03gzmlsCX3MW41xekVYI5UuofqCzQ5wACJvDTWqAfRAyH15dtUD4t8J3FmrLAObocNLcMjVLYysfSb17PEHa1zwQqwTtJ8cVuD89gzGjTgPirC1ohJ8FZo6EtH4Q9QRlFehqoW7HAVa11cwnnegtANcFD9fs-q7y7Vb-q2Cx-Urgb4Dhn2YJ46dISLX-2tYwGqMmYRWDxCjgFOi0PjIXnMPBFzrPK3T4fbI5SOBCT3aqw",
    htmlUrl: "https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ7Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpaCiVodG1sXzAwMDY1Y2EzNWE2NGU0OGMwOTEwNGQ0ZTQ2M2Q2NDhmEgsSBxDix_atzQkYAZIBIwoKcHJvamVjdF9pZBIVQhM3NDE3NDExMzIxNzU2NDIxNjM4&filename=&opi=89354086"
  }
];

const targetDir = path.resolve('stitch-screens');
if (!fs.existsSync(targetDir)) {
  fs.mkdirSync(targetDir, { recursive: true });
}

console.log(`Downloading Stitch screens to ${targetDir}...`);

for (const screen of screens) {
  const imgPath = path.join(targetDir, `${screen.filePrefix}.png`);
  const htmlPath = path.join(targetDir, `${screen.filePrefix}.html`);

  console.log(`\n[${screen.num}/6] Downloading: ${screen.title}`);
  
  // Download Image using curl -L
  console.log(`  Downloading image -> ${screen.filePrefix}.png`);
  execSync(`curl.exe -L "${screen.imageUrl}" -o "${imgPath}"`, { stdio: 'inherit' });
  
  // Download HTML using curl -L
  console.log(`  Downloading HTML -> ${screen.filePrefix}.html`);
  execSync(`curl.exe -L "${screen.htmlUrl}" -o "${htmlPath}"`, { stdio: 'inherit' });
}

console.log('\nAll 6 screens downloaded successfully!');
