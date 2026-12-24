export const LIMIT=10;
export function validDuration(d){return Number.isFinite(d)&&d>0&&d<=LIMIT;}
export function trimRange(duration,start,end){
 if(!Number.isFinite(duration)||duration<=0)throw Error('Unable to read the video duration.');
 const s=Math.max(0,Math.min(Number(start)||0,Math.max(0,duration-.1)));
 const e=Math.min(duration,s+LIMIT,Math.max(s+.1,Number(end)||duration));
 return {start:s,end:e,length:e-s};
}
export function cleanCaption(v){return String(v||'').trim().slice(0,280)}
