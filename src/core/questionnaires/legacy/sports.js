  var FAMILIES={
    precision:{label:'Précision'},raquette:{label:'Raquette'},collectif:{label:'Sports collectifs'},
    combat:{label:'Combat'},endurance:{label:'Endurance'},autre:{label:'Autre'},cabinet:{label:'Hors sport'},coach:{label:'Mentorat de coachs'}
  };
  var SPORTS={
    golf:{label:'Golf',fam:'precision',coach:'prof',fiche:"Au putt, pose le regard sur l'arrière de la balle, regarde le trou trois fois maximum, puis fixe la balle 2 à 3 secondes avant de démarrer ton geste."},
    tir:{label:'Tir / Arc',fam:'precision',coach:'entraîneur',fiche:"Deux yeux ouverts, regard stable sur la cible avant le lâcher. Si l'image se dédouble, préviens-moi."},
    tennis:{label:'Tennis',fam:'raquette',coach:'prof',fiche:"Avant le retour, fais-toi une idée de ce que le serveur va faire, puis confirme avec son lancer de balle."},
    basket:{label:'Basket',fam:'collectif',coach:'entraîneur',fiche:"Au lancer franc, choisis un point précis de l'arceau et garde le regard dessus jusqu'à la fin du geste."},
    foot:{label:'Football',fam:'collectif',coach:'entraîneur',fiche:"Au penalty, regarde ta cible puis le ballon, pas le gardien."},
    hand:{label:'Handball',fam:'collectif',coach:'entraîneur',fiche:"Au jet de 7 m, décide ta cible avant, puis reviens sur ton geste."},
    volley:{label:'Volley-ball',fam:'collectif',coach:'entraîneur',fiche:"En réception, regarde le serveur et la balle dès le lancer, et garde le regard stable jusqu'au contact."},
    combat:{label:'Combat (MMA, boxe)',fam:'combat',coach:'entraîneur',fiche:"Garde le regard sur le centre du buste de l'adversaire et lis le reste avec ta vision périphérique."},
    running:{label:'Course à pied',fam:'endurance',coach:'entraîneur',fiche:"Au départ, écoute tes sensations ; dans le dur, ta phrase ; pour tenir, un repère devant toi."},
    velo:{label:'Cyclisme',fam:'endurance',coach:'entraîneur',fiche:"Pendant l'effort, pense à un repère devant toi plutôt qu'à ton coup de pédale."},
    natation:{label:'Natation',fam:'endurance',coach:'entraîneur',fiche:"Pendant l'effort, pense à ce que tu fais de l'eau plutôt qu'à la position de ton corps."},
    autre:{label:'Autre sport',fam:'autre',coach:'entraîneur',fiche:"Choisis une cible précise pour ton geste principal et garde le regard dessus jusqu'à la fin."},
    cabinet:{label:'Cabinet (hors sport)',fam:'cabinet',coach:'praticien',fiche:""},
    coach:{label:'Coach (mentorat)',fam:'coach',coach:'accompagnateur',fiche:""}
  };
  function sport(){return $('#f-sport').value}
  function keys(s){return s&&SPORTS[s]?[s,SPORTS[s].fam]:[]}
  function match(list,s){var k=keys(s);return list.some(function(x){return k.indexOf(x)>-1})}
  function forSport(o,s){if(o.on&&!match(o.on,s))return false;if(o.off&&match(o.off,s))return false;return true}
  function adj(o,s){if(!o||typeof o!=='object')return o;if(s&&o[s]!==undefined)return o[s];var f=s&&SPORTS[s]?SPORTS[s].fam:null;if(f&&o[f]!==undefined)return o[f];return o.base}
  function isEndu(s){return s&&SPORTS[s]&&SPORTS[s].fam==='endurance'}
  function coachArt(s){var c=s&&SPORTS[s]?SPORTS[s].coach:'entraîneur';return c==='prof'?'le prof':"l'entraîneur"}
