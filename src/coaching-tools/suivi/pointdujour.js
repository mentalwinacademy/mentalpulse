/* 5.12.151 : « Mon point du jour » (suivi entre les séances, lot 1).
   Bibliothèque des questions (0 à 10), jours prévus, courbes, rappel .ics. Partagée entre l'appli de Darius et l'espace de suivi (servie dans le paquet de superv).
   Formulations propres à l'appli, validées par Darius le 08/12/2026 (base = sport, cabinet, mineur).
   Sens : `bad` = sens défavorable ('low' : une baisse inquiète ; 'high' : une hausse inquiète). `sens` = item sensible par défaut (jamais montré à la personne dans « Mes courbes »). */
(function(){
  var ITEMS={
    energie:{n:'Énergie',q:{base:"Ton énergie aujourd'hui"},lo:'vide',hi:'au top',bad:'low'},
    fatigue:{n:'Fatigue',q:{base:"Ta fatigue aujourd'hui"},lo:'aucune',hi:'épuisé',bad:'high'},
    stress:{n:'Stress',q:{base:"Ton stress aujourd'hui"},lo:'aucun',hi:'très fort',bad:'high'},
    pression:{n:'Pression',q:{base:"La pression que tu ressens",cabinet:"La pression que tu ressens en ce moment"},lo:'aucune',hi:'écrasante',bad:'high'},
    confiance:{n:'Confiance',q:{base:"Ta confiance pour tes prochains entraînements ou compétitions",cabinet:"Ta confiance pour les jours qui viennent"},lo:'aucune',hi:'totale',bad:'low'},
    sommeil:{n:'Sommeil',q:{base:"Ton sommeil cette nuit"},lo:'très mauvais',hi:'excellent',bad:'low'},
    humeur:{n:'Humeur',q:{base:"Ton humeur aujourd'hui"},lo:'au plus bas',hi:'excellente',bad:'low'},
    motivation:{n:'Motivation',q:{base:"Ta motivation aujourd'hui"},lo:'aucune',hi:'à fond',bad:'low'},
    envie:{n:'Envie',q:{base:"Ton envie de t'entraîner et de jouer",cabinet:"Ton envie de faire les choses qui comptent pour toi"},lo:'aucune',hi:'énorme',bad:'low'},
    concentration:{n:'Concentration',q:{base:"Ta concentration aujourd'hui"},lo:'dispersé',hi:'très concentré',bad:'low'},
    plaisir:{n:'Plaisir',q:{base:"Le plaisir que tu prends dans ton sport en ce moment",cabinet:"Le plaisir que tu prends dans tes journées en ce moment"},lo:'aucun',hi:'immense',bad:'low'},
    rebond:{n:'Rebond',q:{base:"Ta capacité à rebondir après une erreur, en ce moment"},lo:'je reste bloqué',hi:'je rebondis vite',bad:'low'},
    douleur:{n:'Douleur ou gêne',q:{base:"Une douleur ou une gêne physique aujourd'hui"},lo:'aucune',hi:'très forte',bad:'high',sens:1},
    charge:{n:'Charge',q:{base:"La durée et l'intensité de ton entraînement aujourd'hui",cabinet:"La charge de ta journée"},lo:'repos',hi:'très lourde',bad:'none'}
  };
  /* mineur : questions sans sujet sensible (pas d'humeur, pas de douleur détaillée) */
  var NOT_MIN={humeur:1};
  var DEF=['energie','pression','confiance','sommeil','envie','douleur'];
  var FREQ={j:'Chaque jour','3':'3 jours par semaine (lundi, mercredi, vendredi)',h:'Une fois par semaine'};
  function esc(t){return String(t==null?'':t).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;')}
  function ymd(t){t=t||new Date();return t.getFullYear()+'-'+('0'+(t.getMonth()+1)).slice(-2)+'-'+('0'+t.getDate()).slice(-2)}
  function day(s){return new Date(s+'T12:00:00')}
  function add(s,n){var t=day(s);t.setDate(t.getDate()+n);return ymd(t)}
  function monday(s){var t=day(s);t.setDate(t.getDate()-((t.getDay()+6)%7));return ymd(t)}
  /* ctx = {cab:bool, min:bool} */
  function label(id,ctx){var it=ITEMS[id];if(!it)return '';ctx=ctx||{};return (ctx.cab&&it.q.cabinet)||it.q.base}
  function items(pj,ctx){ctx=ctx||{};var q=(pj&&Array.isArray(pj.q)&&pj.q.length?pj.q:DEF).filter(function(id){return ITEMS[id]&&!(ctx.min&&NOT_MIN[id])});return q.slice(0,6)}
  /* jour prévu ? 'j' chaque jour ; '3' lundi, mercredi, vendredi ; 'h' un point par semaine (prévu tant qu'aucun point cette semaine) */
  function due(pj,s,list){
    if(!pj)return false;var f=pj.f||'3',w=day(s).getDay();
    if(f==='j')return true;
    if(f==='3')return w===1||w===3||w===5;
    if(f==='h'){var m=monday(s);return !(list||[]).some(function(e){return e&&!e.deleted&&e.d>=m&&e.d<s})}
    return false;
  }
  function nextDue(pj,s,list){for(var i=1;i<=7;i++){var d=add(s,i);if(pj.f==='h'?monday(d)!==monday(s):due(pj,d,list))return d}return ''}
  function dayName(s){return day(s).toLocaleDateString('fr-FR',{weekday:'long'})}
  function points(list){return (Array.isArray(list)?list:[]).filter(function(e){return e&&!e.deleted&&/^\d{4}-\d{2}-\d{2}$/.test(e.d)&&e.v&&typeof e.v==='object'}).sort(function(a,b){return a.d<b.d?-1:a.d>b.d?1:0})}
  /* taux de remplissage : points reçus / jours prévus sur les n derniers jours (jours prévus selon la fréquence actuelle, depuis l'activation) */
  function rate(pj,list,n,today){
    today=today||ymd();var L=points(list),start=pj&&pj.at?ymd(new Date(pj.at)):add(today,-n+1),exp=0,got=0,seen={};
    L.forEach(function(e){seen[e.d]=1});
    if(pj&&pj.f==='h'){var weeks={};for(var i=0;i<n;i++){var d=add(today,-i);if(d<start)break;weeks[monday(d)]=1}var ws=Object.keys(weeks);exp=ws.length;got=ws.filter(function(m){return L.some(function(e){return monday(e.d)===m})}).length;return {exp:exp,got:got}}
    for(var j=0;j<n;j++){var dd=add(today,-j);if(dd<start)break;if(due(pj,dd,L)){exp++;if(seen[dd])got++}}
    return {exp:exp,got:got};
  }
  /* courbe : valeurs 0 à 10 sur les jours [from, to], points reliés, jours sans point laissés vides */
  function curve(list,id,from,to,o){
    o=o||{};var W=o.w||300,H=o.h||64,pad=4,L=points(list),n=Math.max(1,Math.round((day(to)-day(from))/864e5)),xs=function(d){return pad+(W-2*pad)*Math.round((day(d)-day(from))/864e5)/n},ys=function(v){return H-pad-(H-2*pad)*v/10};
    var pts=L.filter(function(e){return e.d>=from&&e.d<=to&&typeof e.v[id]==='number'}).map(function(e){return [xs(e.d),ys(e.v[id]),e]});
    var col=o.color||'currentColor',out='<svg class="pdj-curve" viewBox="0 0 '+W+' '+H+'" width="100%" height="'+H+'" role="img" aria-label="'+esc(o.label||'')+'" preserveAspectRatio="none">';
    out+='<line x1="'+pad+'" x2="'+(W-pad)+'" y1="'+ys(5)+'" y2="'+ys(5)+'" stroke="currentColor" stroke-opacity=".15" stroke-dasharray="3 3"/>';
    (o.marks||[]).forEach(function(m){if(m>=from&&m<=to){var x=xs(m);out+='<line x1="'+x+'" x2="'+x+'" y1="0" y2="'+H+'" stroke="currentColor" stroke-opacity=".35"/>'}});
    if(pts.length>1)out+='<polyline fill="none" stroke="'+col+'" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" vector-effect="non-scaling-stroke" points="'+pts.map(function(p){return p[0].toFixed(1)+','+p[1].toFixed(1)}).join(' ')+'"/>';
    pts.forEach(function(p){out+='<circle cx="'+p[0].toFixed(1)+'" cy="'+p[1].toFixed(1)+'" r="2.6" fill="'+col+'"><title>'+esc(day(p[2].d).toLocaleDateString('fr-FR',{day:'numeric',month:'short'})+' : '+p[2].v[id])+'</title></circle>'});
    return out+'</svg>';
  }
  /* 28 derniers jours en pastilles : rempli, prévu non rempli, non prévu (régularité sans série) */
  function dots(pj,list,today){
    today=today||ymd();var L=points(list),seen={},start=pj&&pj.at?ymd(new Date(pj.at)):'',h='<div class="pdj-dots" aria-label="Tes 28 derniers jours">';L.forEach(function(e){seen[e.d]=1});
    for(var i=27;i>=0;i--){var d=add(today,-i),c=seen[d]?'on':(d>=start&&due(pj,d,L)&&d<today?'miss':'');h+='<i class="'+c+(i===0?' today':'')+'" title="'+esc(day(d).toLocaleDateString('fr-FR',{weekday:'short',day:'numeric',month:'short'}))+'"></i>'}
    return h+'</div>';
  }
  /* rappel : alarme récurrente pour l'agenda du téléphone, sans aucune donnée (texte fixe, lien vers l'espace) */
  function ics(pj,hh,url){
    var p=String(hh||'19:00').split(':'),H=('0'+(+p[0]||0)).slice(-2),M=('0'+(+p[1]||0)).slice(-2),t=new Date(),d0=ymd(t).replace(/-/g,'');
    var rr=pj&&pj.f==='j'?'FREQ=DAILY':pj&&pj.f==='h'?'FREQ=WEEKLY;BYDAY=MO':'FREQ=WEEKLY;BYDAY=MO,WE,FR';
    var uid='pdj-'+Date.now().toString(36)+'@adn-win',st=t.toISOString().replace(/[-:]/g,'').replace(/\.\d+/,'');
    return ['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//ADN Win//Point du jour//FR','CALSCALE:GREGORIAN','BEGIN:VEVENT','UID:'+uid,'DTSTAMP:'+st,'DTSTART:'+d0+'T'+H+M+'00','DURATION:PT5M','RRULE:'+rr,'SUMMARY:Mon point du jour','DESCRIPTION:Trente secondes pour ton point du jour.'+(url?'\\n'+url:''),
      'BEGIN:VALARM','ACTION:DISPLAY','DESCRIPTION:Mon point du jour','TRIGGER:PT0M','END:VALARM','END:VEVENT','END:VCALENDAR'].join('\r\n');
  }
  var CSS='.pdj-card{position:relative}.pdj-top{display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap;align-items:baseline;margin:0 0 6px}.pdj-top small{color:var(--mut,#667)}'
    +'.pdj-q{font-size:1.15rem;font-weight:650;margin:10px 0 2px;line-height:1.3}.pdj-anch{display:flex;justify-content:space-between;font-size:.82rem;color:var(--mut,#667);margin:0 0 8px}'
    +'.pdj-keys{display:grid;grid-template-columns:repeat(6,1fr);gap:8px}.pdj-keys button{min-height:48px;font-size:1.1rem;font-weight:650;border-radius:12px;padding:0}.pdj-keys button.on{outline:3px solid currentColor;outline-offset:1px}'
    +'.pdj-prog{display:flex;gap:4px;margin:0 0 8px}.pdj-prog i{flex:1;height:4px;border-radius:2px;background:currentColor;opacity:.15}.pdj-prog i.on{opacity:.7}'
    +'.pdj-nav{display:flex;justify-content:space-between;align-items:center;margin-top:10px}.pdj-slide{animation:pdjIn .22s ease-out}@keyframes pdjIn{from{opacity:0;transform:translateX(18px)}to{opacity:1;transform:none}}'
    +'@media (prefers-reduced-motion:reduce){.pdj-slide{animation:none}}.pdj-done{text-align:center;padding:6px 0}.pdj-done b{font-size:1.15rem}.pdj-ok{display:inline-block;width:44px;height:44px;border-radius:50%;background:#2f7d4f;color:#fff;line-height:44px;font-size:1.4rem;animation:pdjPop .35s ease-out}@keyframes pdjPop{from{transform:scale(.4)}to{transform:scale(1)}}'
    +'.pdj-dots{display:grid;grid-template-columns:repeat(14,1fr);gap:4px;margin:8px 0 4px;max-width:420px}.pdj-dots i{aspect-ratio:1;border-radius:50%;background:currentColor;opacity:.12}.pdj-dots i.on{opacity:.75;background:#2f7d4f}.pdj-dots i.miss{opacity:.35;background:transparent;border:2px solid currentColor;box-sizing:border-box}.pdj-dots i.today{outline:2px solid currentColor;outline-offset:1px}'
    +'.pdj-foot{font-size:.8rem;color:var(--mut,#667);margin:10px 0 0}.pdj-row{margin:10px 0}.pdj-row h4{margin:0 0 2px;font-size:.95rem;display:flex;justify-content:space-between;gap:8px}.pdj-row h4 small{font-weight:400;color:var(--mut,#667)}.pdj-curve{display:block;color:#3b6ea5}'
    +'.pdj-words{list-style:none;padding:0;margin:6px 0}.pdj-words li{margin:4px 0}.pdj-words small{color:var(--mut,#667);margin-right:6px}';
  function css(){if(document.getElementById('pdj-css'))return;var s=document.createElement('style');s.id='pdj-css';s.textContent=CSS;document.head.appendChild(s)}
  /* ---------- 5.12.152 : signaux (lot 2), calcul pur, sur l'appareil du praticien ----------
     Référence = médiane des 28 jours précédant le point (jour du point exclu), comptée dès 10 points ; variabilité = écart médian (plancher 1).
     Avant 10 points : seuils fixes (3 et moins, 8 et plus, dans le sens défavorable). Types, du plus urgent au moins urgent :
     1 mot d'alerte dans la ligne libre ; 2 écart fort (plus de 2 fois la variabilité) ; 3 tendance (3 points défavorables de suite, ou moyenne des 5 derniers décalée d'au moins 1,5 fois) ;
     4 silence (aucun point depuis 2 fois la période attendue, 2 jours au moins). Une compétition à 14 jours ou moins fait remonter les types 2 à 4 d'un rang. */
  var WORDS=["tout arreter","j'arrete","je vais arreter","envie d'arreter","veux arreter","abandonner","j'abandonne","je n'en peux plus","j'en peux plus","n'en peux plus","plus envie de rien","envie de rien","envie de mourir","mourir","me tuer","me faire du mal","disparaitre","je craque","craquer","au bout du rouleau","je suis blesse","blessure","harcele","harcelement","on me frappe","frappe","seul au monde","burn out","burn-out","deprime","je pleure tout le temps","plus la force"];
  function norm(t){return String(t||'').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/[’`]/g,"'").replace(/\s+/g,' ')}
  /* expression trouvée, sauf précédée d'une négation proche (« pas », « plus », « jamais », « réussi à ») */
  function wordHit(text,list){
    var t=' '+norm(text)+' ',L=(list&&list.length?list:WORDS).map(norm).filter(Boolean);
    for(var i=0;i<L.length;i++){var w=L[i],j=t.indexOf(w);while(j>=0){var before=t.slice(Math.max(0,j-18),j),okL=/[^a-z]$/.test(t.charAt(j-1)||' '),okR=/[^a-z]/.test(t.charAt(j+w.length)||' ');
      if(okL&&okR&&!/(pas|plus|jamais|reussi a|arrive a|fini de|sans) ?(de |d')?$/.test(before.trim()+' ')&&!/(pas|jamais) $/.test(before))return w;j=t.indexOf(w,j+1)}}
    return '';
  }
  function median(a){var b=a.slice().sort(function(x,y){return x-y}),n=b.length;return n?(n%2?b[(n-1)/2]:(b[n/2-1]+b[n/2])/2):null}
  function period(pj){return pj&&pj.f==='j'?1:pj&&pj.f==='h'?7:7/3}
  function fmt(x){return String(Math.round(x*10)/10).replace('.',',')}
  function dshort(s){return day(s).toLocaleDateString('fr-FR',{day:'numeric',month:'short'})}
  function signals(pj,list,o){
    o=o||{};var today=o.today||ymd(),L=points(list).filter(function(e){return e.d<=today}),out=[],ids=items(pj,{min:o.min}).filter(function(id){return ITEMS[id]&&ITEMS[id].bad!=='none'});
    var comp=null;if(o.comp&&o.comp.d){var cn=Math.round((day(o.comp.d)-day(today))/864e5);if(cn>=0&&cn<=14)comp={n:cn,t:o.comp.t||'Compétition'}}
    var cs=comp?(comp.n===0?' · '+comp.t+' aujourd’hui':' · '+comp.t+' dans '+comp.n+' jour'+(comp.n>1?'s':'')):'';
    var last=L[L.length-1];
    /* 4. silence */
    var since=last?last.d:(pj&&pj.at?ymd(new Date(pj.at)):today),gap=Math.round((day(today)-day(since))/864e5),lim=Math.max(2,Math.ceil(2*period(pj)));
    if(gap>lim)out.push({type:4,item:'',d:today,key:'4|'+since,text:(last?'Aucun point depuis le '+dshort(last.d)+' ('+gap+' jours)':'Aucun point depuis l’activation ('+gap+' jours)')+cs});
    if(!last)return rank(out,comp);
    var fresh=Math.round((day(today)-day(last.d))/864e5)<=1;
    if(!fresh)return rank(out,comp);
    /* 1. mot d'alerte */
    var w=wordHit(last.m,o.words);if(w)out.push({type:1,item:'',d:last.d,key:'1|'+last.d,word:w,text:'Mot à lire ('+dshort(last.d)+') : « '+String(last.m).slice(0,160)+' »'});
    ids.forEach(function(id){
      var it=ITEMS[id],v=last.v[id];if(typeof v!=='number')return;var low=it.bad==='low',from=add(last.d,-28);
      var prev=L.filter(function(e){return e.d>=from&&e.d<last.d&&typeof e.v[id]==='number'}).map(function(e){return e.v[id]});
      if(prev.length>=10){
        var ref=median(prev),mad=Math.max(1,median(prev.map(function(x){return Math.abs(x-ref)}))),dev=low?ref-v:v-ref;
        if(dev>2*mad){out.push({type:2,item:id,d:last.d,key:'2|'+id+'|'+last.d,dev:dev/mad,v:v,ref:ref,text:it.n+' '+fmt(v)+' (d’habitude '+fmt(ref)+')'+cs});return}
        var tail=L.filter(function(e){return e.d<=last.d&&typeof e.v[id]==='number'}).slice(-5),devs=tail.map(function(e){return low?ref-e.v[id]:e.v[id]-ref});
        var three=devs.length>=3&&devs.slice(-3).every(function(x){return x>=mad});
        var shift=devs.length>=5&&devs.reduce(function(a,b){return a+b},0)/5>=1.5*mad;
        if(three||shift)out.push({type:3,item:id,d:last.d,key:'3|'+id+'|'+last.d,dev:(three?devs.slice(-3):devs).reduce(function(a,b){return a+b},0)/(three?3:5)/mad,v:v,ref:ref,text:it.n+(three?' défavorable 3 points de suite':' en décalage sur les 5 derniers points')+' (dernier '+fmt(v)+', d’habitude '+fmt(ref)+')'+cs});
      }else{
        var bad=low?v<=(o.lo==null?3:o.lo):v>=(o.hi==null?8:o.hi);
        if(bad)out.push({type:2,item:id,d:last.d,key:'2|'+id+'|'+last.d,dev:low?(4-v):(v-7),v:v,ref:null,fixed:1,text:it.n+' '+fmt(v)+' (seuil fixe, référence en construction : '+prev.length+' points sur 10)'+cs});
      }
    });
    return rank(out,comp);
  }
  function rank(out,comp){out.forEach(function(s){s.rank=s.type-(comp&&s.type>=2?1:0)+(s.type>=2&&comp?0.5:0);s.comp=!!comp});return out.sort(function(a,b){return a.rank-b.rank||(b.dev||0)-(a.dev||0)})}
  function learning(pj,list,id){var L=points(list),last=L[L.length-1];if(!last)return 0;var from=add(last.d,-28);return L.filter(function(e){return e.d>=from&&typeof e.v[id]==='number'}).length}
  /* ---------- 5.12.154 : « Mes progrès » (idées reprises de Senseï, adaptées au suivi) ----------
     Maîtrise d'un exercice : Découvert (fait une fois), Éprouvé (3 fois dont une en situation réelle), Intégré (éprouvé, 5 fois au moins, sur 3 semaines différentes).
     faits = horodatages de « Je l'ai fait » ; moments = vrais moments {at, x: clé de l'exercice, sit, ta, tb}. Ma semaine : jauge par objectif fixé par le praticien, remise à zéro chaque lundi. */
  var STAGES=['Pas encore fait','Découvert','Éprouvé','Intégré'];
  function weekKey(t){return monday(ymd(new Date(t)))}
  function mastery(key,faits,moments){
    var f=(faits&&faits[key]||[]).map(Number).filter(Boolean),m=(moments||[]).filter(function(x){return x&&!x.deleted&&x.x===key}).map(function(x){return new Date(x.at).getTime()});
    var all=f.concat(m),n=all.length,weeks={};all.forEach(function(t){weeks[weekKey(t)]=1});var real=m.length,wk=Object.keys(weeks).length;
    var st=n>=5&&real>=1&&wk>=3?3:n>=3&&real>=1?2:n>=1?1:0;
    var next=st===0?'Fais-le une première fois.':st===1?(real?'Encore '+Math.max(0,3-n)+' fois pour l’éprouver.':'Utilise-le une fois en situation réelle, puis note-le dans « J’ai utilisé un outil en vrai ».'+(n<3?' Et fais-le '+(3-n)+' fois au total.':'')):st===2?'Encore '+Math.max(0,5-n)+' fois, sur '+Math.max(0,3-wk)+' semaine'+(3-wk>1?'s':'')+' de plus, pour l’intégrer.':'Intégré : c’est devenu un geste à toi.';
    if(st===2&&n>=5)next='Continue sur '+Math.max(1,3-wk)+' semaine'+(3-wk>1?'s':'')+' de plus pour l’intégrer.';
    return {st:st,label:STAGES[st],n:n,real:real,weeks:wk,next:next};
  }
  function weekCount(key,faits,moments,today){var m0=monday(today||ymd()),c=0;(faits&&faits[key]||[]).forEach(function(t){if(weekKey(+t)===m0)c++});(moments||[]).forEach(function(x){if(x&&!x.deleted&&x.x===key&&weekKey(new Date(x.at).getTime())===m0)c++});return c}
  function habitRate(h,list,n,today){today=today||ymd();var L=points(list).filter(function(e){return e.d>add(today,-n)&&e.h&&typeof e.h[h]==='number'});return {yes:L.filter(function(e){return e.h[h]===1}).length,n:L.length}}
  function stageDots(st){var o='<span class="pdj-st" aria-hidden="true">';for(var i=1;i<=3;i++)o+='<i class="'+(i<=st?'on':'')+'"></i>';return o+'</span>'}
  CSS+='.pdj-st{display:inline-flex;gap:3px;vertical-align:middle;margin-right:6px}.pdj-st i{width:10px;height:10px;border-radius:50%;border:2px solid currentColor;box-sizing:border-box;opacity:.5}.pdj-st i.on{background:#2f7d4f;border-color:#2f7d4f;opacity:1}'
    +'.pdj-gauge{height:10px;border-radius:5px;background:rgba(127,127,127,.18);overflow:hidden;margin:4px 0}.pdj-gauge i{display:block;height:100%;background:#2f7d4f;border-radius:5px}.pdj-hab{display:flex;justify-content:space-between;align-items:center;gap:8px;margin:8px 0}.pdj-hab .seg button{min-width:72px}';
  /* ---------- 5.12.155 : point du jour par lien (athlètes des coachs accompagnés), page /repondre/ ----------
     opt = {id, pj:{q,f,at}, min, send(entry) -> Promise}. Points gardés sur l'appareil (localStorage adnwin_pdjr_<id>) ; chaque point part chiffré par opt.send,
     ceux qui n'ont pas pu partir repartent à la prochaine ouverture. La personne ne voit que ses courbes, sans analyse ; pas de ligne libre dans les courbes. */
  function remote(host,opt){
    css();var KEY='adnwin_pdjr_'+opt.id,pj=opt.pj,ctx={min:!!opt.min},ids=items(pj,ctx),S={i:0,v:{},m:'',edit:false,sent:false,view:''};
    function rd(){try{var o=JSON.parse(localStorage.getItem(KEY)||'{}');if(!Array.isArray(o.list))o.list=[];if(!o.sent||typeof o.sent!=='object')o.sent={};return o}catch(e){return {list:[],sent:{}}}}
    function wr(o){try{localStorage.setItem(KEY,JSON.stringify(o))}catch(e){}}
    var busy=false,msg='';
    function flush(){var o=rd(),todo=o.list.filter(function(e){return o.sent[e.id]!==e.upd});if(busy||!todo.length||navigator.onLine===false)return Promise.resolve();busy=true;
      var ch=Promise.resolve();todo.forEach(function(e){ch=ch.then(function(){return opt.send(e).then(function(){var o2=rd();o2.sent[e.id]=e.upd;wr(o2)})})});
      return ch.then(function(){busy=false;msg='';draw()},function(err){busy=false;msg=err&&err.message==='closed'?'Ce lien est fermé : demande un nouveau lien à ton coach.':'Pas envoyé pour le moment (réseau ?) : il repartira à ta prochaine ouverture.';draw()})}
    function today(){var t=ymd();return rd().list.filter(function(e){return e.d===t})[0]||null}
    function draw(){
      var o=rd(),t=ymd(),done=today(),dueT=due(pj,t,o.list),pending=o.list.some(function(e){return o.sent[e.id]!==e.upd});
      var h='<section class="card pdj-card" aria-label="Mon point du jour" style="max-width:560px;margin:12px auto"><div class="pdj-top"><h2 style="margin:0">Mon point du jour</h2><small>'+esc(new Date().toLocaleDateString('fr-FR',{weekday:'long',day:'numeric',month:'long'}))+'</small></div>';
      if(S.view==='courbes'){
        var from=add(t,-27),sens=Array.isArray(pj.s)?pj.s:['douleur'];h+='<p><button type="button" class="sec" data-pr="back">‹ Retour</button></p>';
        if(!points(o.list).length)h+='<p>Tes courbes apparaîtront après ton premier point.</p>';
        else ids.filter(function(id){return sens.indexOf(id)<0}).forEach(function(id){var it=ITEMS[id];h+='<div class="pdj-row"><h4>'+esc(it.n)+'<small>0 = '+esc(it.lo)+' · 10 = '+esc(it.hi)+'</small></h4>'+curve(o.list,id,from,t,{label:it.n})+'</div>'});
      }else if((dueT&&!done&&!S.sent)||S.edit){
        var steps=ids.concat(['__mot']),i=Math.min(S.i,steps.length-1),id=steps[i];
        h+='<div class="pdj-prog" aria-hidden="true">'+steps.map(function(_,k){return '<i class="'+(k<i?'on':'')+'"></i>'}).join('')+'</div><div class="pdj-slide">';
        if(id!=='__mot'){var it=ITEMS[id],cur=S.v[id];h+='<p class="pdj-q" id="pr-ql">'+esc(label(id,ctx))+'</p><p class="pdj-anch"><span>0 = '+esc(it.lo)+'</span><span>10 = '+esc(it.hi)+'</span></p><div class="pdj-keys" role="group" aria-labelledby="pr-ql">';
          for(var n=0;n<=10;n++)h+='<button type="button" class="'+(cur===n?'act on':'sec')+'" data-pr="v" data-n="'+n+'" aria-pressed="'+(cur===n)+'">'+n+'</button>';h+='</div>'}
        else h+='<label class="pdj-q" for="pr-mot">'+(ctx.min?'Un mot sur ton entraînement ?':'Un mot sur ta journée ?')+'</label><input id="pr-mot" type="text" maxlength="300" autocomplete="off" value="'+esc(S.m)+'" style="width:100%;margin:6px 0 10px;box-sizing:border-box"><button type="button" class="act" data-pr="send" style="width:100%;min-height:48px">Envoyer</button>';
        h+='</div><div class="pdj-nav">'+(i>0?'<button type="button" class="sec" data-pr="prev">‹ Précédent</button>':'<span></span>')+'<small>'+(i+1)+' / '+steps.length+'</small>'+(S.edit?'<button type="button" class="sec" data-pr="cancel">Annuler</button>':'<span></span>')+'</div>';
      }else{
        if(S.sent)h+='<div class="pdj-done" role="status"><span class="pdj-ok" aria-hidden="true">✓</span><p><b>Merci, c’est bien reçu.</b></p></div>';
        else if(done)h+='<p>Fait aujourd’hui. Merci.</p>';
        else{var nx=nextDue(pj,t,o.list);h+='<p>Pas de point prévu aujourd’hui.'+(nx?' Prochain point : '+esc(dayName(nx))+'.':'')+'</p>'}
        h+=dots(pj,o.list,t)+'<p style="margin:0 0 8px;font-size:.85rem;opacity:.8">C’est la répétition sur la durée qui compte, pas une série parfaite.</p>';
        h+='<div class="actions" style="display:flex;gap:8px;flex-wrap:wrap"><button type="button" class="sec" data-pr="courbes">Mes courbes</button>'+(done?'<button type="button" class="sec" data-pr="edit">Modifier celui d’aujourd’hui</button>':(!dueT?'<button type="button" class="sec" data-pr="edit">Faire un point quand même</button>':''))+'</div>';
        h+='<details style="margin-top:8px"><summary>Un rappel sur mon téléphone</summary><p style="margin:6px 0;font-size:.9rem">Une alarme les jours prévus, dans l’agenda de ton téléphone. Elle ne contient aucune de tes réponses.</p><label>Heure <input type="time" id="pr-h" value="19:00"></label> <button type="button" class="sec" data-pr="ics">Ajouter le rappel</button></details>';
      }
      if(pending||msg)h+='<p role="status" style="font-size:.85rem;margin:8px 0 0">'+esc(msg||(busy?'Envoi…':'En attente d’envoi.'))+'</p>';
      h+='<p class="pdj-foot">'+esc(window.PDJ.FOOT)+'</p><p class="pdj-foot">Tes réponses partent chiffrées : seul ton coach peut les lire.</p></section>';
      host.innerHTML=h;var mo=host.querySelector('#pr-mot');if(mo)mo.oninput=function(){S.m=mo.value};
    }
    host.onclick=function(ev){var b=ev.target.closest&&ev.target.closest('[data-pr]');if(!b)return;var a=b.dataset.pr,steps=ids.concat(['__mot']);
      if(a==='v'){var id=steps[S.i];if(!id||id==='__mot')return;S.v[id]=+b.dataset.n;S.i=Math.min(S.i+1,steps.length-1);draw();return}
      if(a==='prev'){S.i=Math.max(0,S.i-1);draw();return}
      if(a==='cancel'){S={i:0,v:{},m:'',edit:false,sent:false,view:''};draw();return}
      if(a==='edit'){var c=today();S={i:0,v:c?Object.assign({},c.v):{},m:c?c.m||'':'',edit:true,sent:false,view:''};draw();return}
      if(a==='courbes'){S.view='courbes';draw();return}
      if(a==='back'){S.view='';draw();return}
      if(a==='ics'){var hh=(host.querySelector('#pr-h')||{}).value||'19:00',blob=new Blob([ics(pj,hh,location.href)],{type:'text/calendar'}),u=URL.createObjectURL(blob),l=document.createElement('a');l.href=u;l.download='mon-point-du-jour.ics';document.body.appendChild(l);l.click();setTimeout(function(){URL.revokeObjectURL(u);l.remove()},2000);return}
      if(a==='send'){var miss=ids.filter(function(x){return typeof S.v[x]!=='number'});if(miss.length){S.i=ids.indexOf(miss[0]);draw();return}var mi=host.querySelector('#pr-mot');if(mi)S.m=mi.value;
        var o=rd(),t=ymd(),c0=today(),now=new Date().toISOString(),e={id:c0?c0.id:'p'+Date.now().toString(36)+Math.random().toString(36).slice(2,6),d:t,at:c0?c0.at:now,v:Object.assign({},S.v),m:String(S.m||'').trim().slice(0,300),upd:now};
        o.list=o.list.filter(function(x){return x.id!==e.id}).concat([e]);wr(o);S={i:0,v:{},m:'',edit:false,sent:true,view:''};draw();flush();return}
    };
    draw();flush();window.addEventListener('online',flush);
  }
  window.PDJ={remote:remote,STAGES:STAGES,mastery:mastery,weekCount:weekCount,habitRate:habitRate,stageDots:stageDots,signals:signals,wordHit:wordHit,WORDS:WORDS,median:median,learning:learning,ITEMS:ITEMS,DEF:DEF,FREQ:FREQ,NOT_MIN:NOT_MIN,label:label,items:items,due:due,nextDue:nextDue,dayName:dayName,points:points,rate:rate,curve:curve,dots:dots,ics:ics,css:css,ymd:ymd,add:add,esc:esc,
    FOOT:"Ce point n'est pas lu en temps réel. En cas de détresse : 3114 (24 h sur 24) ; en urgence : 15 ou 112."};
})();
