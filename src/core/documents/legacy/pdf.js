/* ---------- PDF direct (sans boîte d'impression, sans bibliothèque, hors ligne) ----------
   Convertit le texte Markdown des exports (titres #, tableaux |, listes -, 1., citations >, **gras**, *italique*)
   en PDF A4 : polices standard Helvetica (jeu WinAnsi : accents français, œ, €, guillemets). */
var PDF_WN=[278,278,355,556,556,889,667,191,333,333,389,584,278,333,278,278,556,556,556,556,556,556,556,556,556,556,278,278,584,584,584,556,1015,667,667,722,722,667,611,778,722,278,500,667,556,833,722,778,667,778,722,667,611,722,667,944,667,667,611,278,278,278,469,556,333,556,556,500,556,556,278,556,556,222,222,500,222,833,556,556,556,556,333,500,278,556,500,722,500,500,500,334,260,334,584];
var PDF_WB=[278,333,474,556,556,889,722,238,333,333,389,584,278,333,278,278,556,556,556,556,556,556,556,556,556,556,333,333,584,584,584,611,975,722,722,722,722,667,611,778,722,278,556,722,611,833,722,778,667,778,722,667,611,722,667,944,667,667,611,333,278,333,584,556,333,556,611,556,611,556,333,611,611,278,278,556,278,889,611,611,611,611,389,556,333,611,556,778,556,556,500,389,280,389,584];
var PDF_MAP={'’':0x92,'‘':0x91,'“':0x93,'”':0x94,'–':0x96,'—':0x97,'…':0x85,'€':0x80,'•':0x95,'œ':0x9C,'Œ':0x8C,'‹':0x8B,'›':0x9B};
var PDF_REP={'→':'->','≥':'>=','≤':'<=',' ':' ',' ':' ','−':'-','≈':'~','‐':'-','‑':'-','↑':'+','↓':'-',' ':' '};
function pdfEnc(s){
  var o='',i,c,ch;
  s=String(s==null?'':s);
  for(i=0;i<s.length;i++){
    ch=s.charAt(i);c=s.charCodeAt(i);
    if(c>=0xD800&&c<=0xDFFF||c===0x200D||c===0xFE0F||c===0x200B)continue;
    if(PDF_MAP[ch]){o+=String.fromCharCode(PDF_MAP[ch]);continue}
    if(PDF_REP[ch]!==undefined){o+=PDF_REP[ch];continue}
    if(c===10){o+='\n';continue}
    if(c<32){o+=' ';continue}
    if(c===127||(c>=0x80&&c<0xA0)){o+='?';continue}
    o+=c>255?'?':ch;
  }
  return o;
}
function pdfCw(c,bold){
  var T=bold?PDF_WB:PDF_WN;
  if(c>=32&&c<=126)return T[c-32];
  var sp={0xA0:278,0x92:bold?278:222,0x91:bold?278:222,0x93:bold?500:333,0x94:bold?500:333,0x96:556,0x97:1000,0x85:1000,0x80:556,0x95:350,0x9C:944,0x8C:1000,0xAB:556,0xBB:556,0xD7:584,0xB7:278,0xB0:400,0x8B:333,0x9B:333};
  if(sp[c]!==undefined)return sp[c];
  if(c>=0xC0){var b=String.fromCharCode(c).normalize('NFD').charCodeAt(0);if(b>=32&&b<=126)return T[b-32]}
  return 556;
}
function pdfTw(s,bold,size){var w=0,i;for(i=0;i<s.length;i++)w+=pdfCw(s.charCodeAt(i),bold);return w*size/1000}
function pdfRuns(s,bold,ital){
  var parts=s.split(/(\*\*[^*]+\*\*|\*[^*\s][^*]*\*)/),r=[];
  parts.forEach(function(p){
    if(!p)return;
    var m;
    if(m=/^\*\*([^*]+)\*\*$/.exec(p))r.push({t:m[1],b:true,i:ital});
    else if(m=/^\*([^*\s][^*]*)\*$/.exec(p))r.push({t:m[1],b:bold,i:true});
    else r.push({t:p,b:bold,i:ital});
  });
  return r;
}
/* coupe en lignes d'au plus w points ; chaque ligne = liste de segments {t,b,i,w} */
function pdfWrap(runs,w,size){
  var lines=[],cur=[],cw=0;
  function push(t,b,i,tw){
    var last=cur[cur.length-1];
    if(last&&last.b===b&&last.i===i){last.t+=t;last.w+=tw}else cur.push({t:t,b:b,i:i,w:tw});
    cw+=tw;
  }
  function brk(){lines.push(cur);cur=[];cw=0}
  runs.forEach(function(r){
    var toks=r.t.split(/( +)/);
    toks.forEach(function(tok){
      if(!tok)return;
      var tw=pdfTw(tok,r.b,size);
      if(/^ +$/.test(tok)){
        if(cur.length&&cw+tw<=w)push(tok,r.b,r.i,tw);
        return;
      }
      if(cw+tw>w&&cur.length)brk();
      if(tw>w){
        var k,ch,cwid;
        for(k=0;k<tok.length;k++){
          ch=tok.charAt(k);cwid=pdfTw(ch,r.b,size);
          if(cw+cwid>w&&cur.length)brk();
          push(ch,r.b,r.i,cwid);
        }
        return;
      }
      push(tok,r.b,r.i,tw);
    });
  });
  if(cur.length||!lines.length)lines.push(cur);
  return lines.map(function(l){
    while(l.length&&/^ +$/.test(l[l.length-1].t))l.pop();
    return l;
  });
}
function pdfEsc(s){
  var o='',i,c;
  for(i=0;i<s.length;i++){
    c=s.charCodeAt(i);
    if(c===40||c===41||c===92)o+='\\'+s.charAt(i);
    else if(c>126)o+='\\'+('00'+c.toString(8)).slice(-3);
    else o+=s.charAt(i);
  }
  return o;
}
function pdfFromMd(md){
  var W=595.28,H=841.89,M=48,CW=W-2*M,pages=[],cur=null,y=0;
  function np(){cur=[];pages.push(cur);y=H-M}
  function need(h){if(!cur||y-h<M+10)np()}
  function f(b,i){return b?'/F2':(i?'/F3':'/F1')}
  function num(n){return (Math.round(n*100)/100).toString()}
  function drawLine(segs,x,base,size,gray){
    var cx=x;
    segs.forEach(function(sg){
      if(sg.t.replace(/ /g,'')!=='')cur.push('BT '+f(sg.b,sg.i)+' '+num(size)+' Tf '+gray+' g '+num(cx)+' '+num(base)+' Td ('+pdfEsc(sg.t)+') Tj ET');
      cx+=sg.w;
    });
  }
  function rect(x,yy,w,h,g){cur.push(g+(String(g).indexOf(' ')>0?' rg ':' g ')+num(x)+' '+num(yy)+' '+num(w)+' '+num(h)+' re f')}
  function box(x,yy,w,h,g){cur.push(g+' G 0.7 w '+num(x)+' '+num(yy)+' '+num(w)+' '+num(h)+' re S')}
  /* fiches : pastels (fond clair, trait d'accent) tournant par bloc */
  var PAS=[['0.88 0.93 0.99','0.55 0.72 0.92'],['0.89 0.96 0.90','0.55 0.80 0.62'],['0.99 0.96 0.84','0.93 0.78 0.35'],['0.98 0.89 0.91','0.90 0.60 0.68'],['0.93 0.90 0.98','0.70 0.62 0.90'],['0.99 0.91 0.84','0.93 0.66 0.45']],pasN=0;
  function sheet(d){
    var f=d.split('\u00A6'),k=f[0];
    if(k==='@@HEAD'){
      need(70);
      rect(M,y-46,CW,46,PAS[0][0]);rect(M,y-46,5,46,PAS[0][1]);
      drawLine(pdfWrap(pdfRuns(f[1]||'',true,false),CW-24,17)[0],M+16,y-24,17,'0.1');
      if(f[2])drawLine(pdfWrap(pdfRuns(f[2],false,true),CW-24,9.5)[0],M+16,y-39,9.5,'0.4');
      y-=56;
      return;
    }
    if(k==='@@ID'){
      need(34);
      box(M,y-26,CW,26,'0.8');
      drawLine([{t:'Prénom : ',b:true,i:false,w:pdfTw('Prénom : ',true,10)}],M+10,y-17,10,'0.2');
      hline(M+62,M+CW*0.62,y-19,'0.6');
      drawLine([{t:'Date : ',b:true,i:false,w:pdfTw('Date : ',true,10)}],M+CW*0.66,y-17,10,'0.2');
      hline(M+CW*0.66+34,M+CW-10,y-19,'0.6');
      y-=38;
      return;
    }
    if(k==='@@SEC'){
      var pc=PAS[pasN%PAS.length];pasN++;
      var tl=pdfWrap(pdfRuns(f[1]||'',true,false),CW-26,11.5),bh=tl.length*15+10;
      need(bh+90);y-=6;
      rect(M,y-bh,CW,bh,pc[0]);rect(M,y-bh,4,bh,pc[1]);
      tl.forEach(function(l,n){drawLine(l,M+14,y-5-11.5-n*15,11.5,'0.15')});
      y-=bh+8;
      if(f[2]){para(f[2],{size:9.5,ital:true,gray:'0.35',after:6})}
      return;
    }
    if(k==='@@Q'){
      /* @@Q¦code¦question¦min¦max¦note¦ancres¦lignes¦supplément */
      var code=f[1]||'',q=f[2]||'',mn=f[3]===''||f[3]==null?null:+f[3],mx=f[4]===''||f[4]==null?null:+f[4],note=f[5]||'',anc=f[6]||'',nl=+f[7]||0,extra=f[8]||'';
      var cwid=code?30:0,ql=pdfWrap(pdfRuns(q,true,false),CW-cwid,10.5),lh=14,bw=24,bh=18;
      var hh=ql.length*lh+(mn!=null?bh+10:0)+(note?12:0)+(anc?12:0)+(extra?14:0)+nl*17+12;
      need(Math.min(hh,150));
      if(code){rect(M,y-16,24,16,PAS[(pasN+5)%PAS.length][0]);var cwd=pdfTw(code,true,9);drawLine([{t:code,b:true,i:false,w:cwd}],M+(24-cwd)/2,y-12,9,'0.2')}
      ql.forEach(function(l,n){need(lh);drawLine(l,M+cwid,y-10.5-n*lh+ (n?0:0),10.5,'0.1')});
      y-=ql.length*lh+4;
      if(extra){need(16);para(extra,{size:10,indent:cwid,after:4})}
      if(mn!=null&&mx!=null){
        need(bh+6);
        var kk;
        for(kk=mn;kk<=mx;kk++){
          var bx=M+cwid+(kk-mn)*(bw+4);
          box(bx,y-bh,bw,bh,'0.55');
          var ts=String(kk),tw=pdfTw(ts,false,9.5);
          drawLine([{t:ts,b:false,i:false,w:tw}],bx+(bw-tw)/2,y-bh+5.5,9.5,'0.35');
        }
        y-=bh+4;
      }
      if(note){para(note,{size:8.5,ital:true,gray:'0.4',indent:cwid,after:1})}
      if(anc){para(anc,{size:8.5,ital:true,gray:'0.4',indent:cwid,after:1})}
      var ln2;
      for(ln2=0;ln2<nl;ln2++){need(17);y-=17;hline(M+cwid,M+CW,y+3,'0.75')}
      y-=6;hline(M,M+CW,y+2,'0.9');y-=6;
      return;
    }
  }
  function hline(x1,x2,yy,g){cur.push(g+' G 0.5 w '+num(x1)+' '+num(yy)+' m '+num(x2)+' '+num(yy)+' l S')}
  function para(text,o){
    o=o||{};
    var size=o.size||10.5,x=M+(o.indent||0),w=CW-(o.indent||0),lh=size*1.38,gray=o.gray||'0.12',
        lines=pdfWrap(pdfRuns(text,!!o.bold,!!o.ital),w,size);
    need(lh*Math.min(lines.length,2)+(o.before||0));
    y-=(o.before||0);
    lines.forEach(function(l,k){
      need(lh);
      if(o.bullet&&k===0)drawLine([{t:o.bullet,b:false,i:false,w:0}],x-(o.hang||11),y-size,size,gray);
      if(o.bar)rect(M+(o.indent||0)-8,y-lh+2,2,lh,'0.75');
      drawLine(l,x,y-size,size,gray);
      y-=lh;
    });
    y-=(o.after==null?3:o.after);
  }
  function table(rows){
    var size=9.5,lh=size*1.35,pad=4,n=0,nat=[],i,j,tot=0,ws=[];
    rows.forEach(function(r){n=Math.max(n,r.length)});
    for(j=0;j<n;j++){
      nat[j]=30;
      rows.forEach(function(r,ri){
        var t=(r[j]||'').replace(/\*/g,'');
        nat[j]=Math.max(nat[j],Math.min(pdfTw(t,ri===0,size)+2*pad,CW));
      });
      tot+=nat[j];
    }
    for(j=0;j<n;j++)ws[j]=nat[j]*CW/tot;
    var mn=[],fix=0,free=0;
    for(j=0;j<n;j++){
      mn[j]=30;
      rows.forEach(function(r,ri){(r[j]||'').replace(/\*/g,'').split(/\s+/).forEach(function(w){mn[j]=Math.max(mn[j],pdfTw(w,ri===0,size)+2*pad+1)})});
    }
    for(j=0;j<n;j++){if(ws[j]<mn[j]){fix+=mn[j]-ws[j];ws[j]=mn[j]}else free+=ws[j]-mn[j]}
    if(fix>0&&free>0){for(j=0;j<n;j++){if(ws[j]>mn[j])ws[j]-=(ws[j]-mn[j])*Math.min(1,fix/free)}}
    rows.forEach(function(r,ri){
      var cells=[],hmax=1;
      for(j=0;j<n;j++){
        var ln=pdfWrap(pdfRuns(r[j]||'',ri===0,false),ws[j]-2*pad,size);
        cells.push(ln);hmax=Math.max(hmax,ln.length);
      }
      var rh=hmax*lh+6;
      need(rh);
      if(ri===0)rect(M,y-rh,CW,rh,'0.92');
      var x=M;
      cells.forEach(function(ln,cj){
        ln.forEach(function(l,k){drawLine(l,x+pad,y-3-size-k*lh,size,'0.12')});
        x+=ws[cj];
      });
      y-=rh;
      hline(M,M+CW,y,'0.8');
    });
    y-=8;
  }
  np();
  var src=pdfEnc(md).split('\n'),i=0,m,ln;
  while(i<src.length){
    ln=src[i];
    if(/^\s*\|/.test(ln)){
      var rows=[];
      while(i<src.length&&/^\s*\|/.test(src[i])){
        if(!/^\s*\|[\s|:\-]+\|\s*$/.test(src[i])){
          var cs=src[i].trim().replace(/^\|/,'').replace(/\|$/,'').split('|').map(function(c){return c.trim()});
          rows.push(cs);
        }
        i++;
      }
      if(rows.length)table(rows);
      continue;
    }
    i++;
    if(ln.trim()==='<<<PAGE>>>'){np();continue}
    if(ln.indexOf('@@')===0){sheet(ln);continue}
    if(!ln.trim()){y-=5;continue}
    if(/^\s*(-{3,}|\*{3,})\s*$/.test(ln)){need(10);y-=4;hline(M,M+CW,y,'0.8');y-=6;continue}
    if(m=/^(#{1,6})\s+(.*)$/.exec(ln)){
      var lv=m[1].length;
      para(m[2],{size:lv===1?18:lv===2?13.5:11.5,bold:true,before:lv===1?0:lv===2?10:6,after:lv===1?6:3,gray:lv===1?'0':'0.1'});
      if(lv<=2)hline(M,M+CW,y+1,'0.8');
      continue;
    }
    if(m=/^>\s?(.*)$/.exec(ln)){para(m[1],{indent:16,bar:true,gray:'0.3',ital:true,after:2});continue}
    if(m=/^(\s*)[-*]\s+(.*)$/.exec(ln)){para(m[2],{indent:14+Math.min(m[1].length,8)*3,bullet:'\x95',hang:10,after:2});continue}
    if(m=/^(\s*)(\d+)[.)]\s+(.*)$/.exec(ln)){para(m[3],{indent:16,bullet:m[2]+'.',hang:15,after:2});continue}
    para(ln,{});
  }
  /* pieds de page */
  var N=pages.length;
  pages.forEach(function(p,k){
    cur=p;
    var t=(k+1)+' / '+N,w=pdfTw(t,false,8.5);
    drawLine([{t:t,b:false,i:false,w:w}],(W-w)/2,24,8.5,'0.5');
  });
  /* assemblage */
  var objs=[],kids=[];
  objs[1]='<< /Type /Catalog /Pages 2 0 R >>';
  objs[3]='<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>';
  objs[4]='<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>';
  objs[5]='<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Oblique /Encoding /WinAnsiEncoding >>';
  pages.forEach(function(p,k){
    var po=6+2*k,co=7+2*k,c=p.join('\n');
    kids.push(po+' 0 R');
    objs[po]='<< /Type /Page /Parent 2 0 R /MediaBox [0 0 '+num(W)+' '+num(H)+'] /Resources << /Font << /F1 3 0 R /F2 4 0 R /F3 5 0 R >> >> /Contents '+co+' 0 R >>';
    objs[co]='<< /Length '+c.length+' >>\nstream\n'+c+'\nendstream';
  });
  objs[2]='<< /Type /Pages /Kids ['+kids.join(' ')+'] /Count '+kids.length+' >>';
  var out='%PDF-1.4\n%\xE2\xE3\xCF\xD3\n',offs=[],k2;
  for(k2=1;k2<objs.length;k2++){offs[k2]=out.length;out+=k2+' 0 obj\n'+objs[k2]+'\nendobj\n'}
  var xr=out.length;
  out+='xref\n0 '+objs.length+'\n0000000000 65535 f \n';
  for(k2=1;k2<objs.length;k2++)out+=('0000000000'+offs[k2]).slice(-10)+' 00000 n \n';
  out+='trailer\n<< /Size '+objs.length+' /Root 1 0 R >>\nstartxref\n'+xr+'\n%'+'%EOF';
  var u=new Uint8Array(out.length);
  for(k2=0;k2<out.length;k2++)u[k2]=out.charCodeAt(k2)&255;
  return new Blob([u],{type:'application/pdf'});
}
function pdfDownload(name,md){
  if(window.adnAnon){md=window.adnAnon.md(md);name=window.adnAnon.name(name)}
  var b=pdfFromMd(md),fn=name.replace(/\.md$/i,'')+'.pdf';
  if(window.adnSave)return window.adnSave(b,fn);
  var u=URL.createObjectURL(b),a=document.createElement('a');a.href=u;a.download=fn;document.body.appendChild(a);a.click();document.body.removeChild(a);
  setTimeout(function(){URL.revokeObjectURL(u)},1500);
}
