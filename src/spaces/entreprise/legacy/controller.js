import {filled,validCount,reviewErrors as bilanErrors,individual,shareSession as decideSharing} from '../domain/restitution';
import {enterpriseRepository} from '../storage/missions';
import {createContent} from '../data/programmes.js';
import {css} from '../styles.js';
  /* =====================================================================
     ENTREPRISE : animation guidée d'accompagnements en entreprise (outil du praticien seul, tous espaces ; carte d'accueil #goEnt).
     Parcours en ateliers : « Avant » (objectif, préparation, matériel), « En cours » (chrono, étape en cours avec ce qu'il faut dire et faire, retard ou avance,
     notes), « Après » (bilan sans noms, restitution collective anonymisée à copier). « Cas de sortie » toujours accessible (arrêt, orientation, 3114).
     Premier parcours : « Manager qui désamorce » (3 ateliers d\'environ 2 h + 2 entretiens de coaching de 1 h). Textes écrits par l'appli, niveau « À tester ».
     Questionnaire « Style face au conflit » (12 affirmations, 4 styles) à imprimer ou à remplir ; formulation propre à l'appli.
     Données : localStorage `adnwin_ent` (jamais de noms de participants ni de propos individuels ; le suivi commercial garde le nom de l'entreprise et du contact), sur l'appareil seulement, incluses dans la sauvegarde complète (clé `loc`).
     Casquette : formateur / coach (pas de secret professionnel en atelier) ; pas d'entretien clinique dans ce cadre.
     ===================================================================== */
export function startEnterprise({iaHas,iaGen,iaName,qrcode}){
    const {EXIT,STY,QS,THEMES,PARC,FICHES}=createContent();
    var KEY='adnwin_ent',repository=enterpriseRepository(localStorage);
    function load(){var result=repository.read();return result.ok?result.value:{runs:[]}}
    var D=load();if(!D.runs)D.runs=[];
    var savePending=false,saveFailed=false,saveState='Enregistré sur cet appareil';
    function saveLabel(){publishResume();if(!ov)return;renderShell();renderCommercial();if(view==='apres'){renderReview()}if(view==='resto'){renderReport()}if(view==='live'&&ov.querySelector('#en-react-live')){updLive();return;}ov.querySelectorAll('[data-en-save]:not([data-react-enterprise] *)').forEach(function(e){e.textContent=saveState});var box=ov.querySelector('#en-save-recovery');if(box)box.hidden=!saveFailed}

    function queueSave(){savePending=true;saveState=saveFailed?'Échec de l’enregistrement — brouillon en mémoire':'Enregistrement…';saveLabel();clearTimeout(lz);lz=setTimeout(save,300)}
    function save(){clearTimeout(lz);try{var persisted=repository.write(D);if(!persisted.ok)throw persisted.error;savePending=false;saveFailed=false;saveState='Enregistré sur cet appareil';try{localStorage.setItem('adnwin_ent_upd',String(Date.now()))}catch(e){}saveLabel();return true}catch(e){savePending=true;saveFailed=true;saveState='Échec de l’enregistrement — brouillon en mémoire';saveLabel();return false}}
    function leaveDraft(){if(!savePending||save())return true;return confirm('Ces modifications ne sont pas enregistrées. Télécharge le brouillon avant de quitter. Quitter malgré tout ?')}
    function downloadDraft(){window.adnSave(new Blob([JSON.stringify({type:'adnwin-entreprise-brouillon',version:1,at:new Date().toISOString(),data:D},null,2)],{type:'application/json'}),'brouillon-entreprise-'+td()+'.json')}
    function readDraft(text){
      var x=JSON.parse(text),data=x&&x.data;
      if(!x||x.type!=='adnwin-entreprise-brouillon'||x.version!==1||!data||!Array.isArray(data.runs))throw new Error('Format de brouillon invalide');
      ['runs','crm','preuves'].forEach(function(k){if(data[k]===undefined)return;if(!Array.isArray(data[k])||data[k].some(function(v){return !v||typeof v!=='object'||typeof v.id!=='string'||!/^[a-zA-Z0-9_-]+$/.test(v.id)}))throw new Error('Liste '+k+' invalide')});
      function dateOK(v){return !filled(v)||(typeof v==='string'&&/^\d{4}-\d{2}-\d{2}(?:T[0-9:.+-]+Z?)?$/.test(v)&&Number.isFinite(Date.parse(v)))}
      if(data.runs.some(function(r){return !P(r.parc)||!filled(r.date)||!dateOK(r.date)||(filled(r.n)&&(!validCount(r.n)||+r.n>60))||(r.st&&(typeof r.st!=='object'||Array.isArray(r.st)))||Object.keys(r.st||{}).some(function(k){var u=r.st[k];return !u||typeof u!=='object'||['date','start','end','stepStart','pausedAt'].some(function(f){return !dateOK(u[f])})})}))throw new Error('Mission invalide');
      data.runs.forEach(function(r){if(r.planning){if(typeof r.planning!=='object'||Array.isArray(r.planning)||Object.keys(r.planning).some(function(k){var p=r.planning[k];return !p||!validDate(p.date)||(p.time&&!/^([01]\d|2[0-3]):[0-5]\d$/.test(p.time))}))throw new Error('Planning invalide')}if(r.followup&&(!validDate(r.followup.base)||!validDate(r.followup.date)||r.followup.date<r.followup.base))throw new Error('Suivi invalide')});
      (data.crm||[]).forEach(function(c){if(c.accepted&&!validReference(c.accepted))throw new Error('Référence acceptée invalide');if(c.offerHistory&&(!Array.isArray(c.offerHistory)||!c.offerHistory.every(validReference)))throw new Error('Historique des références invalide');if(c.messages&&(typeof c.messages!=='object'||Array.isArray(c.messages)||Object.keys(c.messages).some(function(k){return typeof c.messages[k]!=='string'})))throw new Error('Messages invalides');if(c.fact!==undefined&&(!Array.isArray(c.fact)||c.fact.some(function(f){return !f||typeof f!=='object'||['date','due','paid'].some(function(k){return !dateOK(f[k])})})))throw new Error('Échéance invalide')});return data;
    }
    window.ENT_MERGE=function(o){
      if(!o||typeof o!=='object')return;
      ['runs','crm','preuves'].forEach(function(k){if(!Array.isArray(o[k]))return;D[k]=D[k]||[];var ids={};D[k].forEach(function(x){ids[x.id]=1});o[k].forEach(function(x){if(x&&x.id&&!ids[x.id])D[k].push(x)})});
      if(o.facSeq&&typeof o.facSeq==='object'){D.facSeq=D.facSeq||{};Object.keys(o.facSeq).forEach(function(y){D.facSeq[y]=Math.max(D.facSeq[y]||0,+o.facSeq[y]||0)})}
      ['pro','grille','tarif'].forEach(function(k){if(o[k]&&!D[k])D[k]=o[k]});
      save();
    };
    function E(t){return String(t==null?'':t).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;')}
    function uid(){return 'e'+Date.now().toString(36)+Math.random().toString(36).slice(2,5)}
    function td(){var d=new Date();return d.getFullYear()+'-'+('0'+(d.getMonth()+1)).slice(-2)+'-'+('0'+d.getDate()).slice(-2)}
    function fd(d){if(!d)return '';var p=String(d).slice(0,10).split('-');return p.length===3?p[2]+'/'+p[1]+'/'+p[0]:d}
    function ft(s){var neg=s<0;s=Math.abs(Math.floor(s));var m=Math.floor(s/60),x=s%60;return (neg?'-':'')+m+':'+('0'+x).slice(-2)}


    function sessionDate(r,s){return s.date||(s.start||'').slice(0,10)||r.date}
    function validDate(v){if(typeof v!=='string'||!/^\d{4}-\d{2}-\d{2}$/.test(v))return false;var d=new Date(v+'T12:00:00Z');return Number.isFinite(+d)&&d.toISOString().slice(0,10)===v}
    function lastDate(r){var dates=Us(r).filter(function(u){return ST(r,u.id).status==='done'}).map(function(u){var x=ST(r,u.id);return (x.end||'').slice(0,10)||sessionDate(r,x)}).filter(validDate);return dates.sort().pop()||r.date}
    function addMonths(date,n){var d=new Date(date+'T12:00:00Z'),day=d.getUTCDate();d.setUTCDate(1);d.setUTCMonth(d.getUTCMonth()+n);var end=new Date(Date.UTC(d.getUTCFullYear(),d.getUTCMonth()+1,0)).getUTCDate();d.setUTCDate(Math.min(day,end));return d.toISOString().slice(0,10)}
    function icsEscape(v){return String(v||'').replace(/\\/g,'\\\\').replace(/\r?\n/g,'\\n').replace(/;/g,'\\;').replace(/,/g,'\\,')}
    function calendarFile(events,name){var lines=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//ADN Win//Entreprise//FR','CALSCALE:GREGORIAN'];events.forEach(function(e){lines=lines.concat(e)});lines.push('END:VCALENDAR');var folded=lines.map(function(line){var rows=[],part='',bytes=0;Array.from(line).forEach(function(ch){var n=new TextEncoder().encode(ch).length;if(bytes+n>74){rows.push(part);part=' ';bytes=1}part+=ch;bytes+=n});rows.push(part);return rows.join('\r\n')}).join('\r\n')+'\r\n';window.adnSave(new Blob([folded],{type:'text/calendar;charset=utf-8'}),name)}
    function followupBasis(r){var us=Us(r),complete=us.every(function(u){return ST(r,u.id).status==='done'}),pending=us.filter(function(u){return ST(r,u.id).status!=='done'}),planned=pending.every(function(u){return validDate(((r.planning||{})[u.id]||{}).date)}),base=lastDate(r);if(!complete&&planned)pending.forEach(function(u){var date=r.planning[u.id].date;if(date>base)base=date});return {base:base,complete:complete,source:complete?'fin réelle du parcours':planned?'fin prévue selon le planning':'dernière séance réalisée ou début de mission ; fin du parcours non entièrement planifiée',context:JSON.stringify(us.map(function(u){var st=ST(r,u.id);return [u.id,st.status,sessionDate(r,st),st.end||'',((r.planning||{})[u.id]||{}).date||'']}))}}
    function followupInfo(r){var b=followupBasis(r),saved=r.followup,ok=saved&&validDate(saved.base)&&validDate(saved.date),changed=ok&&saved.context!==b.context;return {base:ok?saved.base:b.base,date:ok?saved.date:addMonths(b.base,3),suggested:addMonths(b.base,3),suggestedBase:b.base,complete:b.complete,source:ok?'base confirmée par le praticien':b.source,confirmed:!!ok&&!changed,changed:!!changed,context:b.context}}
    function followupText(r){var f=followupInfo(r);return 'Suivi à trois mois : '+fd(f.date)+'. '+(!f.complete?'Date provisoire : programme en cours. ':'')+(f.changed?'Planning ou séances modifiés : date à reconfirmer. ':'')+'Base : '+fd(f.base)+' ('+f.source+').'+(!f.confirmed?' À confirmer avant partage.':' Date confirmée.')}
    var followDraft=null;

    function renderFollowup(){var r=R(rid),f=followupInfo(r);window.ADNReact.followup(ov.querySelector('#en-react-followup'),{draft:followDraft,current:followupText(r),suggested:{base:f.suggestedBase,date:f.suggested},complete:f.complete,addMonths:addMonths,remember:function(value){followDraft=value},onSave:function(calendar){r.followup={base:followDraft.base,date:followDraft.date,context:followupBasis(r).context};save();followDraft=null;if(calendar)icsBilan(r);view='run';render()}})}
    function icsBilan(r){var f=followupInfo(r),ds=f.date.replace(/-/g,''),es=facAdd(f.date,1).replace(/-/g,'');calendarFile([['BEGIN:VEVENT','UID:ent-'+r.id+'@adnwin','DTSTAMP:'+new Date().toISOString().replace(/[-:]/g,'').slice(0,15)+'Z','DTSTART;VALUE=DATE:'+ds,'DTEND;VALUE=DATE:'+es,'SUMMARY:'+icsEscape('Bilan à 3 mois : '+(r.org||'entreprise')),'DESCRIPTION:'+icsEscape(followupText(r)+' Reprendre le thermomètre et les engagements.'),'END:VEVENT']],'bilan-3-mois.ics')}
    var planDraft=null,planIndex=0;
    function plannedText(r,u){var p=(r.planning||{})[u.id];return p&&validDate(p.date)?'Prévue le '+fd(p.date)+(p.time?' à '+p.time:'')+(p.place?' · '+p.place:''):'Non planifiée'}

    function planningCalendar(r){var events=[];Us(r).forEach(function(u){var p=(r.planning||{})[u.id];if(!p||!validDate(p.date))return;var ds=p.date.replace(/-/g,''),ev=['BEGIN:VEVENT','UID:ent-'+r.id+'-'+u.id+'@adnwin','DTSTAMP:'+new Date().toISOString().replace(/[-:]/g,'').slice(0,15)+'Z'];if(/^\d{2}:\d{2}$/.test(p.time||'')){var d=new Date(p.date+'T'+p.time+':00');d.setMinutes(d.getMinutes()+u.dur);var pad=function(n){return ('0'+n).slice(-2)},end=d.getFullYear()+pad(d.getMonth()+1)+pad(d.getDate())+'T'+pad(d.getHours())+pad(d.getMinutes())+'00';ev.push('DTSTART:'+ds+'T'+p.time.replace(':','')+'00','DTEND:'+end)}else ev.push('DTSTART;VALUE=DATE:'+ds,'DTEND;VALUE=DATE:'+facAdd(p.date,1).replace(/-/g,''));ev.push('SUMMARY:'+icsEscape((r.org||'Mission')+(r.group?' — '+r.group:'')+' : '+u.t),'LOCATION:'+icsEscape(p.place),'DESCRIPTION:'+icsEscape('Séance prévue ; calendrier du praticien. Le bilan conserve sa date réelle.'),'END:VEVENT');events.push(ev)});if(!events.length){alert('Planifie au moins une séance avant de télécharger le calendrier.');return}calendarFile(events,'planning-entreprise.ics')}

    // Toute sortie collective utilise la même validation et la même règle de confidentialité.




    function shareSession(r,u){return decideSharing(r,u,ST(r,u.id))}
    function restitutionScope(r){var us=Us(r),done=us.filter(function(u){return ST(r,u.id).status==='done'}),included=done.filter(function(u){return !individual(u)}),missing=[];if(done.length<us.length)missing.push((us.length-done.length)+' séance(s) à terminer');included.forEach(function(u){var p=shareSession(r,u),b=p.b;if(!validCount(b.n))missing.push(u.t+' : effectif à renseigner ou corriger');if(!filled(b.temp))missing.push(u.t+' : ambiance non renseignée');if(!b.ok&&!b.adj&&!b.rec)missing.push(u.t+' : bilan collectif à compléter');if(p.reason)missing.push(u.t+' : '+p.reason)});if(!String(r.suites||'').trim())missing.push('Suites proposées à rédiger');return {done:done,included:included,privateCount:done.length-included.length,missing:missing,label:!done.length?'Brouillon':done.length<us.length?'Intermédiaire':missing.length?'À compléter':'Finale'}}
    function scopeText(r){var x=restitutionScope(r);return 'Restitution '+x.label+' — '+x.done.length+' / '+Us(r).length+' séances terminées. Séances collectives incluses : '+(x.included.map(function(u){return u.t}).join(' ; ')||'aucune')+'.'+(x.privateCount?' Entretiens individuels : '+x.privateCount+' terminé(s), détails exclus.':'')+(x.missing.length?' Vérifications : '+x.missing.join(' ; ')+'.':'')}


    function collectiveSummary(r){var th={},tm=[],L=[];Us(r).forEach(function(u){var p=shareSession(r,u);if(p.s.status!=='done'||!p.allowed)return;(p.b.themes||[]).forEach(function(t){th[t]=(th[t]||0)+1});if(filled(p.b.temp))tm.push(+p.b.temp)});var keys=Object.keys(th).sort(function(a,b){return th[b]-th[a]});if(keys.length)L.push('Thèmes les plus fréquents : '+keys.map(function(k){return k+' ('+th[k]+')'}).join(', '));if(tm.length)L.push('Ambiance moyenne des séances restituables : '+(tm.reduce(function(a,b){return a+b},0)/tm.length).toFixed(1)+'/10');return L.join('\n')}
    function publicSuites(r){return r.suites?'Suites proposées :\n'+r.suites:''}
    var PUBLIC_POLICY='Ce document présente une synthèse collective et anonymisée. Il ne contient ni propos, ni profil, ni information sur une personne. L’accompagnement est une démarche de formation et de coaching : il n’est pas couvert par le secret professionnel et ne constitue pas une évaluation des personnes.';

    function renderReport(){var host=ov&&ov.querySelector('#en-react-report'),r=R(rid);if(!host||!r)return;var scope=restitutionScope(r);window.ADNReact.report(host,{org:r.org,group:r.group,programme:P(r.parc).t,from:fd(r.date),to:fd(lastDate(r)),scope:{label:scope.label,done:scope.done.length,total:Us(r).length,included:scope.included.map(function(u){return u.t}),privateCount:scope.privateCount,missing:scope.missing},policy:PUBLIC_POLICY,summary:collectiveSummary(r),sessions:scope.included.map(function(u){return {id:u.id,title:u.t,text:restit(r,u,true)}}),suites:r.suites||'',measures:m3Text(r),followup:followupText(r),saveState:saveState,remember:function(value){r.suites=value;queueSave()}})}

    /* ---------- analyse IA (facultative, collective, anonyme) ---------- */
    var AI_SYS=[
     "Tu assistes un psychologue-coach qui anime des ateliers et des entretiens de coaching en entreprise. Il est seul à décider.",
     "Tu reçois des bilans de séance collectifs et anonymes (thèmes, ambiance, points d'appui, points à travailler, incidents, recommandations) et, parfois, ses notes d'animation.",
     "Règles impératives :",
     "- Raisonne uniquement sur le groupe. N'identifie, ne devine et ne juge aucune personne. Si un nom ou un détail identifiant apparaît, ne le reprends pas.",
     "- N'invente rien : aucun chiffre, aucune source. Si les données sont minces, dis-le.",
     "- Aucun diagnostic, aucun avis sur la santé mentale ou la compétence de quelqu'un, aucun conseil juridique ni disciplinaire.",
     "- Tout ce que tu proposes est une hypothèse de travail que l'animateur validera. Si un incident ou une alerte (menace, violence, détresse, harcèlement) est signalé, rappelle de suivre le panneau Cas de sortie et de ne pas poursuivre l'atelier sur ce terrain.",
     "- Ton professionnel, concret, phrases courtes, français, pas d'émoji.",
     "Structure avec des titres « ## » et des listes « - » :",
     "## Lecture du groupe ; ## Points d'attention ; ## Ajustements pour la séance suivante ; ## Recommandations pour l'entreprise (à relire, collectives, formulables dans le document de restitution) ; ## Limites.",
     "Réponds uniquement avec cette analyse."
    ].join('\n');
    var AI_TR_ADD="\nUne transcription de séance est jointe, déjà pseudonymisée. Utilise-la seulement pour dégager des tendances du groupe (dynamique, thèmes, climat, moments de tension). Ne cite aucun propos, n'attribue rien à une personne, ne tente pas de les distinguer ou de les identifier.";
    var AI_IND="\nCe programme est individuel : les bilans décrivent des séances avec une seule personne (le dirigeant), rendues anonymes. N'en déduis rien sur la personne, ne la devine pas, ne propose aucun diagnostic. Aide le praticien à repérer des pistes de travail, des obstacles à l'application et des ajustements de séance, en hypothèses.";
    var AI_PROG={
     'sm-dirigeant':AI_IND+" Acquis visés : voir sa charge, récupérer, décider sans s'user, tenir son rôle sans s'isoler. Mesures : WHO-5, thermomètre, plan de 90 jours. Un score WHO-5 de 50 ou moins invite à orienter vers un professionnel de santé, sans diagnostic.",
     'sm-manager':"\nProgramme managers (4 acquis : se protéger, repérer, parler, organiser). Outils : thermomètre, feu tricolore, carte d'alerte, conversation en 4 temps, audit de charge, rituel d'équipe, plan 90 jours, codéveloppement. Mesures : WHO-5, thermomètre, questionnaire de pratiques managers, en moyennes de groupe. Le manager repère et oriente, il ne diagnostique pas ; ne conclus rien sur les équipes des managers.",
     'sm-employes':"\nProgramme employés (4 acquis : récupérer, réguler la pression, poser ses limites, tenir dans la durée). Outils : thermomètre, journal sommeil, respiration, micro-pauses, ancrage, cercles d'influence, plan 40 jours, binôme. Mesures : WHO-5 et thermomètre, en moyennes de groupe. Ce qui relève de l'organisation du travail revient à l'employeur : formule-le comme un thème collectif à remonter, jamais comme une faute de personnes.",
     'sm-cadrage':"\nJournée de cadrage d'un comité de direction (valeurs, parties prenantes, pression de la décision, Boussole stratégique). Aide à reformuler les valeurs en comportements observables, à repérer des tensions de gouvernance et à vérifier la cohérence des règles d'arbitrage ; ne juge ni les décisions d'entreprise ni les personnes.",
     'sm-sprint':"\nSprint 40 jours d'une équipe (réussites, irritants, engagements à 40 jours, tableau d'engagements). Aide à vérifier que les engagements sont réalistes, sans budget lourd, avec responsable, date et indicateur, et à repérer les risques d'échec.",
     'sm-diagnostic':"\nDiagnostic initial d'une entreprise (entretien direction, entretiens courts, thermomètre anonyme, baromètre). Aide à dégager des thèmes d'ensemble et à proposer le programme le plus adapté parmi dirigeants, managers, employés, cadrage et Sprint 40 jours ; ce n'est ni un diagnostic médical ni une évaluation de personnes, et rien sous 6 répondants.",
     'sm-ponctuel':"\nAteliers ponctuels de 2 h, sans mesure d'impact : reste prudent sur les effets et propose, si besoin, un parcours plus adapté.",
     'sm-suivi3':"\nSuivi à 3 mois : compare ce qui a tenu et ce qui a lâché par rapport à la fin du parcours, en moyennes de groupe, sans promesse de résultat ni lien causal."
    };
    function aiSys(r){return AI_SYS+(AI_PROG[r.parc]||'')}
    function esc(x){return x.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')}
    function maskTr(t){
      var n=0,names=aiNames.split(/[\n,;]+/).map(function(x){return x.trim()}).filter(function(x){return x.length>=2});
      t=t.replace(/[\w.+-]+@[\w-]+\.[\w.-]+/g,function(){n++;return '[email]'}).replace(/(?:\+?\d[\d .-]{7,}\d)/g,function(){n++;return '[numéro]'});
      names.forEach(function(nm){try{var re=new RegExp('(^|[^\\p{L}])'+esc(nm)+'(?=[^\\p{L}]|$)','giu');t=t.replace(re,function(m,p){n++;return p+'un participant'})}catch(e){}});
      return {text:t,n:n};
    }
    function cleanSub(t){return t.replace(/^WEBVTT.*$/m,'').replace(/^\d+\s*$/gm,'').replace(/^[\d:.,]+\s*-->.*$/gm,'').replace(/\n{3,}/g,'\n\n').trim()}
    function aiText(r,withNotes){
      var L=['Parcours : '+P(r.parc).t,'Participants prévus : '+(r.n||'non précisé'),''];
      Us(r).forEach(function(u,i){if(individual(u))return;var s=ST(r,u.id),b=s.bilan||{};if(s.status!=='done'&&!(b.ok||b.adj||b.rec||b.inc))return;
        L.push('## '+u.t+(b.n!=null&&b.n!==''?' ('+b.n+' présents)':''));
        if(b.temp!=null&&b.temp!=='')L.push('Ambiance du groupe : '+b.temp+'/10');
        if((b.themes||[]).length)L.push('Thèmes : '+b.themes.join(', '));
        if(b.ok)L.push('Points d\'appui : '+b.ok);if(b.adj)L.push('Points à travailler : '+b.adj);if(b.inc)L.push('Incident : '+b.inc);if(b.rec)L.push('Recommandations notées : '+b.rec);if(b.exit)L.push('Cas de sortie rencontré : oui');
        if(withNotes){var nt=s.notes||{},ks=Object.keys(nt).filter(function(k){return nt[k]});if(ks.length)L.push('Notes d\'animation : '+ks.map(function(k){return nt[k]}).join(' / '))}
        L.push('')});
      return L.join('\n');
    }
    function aiProv(){try{return iaHas('gem')?'gem':(iaHas('cla')?'cla':'')}catch(e){return ''}}

    /* ---------- tarifs ---------- */
    var TAR0={pil:0,grp:12,n:8,parc:'manager'};
    function tar(){D.tarif=D.tarif||{};var t=D.tarif;Object.keys(TAR0).forEach(function(k){if(t[k]===undefined||t[k]===null||t[k]==='')t[k]=TAR0[k]});var g=gr();t.jour=+g.jm;t.heure=Math.round(+g.sd/1.5);t.resto=+g.bil;return t}
    function eur(x){return Math.round(x).toLocaleString('fr-FR')+' €'}
    function devis(t,n){
      var p=P(t.parc),L=[],tot=0,grp=Math.max(1,Math.ceil(n/Math.max(1,+t.grp||12))),dayMin=420;
      var at=p.units.filter(function(u){return u.kind==='atelier'||(u.kind==='entretien'&&!u.per)}),ind=p.units.filter(function(u){return u.per});
      var mA=at.reduce(function(a,u){return a+u.dur},0);
      if(mA){var v=mA/dayMin*t.jour*grp;L.push(['Ateliers et séances de groupe : '+Math.round(mA/60*10)/10+' h'+(grp>1?' × '+grp+' groupes':''),v]);tot+=v}
      if(ind.length){var mI=ind.reduce(function(a,u){return a+u.dur},0),v2=mI/60*t.heure*n;L.push(['Entretiens individuels : '+ind.length+' par personne, '+Math.round(mI/60*10)/10+' h × '+n+' personnes',v2]);tot+=v2}
      L.push(['Restitution et bilan à 3 mois (forfait)',+t.resto]);tot+=+t.resto;
      return {L:L,tot:tot,per:n?tot/n:0};
    }

    /* ---------- grille d'offres (validée par Darius le 05/10/2026) ---------- */
    var GR0={v:2,sd:575,bil:350,cer:200,jm:1800,cod:550,ate:725,diag:1200,cad:2200,spr:2400,ent:110,pon:850,suv:450,packEmp:3,packRem:10,off:'man',q:1,opt:0,pil:0};
    function gr(){D.grille=D.grille||{};var g=D.grille;if(!g.v){if(g.sd===500)g.sd=575;if(g.ate===700)g.ate=725;g.v=2}Object.keys(GR0).forEach(function(k){if(g[k]===undefined||g[k]===null||g[k]==='')g[k]=GR0[k]});return g}
    function grOffers(g){return [
      {id:'dir',t:'Dirigeants : tenir et décider',f:'Échange de cadrage, 6 séances individuelles de 1 h 30 sur 12 semaines, mesures et plan 90 jours',p:6*g.sd,u:'par dirigeant',pers:[1,1]},
      {id:'dirl',t:'Dirigeants allégé',f:'Séances 1, 3 et 6',p:3*g.sd,u:'par dirigeant',pers:[1,1]},
      {id:'dirc',t:'Option : cercle de pairs de dirigeants',f:'3 ateliers de 2 h, mois 2, 4 et 6',p:3*g.cer,u:'par dirigeant',pers:[1,1]},
      {id:'man',t:'Managers : tenir son équipe sans s\'épuiser',f:'2 journées de 7 h 30, 2 suivis en visio de 1 h 30, restitution à la direction',p:2*g.jm+2*g.cod,u:'par groupe de 8 à 12',pers:[8,12]},
      {id:'emp',t:'Employés : tenir au travail',f:'6 ateliers de 2 h sur 12 semaines, livrets et questionnaires, restitution à la direction',p:6*g.ate,u:'par groupe de 8 à 12',pers:[8,12]},
      {id:'cad',t:'Journée de cadrage (comité de direction)',f:'1 journée de 7 h',p:+g.cad,u:'par comité',pers:[4,10]},
      {id:'spr',t:'Sprint 40 jours (une équipe)',f:'1 journée de 7 h, 2 points d\'1 h',p:+g.spr,u:'par équipe',pers:[15,15]},
      {id:'diag',t:'Diagnostic initial et restitution à la direction',f:'0,5 jour',p:+g.diag,u:'forfait',pers:null},
      {id:'ent',t:'Entretien individuel confidentiel',f:'45 min',p:+g.ent,u:'par entretien',pers:null},
      {id:'pon',t:'Atelier ponctuel de 2 h',f:'groupe jusqu\'à 15',p:+g.pon,u:'par atelier',pers:null},
      {id:'suv',t:'Suivi à 3 mois (groupe)',f:'mesure, restitution écrite d\'une page, atelier de rappel de 1 h 30',p:+g.suv,u:'par groupe',pers:null},
      {id:'suvd',t:'Séance de rappel dirigeant à 3 mois',f:'1 h',p:+g.bil,u:'par dirigeant',pers:null}]}




    /* ---------- suivi commercial ---------- */
    var proBack='crm';
    var CRM_ST=[['premier','Premier rendez-vous'],['proposition','Proposition envoyée'],['signe','Signé'],['encours','En cours'],['termine','Terminé'],['perdu','Perdu']];
    var CRM_PARC={dir:'sm-dirigeant',dirl:'sm-dirigeant',man:'sm-manager',emp:'sm-employes',cad:'sm-cadrage',spr:'sm-sprint',diag:'sm-diagnostic',pon:'sm-ponctuel',suv:'sm-suivi3',suvd:'sm-suivi3'};
    var fk=0,pid=null,cid=null;
    var CLAUSES=[
     'Objet : programme de prévention et d\'accompagnement décrit dans la fiche de l\'offre. Ce n\'est ni un acte médical, ni un traitement, ni un diagnostic.',
     'Prix : en euros hors taxes. TVA non applicable, article 293 B du CGI. Devis valable 30 jours.',
     'Paiement : acompte de 30 % à la commande, 40 % à mi-parcours, solde de 30 % à la dernière séance. Paiement à 30 jours.',
     'Report et annulation : report gratuit avec un préavis d\'au moins 15 jours ; entre 15 et 5 jours, 50 % de la séance due ; moins de 5 jours, séance due en totalité. Séance individuelle dirigeant : report possible une fois, avec 48 h de préavis.',
     'Effectif : de 8 à 12 participants par groupe. En dessous de 6 participants, aucune restitution de données n\'est possible ; report ou ajustement du tarif à convenir.',
     'Confidentialité : les ateliers de groupe ne sont pas couverts par le secret professionnel ; leur contenu n\'est pas transmis à l\'entreprise. Seules des données anonymisées, issues de groupes d\'au moins 6 personnes, sont restituées. Les séances individuelles d\'un dirigeant sont confidentielles.',
     'Limites : en cas de risque pour la vie ou la santé d\'une personne, les obligations légales prévalent sur la confidentialité.',
     'Données personnelles : questionnaires anonymes, traités conformément au RGPD, conservés 12 mois puis supprimés. Finalité, droits et lieu de stockage à préciser dans le registre du prestataire.',
     'Propriété des supports : propriété de Mental Win, usage interne au client uniquement.',
     'Droit applicable : droit français. Tribunal de commerce du siège du prestataire.'];
    function crmList(){D.crm=D.crm||[];return D.crm}
    function CR(id){return crmList().filter(function(x){return x.id===id})[0]}
    function crmOffer(c){var g=gr(),O=grOffers(g);return O.filter(function(o){return o.id===c.off})[0]||(c.off===''?{id:'',t:'Offre à choisir',f:'',p:0}:O[0])}
    function crmAmount(c){
      var g=gr(),o=crmOffer(c),ref=c.accepted&&!c.offerEditing?c.accepted:null,q=ref?+ref.q:c.q===undefined?1:+c.q,rem=ref?+ref.rem:c.rem===undefined?0:+c.rem,errors={};
      if(ref)o=Object.assign({},o,{p:ref.unitPrice,t:ref.title,f:ref.format});
      if(!ref&&c.off==='')errors.off='Choisis une offre pour préparer la proposition.';
      if(!filled(ref?ref.q:c.q===undefined?1:c.q)||!Number.isSafeInteger(q)||q<1)errors.q='Saisis une quantité entière supérieure ou égale à 1.';
      if(!filled(ref?ref.rem:c.rem===undefined?0:c.rem)||!Number.isFinite(rem)||rem<0||rem>100)errors.rem='Saisis une remise entre 0 et 100 %.';
      var diag=ref?ref.diagAmount:(c.opt&&c.off!=='diag'?+g.diag:0),tot=ref?ref.totalBase:o.p*q+diag,net=ref?ref.amount:tot*(1-rem/100);
      if(tot<0||net<0||o.p<0||diag<0)errors.q='Montant négatif : vérifie les tarifs avant de préparer cette offre.';
      if(!Number.isFinite(o.p)||!Number.isFinite(diag)||!Number.isFinite(tot)||!Number.isFinite(net)||!Number.isSafeInteger(Math.round(tot))||!Number.isSafeInteger(Math.round(net)))errors.q='Le montant calculé dépasse la capacité de calcul. Réduis la quantité.';
      return {o:o,q:q,tot:tot,diag:diag,rem:rem,net:Object.keys(errors).length?null:net,valid:!Object.keys(errors).length,errors:errors};
    }
    function crmGuard(c){var a=crmAmount(c);if(a.valid)return true;crmPane='prop';view='crmone';render();var first=ov.querySelector('[data-crm="'+Object.keys(a.errors)[0]+'"]');if(first)first.focus();return false}
    function offerSnapshot(c,date){var a=crmAmount(c);return {version:c.quoteVersion||1,date:date||(c.accepted&&!c.offerEditing?c.accepted.date:c.sign)||td(),issued:c.quoteDate||c.prop||td(),off:c.off,q:a.q,rem:a.rem,opt:!!c.opt,title:a.o.t,format:a.o.f,amount:a.net,unitPrice:a.o.p,diagAmount:a.diag,totalBase:a.tot}}
    function validReference(x){return !!x&&typeof x==='object'&&Number.isSafeInteger(x.version)&&x.version>=1&&validDate(x.date)&&validDate(x.issued)&&Number.isSafeInteger(x.q)&&x.q>=1&&Number.isFinite(x.rem)&&x.rem>=0&&x.rem<=100&&['amount','unitPrice','diagAmount','totalBase'].every(function(k){return Number.isFinite(x[k])&&x[k]>=0})&&Math.abs(x.totalBase-x.unitPrice*x.q-x.diagAmount)<.005&&Math.abs(x.amount-x.totalBase*(1-x.rem/100))<.005}
    function ensureOfferReference(c){var changed=false,legacy=!c.quoteVersion;if(!c.quoteDate){c.quoteDate=c.prop||c.sign||td();changed=true}if(!c.quoteVersion){c.quoteVersion=1;changed=true}if(!c.accepted&&['signe','encours','termine'].indexOf(c.st)>=0&&crmAmount(c).valid){c.accepted=offerSnapshot(c,c.sign||td());if(legacy)c.accepted.reconstructed=true;changed=true}if(changed)save()}


    function updateCommercialErrors(c){renderCommercial()}

    function crmDue(){var t=td();return crmList().filter(function(c){return c.relance&&c.relance<=t&&(c.st==='premier'||c.st==='proposition')})}
    function crmPre(c){return (c.contact||'').trim().split(/\s+/)[0]||''}
    function crmCible(o){return {dir:'le dirigeant',dirl:'le dirigeant',dirc:'les dirigeants',man:'les managers',emp:'les équipes',cad:'le comité de direction',spr:'votre équipe',diag:'votre entreprise',pon:'vos équipes',suv:'les participants',suvd:'le dirigeant',ent:'vos collaborateurs'}[o.id]||'vos équipes'}
    function crmMailProp(c){
      var a=crmAmount(c),o=a.o,pre=crmPre(c),L=[];
      L.push('Objet : Proposition d\'accompagnement, '+(c.org||'[entreprise]'));
      L.push('');L.push('Bonjour'+(pre?' '+pre:'')+',');L.push('');
      L.push('Suite à notre échange, voici ma proposition pour '+crmCible(o)+' : '+o.t+', '+o.f+', pour '+(a.valid?eur(a.net):'montant à corriger')+' HT'+(a.q>1?' ('+a.q+' × '+o.u+')':'')+'. Prestation en franchise de TVA (article 293 B du CGI).');
      if(['dir','dirl','man','emp','dirc'].indexOf(o.id)>=0&&!c.opt)L.push('Je propose de commencer par un diagnostic initial de 0,5 jour ('+eur(gr().diag)+' HT), déduit de la suite si vous poursuivez, pour fixer ensemble les indicateurs de réussite.');
      var pv=c.preuve&&PRF(c.preuve);if(pv&&proofReady(pv).ready){L.push('');L.push('Un exemple récent : '+prText(pv))}
      L.push('');L.push('Rien de nominatif ne vous sera transmis : seulement des constats de groupe anonymisés. Cet accompagnement est une démarche de prévention, ni un acte médical ni un diagnostic.');
      L.push('');L.push('Je suis disponible pour un rendez-vous de 30 minutes cette semaine.');
      L.push('');L.push('Bien cordialement,');L.push('Darius KUDU, Mental Win');
      return L.join('\n');
    }
    function crmMailRelance(c){
      var pre=crmPre(c);
      return ['Objet : Suite à ma proposition, '+(c.org||'[entreprise]'),'','Bonjour'+(pre?' '+pre:'')+',','','Je reviens vers vous au sujet de ma proposition'+(c.prop?' du '+fd(c.prop):'')+'. Souhaitez-vous que nous en parlions 20 minutes cette semaine, ou que j\'ajuste quelque chose (format, calendrier, effectif) ?','','Bien cordialement,','Darius KUDU, Mental Win'].join('\n');
    }
    function crmMailConv(c){
      var o=crmOffer(c),ind=['dir','dirl','suvd'].indexOf(o.id)>=0;
      if(ind)return ['Objet : Parcours dirigeant, séance 1 le [date]','','Bonjour'+(crmPre(c)?' '+crmPre(c):'')+',','','Notre première séance a lieu le [date] à [heure], [lieu], pour 1 h 30. Tout ce qui s\'y dit reste entre nous.','','Avant la séance : 5 minutes pour répondre au questionnaire [lien]. Apportez : rien.','','Darius KUDU, Mental Win'].join('\n');
      return ['Objet : '+(o.id==='man'?'Parcours managers, journée 1 le [date]':'Parcours bien-être au travail, atelier 1 le [date]'),'','Bonjour,','','Vous êtes invité(e) à un parcours sur la santé mentale et le bien-être au travail. La participation est volontaire et rien de ce qui est dit n\'est transmis à l\'entreprise : l\'entreprise ne reçoit qu\'un bilan de groupe anonymisé.','','Avant la première séance : 5 à 10 minutes pour répondre, sans nom, au questionnaire [lien].','Lieu : [salle]. Horaire : [heure]. Apportez : rien.','','Darius KUDU, Mental Win'].join('\n');
    }
    var CHECK_J=[['Devis et conditions signés, acompte reçu','J-15'],['Liste des participants (groupes de 8 à 12) reçue','J-15'],['Salle réservée : lumière naturelle, chaises mobiles, tables en îlots, hors du bureau des managers','J-15'],['Lettre d\'information et de consentement envoyée aux participants','J-10'],['Questionnaires de départ envoyés','J-7'],['Matériel imprimé : fiches, feuilles A3, gommettes, cartes','J-3'],['Rappel à la direction : les managers n\'assistent pas aux ateliers de leurs équipes','J-3'],['Fiche de présence et fiche de bilan de séance prêtes','Jour J']];
    function messageModel(c,k){var txt=k==='prop'?crmMailProp(c):k==='rel'?crmMailRelance(c):crmMailConv(c),fields=c.messageFields||{};return txt.replace(/\[(date|heure|lieu|salle|lien)\]/g,function(all,key){var v=fields[{date:'date',heure:'time',lieu:'place',salle:'place',lien:'link'}[key]];return v?(key==='date'?fd(v):v):all})}
    function messageText(c,k){return c.messages&&typeof c.messages[k]==='string'?c.messages[k]:messageModel(c,k)}
    function messageIssues(c,k){var txt=messageText(c,k),issues=[];if(!txt.trim())issues.push('Le message est vide.');var marks=txt.match(/\[[^\]\n]+\]/g)||[];if(marks.length)issues.push('À compléter : '+marks.filter(function(x,i,a){return a.indexOf(x)===i}).join(', ')+'.');if(k==='prop'&&!crmAmount(c).valid)issues.push(c.off===''?'Choisis une offre avant de copier la proposition.':'Corrige la quantité ou la remise avant de copier la proposition.');return issues}
    function messageStatus(c,k){var issues=messageIssues(c,k);return issues.length?issues.join(' '):'Prêt à copier après relecture. Aucun envoi automatique.'}
    function updateMessageState(c,k){renderCommercial()}




    function linkedMissions(c){var ids=(Array.isArray(c.runIds)?c.runIds:[]).concat(c.runId?[c.runId]:[]);return ids.filter(function(id,i){return ids.indexOf(id)===i}).map(R).filter(Boolean)}

    var conversionDraft=null;
    function conversionRows(c){var q=crmAmount(c).q;return conversionDraft.mode==='separate'?Math.min(60,q):1}




    function applyCrmPane(focus){renderCommercial();if(focus){var el=ov.querySelector('[data-crm-panel="'+crmPane+'"] h3');if(el)el.focus()}}


    function devisMissing(){
      var p=D.pro||{},c=CR(cid)||{},missing=[];
      [['nom','Nom et prénom'],['adresse','Adresse'],['siret','SIRET'],['mail','E-mail'],['tel','Téléphone']].forEach(function(f){if(!String(p[f[0]]||'').trim())missing.push(f[1])});
      if(!String(c.org||'').trim())missing.push('Entreprise cliente');return missing;
    }

    function crmUpdateOut(){renderCommercial()}
    function crmClick(a,d,t){
      if(a==='crmversion'){var c=CR(cid);ensureOfferReference(c);c.offerEditing=true;c.quoteVersion=(+c.quoteVersion||1)+1;c.quoteDate=td();save();render();return true}
      if(a==='crmaccept'){var c=CR(cid);if(!crmGuard(c))return true;if(!confirm('Enregistrer cette version comme référence acceptée ? Les échéances déjà préparées restent inchangées.'))return true;c.offerHistory=c.offerHistory||[];if(c.accepted)c.offerHistory.push(c.accepted);c.accepted=offerSnapshot(c,td());c.offerEditing=false;if(['premier','proposition','perdu'].indexOf(c.st)>=0)c.st='signe';if(!c.sign)c.sign=td();save();render();return true}
      if(a==='messagereset'){var c=CR(cid);if(c.messages&&c.messages[d.k]!==undefined&&!confirm('Remplacer ce brouillon par le modèle actualisé ?'))return true;if(c.messages)delete c.messages[d.k];save();crmUpdateOut();return true}
      if(a==='facdates'){var c=CR(cid),f=(c.fact||[]).find(function(x){return x.k===+d.k});if(!f)return true;dateEdit=+d.k;var key=cid+':'+d.k;if(!dateDrafts[key])dateDrafts[key]={date:f.date,due:f.due};render();return true}
      if(a==='facdatecancel'){delete dateDrafts[cid+':'+dateEdit];dateEdit=null;render();return true}
      if(a==='facdatesave'){var c=CR(cid),f=(c.fact||[]).find(function(x){return x.k===+d.k}),draft=dateDrafts[cid+':'+d.k];if(!f||!draft)return true;if(!validDate(draft.date)||!validDate(draft.due)||draft.due<draft.date){commercialDateError='Renseigne des dates valides ; l’échéance ne peut pas précéder la préparation.';renderCommercial();return true}f.date=draft.date;f.due=draft.due;delete dateDrafts[cid+':'+d.k];dateEdit=null;save();render();return true}

      if(a==='crmnew'){paymentEdit=null;crmPane='info';var c={id:uid(),org:'',contact:'',off:'',q:1,rem:0,opt:0,st:'premier',rdv:td(),relance:'',prop:'',sign:'',notes:'',created:new Date().toISOString()};crmList().push(c);save();cid=c.id;view='crmone';render();return true}
      if(a==='crmopen'){paymentEdit=null;dateEdit=null;crmPane='info';cid=d.r;ensureOfferReference(CR(cid));view='crmone';render();return true}
      if(a==='crmpro'){proBack='crm';view='crmpro';render();return true}
      if(a==='crmpro-devis'){proBack='devis';view='crmpro';render();return true}
      if(a==='crmdevis'||a==='crmquote'){if(!crmGuard(CR(cid)))return true;view='devis';render();return true}
      if(a==='facnew'){var c3=CR(cid);if(!c3||!crmGuard(c3))return true;c3.fact=c3.fact||[];var k3=+d.k;if(!Number.isInteger(k3)||k3<0||k3>2)return true;if(c3.fact.some(function(x){return x.k===k3}))return true;var dt=td();c3.fact.push({k:k3,n:'',date:dt,due:facAdd(dt,30),amt:facTr(c3)[k3],paid:'',offer:offerSnapshot(c3)});save();fk=k3;view='facture';render();return true}
      if(a==='prfromrun'){var rr=R(rid);if(!rr)return true;var x1={id:uid(),prog:P(rr.parc).t,secteur:'',n:'',mesure:'',avant:'',apres:'',delai:'',verb:'',nomok:0,vok:0,org:''};prList().push(x1);save();pid=x1.id;view='preuve';render();return true}
      if(a==='journal'){journalCsv();return true}
      if(a==='prnew'){var x0={id:uid(),prog:'',secteur:'',n:'',mesure:'',avant:'',apres:'',delai:'',verb:'',nomok:0,vok:0,org:''};prList().push(x0);save();pid=x0.id;view='preuve';render();return true}
      if(a==='propen'){pid=d.r;view='preuve';render();return true}
      if(a==='prdel'){if(confirm('Supprimer cette preuve ?')){D.preuves=prList().filter(function(x){return x.id!==pid});save();view='preuves';render()}return true}
      if(a==='facdel'){var c5=CR(cid);if(c5&&confirm('Retirer ce brouillon d\'échéance ? (la facture émise dans ton logiciel n\'est pas touchée)')){c5.fact=(c5.fact||[]).filter(function(x){return x.k!==+d.k});delete paymentDrafts[cid+':'+d.k];delete dateDrafts[cid+':'+d.k];if(paymentEdit===+d.k)paymentEdit=null;if(dateEdit===+d.k)dateEdit=null;save();render()}return true}
      if(a==='facview'){fk=+d.k;view='facture';render();return true}
      if(a==='facpaid'){paymentEdit=+d.k;var pc=CR(cid),pf=pc&&(pc.fact||[]).find(function(f){return f.k===paymentEdit});if(!pf)return true;var key=cid+':'+paymentEdit;if(paymentDrafts[key]===undefined)paymentDrafts[key]=pf.paid||td();render();var pe=document.getElementById('en-paid-date');if(pe)pe.focus();return true}
      if(a==='faccancel'){delete paymentDrafts[cid+':'+paymentEdit];paymentEdit=null;render();return true}
      if(a==='facsave'||a==='facunpay'){var c4=CR(cid),f4=c4&&(c4.fact||[]).find(function(x){return x.k===+d.k});if(!f4)return true;if(a==='facunpay'){if(!confirm('Annuler le marquage de paiement ? L’échéance, son montant et son numéro seront conservés.'))return;f4.paid=''}else{var dt=document.getElementById('en-paid-date');if(!dt||!dt.reportValidity())return;f4.paid=dt.value}delete paymentDrafts[cid+':'+d.k];paymentEdit=null;save();render();return true}
      if(a==='crmdel'){if(confirm('Supprimer ce prospect ?')){D.crm=crmList().filter(function(x){return x.id!==cid});save();view='crm';render()}return true}
      if(a==='crmcopy'||a==='crmcopy-model'){if(d.k==='pr'&&!proofReady(PRF(pid)||{}).ready){updateProof();return true}var c=CR(cid);if(d.k==='prop'&&c&&!crmGuard(c))return true;if(c&&a==='crmcopy'&&d.k!=='pr'&&messageIssues(c,d.k).length){updateMessageState(c,d.k);return true}var el=document.getElementById('en-crm-'+d.k),txt=c&&a==='crmcopy-model'?messageModel(c,d.k):el?el.value:'';try{navigator.clipboard.writeText(txt).then(function(){t.textContent='Copié'},function(){prompt('Copie ce texte :',txt)})}catch(x){prompt('Copie ce texte :',txt)}return true}

      if(a==='crmrun'){var c2=CR(cid);if(!c2)return true;var linked=linkedMissions(c2);if(linked.length){if(linked.length===1){rid=linked[0].id;view='run'}else view='crmmissions';render();return true}if(!CRM_PARC[c2.off]||!crmGuard(c2))return true;var q=crmAmount(c2).q,o=crmOffer(c2);conversionDraft={mode:q<=60?'separate':'common',groups:Array.from({length:Math.min(q,60)},function(_,i){return {group:'Groupe '+(i+1),n:o.pers&&o.pers[1]===1?1:'',date:td()}})};view='conversion';render();return true}
      if(a==='convertconfirm'){var c2=CR(cid);if(!c2||!crmGuard(c2))return true;if(linkedMissions(c2).length){view='crmmissions';render();return true}var count=conversionRows(c2),fields=Array.from(ov.querySelectorAll('[data-convert]'));if(conversionDraft.mode==='separate'&&crmAmount(c2).q>60){commercialConversionError='Choisis une mission commune ou répartis l’offre pour créer au plus 60 missions à la fois.';renderCommercial();return true}if(!fields.every(function(f){return f.reportValidity()}))return true;var groups=conversionDraft.groups.slice(0,count);if(groups.some(function(g){return !String(g.group||'').trim()||!validCount(g.n)||+g.n<1||+g.n>60||!validDate(g.date)})){commercialConversionError='Renseigne un repère, un effectif entier de 1 à 60 et une date pour chaque mission.';renderCommercial();return true}var ids=[];groups.forEach(function(g){var r={id:uid(),org:c2.org,group:g.group.trim(),parc:CRM_PARC[c2.off],date:g.date,n:+g.n,created:new Date().toISOString(),st:{},crmId:c2.id};D.runs.push(r);ids.push(r.id)});c2.runIds=ids;c2.runId=ids[0];c2.st='encours';save();conversionDraft=null;if(ids.length===1){rid=ids[0];view='run'}else view='crmmissions';render();return true}

      return false;
    }



    /* ---------- facturation depuis le devis ---------- */
    var FAC_LAB=['Acompte de 30 % à la commande','40 % à mi-parcours','Solde de 30 % à la dernière séance'];
    function facTr(c){if(!crmAmount(c).valid)return null;var n=Math.round(crmAmount(c).net),a=Math.round(n*.3),b=Math.round(n*.4);return [a,b,n-a-b]}
    function facAdd(d,j){var x=new Date(d+'T12:00:00');x.setDate(x.getDate()+j);return x.getFullYear()+'-'+('0'+(x.getMonth()+1)).slice(-2)+'-'+('0'+x.getDate()).slice(-2)}
    function facAll(){var L=[];crmList().forEach(function(c){(c.fact||[]).forEach(function(f){L.push({c:c,f:f})})});return L}
    function facLate(){var t=td();return facAll().filter(function(x){return !x.f.paid&&x.f.due<t})}
    var paymentEdit=null,paymentDrafts={},dateEdit=null,dateDrafts={};





    /* ---------- bibliothèque de preuves ---------- */
    var PR_F=[['prog','Programme'],['secteur','Secteur et taille (ex. PME de services, 80 salariés)'],['n','Nombre de répondants'],['mesure','Mesure utilisée (ex. thermomètre 0-10, WHO-5)'],['avant','Moyenne avant'],['apres','Moyenne après'],['delai','Délai entre les deux mesures (ex. 3 mois)'],['verb','Verbatim anonyme (facultatif)']];
    function prList(){D.preuves=D.preuves||[];return D.preuves}
    function PRF(id){return prList().filter(function(x){return x.id===id})[0]}
    function proofFormat(x){return x.format||((filled(x.avant)||filled(x.apres)||filled(x.mesure))?'quant':'qual')}
    function proofReady(x){var missing=[],has=Object.keys(x).some(function(k){return ['id','created','nomok','vok','format'].indexOf(k)<0&&filled(x[k])});if(!String(x.prog||'').trim())missing.push('programme');if(!String(x.secteur||'').trim())missing.push('secteur et taille');if(!validCount(x.n)||+x.n<6)missing.push('au moins 6 répondants confirmés');if(proofFormat(x)==='quant'){['mesure','avant','apres','delai'].forEach(function(k){if(!filled(x[k])||(['avant','apres'].indexOf(k)>=0&&!Number.isFinite(+x[k])))missing.push({mesure:'mesure utilisée',avant:'moyenne avant',apres:'moyenne après',delai:'délai entre mesures'}[k])})}else if(!String(x.constat||'').trim()&&!(String(x.verb||'').trim()&&x.vok))missing.push('observation collective ou verbatim autorisé');return {ready:!missing.length,missing:missing,label:!has?'Brouillon':missing.length?'À compléter':'Prête'}}
    function prText(x){
      var state=proofReady(x);if(!state.ready)return state.label+' — à renseigner : '+state.missing.join(', ')+'.';
      var who=x.nomok&&x.org?'de '+x.org:'d’une entreprise ('+x.secteur+')',L=['Accompagnement « '+x.prog+' » auprès '+who+' ('+x.n+' répondants).'];
      if(proofFormat(x)==='quant')L.push('Mesure '+x.mesure+' : '+x.avant+' avant, '+x.apres+' après '+x.delai+'.');else if(x.constat)L.push('Observation collective : '+x.constat);
      if(x.verb&&x.vok)L.push('Retour d’un participant : « '+x.verb+' ».');
      L.push('Observation sur un seul groupe, sans groupe de comparaison : elle ne prouve pas que l’accompagnement est la cause d’une variation.');return L.join(' ');
    }
    function updateProof(){renderCommercial()}


    function journalCsv(){
      var o=['Date;Origine;Référence;Client;Montant HT;Statut;Payée le'],Q=function(x){return '"'+String(x==null?'':x).replace(/"/g,'""')+'"'},rows=[];
      facAll().forEach(function(x){rows.push([x.f.date,'Entreprise',x.f.n||'brouillon',x.c.org||'',x.f.amt,x.f.paid?'payée':'à payer',x.f.paid||''])});
      rows.sort(function(a,b){return a[0]<b[0]?-1:1});
      rows.forEach(function(r){o.push([fd(r[0]),r[1],r[2],Q(r[3]),r[4],r[5],fd(r[6])].join(';'))});
      var b=new Blob(['\ufeff'+o.join('\n')],{type:'text/csv;charset=utf-8'});window.adnSave(b,'journal-recettes-'+td()+'.csv');
    }
    function crmBadge(){try{var n=crmDue().length+facLate().length;return n?' ('+n+' à traiter)':''}catch(x){return ''}}
    function fichesFor(uid){return FICHES.filter(function(f){return f.u.indexOf(uid)>=0})}

    PARC.forEach(function(p){p.units.forEach(function(u){u.dur=u.steps.reduce(function(a,x){return a+x.min},0)})});
    // Typed commercial views own all their fields; this adapter only supplies business snapshots.
    var commercialDateError='',commercialConversionError='';

    function commercialProof(x){return Object.assign({data:x,format:proofFormat(x),text:prText(x)},proofReady(x))}
    function renderCommercial(){
      var host=ov&&ov.querySelector('#en-react-commercial');if(!host)return;
      var c=CR(cid)||{id:'',off:'man',st:'premier'},a=crmAmount(c),g=gr(),t=tar(),f=(c.fact||[]).find(function(f){return f.k===fk}),payment=(c.fact||[]).find(function(f){return f.k===paymentEdit});
      window.ADNReact.commercial(host,{state:{view:view,today:td(),saveState:saveState,pane:crmPane,client:c,amount:a,offers:grOffers(g),statuses:CRM_ST,checklist:CHECK_J,pro:D.pro||{},
        clients:crmList().slice().sort(function(a,b){return a.created<b.created?1:-1}).map(function(c){return {data:c,amount:crmAmount(c)}}),due:crmDue().map(function(c){return c.org||'Sans nom'}),unpaid:facAll().filter(function(x){return !x.f.paid}).reduce(function(n,x){return n+x.f.amt},0),late:facLate().map(function(x){return (x.c.org||'Sans nom')+' '+(x.f.n||'')}),
        linked:linkedMissions(c).map(function(r){return Object.assign({},r,{title:P(r.parc).t})}),canCreate:!!CRM_PARC[c.off],proofs:prList().map(commercialProof),proof:commercialProof(PRF(pid)||{id:''}),proofFields:PR_F,
        messages:[['prop','Mail de proposition — brouillon modifiable'],['rel','Mail de relance — brouillon modifiable'],['conv','Mail de convocation — brouillon modifiable']].map(function(m){return {key:m[0],label:m[1],text:messageText(c,m[0]),status:messageStatus(c,m[0]),valid:!messageIssues(c,m[0]).length}}),
        installments:facTr(c),installmentLabels:FAC_LAB,paymentEdit:paymentEdit,paymentDate:paymentDrafts[cid+':'+paymentEdit]===undefined?(payment&&payment.paid||td()):paymentDrafts[cid+':'+paymentEdit],dateEdit:dateEdit,dateDraft:dateDrafts[cid+':'+dateEdit]||{date:'',due:''},dateError:commercialDateError,conversionError:commercialConversionError,
        conversion:conversionDraft||{mode:'common',groups:[]},conversionCount:conversionDraft?conversionRows(c):0,missing:devisMissing(),clauses:CLAUSES,invoice:f||null,grid:g,tariff:t,programmes:PARC,estimate:devis(t,+t.n||1),comparisons:[4,6,8,10,12,15,20].map(function(n){return {n:n,net:devis(t,n).tot*(1-(+t.pil||0)/100)}}),onUpdate:updateCommercial
      }});
    }
    function updateCommercial(section,key,value,index){
      var c=CR(cid),number=function(v){return v===''?'':+v};
      if(section==='convert-mode'){conversionDraft.mode=value;while(conversionDraft.groups.length<conversionRows(c))conversionDraft.groups.push({group:'Groupe '+(conversionDraft.groups.length+1),n:'',date:td()});commercialConversionError='';renderCommercial();return}
      if(section==='convert'){conversionDraft.groups[index][key]=value;commercialConversionError='';renderCommercial();return}
      if(section==='payment'){paymentDrafts[cid+':'+paymentEdit]=value;renderCommercial();return}
      if(section==='facdate'){dateDrafts[cid+':'+dateEdit][key]=value;commercialDateError='';renderCommercial();return}
      if(section==='pro'){D.pro=D.pro||{};D.pro[key]=value}
      else if(section==='gr'||section==='gro'){gr()[key]=section==='gro'?(value?1:0):key==='off'?value:number(value)}
      else if(section==='tar'){tar()[key]=key==='parc'?value:number(value)}
      else if(section==='pr'){var proof=PRF(pid);if(!proof)return;proof[key]=typeof value==='boolean'?(value?1:0):value}
      else if(!c)return;
      else if(section==='fn'){var invoice=(c.fact||[]).find(function(f){return f.k===+key});if(invoice)invoice.n=value}
      else if(section==='message'){c.messages=c.messages||{};c.messages[key]=value}
      else if(section==='message-field'){c.messageFields=c.messageFields||{};c.messageFields[key]=value}
      else if(section==='crm'){
        if(['off','q','rem','opt'].indexOf(key)>=0){ensureOfferReference(c);if(c.accepted&&!c.offerEditing)return}
        c[key]=typeof value==='boolean'?(value?1:0):key==='q'||key==='rem'?number(value):value;
        if(key==='st'&&c.st==='proposition'&&!c.prop)c.prop=td();
        if(key==='st'&&['signe','encours','termine'].indexOf(c.st)>=0)ensureOfferReference(c);
      }
      queueSave();
    }

    /* ---------- état ---------- */
    var aiNotes=false,aiStatus='';
    var SLAVE=/[?&]proj=1/.test(location.search),aiTr='',aiNames='',aiOk=false,aiPrev='',ov=null,fid=null,view='home',rid=null,uidx=0,tick=0,exitOpen=false;
    function P(id){return PARC.filter(function(p){return p.id===id})[0]}
    function R(id){return D.runs.filter(function(r){return r.id===id})[0]}
    function Us(r){return P(r.parc).units}
    function U(r,i){return Us(r)[i]}
    function ST(r,uid){r.st=r.st||{};if(!r.st[uid])r.st[uid]={status:'todo',steps:[],notes:{},bilan:{themes:[]}};return r.st[uid]}
    /* ---------- style ---------- */
    var enterpriseLastHash='',enterpriseRestoring=false;
    var routeNames={home:'accompagnements',new:'nouveau',crm:'commercial',resources:'ressources',backups:'sauvegarde',tarif:'tarifs'};
    var routeViews=['home','new','crm','resources','backups','tarif','preuves','preuve','run','editrun','planning','followup','avant','live','apres','resto','m3','fiche','quest','crmone','crmpro','devis','facture','conversion','crmmissions','proj'];
    function enterpriseHash(){
      var params=new URLSearchParams();
      if(rid)params.set('mission',rid);
      if(cid)params.set('prospect',cid);
      if(fid&&view==='fiche')params.set('fiche',fid);
      if(pid&&view==='preuve')params.set('preuve',pid);
      if(uidx)params.set('seance',String(uidx));
      if(view==='planning')params.set('plan',String(planIndex));
      if(view==='facture')params.set('facture',String(fk));
      var query=params.toString();
      return '#/entreprise/'+(routeNames[view]||view)+(query?'?'+query:'');
    }
    function syncEnterpriseRoute(){
      if(SLAVE)return;
      var next=enterpriseHash();
      if(location.hash!==next)history[enterpriseRestoring?'replaceState':'pushState'](null,'',next);
      enterpriseLastHash=next;
      document.title='ADN Win · '+(ov.querySelector('.en-space b')?.textContent||'Animation en entreprise');
    }
    function restoreEnterpriseRoute(){
      if(!/^#\/entreprise(?:\/|$)/.test(location.hash))return false;
      if(ov&&location.hash===enterpriseLastHash)return true;
      if(ov&&!leaveDraft()){history.replaceState(null,'',enterpriseLastHash);return true;}
      var raw=location.hash.slice('#/entreprise'.length).replace(/^\//,''),parts=raw.split('?'),name=parts[0]||'accompagnements',params=new URLSearchParams(parts[1]||'');
      var next=Object.keys(routeNames).find(function(k){return routeNames[k]===name})||name;
      if(routeViews.indexOf(next)<0)next='home';
      rid=params.get('mission')||null;cid=params.get('prospect')||null;fid=params.get('fiche')||null;pid=params.get('preuve')||null;
      var mission=R(rid),index=Number(params.get('seance')||0);
      uidx=mission&&Number.isInteger(index)&&index>=0&&index<Us(mission).length?index:0;
      index=Number(params.get('plan')||0);planIndex=mission&&Number.isInteger(index)&&index>=0&&index<Us(mission).length?index:0;
      fk=Number(params.get('facture')||0);
      if(next==='planning'&&mission)planDraft=Object.assign({},mission.planning&&mission.planning[U(mission,planIndex).id]||{});
      if(next==='editrun'&&mission)editDraft={org:mission.org,group:mission.group,date:mission.date,n:mission.n};
      if(next==='fiche'||next==='quest')docBack='resources';
      if((next==='live'||next==='proj')&&mission&&ST(mission,U(mission,uidx).id).status!=='live')next=ST(mission,U(mission,uidx).id).status==='done'?'apres':'avant';
      if(next==='fiche'&&!FICHES.some(function(f){return f.id===fid}))next='resources';
      if(next==='preuve'&&!PRF(pid))next='preuves';
      if(next==='conversion'&&!conversionDraft)next='crmone';
      if(next==='facture'&&!(CR(cid)?.fact||[]).some(function(f){return f.k===fk}))next='crmone';
      enterpriseRestoring=true;
      try{openEnt(next,rid)}finally{enterpriseRestoring=false}
      return true;
    }
    function openEnt(v,id){
      css();
      if(!ov){ov=document.createElement('div');ov.id='ent';ov.setAttribute('role','region');ov.setAttribute('aria-label','Animation entreprise');ov.tabIndex=-1;document.body.appendChild(ov);ov.addEventListener('click',onClick);ov.addEventListener('input',onInput);ov.addEventListener('change',onInput)}
      document.documentElement.dataset.workspace='entreprise';
      document.body.classList.add('enterprise-space');view=v||'home';if(id!==undefined)rid=id;prevFocus=document.activeElement;render();try{ov.focus()}catch(e){}
    }
    var prevFocus=null,liveOpened=[];
    function closeEnt(){if(!leaveDraft())return false;aiTr='';aiNames='';aiOk=false;aiPrev='';aiNotes=false;aiStatus='';if(ov){window.ADNReact.release(ov);ov.remove();ov=null;try{if(prevFocus&&prevFocus.focus)prevFocus.focus()}catch(e){}}document.body.classList.remove('enterprise-space');document.title='ADN Win';clearInterval(tick);tick=0;publishResume();return true}
    function leaveEnterprise(){if(closeEnt())location.hash='#/accueil'}



    function renderShell(waiting){
      if(!ov)return;var host=ov.querySelector('#en-react-shell');if(!host){host=document.createElement('div');host.id='en-react-shell';host.style.display='contents';ov.appendChild(host)}
      var r=R(rid),u=r&&U(r,uidx),c=CR(cid),f=FICHES.find(function(f){return f.id===fid}),m=r&&mesOf(r)[m3Ph];
      var labels={home:['Accompagnements'],resources:['Ressources pour animer','home'],backups:['Sauvegarde Entreprise','home'],new:['Nouvel accompagnement','home'],run:[r&&r.org||'Entreprise','home'],editrun:['Modifier la mission','run'],planning:['Planifier : '+(r&&U(r,planIndex).t),'run'],followup:['Suivi à trois mois','run'],avant:[u&&u.t,'run'],live:[u&&u.t],apres:['Bilan : '+(u&&u.t),'run'],resto:['Document de restitution','run'],m3:['Mesures anonymes : '+(r&&r.org||'entreprise'),'run'],fiche:[f&&f.t,docBack],quest:['Questionnaire : style face au conflit',docBack],tarif:['Tarifs','home'],crm:['Suivi commercial','home'],crmone:[c&&c.org||'Prospect','crm'],crmpro:['Mes coordonnées pour le devis',proBack],devis:['Devis','crmone'],facture:['Brouillon de facture','crmone'],conversion:['Confirmer les missions','crmone'],crmmissions:['Missions : '+(c&&c.org||'Entreprise'),'crmone'],preuves:['Bibliothèque de preuves','crm'],preuve:['Preuve','preuves']},label=labels[view]||['Projection'];
      window.ADNReact.enterpriseShell(host,{view:view,hasMissions:D.runs.length>0,commercialBadge:crmBadge(),mission:r&&r.org,title:label[0],back:label[1],exitOpen:exitOpen,incidents:EXIT,saveFailed:saveFailed,message:view==='m3'?m3Msg:'',unitIndex:uidx,resume:!!u&&ST(r,u.id).status==='live',measures:!!r&&M3OK.indexOf(r.parc)>-1,large:view==='m3'&&m3Big&&!!m&&!m.closed&&m.exp>Date.now(),waiting:!!waiting});
    }
    function restoreEnterpriseDraft(file){file.text().then(function(text){try{var draft=readDraft(text);if(!confirm('Restaurer ce brouillon ? Il remplace les données entreprise de cet appareil. Télécharge d’abord le brouillon actuel si nécessaire.'))return;D=draft;save();rid=null;view='home';render()}catch(err){alert('Brouillon non restauré : '+err.message)}},function(){alert('Brouillon non restauré : lecture impossible.')})}
    var resourceFilters={query:'',programme:'',scroll:0};
    function renderResources(){
      if(view==='resources'||view==='backups')window.ADNReact.resources(ov.querySelector('#en-react-resources'),{section:view,badge:crmBadge(),onRestore:restoreEnterpriseDraft,filters:resourceFilters,remember:function(filters){resourceFilters=filters},categories:CATS.concat([['aut','Autres',[]]]).map(function(cat){return {id:cat[0],title:cat[1],programmes:cat[2].map(P).filter(Boolean).map(function(p){return Object.assign({},p,{sheets:FICHES.filter(function(f){return parcOfFiche(f)===p.id})})}),orphans:cat[0]==='aut'?FICHES.filter(function(f){return !parcOfFiche(f)}):[]}})});
      if(view==='fiche'){var sheet=FICHES.find(function(f){return f.id===fid});if(sheet)window.ADNReact.printableSheet(ov.querySelector('#en-react-sheet'),{sheet:sheet})}
      if(view==='quest')window.ADNReact.conflictQuestionnaire(ov.querySelector('#en-react-conflict'),{questions:QS,styles:STY});
    }
    function setAnalysisStatus(text){aiStatus=text;renderAnalysis()}
    function renderAnalysis(){var host=ov&&ov.querySelector('#en-react-analysis'),r=R(rid);if(!host||!r)return;window.ADNReact.enterpriseAnalysis(host,{available:!!aiProv(),transcript:aiTr,names:aiNames,consent:aiOk,preview:aiPrev,result:r.ai||'',status:aiStatus,includeNotes:aiNotes,update:function(key,value){if(key==='transcript')aiTr=value;if(key==='names')aiNames=value;if(key==='consent')aiOk=value;if(key==='notes')aiNotes=value;renderAnalysis()},onFile:function(file){file.text().then(function(text){aiTr=/\.(srt|vtt)$/i.test(file.name)?cleanSub(text):text;aiPrev='';renderAnalysis()},function(){setAnalysisStatus('Lecture du fichier impossible.')})}})}

    /* ---------- rendu ---------- */
    function render(){
      if(!ov)return;if(savePending)save();var focused=ov.contains(document.activeElement)?document.activeElement:null,act=focused&&focused.dataset.act;clearInterval(tick);tick=0;if(['run','avant','live','proj','apres','resto','m3','followup','planning','editrun'].indexOf(view)>=0&&!R(rid))view='home';
      if(['crmone','conversion','crmmissions','devis','facture'].indexOf(view)>=0&&!CR(cid))view='crm';
      if(view==='crmone'||view==='devis')ensureOfferReference(CR(cid));
      if(view==='devis'&&!crmAmount(CR(cid)).valid){crmPane='prop';view='crmone'}
      if(view==='followup'&&!followDraft){var follow=followupInfo(R(rid));followDraft={base:follow.base,date:follow.date}}
      var opened=Array.from(ov.querySelectorAll('details[id][open]')).map(function(e){return e.id});if(ov.querySelector('#en-react-live'))liveOpened=opened;
      window.ADNReact.release(ov);ov.replaceChildren();var shell=document.createElement('div');shell.id='en-react-shell';shell.style.display='contents';ov.appendChild(shell);renderShell();
      ov.classList.toggle('en-is-live',view==='live');if(view==='new')window.ADNReact.newMission(ov.querySelector('#en-react-new'),{programmes:PARC,categories:CATS},Object.assign({parc:prePar},newDraft),td(),function(d){newDraft=d});if(view==='home')window.ADNReact.missions(ov.querySelector('#en-react-missions'),{runs:D.runs,programmes:PARC,categories:CATS,query:missionQuery,filter:missionFilter},function(q,f){missionQuery=q;missionFilter=f});if(view==='planning')window.ADNReact.planning(ov.querySelector('#en-react-planning'),{draft:planDraft||{},remember:function(d){planDraft=d},onSave:function(){var r=R(rid);r.planning=r.planning||{};r.planning[U(r,planIndex).id]=Object.assign({},planDraft);save();view='run';render()}});
      if(view==='run'){var overview=R(rid);if(overview)window.ADNReact.missionOverview(ov.querySelector('#en-react-mission'),{mission:overview,programme:P(overview.parc),today:td(),now:Date.now()});}
      if(view==='editrun')window.ADNReact.editMission(ov.querySelector('#en-react-edit'),{draft:editDraft,remember:function(d){editDraft=d}});
      if(view==='avant'){var mr=R(rid),mu=U(mr,uidx),ms=ST(mr,mu.id);window.ADNReact.preparation(ov.querySelector('#en-react-preparation'),{unit:mu,state:ms,planned:plannedText(mr,mu),sheets:fichesFor(mu.id),remember:function(k,v){ms.prep=ms.prep||{};ms.prep[k]=v;save()}});}
      syncEnterpriseRoute();publishResume();
      opened.forEach(function(id){var e=ov.querySelector('#'+id);if(e)e.open=true});renderResources();renderAnalysis();if(view==='apres')updateResto();if(view==='crmone')updateCommercialErrors(CR(cid));saveLabel();if(view==='m3'){renderMeasures();m3Open();}if(view==='followup')renderFollowup();
      if(!SLAVE){try{localStorage.setItem('adnwin_entproj',JSON.stringify((view==='live'||view==='proj')?{rid:rid,uidx:uidx}:{}))}catch(e){}}
      if(view==='live'||view==='proj'){tick=setInterval(updLive,1000);updLive()}if(focused){var target=act&&ov.querySelector('[data-act="'+act+'"]');if(target&&!target.disabled&&target.checkVisibility())target.focus({preventScroll:true});else ov.focus({preventScroll:true})}
    }
    var CATS=[['deb','Pour démarrer',['sm-diagnostic','sm-cadrage']],['prog','Programmes complets',['sm-dirigeant','sm-manager','sm-employes','sm-sprint']],['conf','Conflits et relations',['manager','interne','accueil']],['pon','Ateliers ponctuels et suivi',['sm-ponctuel','sm-suivi3']]];
    function parcOfFiche(f){
      for(var i=0;i<PARC.length;i++){var ids=PARC[i].units.map(function(u){return u.id});if((f.u||[]).some(function(x){return ids.indexOf(x)>=0}))return PARC[i].id}
      return '';
    }
    var prePar='',newDraft={},editDraft={},docBack='home',projector=null,projectorReady=0,crmPane='info';

    function nextUnit(r){var us=Us(r),live=us.findIndex(function(u){return ST(r,u.id).status==='live'});return live>=0?live:us.findIndex(function(u){return ST(r,u.id).status!=='done'})}
    function prepLabel(pc){return pc.done+' élément'+(pc.done>1?'s':'')+' prêt'+(pc.done>1?'s':'')+' sur '+pc.total}
    function prepCount(u,s){var keys=u.prep.map(function(_,i){return 'p'+i}).concat(u.mat.map(function(_,i){return 'm'+i}));return {done:keys.filter(function(k){return !!(s.prep||{})[k]}).length,total:keys.length}}
    var missionQuery='',missionFilter='all';
    function foldText(v){return String(v||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/\s+/g,' ').trim().toLowerCase()}
    function missionStatus(r){var next=nextUnit(r);return next<0?'finished':ST(r,U(r,next).id).status==='live'?(ST(r,U(r,next).id).pausedAt?'paused':'live'):'todo'}













    function cur(r,u){var s=ST(r,u.id);return Math.min(s.i||0,u.steps.length-1)}
    function resumeClock(s){if(!s.pausedAt)return;var dl=Date.now()-new Date(s.pausedAt).getTime(),ss=s.stepStart||s.start;s.start=new Date(new Date(s.start).getTime()+dl).toISOString();s.stepStart=new Date(new Date(ss).getTime()+dl).toISOString();delete s.pausedAt}
    function stepElapsed(s,i){var end=s.pausedAt?Date.parse(s.pausedAt):Date.now(),start=Date.parse(s.stepStart||s.start);return Math.max(0,+((s.steps||[])[i])||0)+(Number.isFinite(start)?Math.max(0,(end-start)/1000):0)}
    function storeStep(s,i){s.steps=s.steps||[];s.steps[i]=stepElapsed(s,i);s.stepStart=s.pausedAt||new Date().toISOString()}


    function publishResume(){
      if(SLAVE)return;
      var active=[];
      D.runs.filter(function(r){return !!P(r.parc)}).forEach(function(r){Us(r).forEach(function(u,index){var s=(r.st||{})[u.id];if(s&&s.status==='live')active.push({r:r,u:u,s:s,index:index})})});
      active.sort(function(a,b){return Date.parse(b.s.start||0)-Date.parse(a.s.start||0)});
      var x=active.find(function(x){return !(ov&&(view==='live'||view==='proj')&&rid===x.r.id&&uidx===x.index)}),detail=null;
      if(x){var at=Date.now(),end=x.s.pausedAt?Date.parse(x.s.pausedAt):at,start=Date.parse(x.s.start||'');detail={title:x.u.t,company:x.r.org||'Entreprise',paused:!!x.s.pausedAt,elapsed:Number.isFinite(start)&&Number.isFinite(end)?Math.max(0,(end-start)/1000):0,at:at,
        resume:function(){rid=x.r.id;uidx=x.index;openEnt('live',rid)},
        pause:function(){if(x.s.status!=='live'||x.s.pausedAt)return;x.s.pausedAt=new Date().toISOString();save();publishResume()}};
      }
      window.dispatchEvent(new CustomEvent('adn:enterprise-resume',{detail:detail}));
    }
    window.addEventListener('adn:enterprise-resume-request',publishResume);
    function updLive(){
      var r=R(rid);if(!r||(view!=='live'&&view!=='proj'))return;var u=U(r,uidx),s=ST(r,u.id),i=cur(r,u);
      if(view==='proj'){window.ADNReact.projection(ov.querySelector('#en-react-projection'),{unit:u,state:s,index:i,now:Date.now(),slave:SLAVE});return}
      window.ADNReact.live(ov.querySelector('#en-react-live'),{unit:u,state:s,index:i,now:Date.now(),saveState:saveState,failed:saveFailed,opened:liveOpened,incident:exitOpen?EXIT:undefined,projectorState:!projector||projector.closed?'Second écran fermé':Date.now()-projectorReady<6000?'Second écran connecté · synchronisé avec cette étape':'En attente de connexion du second écran',remember:function(field,index,value){s[field]=s[field]||{};s[field][index]=value;queueSave()}});
    }
    /* ---------- bilan ---------- */

    /* ---------- mesures anonymes (début, fin, 3 mois) : lien d'équipe sans nom (envoi.js `ENVX`) ou carte papier saisie ----------
       r.mes = {debut|fin|m3: {id,k,rt,n,exp,at,got:[],closed,items:[{w:[5],c:[4],g:[idx],paper?}]}} : aucune identité, jamais restituée sous 6 réponses. */
    var M3OK=['sm-manager','sm-employes','sm-sprint','sm-suivi3'],m3Msg='',m3Busy=false,m3Ph='debut',m3Big=false;
    var PH=[['debut','Début'],['fin','Fin du parcours'],['m3','3 mois']];
    function phLab(ph){return PH.filter(function(x){return x[0]===ph})[0][1]}
    function mesOf(r){if(r.m3&&!r.mes){r.mes={m3:r.m3};delete r.m3;save()}return r.mes=r.mes||{}}
    function m3Stats(m){
      var it=(m&&m.items)||[],X=window.ENVX&&window.ENVX.m3,n=it.length,o={n:n,paper:it.filter(function(x){return x.paper}).length};if(!n||!X)return o;
      function avg(a){return a.reduce(function(x,y){return x+y},0)/a.length}
      o.who=avg(it.map(function(x){return x.w.reduce(function(a,b){return a+b},0)*4}));
      o.c=X.c.map(function(_,i){return avg(it.map(function(x){return x.c[i]}))});
      var gi=it.filter(function(x){return !x.paper});
      o.g=gi.length?X.g.map(function(_,i){return Math.round(100*gi.filter(function(x){return x.g.indexOf(i)>-1}).length/gi.length)}):null;
      return o;
    }
    function m3Text(r){
      var X=window.ENVX&&window.ENVX.m3,M=mesOf(r);if(!X)return '';
      var st={},any=false;PH.forEach(function(x){var o=m3Stats(M[x[0]]);if(o.n>=6){st[x[0]]=o;any=true}});
      if(!any)return '';
      var ph=PH.filter(function(x){return st[x[0]]}),L=['Mesures de groupe anonymes : '+(r.org||'entreprise')];
      function row(lab,f){return lab+' : '+PH.map(function(x){return st[x[0]]?f(st[x[0]]):'non mesuré'}).join(' → ')}
      L.push('Moments : '+PH.map(function(x){return x[1]+(st[x[0]]?' ('+st[x[0]].n+' réponses)':'')}).join(' → '));
      L.push(row('Bien-être (WHO-5, 0 à 100)',function(o){return o.who.toFixed(0)}));
      X.c.forEach(function(q,i){L.push(row(q+' (0 à 10)',function(o){return o.c[i].toFixed(1)}))});
      var gx=ph.filter(function(x){return x[0]!=='debut'&&st[x[0]].g});
      gx.forEach(function(x){L.push('Gestes '+(x[0]==='fin'?'envisagés à la fin du parcours':'encore tenus à 3 mois')+' : '+X.g.map(function(q,i){return q+' '+st[x[0]].g[i]+' %'}).join(' · '))});
      L.push('');L.push('Moyennes de groupe d\'un moment à l\'autre, sans lien de cause à effet avec le parcours ; aucune donnée individuelle ; un moment de moins de 6 réponses n\'est pas restitué.');return L.join('\n');
    }
    function m3Url(m){var X=window.ENVX;return location.origin+'/repondre/#/r/'+X.b64u(new TextEncoder().encode(JSON.stringify({i:m.id,k:m.k,a:'m3',f:m3Ph,g:1})))}
    function m3Qr(url){try{var q=qrcode(0,'L');q.addData(url);q.make();var n=q.getModuleCount(),d='';for(var y=0;y<n;y++)for(var x=0;x<n;x++)if(q.isDark(y,x))d+='M'+(x+4)+' '+(y+4)+'h1v1h-1z';return {size:n+8,path:d}}catch(e){return null}}

    function renderMeasures(){var r=R(rid),M=mesOf(r),m=M[m3Ph],o=m3Stats(m),X=window.ENVX&&window.ENVX.m3,url=m?m3Url(m):'';window.ADNReact.measures(ov.querySelector('#en-react-measures'),{phase:m3Ph,phaseLabel:phLab(m3Ph),phases:PH.map(function(x){return {id:x[0],title:x[1],count:M[x[0]]?M[x[0]].items.length:0}}),planned:filled(r.n)?+r.n:null,count:o.n,paper:o.paper||0,invited:m&&m.n,live:!!(m&&!m.closed&&m.exp>Date.now()),exists:!!m,expires:m&&m.exp?fd(new Date(m.exp).toISOString().slice(0,10)):'',url:url,large:m3Big,qr:m3Big?m3Qr(url):null,comparison:m3Text(r),who:X?X.w:[],cursors:X?X.c:[],lastPaper:!!(m&&m.items.length&&m.items[m.items.length-1].paper)})}
    function m3Poll(r,ph){
      var m=mesOf(r)[ph];if(!m||m3Busy||!window.ENVX||m.closed||m.exp<Date.now()||navigator.onLine===false||!m.rt)return Promise.resolve(0);
      m3Busy=true;var X=window.ENVX,n=0;
      return X.fetch('GET',m.id,{tok:m.rt}).then(function(res){
        if(res.status===404){m.closed=true;return}
        if(!res.ok)return;
        return res.json().then(function(o){
          var ch=Promise.resolve();m.got=m.got||[];m.items=m.items||[];
          ((o&&o.items)||[]).forEach(function(it){ch=ch.then(function(){
            if(m.got.indexOf(it.x)>-1)return X.fetch('DELETE',m.id,{tok:m.rt,q:'?x='+it.x}).catch(function(){});
            return X.dec(m.k,it).then(function(d){
              var ok=d&&d.a==='m3'&&Array.isArray(d.w)&&d.w.length===5&&Array.isArray(d.c)&&d.c.length===4&&d.w.every(function(v){return v>=0&&v<=5})&&d.c.every(function(v){return v>=0&&v<=10});
              if(ok){m.items.push({w:d.w.map(Number),c:d.c.map(Number),g:(Array.isArray(d.g)?d.g:[]).map(Number).filter(function(v){return v>=0&&v<7})});n++}
              m.got.push(it.x);
              return X.fetch('DELETE',m.id,{tok:m.rt,q:'?x='+it.x}).catch(function(){});
            }).catch(function(){});
          })});
          return ch;
        });
      }).catch(function(){}).then(function(){m3Busy=false;if(n)save();return n},function(){m3Busy=false;return 0});
    }
    function m3Open(){
      var r=R(rid);if(!r)return;var M=mesOf(r);
      PH.reduce(function(ch,x){return ch.then(function(t){return m3Poll(r,x[0]).then(function(n){return t+n})})},Promise.resolve(0)).then(function(n){
        if(n&&view==='m3'){m3Msg=n+' nouvelle'+(n>1?'s':'')+' réponse'+(n>1?'s':'')+' relevée'+(n>1?'s':'')+'.';render()}});
    }
    function m3Click(a,d,r){
      var X=window.ENVX,M=mesOf(r),m=M[m3Ph];
      if(a==='m3ph'){m3Ph=d.p;m3Msg='';render();return true}
      if(a==='m3big'){m3Big=!m3Big;render();return true}
      if(a==='m3new'){
        if(!validCount(r.n)||+r.n<6){m3Msg='Corrige d’abord l’effectif prévu de la mission (au moins 6 personnes).';render();return true}
        if(!X||!window.crypto||!crypto.subtle){m3Msg='Ce navigateur ne peut pas chiffrer ici.';render();return true}
        var n=Number((document.getElementById('m3n')||{}).value);if(!(Number.isInteger(n)&&n>=6&&n<=60&&n<=+r.n)){m3Msg=n>=1&&n<6?'Moins de 6 participants : le lien anonyme n\'est pas proposé (aucune moyenne ne serait restituable). Voir la voie nominative ci-dessus.':'Personnes invitées : un nombre entier entre 6 et l’effectif prévu (60 au maximum).';render();return true}
        var nm={id:X.rand(16),k:X.rand(32),rt:X.rand(24),n:n,at:td(),exp:Date.now()+X.days*864e5,got:[],items:[]},ph=m3Ph;
        X.sha(nm.rt).then(function(h){return X.fetch('POST',nm.id,{body:{h:h,n:n}})}).then(function(res){
          if(!res.ok)throw new Error(res.status===503?'service non configuré':(res.status===429?'trop de liens créés en peu de temps':'erreur '+res.status));
          var old=M[ph];if(old&&old.items)nm.items=old.items;M[ph]=nm;save();m3Msg='Lien créé.';render();
        }).catch(function(e){m3Msg='Échec : '+(e&&e.message||e);render()});
        return true;
      }
      if(a==='m3copy'){var u=document.getElementById('m3url');if(u){try{navigator.clipboard.writeText(u.value).then(function(){var e=document.getElementById('en-msg');if(e)e.textContent='Lien copié.'},function(){u.select()})}catch(x){u.select()}}return true}
      if(a==='m3poll'){m3Poll(r,m3Ph).then(function(n){m3Msg=n?n+' nouvelle'+(n>1?'s':'')+' réponse'+(n>1?'s':'')+' relevée'+(n>1?'s':'')+'.':'Aucune nouvelle réponse.';render()});return true}
      if(a==='m3txt'){var t=m3Text(r);try{navigator.clipboard.writeText(t).then(function(){alert('Restitution copiée.')},function(){prompt('Copie ce texte :',t)})}catch(x){prompt('Copie ce texte :',t)}return true}
      if(a==='m3add'){
        var w=[],c=[],ok=true;
        [].forEach.call(ov.querySelectorAll('[data-pw]'),function(i){var v=i.value===''?NaN:Number(i.value);if(!(v>=0&&v<=5&&v%1===0))ok=false;w.push(v)});
        [].forEach.call(ov.querySelectorAll('[data-pc]'),function(i){var v=i.value===''?NaN:Number(i.value);if(!(v>=0&&v<=10&&v%1===0))ok=false;c.push(v)});
        if(!ok||w.length!==5||c.length!==4){m3Msg='Remplis les 5 réponses du WHO-5 (0 à 5) et les 4 curseurs (0 à 10), en nombres entiers.';render();return true}
        if(!m){m=M[m3Ph]={id:'',k:'',rt:'',n:0,exp:0,at:td(),got:[],items:[],closed:true}}
        m.items.push({w:w,c:c,g:[],paper:1});save();m3Msg='Carte papier ajoutée.';render();return true;
      }
      if(a==='m3undo'){if(m&&m.items.length&&m.items[m.items.length-1].paper){m.items.pop();save();m3Msg='Dernière carte papier retirée.';render()}return true}
      if(a==='m3close'){
        if(!confirm('Clôturer ce lien ? Les réponses pas encore relevées seront perdues et le lien ne fonctionnera plus. Les réponses déjà reçues sont conservées.'))return true;
        var ph2=m3Ph;m3Poll(r,ph2).then(function(){var mm=M[ph2];return mm.rt&&X.fetch('DELETE',mm.id,{tok:mm.rt}).catch(function(){})}).then(function(){var mm=M[ph2];mm.closed=true;mm.rt='';mm.k='';save();m3Msg='Lien clôturé.';render()});
        return true;
      }
      return false;
    }

    function renderReview(){var host=ov&&ov.querySelector('#en-react-review'),r=R(rid);if(!host||!r)return;var u=U(r,uidx),s=ST(r,u.id),b=s.bilan=s.bilan||{themes:[]};window.ADNReact.sessionReview(host,{review:b,individual:individual(u),duration:s.end&&s.start?Math.round((new Date(s.end)-new Date(s.start))/60000):null,planned:u.dur,themes:THEMES,preview:restit(r,u),errors:bilanErrors(b),saveState:saveState,remember:function(value){s.bilan=value;queueSave()}})}
    function restit(r,u,compact){
      var p=shareSession(r,u),s=p.s,b=p.b;if(individual(u))return p.reason;
      var L=compact?[fd(sessionDate(r,s))]:['Restitution collective : '+(r.org||'entreprise'),u.t+' · '+fd(sessionDate(r,s))];
      if(!p.allowed){L.push(p.reason);L.push('Seules les suites générales rédigées pour le partage peuvent être transmises.');return L.join('\n')}
      L.push('Participants présents : '+(filled(b.n)?b.n:'non renseigné')+(filled(b.temp)?' · ambiance du groupe '+b.temp+'/10':''));
      if((b.themes||[]).length)L.push('Thèmes revenus : '+b.themes.join(', '));if(b.ok)L.push('Points d’appui : '+b.ok);if(b.adj)L.push('Points à travailler : '+b.adj);if(b.rec)L.push('Recommandations d’organisation : '+b.rec);if(!compact)L.push('Restitution collective et anonymisée : aucun propos ni profil individuel.');return L.join('\n');
    }
    function synthAll(r){var L=['Restitution collective du parcours : '+(r.org||'entreprise')+(r.group?' · '+r.group:''),P(r.parc).t,scopeText(r),PUBLIC_POLICY,''];restitutionScope(r).included.forEach(function(u){L.push(u.t,restit(r,u,true),'')});var summary=collectiveSummary(r);if(summary)L.push(summary);if(r.suites)L.push(publicSuites(r));var m=m3Text(r);if(m)L.push(m);L.push(followupText(r));return L.join('\n')}

    /* ---------- questionnaire ---------- */

    /* ---------- actions ---------- */
    function onClick(e){
      var t=e.target.closest('button');if(!t)return;var d=t.dataset,a=d.act;
      if(d.enNav){if(!leaveDraft())return;view=d.enNav;render();return}
      if(t.id==='en-nav-toggle'||t.classList.contains('en-nav-close'))return;
      if(a==='headerspaces'){if(window.adnSpaces)window.adnSpaces({host:ov,current:'entreprise',navigate:function(dest){if(dest==='entreprise')return;if(closeEnt())location.hash='#/'+dest}});return}
      if(a==='saveretry'){save();return}if(a==='savedraft'){downloadDraft();return}if(a!=='close'&&!leaveDraft())return;
      if(a==='crmpane'){if(savePending)save();crmPane=d.p;applyCrmPane(true);return}
      if(crmClick(a,d,t))return;
      if(d.v){if(d.v==='quest')docBack=view;view=d.v;render();return}
      if(a==='close'){leaveEnterprise();return}
      if(a==='exit'){exitOpen=!exitOpen;render();if(exitOpen){var box=ov.querySelector('.en-ex');if(box){box.tabIndex=-1;box.scrollIntoView({block:'start'});box.focus()}}return}
      if(a==='exitx'){exitOpen=false;render();return}
      if(a==='missionclear'){missionQuery='';missionFilter='all';render();document.getElementById('en-mission-query').focus();return}
      if(a==='new'){prePar='';newDraft={};view='new';render();return}
      if(a==='newp'){prePar=d.p;newDraft={parc:d.p};view='new';render();return}
      if(a==='fiche'){docBack=view;fid=d.f;view='fiche';render();return}
      if(a==='tarreset'){D.tarif=null;D.grille=null;save();render();return}
      if(a==='print'){if(view==='devis'&&devisMissing().length&&!confirm('Ce devis est un brouillon : '+devisMissing().join(', ')+'. Imprimer ce brouillon malgré les informations manquantes ?'))return;window.print();return}
      if(a==='create'){if(!document.getElementById('en-n').reportValidity())return;if(!P(document.getElementById('en-parc').value))return;var org=document.getElementById('en-org').value.trim(),p=document.getElementById('en-parc').value,dt=document.getElementById('en-date').value||td(),n=+document.getElementById('en-n').value||null;
        var r={id:uid(),org:org,parc:p,date:dt,n:n,created:new Date().toISOString(),st:{}};D.runs.push(r);save();rid=r.id;view='run';render();return}
      if(a==='quickrun'){rid=d.r;var qr=R(rid),qi=nextUnit(qr);if(qi<0){view='run'}else{uidx=qi;view=ST(qr,U(qr,qi).id).status==='live'?'live':'avant'}render();return}
      if(a==='openrun'){rid=d.r;view='run';render();return}
      if(a==='delrun'){if(confirm('Supprimer cet accompagnement et ses bilans ?')){D.runs=D.runs.filter(function(x){return x.id!==d.r});save();render()}return}
      var r=R(rid);if(!r)return;
      if(a==='editrun'){editDraft={org:r.org,group:r.group,date:r.date,n:r.n};view='editrun';render();return}
      if(a==='saverun'){var inputs=Array.from(ov.querySelectorAll('[data-editrun]'));if(!inputs.every(function(el){return el.reportValidity()}))return;if(r.date!==editDraft.date)Us(r).forEach(function(u){var old=r.st&&r.st[u.id];if(old&&!old.start&&!old.date&&(old.status==='done'||Object.keys(old.bilan||{}).some(function(k){return k!=='themes'&&filled(old.bilan[k])})))old.date=r.date});r.org=String(editDraft.org||'').trim();r.group=String(editDraft.group||'').trim();r.date=editDraft.date;r.n=filled(editDraft.n)?+editDraft.n:null;save();view='run';render();return}
      if(a==='synth'){var txt=synthAll(r);try{navigator.clipboard.writeText(txt).then(function(){alert('Restitution du parcours copiée.')},function(){prompt('Copie ce texte :',txt)})}catch(x){prompt('Copie ce texte :',txt)}return}
      if(a==='ai'){var pv=aiProv(),st=document.getElementById('en-aist'),wn=document.getElementById('en-ai-notes').checked;
        if(!pv)return;if(navigator.onLine===false){setAnalysisStatus('Pas de connexion.');return}
        var tx=maskTr(aiText(r,wn)).text,sys=aiSys(r);if(tx.length<80){setAnalysisStatus('Termine d\'abord au moins un bilan de séance.');return}
        if(aiTr.trim()){if(!aiOk){setAnalysisStatus('Coche l\'accord des participants pour inclure la transcription.');return}
          var mk=maskTr(aiTr.trim()),tt=mk.text;if(tt.length>60000){tt=tt.slice(0,60000)+'\n[transcription tronquée]'}tx+='\n## Transcription pseudonymisée\n'+tt;sys=sys+AI_TR_ADD}
        setAnalysisStatus('Analyse en cours avec '+iaName(pv)+'…');var myr=r.id;
        iaGen(pv,sys,tx).then(function(out){var rr=R(myr);if(rr){rr.ai=out;save();if(rid===myr&&view==='run')render()}}).catch(function(x){setAnalysisStatus('Échec : '+(x&&x.message||x))});return}
      if(a==='proj2'){projectorReady=0;projector=window.open(location.pathname+'?proj=1','entproj','popup,width=1024,height=640');if(!projector){alert('La fenêtre a été bloquée : autorise les fenêtres pop-up pour ce site.')}updLive();return}
      if(a==='proj'){view='proj';render();return}
      if(a==='unproj'){view='live';render();return}
      if(a==='aiprev'){var wn2=document.getElementById('en-ai-notes'),m1=maskTr(aiText(r,!!(wn2&&wn2.checked))),m2=aiTr.trim()?maskTr(aiTr.trim()):{n:0,text:''};aiPrev=((m1.n+m2.n)+' remplacement(s). Voici ce qui sera envoyé :\n\n'+m1.text+(m2.text?'\n## Transcription pseudonymisée\n'+m2.text:'')).slice(0,6000);render();return}
      if(a==='aicopy'){try{navigator.clipboard.writeText(r.ai||'')}catch(x){}return}
      if(a==='aiuse'){r.suites=r.ai||'';save();var b2=t;b2.textContent='Ajouté au document';return}
      if(a==='aidel'){r.ai='';save();render();return}
      if(a&&a.indexOf('m3')===0&&m3Click(a,d,r))return;
      if(a==='ics3'||a==='followopen'){followDraft=null;view='followup';render();return}
      if(a==='docanchor'){var anchor=document.getElementById(d.target);if(anchor){anchor.scrollIntoView({block:'start'});anchor.focus()}return}

      if(a==='schedule'){planIndex=+d.i;if(!U(r,planIndex))return;planDraft=Object.assign({},(r.planning||{})[U(r,planIndex).id]||{});view='planning';render();return}

      if(a==='planremove'){if(!confirm('Retirer cette séance du planning ? Son historique et son bilan restent conservés.'))return;r.planning=r.planning||{};delete r.planning[U(r,planIndex).id];save();view='run';render();return}
      if(a==='planics'){planningCalendar(r);return}
      if(a==='projection'){var det=document.getElementById('en-live-projection');det.open=!det.open;t.setAttribute('aria-expanded',String(det.open));if(det.open){det.scrollIntoView({block:'nearest'});det.querySelector('summary').focus()}return}
      if(a==='continue'){uidx=+d.i;view=ST(r,U(r,uidx).id).status==='live'?'live':'avant';render();return}
      if(a==='avant'){uidx=+d.i;view='avant';render();return}
      if(a==='apres'){uidx=+d.i;view='apres';render();return}
      var u=U(r,uidx),s=ST(r,u.id);
      if(a==='jump'){var j=+d.j,i0=cur(r,u);if(!Number.isInteger(j)||j<0||j>=u.steps.length||j===i0)return;if(j>i0+1&&!confirm('Passer directement à « '+u.steps[j].t+' » ? Les étapes intermédiaires ne seront pas marquées comme effectuées.'))return;storeStep(s,i0);s.i=j;save();render();document.getElementById('en-live-title').focus();return}
      if(a==='resetstep'){if(!confirm('Remettre à zéro le chrono de cette étape ? Les notes et le temps total de séance sont conservés.'))return;s.steps=s.steps||[];s.steps[cur(r,u)]=0;s.stepStart=s.pausedAt||new Date().toISOString();save();render();return}
      if(a==='pausequit'){if(!s.pausedAt)s.pausedAt=new Date().toISOString();save();leaveEnterprise();return}
      if(a==='pz'){s.pausedAt=new Date().toISOString();save();render();return}
      if(a==='pzend'){resumeClock(s);save();render();return}
      if(a==='start'||a==='resume'){uidx=+d.i;u=U(r,uidx);s=ST(r,u.id);if(a==='start'&&s.status==='done'&&!confirm('Relancer cette séance terminée ? Son bilan et ses notes seront conservés.'))return;if(a==='start'&&s.status!=='live'){s.status='live';s.start=new Date().toISOString();s.stepStart=s.start;s.i=0;s.steps=[];s.end=null;delete s.pausedAt}else if(s.status!=='live'){s.status='live'}save();view='live';render();return}
      if(a==='next'||a==='prev'||a==='finish'){
        var i=cur(r,u);storeStep(s,i);
        if(a==='finish'){resumeClock(s);s.end=new Date().toISOString();s.status='done';save();view='apres';render();return}
        s.i=a==='next'?Math.min(u.steps.length-1,i+1):Math.max(0,i-1);save();render();return}
      if(a==='done'){resumeClock(s);s.status='done';if(!s.end)s.end=new Date().toISOString();save();view='run';render();return}
      if(a==='copy'){var txt2=restit(r,u),m=document.getElementById('en-msg');try{navigator.clipboard.writeText(txt2).then(function(){if(m)m.textContent='Restitution copiée.'},function(){if(m)m.textContent='Copie impossible.'})}catch(x){if(m)m.textContent='Copie impossible.'}return}
    }
    var lz=0;
    function onInput(e){
      if(e.target.closest('[data-react-enterprise]'))return;
      var t=e.target;
      var r=R(rid);if(!r)return;
      if(t.dataset.pj!==undefined){var u6=U(r,uidx),s6=ST(r,u6.id);s6.pjt=s6.pjt||{};s6.pjt[t.dataset.pj]=t.value;queueSave();return}
      if(t.dataset.prep!==undefined&&e.type==='change'){var u=U(r,uidx),s=ST(r,u.id);s.prep=s.prep||{};s.prep[t.dataset.prep]=t.checked;save();var pc=prepCount(u,s),ct=document.getElementById('en-prep-count');if(ct)ct.textContent=prepLabel(pc);return}
      if(t.dataset.note!==undefined){var u2=U(r,uidx),s2=ST(r,u2.id);s2.notes=s2.notes||{};s2.notes[t.dataset.note]=t.value;queueSave();return}
      if(t.dataset.b!==undefined){var u3=U(r,uidx),s3=ST(r,u3.id),b=s3.bilan=s3.bilan||{themes:[]},f=t.dataset.b;b[f]=(f==='n'||f==='temp')?(t.value===''?null:+t.value):t.value;queueSave();updateResto();return}
      if(t.dataset.theme!==undefined&&e.type==='change'){var u4=U(r,uidx),s4=ST(r,u4.id),b4=s4.bilan=s4.bilan||{themes:[]};b4.themes=(b4.themes||[]).filter(function(x){return x!==t.dataset.theme});if(t.checked)b4.themes.push(t.dataset.theme);save();updateResto();return}
      if(t.dataset.bc!==undefined&&e.type==='change'){var u5=U(r,uidx),s5=ST(r,u5.id),b5=s5.bilan=s5.bilan||{themes:[]};b5[t.dataset.bc]=t.checked;save();return}
    }
    function slaveRender(){
      if(!ov)return;clearInterval(tick);tick=0;D=load();if(!D.runs)D.runs=[];
      var p={};try{p=JSON.parse(localStorage.getItem('adnwin_entproj')||'{}')}catch(e){}
      var r=p.rid&&R(p.rid);
      if(!r){renderShell(true);return}
      rid=p.rid;uidx=p.uidx||0;view='proj';render();
    }
    function updateResto(){renderReview()}
    window.addEventListener('beforeunload',function(e){if(savePending&&!save()){e.preventDefault();e.returnValue=''}});
    window.addEventListener('message',function(e){if(e.origin===location.origin&&e.source===projector&&e.data&&e.data.type==='adnwin-ent-ready'){projectorReady=Date.now();if(view==='live')updLive()}});
    window.addEventListener('pagehide',function(){if(savePending)save()});
    function startSlave(){
      css();ov=document.createElement('div');ov.id='ent';ov.setAttribute('aria-label','Projection');document.body.appendChild(ov);
      ov.addEventListener('click',function(){if(document.fullscreenElement)return;try{document.documentElement.requestFullscreen()}catch(e){}});
      window.addEventListener('storage',function(e){if(e.key==='adnwin_ent'||e.key==='adnwin_entproj')slaveRender()});slaveRender();setInterval(function(){if(window.opener)window.opener.postMessage({type:'adnwin-ent-ready'},location.origin)},1500);
    }
    function init(){
      if(SLAVE){startSlave();return}
      publishResume();
      if(/^#\/entreprise(?:\/|$)/.test(location.hash))restoreEnterpriseRoute();
      var g=document.getElementById('goEnt');if(g&&!g._en){g._en=1;g.addEventListener('click',function(e){e.preventDefault();openEnt('home')})}
    }
    window.entOpen=openEnt;
    window.entRoute=restoreEnterpriseRoute;
    window.entLeave=function(){if(!ov)return true;if(closeEnt())return true;history.replaceState(null,'',enterpriseLastHash);return false};
    if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else setTimeout(init,0);
}
