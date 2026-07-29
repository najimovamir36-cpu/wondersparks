// Vercel loyihasidagi "Deployment Protection" (SSO) ni o'chiradi.
// Vercel CLI'ning saqlangan tokenidan foydalanadi. Token ekranga chiqarilmaydi.
import fs from 'node:fs';
import path from 'node:path';

const authPath = path.join(process.env.APPDATA, 'xdg.data', 'com.vercel.cli', 'auth.json');
const projectPath = 'D:/imtixon/wondersparks/.vercel/project.json';

const auth = JSON.parse(fs.readFileSync(authPath, 'utf8'));
const token = auth.token;
if (!token) {
  console.error('NO_TOKEN — auth.json kalitlari:', Object.keys(auth));
  process.exit(1);
}

const { projectId, orgId } = JSON.parse(fs.readFileSync(projectPath, 'utf8'));

const url = `https://api.vercel.com/v9/projects/${projectId}?teamId=${orgId}`;
const res = await fetch(url, {
  method: 'PATCH',
  headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
  body: JSON.stringify({ ssoProtection: null }),
});

const text = await res.text();
let json = {};
try { json = JSON.parse(text); } catch {}
console.log('STATUS', res.status);
console.log('ssoProtection:', JSON.stringify(json.ssoProtection));
if (res.status >= 400) console.log('BODY:', text.slice(0, 300));
