import { writeFileSync, mkdirSync } from 'fs';

const line = "Follow your dreams — so I quit my job to become a professional video game speedrunner and still live with my parents.";
mkdirSync('/output', { recursive: true });
writeFileSync('/output/entry.txt', line);
console.log('Wrote:', line);
