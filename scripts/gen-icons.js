// สคริปต์ generate ไอคอนแบรนด์จาก simple-icons (CC0) → public/icons/*.svg
// รัน: node scripts/gen-icons.js
const fs = require("node:fs");
const path = require("node:path");
const si = require("simple-icons");

const OUT = path.join(process.cwd(), "public", "icons");
fs.mkdirSync(OUT, { recursive: true });

// [filename, simple-icons key, ชื่อสำหรับ <title>]
const wanted = [
  ["javascript", "siJavascript", "JavaScript"],
  ["typescript", "siTypescript", "TypeScript"],
  ["nodedotjs", "siNodedotjs", "Node.js"],
  ["python", "siPython", "Python"],
  ["react", "siReact", "React"],
  ["html5", "siHtml5", "HTML5"],
  ["css", "siCss", "CSS"],
  ["vite", "siVite", "Vite"],
  ["git", "siGit", "Git"],
  ["github", "siGithub", "GitHub"],
  ["express", "siExpress", "Express"],
  ["npm", "siNpm", "npm"],
  ["sqlite", "siSqlite", "SQLite"],
  ["fastapi", "siFastapi", "FastAPI"],
  ["docker", "siDocker", "Docker"],
  ["nginx", "siNginx", "Nginx"],
  ["postman", "siPostman", "Postman"],
  ["json", "siJson", "JSON"],
  ["tailwindcss", "siTailwindcss", "Tailwind CSS"],
  ["netlify", "siNetlify", "Netlify"],
  ["vercel", "siVercel", "Vercel"],
  ["render", "siRender", "Render"],
  ["railway", "siRailway", "Railway"],
  ["supabase", "siSupabase", "Supabase"],
  ["neon", "siNeon", "Neon"],
  ["stackoverflow", "siStackoverflow", "Stack Overflow"],
  ["chrome", "siGooglechrome", "Google Chrome"],
  ["firefox", "siFirefox", "Firefox"],
];

let count = 0;
for (const [file, key, title] of wanted) {
  const icon = si[key];
  if (!icon) {
    console.warn("MISSING:", key);
    continue;
  }
  const svg = `<svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" fill="#${icon.hex}"><title>${title}</title><path d="${icon.path}"/></svg>\n`;
  fs.writeFileSync(path.join(OUT, `${file}.svg`), svg);
  count++;
}

// VS Code: ถูกถอดจาก simple-icons → วาดเองแบบเรียบ (สี่เหลี่ยมเหลี่ยมสีฟ้า + </>)
const vscode = `<svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><title>Visual Studio Code</title><rect x="2" y="2" width="20" height="20" rx="4" fill="#0098FF"/><path d="M9.5 8.5 7 11l-1.2-1.2a1 1 0 0 1 0-1.4l2.7-2.7a1 1 0 0 1 1.4 0L11 7 9.5 8.5Z" fill="#fff"/><path d="m15 6-4 6 4 6" fill="none" stroke="#fff" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/><path d="m9 9 2 3-2 3" fill="none" stroke="#fff" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>\n`;
fs.writeFileSync(path.join(OUT, "vscode.svg"), vscode);
count++;

console.log(`generated ${count} icons into public/icons/`);
