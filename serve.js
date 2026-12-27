const http=require('http'),fs=require('fs'),path=require('path');
const root=__dirname;
http.createServer((req,res)=>{
  let p=path.join(root, decodeURIComponent(req.url.split('?')[0]));
  if(p.endsWith(path.sep)||!path.extname(p)) p=path.join(p,'index.html');
  fs.readFile(p,(e,d)=>{
    if(e){res.writeHead(404);res.end('404');return;}
    const ext=path.extname(p).toLowerCase();
    const ct={'.html':'text/html','.js':'text/javascript','.css':'text/css','.png':'image/png'}[ext]||'application/octet-stream';
    res.writeHead(200,{'Content-Type':ct+'; charset=utf-8','Cache-Control':'no-store'});
    res.end(d);
  });
}).listen(8237,'127.0.0.1',()=>console.log('serving on http://127.0.0.1:8237'));
