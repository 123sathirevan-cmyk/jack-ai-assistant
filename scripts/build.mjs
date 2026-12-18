import { mkdir, cp } from 'node:fs/promises';
await mkdir('www',{recursive:true});
for (const f of ['index.html','style.css','app.js','manifest.webmanifest','sw.js']) await cp(f,'www/'+f);
console.log('JACK web assets prepared.');