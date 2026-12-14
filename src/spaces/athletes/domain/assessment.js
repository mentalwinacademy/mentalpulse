  /* =====================================================================
     ANALYSES
     ===================================================================== */
  function eye(){
    var D=0,G=0,Q=0,mD=0,mG=0;
    TESTS.forEach(function(t){
      var d=0,g=0,q=0;for(var i=1;i<=3;i++){var x=v('t-'+t[0]+'-'+i);if(x==='D')d++;else if(x==='G')g++;else if(x==='Q')q++}
      D+=d;G+=g;Q+=q;$('#s-'+t[0]).textContent=(d+g+q)?('D '+d+' / G '+g+(q?' / ? '+q:'')):'-';
      if(d>g&&d>=2)mD++;if(g>d&&g>=2)mG++;
    });
    var total=D+G+Q,side=D>G?'D':(G>D?'G':null),ratio=total?Math.max(D,G)/total:0;
    return {total:total,side:side,str:!side?'faible':(ratio>=0.8?'nette':(ratio>=0.6?'modérée':'faible')),conc:side==='D'?mD:(side==='G'?mG:0),express:total>=3&&total<6,ok:total>=3};
  }
  function ehi(){var sum=0,n=0;EHI.forEach(function(it){var x=v('ehi-'+it[0]);if(x!==''){sum+=parseFloat(x);n++}});var lq=n?Math.round((sum/n)*10):null;return {n:n,lq:lq,cat:n<10?null:(lq>40?'D':(lq<-40?'G':'M'))}}
  function screen(){
    var fails=[],pains=[],ok=[],done=0,done2=0;
    ALLSCREEN.forEach(function(x){var r=v(x.key);if(r){if(x.comp)done2++;else done++}if(r==='fail')fails.push(x.s);if(r==='douleur')pains.push(x.s);if(r==='ok')ok.push(x.s)});
    return {fails:fails,pains:pains,ok:ok,done:done,done2:done2};
  }
  /* Tests du sport : résultat lisible + drapeau d'attention */
  function t3Result(t){
    var out={txt:'',flag:false,done:false};
    if(t.type==='lr-num'){
      var g=num('t3-'+t.id+'-G'),d=num('t3-'+t.id+'-D');if(g===null&&d===null)return out;out.done=true;
      out.txt='G '+(g===null?'-':g)+' / D '+(d===null?'-':d)+' '+t.unit;
      if(g!==null&&d!==null)out.txt+=' (écart '+Math.abs(g-d).toFixed(1).replace('.0','')+' '+t.unit+')';
      if(t.id==='ktwa'&&((g!==null&&g<36.5)||(d!==null&&d<36.5))){out.flag=true;out.txt+=' : sous le repère de 36,5° d\'un côté au moins'}
    }else if(t.type==='lr-sel'){
      var g2=v('t3-'+t.id+'-G'),d2=v('t3-'+t.id+'-D');if(!g2&&!d2)return out;out.done=true;
      out.txt='G '+(optText('t3-'+t.id+'-G')||'-')+' / D '+(optText('t3-'+t.id+'-D')||'-');
      if(g2==='mauvaise'||d2==='mauvaise'||g2==='dessus'||d2==='dessus')out.flag=true;
    }else if(t.type==='num'){
      var n=num('t3-'+t.id);if(n===null)return out;out.done=true;out.txt=n+' '+t.unit;
      if(t.id==='ckc'&&n<=21){out.flag=true;out.txt+=' : sous le repère de 21 touches'}
    }else if(t.type==='sel'){
      var s2=v('t3-'+t.id);if(!s2)return out;out.done=true;out.txt=optText('t3-'+t.id);
      if(s2==='oui'||s2==='cambre'||s2==='impossible')out.flag=true;
      if(t.id==='ep'&&s2==='oui')out.txt+=' : mesure à confier au kinésithérapeute';
    }else if(t.type==='ybal'){
      var leg=num('t3-ybal-leg'),r={};['G','D'].forEach(function(sd){r[sd]=['ant','pm','pl'].map(function(dir){return num('t3-ybal-'+sd+'-'+dir)})});
      var any=r.G.concat(r.D).some(function(x){return x!==null});if(!any)return out;out.done=true;
      var parts=[];
      ['G','D'].forEach(function(sd){if(leg&&r[sd].every(function(x){return x!==null})){var c=(r[sd][0]+r[sd][1]+r[sd][2])/(3*leg)*100;parts.push('composite '+sd+' '+c.toFixed(0)+' %')}});
      if(r.G[0]!==null&&r.D[0]!==null){var da=Math.abs(r.G[0]-r.D[0]);parts.push('écart antérieur '+da+' cm');if(da>=4)out.flag=true}
      out.txt=parts.join(', ')||'saisie incomplète';
      if(out.flag)out.txt+=' : écart de 4 cm ou plus';
    }
    return out;
  }
  function t3All(s){return TESTS3.filter(function(t){return forSport(t,s)}).map(function(t){return {t:t,r:t3Result(t)}})}
