import {Chess} from 'chess.js'; import {OPENINGS, BRANCHES} from './src/lines.js'; import {parsePgn,parseMarks} from './src/parse.js';
let bad=0; const map=new Map();
for(const o of OPENINGS) for(const l of o.lines){ const c=new Chess(); const path=[]; for(const m of parsePgn(l.pgn)){ let mv; try{mv=c.move(m.san)}catch(e){console.log('BAD',o.id,l.name,m.san);bad++;break;} path.push(mv.san); try{parseMarks(m.marks)}catch(e){console.log('MARK',l.name,e.message)} const k=path.join(' '); if(m.comment) map.set(k,1); else if(!map.has(k)) map.set(k,0);} }
// second pass for missing
let miss=[]; for(const [k,v] of map) if(!v) miss.push(k);
console.log('bad',bad,'paths',map.size,'missing',miss.length); miss.slice(0,40).forEach(x=>console.log('  ',x));

// Abzweigungen prüfen: jede Abzweigung erklärt, jede Erklärung passt
let bmiss=0;
for(const o of OPENINGS){const tree=new Map();
 for(const l of o.lines){const c=new Chess();const path=[];for(const m of parsePgn(l.pgn)){const mv=c.move(m.san);const k=path.join(' ');if(!tree.has(k))tree.set(k,new Set());tree.get(k).add(mv.san);path.push(mv.san);}}
 const B=BRANCHES[o.id]||{};
 for(const [k,ch] of tree) if(ch.size>1){ if(!B[k]){console.log('ABZWEIGUNG FEHLT',o.id,k);bmiss++;continue;} for(const m of ch) if(!B[k].opts[m]){console.log('OPTION FEHLT',o.id,k,m);bmiss++;} }
 for(const k in B){ if(!tree.has(k)){console.log('UNBEKANNT',o.id,k);bmiss++;continue;} for(const m in B[k].opts) if(!tree.get(k).has(m)){console.log('UNBEKANNTE OPTION',o.id,k,m);bmiss++;} }
}
console.log('abzweigungen-fehler',bmiss);
if(bad||miss.length||bmiss) process.exit(1);
