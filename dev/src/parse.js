export function parsePgn(pgn){
  const out=[]; let i=0; const s=pgn;
  while(i<s.length){
    const c=s[i];
    if(c==='{'){const j=s.indexOf('}',i);let cm=s.slice(i+1,j).trim();let marks='';
      const mm=cm.match(/\[([^\]]*)\]\s*$/); if(mm){marks=mm[1].trim();cm=cm.slice(0,mm.index).trim();}
      if(out.length){out[out.length-1].comment=cm;out[out.length-1].marks=marks;} i=j+1; continue;}
    if(/\s/.test(c)){i++;continue;}
    let j=i; while(j<s.length && !/[\s{]/.test(s[j])) j++;
    let tok=s.slice(i,j); i=j;
    tok=tok.replace(/^\d+\.(\.\.)?/,''); if(!tok) continue;
    const ann=(tok.match(/[!?]+$/)||[''])[0]; tok=tok.replace(/[!?]+$/,'');
    out.push({san:tok, ann});
  }
  return out;
}
export function parseMarks(str){
  if(!str) return [];
  return str.split(/\s+/).filter(Boolean).map(t=>{
    let m=t.match(/^([a-h][1-8])([a-h][1-8])?([rgby])?$/); if(!m) throw new Error('bad mark '+t);
    return {from:m[1],to:m[2]||null,color:m[3]||'g'};
  });
}
