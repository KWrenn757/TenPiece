import http from 'node:http';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {createReadStream,statSync} from 'node:fs';
import {spawn} from 'node:child_process';
const root=path.resolve(fileURLToPath(new URL('./public/',import.meta.url)));
const types={'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8','.mjs':'text/javascript; charset=utf-8','.mp4':'video/mp4','.webm':'video/webm','.png':'image/png','.webp':'image/webp','.json':'application/json'};
const port=Number(process.env.PORT||5180);
const server=http.createServer((req,res)=>{
 try{
  if(!['GET','HEAD'].includes(req.method)){res.writeHead(405).end();return}
  const url=new URL(req.url,'http://localhost');
  const f=path.resolve(root,'.'+(url.pathname==='/'?'/index.html':decodeURIComponent(url.pathname)));
  if(!f.startsWith(root+path.sep)){res.writeHead(403).end();return}
  const s=statSync(f); if(!s.isFile()){res.writeHead(404).end();return}
  const headers={'Content-Type':types[path.extname(f)]||'application/octet-stream','Accept-Ranges':'bytes','X-Content-Type-Options':'nosniff','Cache-Control':'no-cache'};
  let start=0,end=s.size-1,status=200;
  if(req.headers.range){const m=/^bytes=(\d*)-(\d*)$/.exec(req.headers.range);if(!m||(!m[1]&&!m[2])){res.writeHead(416,{'Content-Range':'bytes */'+s.size}).end();return}
   if(m[1]){start=Number(m[1]);end=m[2]?Math.min(Number(m[2]),end):end}else start=Math.max(0,s.size-Number(m[2]));
   if(start>end||start>=s.size){res.writeHead(416,{'Content-Range':'bytes */'+s.size}).end();return}
   status=206; headers['Content-Range']=`bytes ${start}-${end}/${s.size}`;
  }
  headers['Content-Length']=end-start+1;res.writeHead(status,headers);
  if(req.method==='HEAD')res.end();else createReadStream(f,{start,end}).pipe(res);
 }catch{res.writeHead(404).end('Not found')}
});
server.on('error',err=>{console.error('TenPiece could not start: '+err.message);process.exitCode=1});
server.listen(port,'127.0.0.1',()=>{const url='http://127.0.0.1:'+port;console.log('TenPiece is running at '+url+' — keep this window open.');if(process.argv.includes('--open')&&process.platform==='win32')spawn('cmd',['/c','start','',url],{windowsHide:true,detached:true,stdio:'ignore'}).unref()});
