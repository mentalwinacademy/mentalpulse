  /* =====================================================================
     RENDU
     ===================================================================== */
  function render(){
    var s=sport(),isGolf=s==='golf',endu=isEndu(s);
    var pains=$$('[data-pain]').filter(function(c){return c.checked});
    var flags=$$('[data-flag]').filter(function(c){return c.checked}).length;
    window.ADNReact.readingBoxes($('#pain-banner'),{items:pains.length?[{tone:'warn',title:'Point de vigilance',text:pains.length+' zone(s) signalée(s). Arrêter tout test qui reproduit une douleur.'}]:[]});
    window.ADNReact.readingBoxes($('#flagbanner'),{items:[flags?{tone:'bad',title:'Orientation recommandée',text:flags+' point(s) coché(s). Orthoptiste ou ophtalmologue avant tout cache ou exercice de convergence.'}:{tone:'ok',title:'Aucun drapeau',text:'Déroulé normal.'}]});

    /* Latéralité */
    var a=eye(),h=ehi();
    $('#k-total').textContent=a.total+' / 12';
    $('#k-eye').textContent=a.ok?(a.side?lab(a.side):'Non tranché'):'-';
    $('#k-str').textContent=a.ok?(a.str+(a.express?' (express)':'')):'-';
    $('#k-conc').textContent=(a.ok&&a.side)?a.conc+' / 4':'-';
    $('#ehi-score').textContent=h.n?(h.lq+(h.n<10?' ('+h.n+'/10)':'')):'-';
    $('#ehi-result').textContent=h.n<10?(h.n?'Incomplet':'-'):(h.cat==='D'?'Droitier':(h.cat==='G'?'Gaucher':'Profil mixte'));
    var main=h.cat?(h.cat==='M'?'A':h.cat):v('lat-main');
    var pf=v('pf-frappe'),pa=v('pf-appui');
    $('#p-main').textContent=labF(main)+(h.cat?' (EHI)':(main?' (déclarée)':''));
    $('#p-pied').textContent=(pf||pa)?(lab(pf)+' / '+lab(pa)):'-';
    $('#p-eye').textContent=a.ok&&a.side?lab(a.side)+' ('+a.str+')':'-';
    var cas='incomplet';
    if(flags>0)cas='orient';else if(!a.ok)cas='incomplet';else if(!a.side||a.str==='faible')cas='faible';else if(!main)cas='incomplet';else if(main==='A')cas='ambi';else if(a.side===main)cas='homogene';else cas='croise';
    $('#p-prof').textContent={orient:"Orientation d'abord",incomplet:'À compléter',faible:'Dominance non tranchée',ambi:'Main mixte',homogene:'Homogène',croise:'Croisée'}[cas];
    var note={
      orient:{title:"Orientation d'abord",text:"Profil indicatif tant que le contrôle visuel n'est pas fait."},
      incomplet:{title:'En attente',text:"Au moins 3 essais d'œil directeur et la main (EHI-10 ou main déclarée)."},
      faible:{title:'Dominance non tranchée',text:'Ne pas forcer de côté. Retest dans de meilleures conditions.'},
      ambi:{title:'Main mixte',text:'Décider sur la performance mesurée.'},
      homogene:{title:'Latéralité homogène',text:"Main et œil du même côté. L'axe de travail est la stabilité du regard."},
      croise:{title:'Latéralité croisée'+(a.str==='modérée'?', dominance modérée':''),text:'Fréquente, sans effet démontré sur la performance : un paramètre de placement, mesuré sur la précision.'}
    }[cas];
    note.paragraphs=[];
    if(pf&&pa)note.paragraphs.push({text:'Pied de frappe '+lab(pf).toLowerCase()+", pied d'appui "+lab(pa).toLowerCase()+' : '+(pf===pa?'même côté.':'côtés opposés, synergie controlatérale à exploiter.')});
    if(a.express)note.paragraphs.push({text:'Lecture express (moins de 6 essais) : indicative.',muted:true});
    window.ADNReact.readingContent($('#p-note'),{reading:note});
    $('#p-note').className='box'+(cas==='orient'?' bad':(cas==='croise'||cas==='faible'?' warn':''));

    /* Écran */
    var sc=screen(),sn;
    if(!sc.done&&!sc.done2)sn={title:'Écran à faire',text:'Passer les items pour obtenir une lecture.'};
    else{
      sn={title:(sc.done+sc.done2)+' item(s) testé(s), '+sc.fails.length+' échec(s), '+sc.pains.length+' douleur(s)'};
      if(sc.pains.length)sn.text='Douleur sur : '+sc.pains.map(function(x){return x.n}).join(', ')+'. Orientation kinésithérapeute avant de retester.';
      else if(!sc.fails.length)sn.text='Écran propre sur les items testés.';
      else sn.text=sc.fails.length>=2?'Deux échecs ou plus : prioriser la mobilité/stabilité.':'Un échec isolé : exercice ciblé et retest.';
    }
    window.ADNReact.readingContent($('#screen-note'),{reading:sn});
    $('#screen-note').className='box'+(sc.pains.length?' bad':(sc.fails.length>=2?' warn':''));
    var t3=t3All(s);
    t3.forEach(function(x){var el=$('#t3r-'+x.t.id);el.textContent=x.r.txt;el.style.color=x.r.flag?'var(--bad)':'var(--accent)'});

    /* Ressenti */
    var feels=FEEL.filter(function(f){return forSport(f,s)&&v(f.id)});
    var feelTxt='';
    if(!feels.length)feelTxt='Répondre aux questions pour obtenir la lecture.';
    else{
      var parts=[];
      if(isGolf){
        if(v('feel-hanches')==='ouvertes'&&v('sc-hip')==='fail')parts.push("Écart possible : hanches ressenties ouvertes à l'impact alors que la rotation de hanche mesurée est limitée. À vérifier en vidéo.");
        if(v('feel-buste')==='oui'&&v('sc-torso')==='fail')parts.push("Écart possible : buste ressenti plus tourné que les hanches alors que la rotation du buste est limitée.");
      }
      if(match(['collectif'],s)&&v('feel-c-cible')==='gardien')parts.push("Regarde le gardien ou le défenseur sous pression : c'est ce qui se produit sous anxiété et qui recentre les tirs (Wilson et al., 2009). Piste : consigne « ta cible, pas le gardien ».");
      if(s==='natation'&&v('feel-n-resp')&&(v('feel-n-resp')==='D'||v('feel-n-resp')==='G')&&v('sc2-cerv')==='fail')parts.push("Respiration préférée d'un côté et rotation cervicale limitée : à mettre en face, sans en tirer de lien établi.");
      if(s==='velo'&&v('feel-v-gene')&&v('feel-v-gene')!=='non')parts.push('Gêne ressentie sur le vélo ('+optText('feel-v-gene').toLowerCase()+') : à croiser avec toe touch, rotation cervicale et sit-and-reach ; réglage du vélo à voir avec un spécialiste.');
      if(v('feel-tension')&&v('feel-tension')!=='non')parts.push('Tension ressentie ('+optText('feel-tension').toLowerCase()+') : à croiser avec les douleurs signalées et l\'écran physique.');
      feelTxt='<div class="t">Feel vs real</div>'+(parts.length?parts.join(' '):'Réponses recueillies, pas d\'écart marquant avec les mesures disponibles.');
    }
    window.ADNReact.readingContent($('#feel-note'),{reading:feels.length?{title:'Feel vs real',text:parts.length?parts.join(' '):"Réponses recueillies, pas d'écart marquant avec les mesures disponibles."}:{text:'Répondre aux questions pour obtenir la lecture.'}});

    /* Regard et focus */
    var fr=v('foc-regards'),fp=v('foc-pause'),fg=v('foc-regul'),ff=v('foc-fix');
    var focAny=fr!==''||fp||fg||ff!==''||v('foc-reus')!=='';
    var fn=[];
    if(fp==='absente')fn.push("Le geste part sans temps d'arrêt visible : piste à explorer, la stabilisation du regard avant le déclenchement.");
    if(fp==='variable')fn.push('La pause avant le geste change selon les essais.');
    if(fg==='variable')fn.push("La mise en route change d'un essai à l'autre : une routine plus constante est un levier de régularité.");
    if(fg==='fatigue')fn.push('La routine se raccourcit avec la fatigue : à observer en fin de match ou sous pression.');
    if(isGolf&&fr!==''&&parseFloat(fr)>3)fn.push('Plus de trois regards vers la cible : le protocole validé au putting en retient trois au maximum.');
    if(ff!==''&&parseFloat(ff)<7)fn.push('Fixation tenue '+ff+'/10 : marge de progression sur la tenue du regard.');
    if(fp==='nette'&&fg==='stable')fn.push("Routine installée et stable : un point d'appui à conserver.");
    window.ADNReact.readingContent($('#focus-note'),{reading:!focAny?{text:"Renseigner l'observation pour obtenir une lecture."}:{title:'Lecture découverte',text:fn.length?fn.join(' '):'Rien de marquant sur la routine observée.',disclaimer:true}});

    /* Endurance */
    var en=[];
    var rp=function(k){return num('end-rpe-'+k)};
    var endAny=['ref','tech','sens','ext'].some(function(k){return rp(k)!==null||v('end-tt-'+k)})||v('end-focus')||v('end-talk')||v('end-depart');
    if(rp('tech')!==null&&rp('ext')!==null&&rp('tech')>rp('ext'))en.push('Focus technique ressenti plus coûteux que le repère externe ('+rp('tech')+' contre '+rp('ext')+'/10) : cohérent avec les données publiées.');
    if(rp('tech')!==null&&rp('ext')!==null&&rp('tech')<rp('ext'))en.push('Focus technique ressenti moins coûteux que le repère externe : à confirmer sur un second essai, la réponse individuelle peut différer de la moyenne.');
    if(rp('sens')!==null&&rp('tech')!==null&&rp('sens')<rp('tech'))en.push('Écouter ses sensations globales lui coûte moins que surveiller sa technique.');
    if(v('end-tt-ref')==='non')en.push('Talk test « non » au bloc de référence : allure probablement au-dessus du seuil ventilatoire, choisir une allure plus modérée pour comparer les focus.');
    if(v('end-talk')==='negatif')en.push('Discours interne négatif dans le dur : piste de travail sur le discours motivationnel.');
    if(v('end-depart')==='rapide')en.push("Départ trop rapide : la surveillance de l'allure en début d'effort est à travailler.");
    if(v('end-focus')==='technique')en.push('Focus spontané sur la technique : le plus coûteux en moyenne pendant l\'effort.');
    window.ADNReact.readingContent($('#end-note'),{reading:!endAny?{text:"Renseigner l'entretien ou les blocs pour obtenir une lecture."}:{title:'Lecture découverte',text:en.length?en.join(' '):'Rien de marquant à signaler.',disclaimer:true}});

    /* Vol de balle */
    window.ADNReact.readingBoxes($('#balle-note'),{items:v('vid-balle')==='non'?[{tone:'warn',title:'Vol de balle non capté',text:'Compléter à la main : marqué « saisie manuelle » dans le rapport.'}]:[]});

    /* Décision */
    var R={
      orient:{tone:'bad',title:"Orienter avant d'agir",text:'Orthoptiste ou ophtalmologue ; pas de cache ni de convergence avant avis.'},
      incomplet:{title:'Latéralité à compléter',text:"Au moins 3 essais d'œil directeur et la main."},
      faible:{tone:'warn',title:'Dominance non tranchée',text:'Ne pas imposer de côté, refaire un autre jour, visée binoculaire et quiet eye.'},
      ambi:{title:'Main mixte',text:'Comparer deux placements sur 20 essais, garder le plus précis.'},
      homogene:{tone:'ok',title:'Ne rien changer',text:'Visée naturelle, quiet eye sur le geste du sport, retest à 6 semaines.'},
      croise:{tone:'warn',title:'Latéralité croisée '+a.str,text:'Comparer placement naturel et ajusté sur 20 essais chacun, garder le plus précis ; retest à '+(a.str==='nette'?'6':'3 à 4')+' semaines.'}
    };
    window.ADNReact.readingBoxes($('#reco'),{items:[R[cas]]});
    var r2=[];
    if(h.n>=10)r2.push({tone:h.cat==='M'?'warn':'',title:'Main - EHI-10',text:'LQ '+h.lq+' : '+(h.cat==='M'?'profil mixte, décider sur la performance.':(h.cat==='D'?'droitier net.':'gaucher net.'))});
    if(pf&&pa&&pf!==pa)r2.push({tone:'warn',title:'Pied - synergie controlatérale',text:'Appui '+lab(pa).toLowerCase()+' pour la stabilité, frappe '+lab(pf).toLowerCase()+' pour la précision.'});
    if(sc.fails.length)r2.push({tone:sc.fails.length>=2?'bad':'warn',title:'Écran - '+sc.fails.length+' correctif(s)',ordered:true,list:sc.fails.map(function(x){return x.n+' : '+x.cor+(x.ex&&exById[x.ex]?' (« '+exById[x.ex].name+' »)':'')})});
    if(sc.pains.length)r2.push({tone:'bad',title:'Douleur',text:sc.pains.map(function(x){return x.n}).join(', ')+' : kinésithérapeute avant de retester.'});
    var t3f=t3.filter(function(x){return x.r.flag});
    if(t3f.length)r2.push({tone:'warn',title:'Tests du sport à surveiller',list:t3f.map(function(x){return x.t.n+' : '+x.r.txt})});
    window.ADNReact.readingBoxes($('#reco2'),{items:r2.length?r2:[{text:'Compléter la main, les pieds ou le physique pour obtenir une recommandation.'}]});
    var tend=v('tend-ae');
    if(isGolf)window.ADNReact.golfSynthesis($('#synthese'),{posture:tend&&tend!=='mixte'?TEND[tend].label+' ('+TEND[tend].impl.golf+').':'',failures:sc.fails.map(function(x){return {title:x.n,tendency:adj(x.ev,'golf'),correction:x.cor}})});
    var conf=v('acc-conf');
    window.ADNReact.readingBoxes($('#conf-int'),{items:conf!==''?[{title:'Confiance déclarée (interne)',text:conf+'/10 dans sa progression actuelle.'}]:[]});

    if(isGolf)r10Render(sc,tend);
    var rr=rapport({s:s,a:a,h:h,main:main,pf:pf,pa:pa,tend:tend,sc:sc,pains:pains,cas:cas,feels:feels,feelText:feels.length?(parts.length?parts.join(' '):"Réponses recueillies, pas d’écart marquant avec les mesures disponibles."):'',focAny:focAny,fn:fn,endAny:endAny,en:en,t3:t3});
    var reportMissing=PAGES.filter(function(p){return p.cat==='seance'&&!p.opt&&p.id!=='restit'&&forSport(p,s)}).filter(function(p){return st(p.id)!==2||!$$('[data-save]',document.getElementById('p-'+p.id)).some(function(el){return !/^(sel|ct|cf|ex)-/.test(el.id)&&(el.type==='checkbox'?el.checked:el.value!=='')})}).map(function(p){return {id:p.id,title:p.t+' : à compléter ou confirmer'}});
    if(!v('acc-objectif').trim()&&!reportMissing.some(function(p){return p.id==='accueil'}))reportMissing.unshift({id:'accueil',title:'Objectif de l’athlète à renseigner'});
    window.ADNReact.reportReadiness($('#report-readiness'),{missing:reportMissing});
    var reportLabel=reportMissing.length?'Rapport provisoire':'Rapport préparé';
    rr.subtitle+=' · '+reportLabel;
    rr.blocks.unshift({kind:'paragraph',text:reportLabel+(reportMissing.length?' — '+reportMissing.map(function(p){return p.title}).join(' ; ')+'.':' — sections du bilan confirmées. À relire avant partage.')});
    var printReport=document.querySelector('[data-print="p-rapport"]');if(printReport)printReport.textContent=reportMissing.length?'Exporter le rapport provisoire':'Imprimer / exporter le rapport';
    window.ADNReact.assessmentDocument($('#rapport'),{model:rr});
    lastRule=$('#rapport').innerHTML;
    if(v('ia-rapport').trim()&&on('ia-rapport-ok'))window.ADNReact.assessmentDocument($('#rapport'),{model:rr,ai:v('ia-rapport').trim()});
    window.ADNReact.assessmentDocument($('#fiche'),{model:fiche(a,main,cas,sc,tend)});

    for(var i=0;i<7;i++){
      var q=num('tq'+i),rr=num('tr'+i);
      $('#bq'+i).style.width=q===null?'0':Math.max(0,Math.min(10,q))*10+'%';
      $('#br'+i).style.width=rr===null?'0':Math.max(0,Math.min(10,rr))*10+'%';
    }
    var d=v('f-date');
    if(d){var r6=new Date(d+'T12:00:00');r6.setDate(r6.getDate()+42);$('#retest').textContent='Retest conseillé le '+r6.toLocaleDateString('fr-FR',{day:'2-digit',month:'long',year:'numeric'})+'.'}
    else $('#retest').textContent='Renseigner la date du bilan pour calculer la date de retest.';

    var budget=0,total=0;
    PAGES.forEach(function(p){
      if(p.cat!=='seance')return;
      var avail=forSport(p,s);if(avail&&on('sel-'+p.id))budget+=p.min;
      var x=num('ct-'+p.id),e=$('#ce-'+p.id);
      if(avail&&x!==null){total+=x;var df=x-p.min;e.textContent=(df>0?'+':'')+df+' min';e.style.color=df>5?'var(--bad)':(df<-2?'var(--ok)':'var(--text)')}else{e.textContent='-';e.style.color=''}
    });
    var plaf=parseFloat(v('ch-plafond'))||90;
    $('#ch-budget').textContent=budget+' min';$('#ch-total').textContent=total+' min';$('#ch-marge').textContent=(plaf-total)+' min';
    var cb=[];
    if(budget>plaf)cb.push({tone:'warn',title:'Programme trop chargé',text:budget+' min cochées pour '+plaf+' min prévues. Retirer une page ou répartir sur une autre séance.'});
    if(total>plaf)cb.push({tone:'bad',title:'Dépassement',text:total+' min réelles pour '+plaf+' min prévues.'});
    window.ADNReact.readingBoxes($('#chrono-banner'),{items:cb});
    renderHist();
    renderDash();
    buildNav();
  }

  function documentModel(title,subtitle){return {title:title,subtitle:subtitle,blocks:[]}}
  function docP(doc,text,label,muted){doc.blocks.push({kind:'paragraph',text:text,label:label,muted:!!muted})}
  function docH(doc,text){doc.blocks.push({kind:'heading',text:text})}
  function docList(doc,items,ordered){doc.blocks.push({kind:'list',items:items,ordered:!!ordered})}
  function rapport(o){
    var s=o.s,S=SPORTS[s],isGolf=s==='golf',endu=isEndu(s),sc=o.sc;
    var nom=v('f-nom')||'Athlète',coach=v('f-coach'),date=v('f-date');
    var niv={debutant:'Débutant',loisir:'Loisir régulier',confirme:'Confirmé',competition:'Compétition'}[v('f-niveau')]||'Niveau non renseigné';
    var extra=[v('f-index')&&isGolf?'index '+v('f-index'):'',v('f-classement')&&s==='tennis'?'classement '+v('f-classement'):'',v('f-poste')&&match(['collectif'],s)?'poste : '+v('f-poste'):'',v('f-discipline')&&endu?v('f-discipline'):''].filter(Boolean);
    var r=documentModel('ADN Win'+(S?' '+S.label:'')+' - '+nom,niv+(extra.length?' - '+extra.join(' - '):'')+(date?' - bilan du '+fmt(date):'')+(coach?' - '+(S?S.coach:'entraîneur')+' référent : '+coach:''));
    docP(r,"Objet : que l'entraînement s'appuie dès le départ sur ce que l'athlète sait déjà faire et sur sa façon de fonctionner.",'',true);
    docH(r,'1. Contexte');docP(r,v('acc-defaut')||'non renseigné','Point technique signalé :');docP(r,v('acc-objectif')||'non renseigné',"Objectif de l'athlète :");
    if(o.pains.length)docP(r,o.pains.map(function(c){return c.parentElement.textContent.trim()}).join(', '),'Zones signalées :');
    docH(r,"2. Ce que l'athlète sait déjà faire");var forts=[];
    if(sc.ok.length)forts.push('Écran physique réussi : '+sc.ok.map(function(x){return x.n}).join(', ')+'.');
    var t3ok=o.t3.filter(function(x){return x.r.done&&!x.r.flag});if(t3ok.length)forts.push('Tests du sport sans écart marqué : '+t3ok.map(function(x){return x.t.n}).join(', ')+'.');
    if(isGolf&&v('tempo-res')==='stable')forts.push('Tempo régulier, à vide comme avec balle.');
    if(!endu&&v('foc-pause')==='nette'&&v('foc-regul')==='stable')forts.push('Routine pré-geste installée et stable.');
    if(endu&&v('end-depart')==='regulier')forts.push('Départ régulier, allure maîtrisée.');
    if(endu&&v('end-talk')==='motivationnel')forts.push('Discours interne déjà motivationnel dans le dur.');
    if(o.cas==='homogene')forts.push('Latéralité homogène main / œil.');
    if(v('acc-fort'))forts.push("Selon l'athlète : "+v('acc-fort')+'.');
    if(forts.length)docList(r,forts);else docP(r,'À compléter avec les résultats du bilan.');
    docH(r,'3. Comment il fonctionne');var latp=[],lat=[];
    if(o.a.ok&&o.a.side)latp.push('Œil directeur : '+lab(o.a.side).toLowerCase()+' ('+o.a.str+(o.a.express?', lecture express':'')+').');
    if(o.main)latp.push('Main : '+labF(o.main).toLowerCase()+(o.h.n>=10?' (EHI '+o.h.lq+')':'')+'.');if(o.pf)latp.push('Pied de frappe : '+lab(o.pf).toLowerCase()+'.');if(o.pa)latp.push("Pied d'appui : "+lab(o.pa).toLowerCase()+'.');
    lat.push(latp.length?latp.join(' '):'Latéralité non évaluée.');
    if(o.cas==='croise')lat.push('Latéralité croisée : fréquente, sans effet démontré sur la performance ; un paramètre de placement à tester sur la précision.'+(isGolf?" Au putting, comparer deux postures d'alignement sur 20 putts.":''));
    if(o.pf&&o.pa&&o.pf!==o.pa)lat.push("Pied de frappe et pied d'appui opposés : synergie controlatérale, à prendre en compte pour les appuis.");
    if(o.tend&&o.tend!=='mixte')lat.push('Tendance posturale '+TEND[o.tend].label.toLowerCase()+' : '+adj(TEND[o.tend].impl,s)+'.');docList(r,lat);
    docH(r,'4. Ce qui reste à travailler');
    if(!sc.done&&!sc.done2&&!o.t3.some(function(x){return x.r.done}))docP(r,'Physique non évalué.');
    else{
      if(sc.done||sc.done2)r.blocks.push({kind:'table',columns:['Item','Résultat'],rows:ALLSCREEN.filter(function(x){return !x.comp||v(x.key)}).map(function(x){return [x.s.n+(x.comp?' (complément)':''),RES[v(x.key)]||'Non testé']})});
      if(sc.fails.length)docList(r,sc.fails.map(function(x){return x.n+' : '+adj(x.ev,s)+' Travail hors séance : '+x.cor.toLowerCase()+'.'}));
      var t3d=o.t3.filter(function(x){return x.r.done});if(t3d.length){docP(r,'','Tests du sport :');docList(r,t3d.map(function(x){return x.t.n+' : '+x.r.txt}))}
      if(sc.pains.length)docP(r,'sur '+sc.pains.map(function(x){return x.n}).join(', ')+' : à faire évaluer par un kinésithérapeute.','Douleur déclenchée');
    }
    var sec=5;
    if(isGolf){
      var angles=[['vid-face','face'],['vid-cote','côté'],['vid-dos','dos']].filter(function(x){return on(x[0])}).map(function(x){return x[1]}),vb=v('vid-balle');docH(r,(sec++)+'. Vidéo du swing');
      if(!angles.length&&!v('vid-retenu')&&!vb)docP(r,"Pas d'analyse vidéo à ce stade.");
      else{docP(r,(angles.length?'Angles filmés : '+angles.join(', ')+'. ':'')+(v('vid-essais')?v('vid-essais')+' essai(s). ':'')+(v('vid-vitesse')?'Vidéo : '+optText('vid-vitesse').toLowerCase()+'.':''));
        if(v('vid-retenu'))docP(r,v('vid-retenu'));var balle=[optText('vid-traj'),v('vid-haut')?'hauteur '+optText('vid-haut').toLowerCase():'',v('vid-effet')].filter(Boolean);
        if(balle.length)docP(r,balle.join(' ; ')+'.','Vol de balle'+(vb==='non'?' (saisie manuelle, non capté par la vidéo)':vb==='partiel'?' (capté en partie)':'')+' :');else if(vb==='non')docP(r,'non capté par la vidéo, non renseigné.','Vol de balle :');
        if(v('vid-verif'))docP(r,v('vid-verif'),'À vérifier en présentiel :');
      }
      var radar=r10Document();if(radar.length){docH(r,(sec++)+'. Données Garmin R10');r.blocks.push.apply(r.blocks,radar)}
    }
    docH(r,(sec++)+". Ressenti de l'athlète"+(isGolf?' et tempo':''));var tr=v('tempo-res');
    if(!o.feels.length&&!(isGolf&&tr))docP(r,'Non recueilli.');else{
      if(isGolf&&tr)docP(r,({stable:'rythme stable',accelere:"rythme qui s'accélère avec la balle",irregulier:'rythme irrégulier même à vide'})[tr]+'.','Tempo 3:1 :');
      if(o.feels.length){docList(r,o.feels.map(function(f){return f.q+' '+optText(f.id)}));docP(r,o.feelText,'Feel vs real')}
    }
    var opening="Lecture d'ouverture en préparation mentale, pas un diagnostic.";
    if(endu){docH(r,(sec++)+'. Focus attentionnel (axe découverte)');if(!o.endAny)docP(r,'Non exploré.');else{var ob=[];if(v('end-focus'))ob.push('focus spontané : '+optText('end-focus').toLowerCase());if(v('end-talk'))ob.push('discours interne : '+optText('end-talk').toLowerCase());if(v('end-depart'))ob.push('départ : '+optText('end-depart').toLowerCase());
      var bl=[['ref','référence'],['tech','technique'],['sens','sensations'],['ext','externe']].filter(function(b){return num('end-rpe-'+b[0])!==null}).map(function(b){return b[1]+' '+num('end-rpe-'+b[0])+'/10'});if(bl.length)ob.push('effort perçu par bloc : '+bl.join(', '));docP(r,ob.join(' ; ')+'.');if(o.en.length)docP(r,o.en.join(' '));docP(r,opening,'',true)}}
    else{docH(r,(sec++)+'. Regard, routine et focus (axe découverte)');if(!o.focAny)docP(r,'Non observé.');else{var obs=[];if(v('foc-regards')!=='')obs.push(v('foc-regards')+' regard(s) vers la cible');if(v('foc-pause'))obs.push('pause : '+optText('foc-pause').toLowerCase());if(v('foc-regul'))obs.push('mise en route : '+optText('foc-regul').toLowerCase());if(v('foc-fix')!=='')obs.push('fixation tenue '+v('foc-fix')+'/10');docP(r,obs.join(' ; ')+'.');if(o.fn.length)docP(r,o.fn.join(' '));docP(r,opening,'',true)}}
    var mental=pfMentalDocument();if(mental.length){docH(r,(sec++)+'. Profil mental');r.blocks.push.apply(r.blocks,mental)}
    docH(r,(sec++)+'. Pistes pour '+coachArt(s)+' (hypothèses à tester)');var p=[];
    sc.fails.forEach(function(x){p.push('« '+x.n+' » limité : une partie de ce qui est observé à l’entraînement vient peut-être de cette limitation plutôt que du geste lui-même.')});
    o.t3.filter(function(x){return x.r.flag}).forEach(function(x){p.push(x.t.n+' : '+x.r.txt+'. À garder en tête dans la charge et les appuis.')});
    if(o.tend&&o.tend!=='mixte')p.push('Profil '+TEND[o.tend].label.toLowerCase()+' : une consigne pensée dans ce sens passe souvent mieux qu’une consigne du profil opposé.');
    if(o.cas==='croise'&&!endu)p.push('Latéralité croisée : tester deux placements sur la précision avant de conclure.');
    if(isGolf&&v('tempo-res')==='accelere')p.push('Tempo qui s’accélère avec la balle : travailler le rythme à vide puis réintroduire la balle.');
    if(match(['collectif'],s)&&v('feel-c-cible')==='gardien')p.push('Regard sur le gardien sous pression : consigne de cible à répéter en situation de pression.');
    if(endu&&v('end-focus')==='technique')p.push('Consignes techniques pendant l’effort : à placer plutôt à allure lente ou en éducatifs.');
    if(p.length)docList(r,p);else docP(r,'Aucune limitation physique ni tendance marquée : les pistes relèvent du registre technique, à la main de l’entraîneur.');
    docH(r,(sec++)+'. Suivi');docP(r,sc.fails.length||o.t3.some(function(x){return x.r.flag})?'Travail complémentaire hors séance, retest dans 4 à 6 semaines.':'Retest à 3 à 6 mois ou en cas de difficulté persistante.');
    docH(r,(sec++)+'. Limites');docP(r,'Repérage de terrain, pas un diagnostic médical. Plusieurs repères sont des tendances, sans seuil établi. La correction technique reste du ressort de l’entraîneur ; toute douleur est à faire évaluer par un professionnel de santé.');return r;
  }

  function fiche(a,main,cas,sc,tend){
    var s=sport(),S=SPORTS[s],endu=isEndu(s);
    var nom=v('f-nom')||'Athlète',date=v('f-date');
    var side=lab(a.side).toLowerCase(),mt=labF(main).toLowerCase();
    var t={
      orient:'Avant de travailler ta visée, un contrôle visuel chez un spécialiste est recommandé.',
      incomplet:'Profil à compléter ensemble.',
      faible:'Tes deux yeux se partagent le travail : ce n\'est pas un défaut.',
      ambi:'Tu utilises tes deux mains selon les gestes : on cherche le placement qui te rend le plus précis.',
      homogene:'Ton œil directeur est le '+side+', du même côté que ta main forte : alignement naturel.',
      croise:'Ton œil directeur est le '+side+' et ta main forte est la '+mt+' : une latéralité croisée, fréquente et pas un défaut.'
    }[cas];
    var chosen=EX.filter(function(e){return forSport(e,s)&&on('ex-'+e.id)});
    var f=documentModel('ADN Win'+(S?' '+S.label:'')+' - '+nom,date?'Bilan du '+fmt(date):'');
    if(sc.ok.length){docH(f,'Ce que tu sais déjà faire');docP(f,sc.ok.map(function(x){return x.n}).join(', ')+' : '+(sc.ok.length>1?'réussis':'réussi')+". C'est une base solide.")}
    if(cas!=='incomplet'||(tend&&tend!=='mixte')){docH(f,'Comment tu fonctionnes');if(cas!=='incomplet')docP(f,t);if(tend&&tend!=='mixte')docP(f,'Ta tendance posturale est plutôt '+TEND[tend].label.toLowerCase()+" : ta façon naturelle de t'appuyer au sol, on s'en sert plutôt que de la contrarier.")}
    if(endu){docH(f,'Mon plan attentionnel');docList(f,['Au départ : '+(v('end-plan1')||"j'écoute mes sensations et mon allure")+'.','Dans le dur : '+(v('end-plan2')||'ma phrase motivationnelle')+'.','Pour tenir : '+(v('end-plan3')||'un repère devant moi, je relâche')+'.'],true)}
    else{docH(f,'Ma routine regard');docList(f,['Je choisis une cible précise.','Je pose mon regard dessus, stable, avant de bouger.',"Je le garde jusqu'à la fin du geste."],true)}
    var mental=pfMentalHandout();if(mental.length){docH(f,'Ton profil mental');f.blocks.push.apply(f.blocks,mental)}
    if(S&&S.fiche)docP(f,S.fiche,'Dans mon sport :');docH(f,'Mes exercices');
    if(chosen.length)docList(f,chosen.map(function(e){return e.name+' : '+e.how+' ('+e.dose+')'}),true);else docP(f,"Aucun exercice choisi (Banque d'exercices).",'',true);
    if(cas==='orient'){docH(f,'Important');docP(f,'Consulte un orthoptiste ou un ophtalmologue avant les exercices de convergence.')}
    docH(f,'Prochain point');docP(f,'Retest dans environ 6 semaines. Douleur, vision double ou maux de tête pendant un exercice : arrête et préviens-moi.');return f;
  }
