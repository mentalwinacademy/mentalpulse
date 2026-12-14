  /* ---------- Données Garmin R10 (golf) ----------
     Stockage : store.__r10 = {src:'csv'|'manuel', file, when, clubs:[{club,n,cs,bs,smash,carry,total,dev,path,face,ftp,aoa,la,spin,sd:{...}}]}
     Le nom du joueur présent dans le CSV n'est jamais lu ni conservé. */
  var R10F=[
    {k:'n',l:'Coups',u:''},
    {k:'cs',l:'Vitesse club',u:'s'},
    {k:'bs',l:'Vitesse balle',u:'s'},
    {k:'smash',l:'Smash factor',u:''},
    {k:'carry',l:'Carry',u:'d'},
    {k:'total',l:'Distance totale',u:'d'},
    {k:'dev',l:'Écart latéral',u:'d',sg:1},
    {k:'path',l:'Trajectoire du club',u:'°',sg:1},
    {k:'face',l:'Face',u:'°',sg:1},
    {k:'ftp',l:'Face / trajectoire',u:'°',sg:1},
    {k:'aoa',l:"Angle d'attaque",u:'°',sg:1},
    {k:'la',l:'Angle de lancement',u:'°'},
    {k:'spin',l:'Spin',u:'tr/min'}
  ];
  var R10DEC={smash:2,spin:0,n:0};
  /* Reconnaissance des colonnes : anglais, allemand, espagnol, néerlandais (vérifiés), français (probables, à confirmer) */
  var R10MAP=[
    ['club',function(h){return /^(club type|type de club|type club|type du club|schlagerart|tipo de palo)$/.test(h)}],
    ['clubname',function(h){return /^(club name|nom du club|nom de club|schlagername|clubnaam|club|nombre del palo)$/.test(h)}],
    ['date',function(h){return /^(date|datum|fecha)$/.test(h)}],
    ['ftp',function(h){return /face to path|schlagflachenstellung|cara a linea|slagvlak t o v|t o v traject/.test(h)||(/face/.test(h)&&/(traj|chemin|path)/.test(h))}],
    ['path',function(h){return /club path|schwungbahn|linea cabeza del palo|clubtraject|trajectoire (du |de )?club|chemin (du |de )?club/.test(h)}],
    ['face',function(h){return /^(club face|schlagflache|cara del palo|slagvlak van de club|face du club|face de club|angle de face|angle de la face|face)$/.test(h)}],
    ['cs',function(h){return /club speed|schl gsch|schlagergeschwindigkeit|vel palo|velocidad del palo|clubsnelh|vit(esse)? (du |de (la )?)?(club|tete)/.test(h)}],
    ['bs',function(h){return /ball speed|ballgeschwindigkeit|velocidad de la pelota|balsnelheid|vit(esse)? (de (la )?)?balle/.test(h)}],
    ['smash',function(h){return /smash|calidad del impacto/.test(h)}],
    ['aoa',function(h){return /attack angle|anstellwinkel|angulo de ataque|aanvalshoek|angle d attaque/.test(h)}],
    ['la',function(h){return /launch angle|abflugwinkel|angulo de lanzamiento|slaghoek|angle de (lancement|depart|decollage)/.test(h)}],
    ['spin',function(h){return /^(spin rate|drehrate|velocidad de rotacion|spinsnelheid|vitesse de rotation|taux de rotation|taux de spin|spin|spin total|rotation)$/.test(h)}],
    ['dev',function(h){return /(deviation|abweichung|desviacion|afwijking|ecart)/.test(h)&&/(carry|vuelo|vol)/.test(h)&&!/(angle|winkel|angulo|hoek)/.test(h)}],
    ['carry',function(h){return /^(carry distance|carry distanz|dist vuelo|distancia de vuelo|carry afstand|distance de carry|distance carry|dist carry|carry)$/.test(h)}],
    ['total',function(h){return /^(total distance|gesamtstrecke|distancia total|totale afstand|distance totale|dist totale)$/.test(h)}]
  ];
  var r10Owner=null,r10UKey=null;
  function r10Get(){return store.__r10||{clubs:[]}}
  function r10Put(d){store.__r10=d;saveStore()}
  function r10Num(x){
    x=String(x==null?'':x).trim().replace(/[\s ]/g,'').replace(/−/g,'-');
    if(!x)return null;
    if(/^-?\d*,\d+$/.test(x))x=x.replace(',','.');
    var n=Number(x);return isFinite(n)?n:null;
  }
  function r10Round(k,x){if(x==null)return null;var p=Math.pow(10,R10DEC[k]!=null?R10DEC[k]:1);return Math.round(x*p)/p}
  function fmtN(x){return x==null?'':String(x).replace('.',',')}
  function sgN(x){return (x>0?'+':'')+fmtN(x)}
  function r10Norm(h){return String(h||'').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/ß/g,'ss').replace(/[\(\[][^\)\]]*[\)\]]/g,' ').replace(/[^a-z0-9]+/g,' ').trim()}
  function r10Units(){return {d:v('r10-ud')==='yd'?'yd':'m',s:{kmh:'km/h',mph:'mph',ms:'m/s'}[v('r10-us')]||'km/h'}}
  function r10Unit(f,U){return f.u==='d'?U.d:(f.u==='s'?U.s:f.u)}
  function r10Has(c){return R10F.some(function(f){return f.k!=='n'&&c[f.k]!=null})}

  function r10ParseCsv(text){
    text=String(text).replace(/[​﻿]/g,'');
    var first=text.split(/\r?\n/)[0]||'';
    var cnt=function(c){return first.split(c).length-1};
    var d=[',',';','\t'].sort(function(a,b){return cnt(b)-cnt(a)})[0];
    var rows=[],row=[],f='',q=false;
    for(var i=0;i<text.length;i++){
      var c=text[i];
      if(q){if(c==='"'){if(text[i+1]==='"'){f+='"';i++}else q=false}else f+=c}
      else if(c==='"')q=true;
      else if(c===d){row.push(f);f=''}
      else if(c==='\n'||c==='\r'){if(c==='\r'&&text[i+1]==='\n')i++;row.push(f);rows.push(row);row=[];f=''}
      else f+=c;
    }
    if(f!==''||row.length){row.push(f);rows.push(row)}
    return rows.filter(function(r){return r.some(function(x){return String(x).trim()!==''})});
  }

  function r10Import(text,name){
    var rows=r10ParseCsv(text);
    if(rows.length<2)throw new Error('Fichier vide ou illisible.');
    var head=rows[0],col={},used={};
    head.forEach(function(h,i){
      var n=r10Norm(h);
      for(var j=0;j<R10MAP.length;j++){var k=R10MAP[j][0];if(col[k]===undefined&&R10MAP[j][1](n)){col[k]=i;used[i]=1;break}}
    });
    var numK=R10F.map(function(f){return f.k}).filter(function(k){return k!=='n'&&col[k]!==undefined});
    if(!numK.length)throw new Error('Aucune colonne de mesure reconnue. En-têtes lus : '+head.slice(0,12).join(', '));
    var body=rows.slice(1),U={};
    /* Ligne des unités (2e ligne des exports Garmin) : aucune valeur numérique dans les colonnes de mesure */
    var isUnits=function(r){return numK.every(function(k){return r10Num(r[col[k]])===null})};
    var unitTxt=function(k){var i=col[k];return i===undefined?'':(String(head[i]).toLowerCase()+' '+(isUnits(body[0]||[])?String((body[0]||[])[i]||'').toLowerCase():''))};
    var ud=unitTxt('carry')+' '+unitTxt('total'),us=unitTxt('cs')+' '+unitTxt('bs');
    if(/yd|yard/.test(ud))U.d='yd';else if(/\bm\b|\[m\]|\(m\)|metre|meter/.test(ud))U.d='m';
    if(/mph/.test(us))U.s='mph';else if(/km\/?h|kmh/.test(us))U.s='kmh';else if(/m\/s/.test(us))U.s='ms';
    if(body.length&&isUnits(body[0]))body=body.slice(1);
    var groups={},order=[],shots=0,when='';
    body.forEach(function(r){
      if(numK.every(function(k){return r10Num(r[col[k]])===null}))return;
      var club=String((col.club!==undefined&&r[col.club])||(col.clubname!==undefined&&r[col.clubname])||'').trim()||'Club non précisé';
      if(!groups[club]){groups[club]=[];order.push(club)}
      groups[club].push(r);shots++;
      if(!when&&col.date!==undefined&&r[col.date])when=String(r[col.date]).trim().split(/\s+/)[0];
    });
    if(!shots)throw new Error('Aucun coup lisible dans le fichier.');
    var clubs=order.map(function(club){
      var rs=groups[club],c={club:club,n:rs.length,sd:{}};
      numK.forEach(function(k){
        var a=rs.map(function(r){return r10Num(r[col[k]])}).filter(function(x){return x!==null});
        if(!a.length)return;
        var m=a.reduce(function(s,x){return s+x},0)/a.length;
        c[k]=r10Round(k,m);
        if(a.length>1){var sd=Math.sqrt(a.reduce(function(s,x){return s+(x-m)*(x-m)},0)/(a.length-1));c.sd[k]=r10Round(k,sd)}
      });
      return c;
    });
    var labels={};R10F.forEach(function(f){labels[f.k]=f.l});
    var missing=['cs','bs','carry','dev','path','face','ftp','aoa','spin'].filter(function(k){return col[k]===undefined}).map(function(k){return labels[k]});
    var unused=head.filter(function(h,i){return !used[i]&&String(h).trim()}).map(function(h){return String(h).trim()});
    return {data:{src:'csv',file:String(name||'').replace(/[^\w .()-]/g,'').slice(0,60),when:when,clubs:clubs},units:U,shots:shots,missing:missing,unused:unused};
  }

  var r10Revision=0;
  function r10Build(){
    r10Owner=store;
    var d=r10Get(),box=$('#r10-clubs'),U=r10Units();if(!box)return;
    window.ADNReact.golfRadar(box,{revision:++r10Revision,clubs:d.clubs.map(function(c){return {name:c.club,fields:R10F.map(function(f){return {key:f.k,label:f.l,unit:r10Unit(f,U),signed:!!f.sg,value:fmtN(c[f.k]),dispersion:c.sd&&c.sd[f.k]!=null?fmtN(c.sd[f.k]):''}})}}),onEdit:function(index,key,value){var d=r10Get(),c=d.clubs[index];if(!c)return;if(key==='club')c.club=value;else{var x=r10Num(value);if(x===null)delete c[key];else c[key]=x;if(c.sd)delete c.sd[key]}r10Put(d);render()},onRemove:function(index){var d=r10Get();d.clubs.splice(index,1);r10Put(d);r10Build();render()}});
  }

  function r10Read(c){
    var L=[],G=v('r10-sens')==='G',U=r10Units(),sfx=' (sens à confirmer pour un gaucher)';
    var sd=function(k){return c.sd&&c.sd[k]!=null?' (± '+fmtN(c.sd[k])+')':''};
    if(c.path!=null)L.push('Trajectoire du club '+sgN(c.path)+'°'+sd('path')+(G?sfx:' : '+(c.path<=-2?"de l'extérieur vers l'intérieur":(c.path>=2?"de l'intérieur vers l'extérieur":'proche de la ligne de cible'))));
    if(c.ftp!=null)L.push('Face / trajectoire '+sgN(c.ftp)+'°'+sd('ftp')+(G?sfx:' : '+(c.ftp<=-2?'face fermée par rapport à la trajectoire, la balle a tendance à courber vers la gauche':(c.ftp>=2?'face ouverte par rapport à la trajectoire, la balle a tendance à courber vers la droite':'face alignée sur la trajectoire, peu de courbe attendue'))));
    if(c.carry!=null)L.push('Carry '+fmtN(c.carry)+' '+U.d+(c.sd&&c.sd.carry!=null&&c.carry?' ± '+fmtN(c.sd.carry)+' (écart-type, soit '+Math.round(c.sd.carry/c.carry*100)+'\u00a0% du carry)':''));
    if(c.sd&&c.sd.dev!=null)L.push('Dispersion latérale ± '+fmtN(c.sd.dev)+' '+U.d);
    else if(c.dev!=null)L.push('Écart latéral moyen '+sgN(c.dev)+' '+U.d);
    if(c.smash!=null)L.push('Smash factor '+fmtN(c.smash));
    if(c.aoa!=null)L.push("Angle d'attaque "+sgN(c.aoa)+'°');
    if(c.n!=null&&c.n<5)L.push('Moins de 5 coups : lecture fragile.');
    return L;
  }

  function r10Render(sc,tend){
    if(!$('#r10-clubs'))return;
    var uk=v('r10-ud')+'|'+v('r10-us');
    if(store!==r10Owner||uk!==r10UKey){r10UKey=uk;r10Build()}
    var cl=r10Get().clubs.filter(r10Has);
    window.ADNReact.golfReadings($('#r10-lecture'),{items:cl.map(function(c){return {title:(c.club||'Club')+(c.n?' - '+c.n+' coup'+(c.n>1?'s':''):''),lines:r10Read(c)}})});
    var F=[];
    if(v('acc-defaut'))F.push(['Point signalé par le prof',v('acc-defaut')]);
    if(sc.fails.length)F.push(['Écran physique, items limités',sc.fails.map(function(x){return x.n}).join(', ')]);
    if(sc.pains.length)F.push(['Douleur à l\'écran',sc.pains.map(function(x){return x.n}).join(', ')]);
    if(tend&&TEND[tend])F.push(['Tendance posturale',TEND[tend].label]);
    if(v('tempo-res'))F.push(['Tempo',optText('tempo-res')]);
    var vb=[optText('vid-traj'),v('vid-haut')?'hauteur '+optText('vid-haut').toLowerCase():''].filter(Boolean);
    if(vb.length)F.push(['Vol de balle (vidéo)',vb.join(', ')]);
    if(v('vid-retenu'))F.push(['Vidéo, ce que je retiens',v('vid-retenu')]);
    FEEL.filter(function(f){return forSport(f,'golf')&&v(f.id)}).forEach(function(f){F.push(['Ressenti',f.q+' '+optText(f.id)])});
    window.ADNReact.golfCrosscheck($('#r10-face'),{items:F});
  }

  function r10Document(){
    var d=r10Get(),cl=d.clubs.filter(r10Has),note=v('r10-note');if(!cl.length&&!note)return [];
    var U=r10Units(),r=documentModel('','');
    docP(r,['Mesures du radar Garmin R10',v('r10-cond')?optText('r10-cond').toLowerCase():'',d.src==='csv'?'import du fichier de séance'+(d.when?' du '+d.when:''):'saisie manuelle'].filter(Boolean).join(', ')+'.');
    if(cl.length){
      var cols=[['n','Coups'],['carry','Carry ('+U.d+')'],['dev','Latéral ('+U.d+')'],['path','Traj. club (°)'],['ftp','Face / traj. (°)'],['smash','Smash']].filter(function(x){return cl.some(function(c){return c[x[0]]!=null||(x[0]==='dev'&&c.sd&&c.sd.dev!=null)})});
      function cell(c,k){if(k==='dev')return c.sd&&c.sd.dev!=null?'± '+fmtN(c.sd.dev):(c.dev!=null?sgN(c.dev):'-');if(c[k]==null)return '-';var x=(k==='path'||k==='ftp')?sgN(c[k]):fmtN(c[k]);return x+((k==='carry'||k==='path'||k==='ftp')&&c.sd&&c.sd[k]!=null?' ± '+fmtN(c.sd[k]):'')}
      r.blocks.push({kind:'table',columns:['Club'].concat(cols.map(function(x){return x[1]})),rows:cl.map(function(c){return [c.club||'Club'].concat(cols.map(function(x){return cell(c,x[0])}))})});
      docList(r,cl.map(function(c){var L=r10Read(c).filter(function(x){return /^(Trajectoire|Face)/.test(x)});return L.length?(c.club||'Club')+' : '+L.join(' ; ')+'.':''}).filter(Boolean));
      if(v('r10-sens')==='G')docP(r,"Athlète gaucher : sens des signes à confirmer dans l'appli Garmin avant d'en tirer une direction.",'',true);
    }
    if(note)docP(r,note,'Lecture croisée :');return r.blocks;
  }

  function r10Text(){
    var d=r10Get(),cl=d.clubs.filter(r10Has);if(!cl.length)return '';
    var U=r10Units();
    var L=['Données Garmin R10 (moyennes par club'+(v('r10-sens')?', athlète '+(v('r10-sens')==='G'?'gaucher':'droitier'):'')+(v('r10-cond')?', '+optText('r10-cond').toLowerCase():'')+') :'];
    cl.forEach(function(c){
      L.push('- '+(c.club||'Club')+' : '+R10F.filter(function(f){return c[f.k]!=null}).map(function(f){var u=r10Unit(f,U);return f.l.toLowerCase()+' '+(f.sg?sgN(c[f.k]):fmtN(c[f.k]))+(u?(u==='°'?'°':' '+u):'')+(c.sd&&c.sd[f.k]!=null?' (± '+fmtN(c.sd[f.k])+')':'')}).join(', '));
    });
    return L.join('\n');
  }

  if($('#r10-file')){
    $('#r10-file').onchange=function(){
      var f=this.files[0],inp=this;if(!f)return;
      var rd=new FileReader();
      rd.onload=function(){
        var msg=$('#r10-msg');
        try{
          var res=r10Import(rd.result,f.name);
          if(r10Get().clubs.length&&!confirm('Remplacer les données R10 déjà saisies pour cet athlète ?')){inp.value='';return}
          r10Put(res.data);
          if(res.units.d)store['r10-ud']=res.units.d;
          if(res.units.s)store['r10-us']=res.units.s;
          saveStore();restore();r10Build();render();
          var reading={tone:'ok',title:res.shots+' coup'+(res.shots>1?'s':'')+', '+res.data.clubs.length+' club'+(res.data.clubs.length>1?'s':'')+' importé'+(res.data.clubs.length>1?'s':''),paragraphs:[]};
          if(!res.units.d||!res.units.s)reading.paragraphs.push({text:'Unités non indiquées dans le fichier : vérifie Distances et Vitesses ci-dessus.'});
          if(res.missing.length)reading.paragraphs.push({text:'Non trouvé dans le fichier : '+res.missing.join(', ')+'.'});
          if(res.unused.length)reading.paragraphs.push({text:'Colonnes non utilisées : '+res.unused.join(', ')+'.',muted:true});
          window.ADNReact.readingBoxes(msg,{items:[reading]});inp.value='';
        }catch(e){window.ADNReact.readingBoxes(msg,{items:[{tone:'bad',title:'Import impossible',text:e.message}]})}

      };
      rd.readAsText(f);
    };
    $('#r10-add').onclick=function(){
      var d=r10Get();d.src=d.src||'manuel';d.clubs.push({club:''});r10Put(d);r10Build();render();
      var ins=$$('#r10-clubs [data-k="club"]');if(ins.length)ins[ins.length-1].focus();
    };
    $('#r10-clear').onclick=function(){
      if(!r10Get().clubs.length)return;
      if(!confirm('Supprimer toutes les données R10 de cet athlète ?'))return;
      delete store.__r10;saveStore();window.ADNReact.readingBoxes($('#r10-msg'),{items:[]});r10Build();render();
    };
  }
