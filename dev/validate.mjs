import {Chess} from 'chess.js'; import {OPENINGS} from './src/lines.js'; import {parsePgn,parseMarks} from './src/parse.js';
let bad=0; const map=new Map();
for(const o of OPENINGS) for(const l of o.lines){ const c=new Chess(); const path=[]; for(const m of parsePgn(l.pgn)){ let mv; try{mv=c.move(m.san)}catch(e){console.log('BAD',o.id,l.name,m.san);bad++;break;} path.push(mv.san); try{parseMarks(m.marks)}catch(e){console.log('MARK',l.name,e.message)} const k=path.join(' '); if(m.comment) map.set(k,1); else if(!map.has(k)) map.set(k,0);} }
// second pass for missing
let miss=[]; for(const [k,v] of map) if(!v) miss.push(k);
console.log('bad',bad,'paths',map.size,'missing',miss.length); miss.slice(0,40).forEach(x=>console.log('  ',x));
