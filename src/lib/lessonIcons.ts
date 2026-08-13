/** map lessonId → ชื่อไฟล์ไอคอนใน /public/icons (ถ้าไม่มี return null) */
const ICONS: Record<string, string> = {
  // foundation
  "setup-environment": "vscode",
  "git-basics": "git",
  "getting-unstuck": "stackoverflow",
  "internet-and-web": "chrome",
  // javascript
  "js-intro": "javascript",
  variables: "javascript",
  operators: "javascript",
  "control-flow": "javascript",
  loops: "javascript",
  functions: "javascript",
  arrays: "javascript",
  objects: "javascript",
  "dom-events": "javascript",
  "html-basics": "html5",
  "css-basics": "css",
  "node-npm": "nodedotjs",
  "express-api": "express",
  "database-sql": "sqlite",
  "react-intro": "react",
  "final-project": "react",
  deploy: "vercel",
  // python
  "py-intro": "python",
  "py-variables": "python",
  "py-control-flow": "python",
  "py-loops": "python",
  "py-functions": "python",
  "py-collections": "python",
  "py-fastapi": "fastapi",
  "py-database": "sqlite",
  "py-html-css": "html5",
  "py-final-project": "fastapi",
  "py-deploy": "render",
};

export function lessonIconUrl(lessonId: string): string | null {
  const key = ICONS[lessonId];
  return key ? `/icons/${key}.svg` : null;
}
