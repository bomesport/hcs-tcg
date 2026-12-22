/* SNATCH : déroulé d'une map à partir de sa graine (même graine = même match).
   Partagé par la page de résultats (scores) et par le replay (nui/snatch.html). */
(function(){
  var MODES={
    Slayer:{t:50,label:'Slayer',role:'Slayer'},
    CTF:{t:5,label:'CTF',role:'Objective'},
    Oddball:{t:2,label:'Oddball',role:'Objective'},
    Strongholds:{t:250,step:10,label:'Strongholds',role:'Objective'},
    KOTH:{t:4,label:'KOTH',role:'Objective'}
  };
  function seeded(s){return function(){s|=0;s=s+0x6D2B79F5|0;var t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
  function shuf(a,R){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(R()*(i+1)),x=a[i];a[i]=a[j];a[j]=x}return a}
  function rep(n,v){var o=[];while(n-->0)o.push(v);return o}
  function target(mp){return mp.mode==='CTF'&&mp.map==='Empyrean'?3:MODES[mp.mode].t}
  // score du perdant : souvent serré, rarement une fessée
  function loser(t,p,R){var gap=Math.floor(Math.pow(R(),1.8)*t*(.32+Math.abs(p-.5)*.5));return Math.max(0,Math.min(t-1,t-1-gap))}
  function events(mp,R){
    var M=MODES[mp.mode],out=[],W=mp.aw?'A':'B',L=mp.aw?'B':'A';
    function kill(){out.push({kill:R()<.5?'A':'B'})}
    if(mp.mode==='Oddball'){
      var rs=R()<.5?[W,W]:shuf([L,W],R).concat([W]);
      rs.forEach(function(w){
        var lp=loser(5,.5,R),pts=shuf(rep(4,w).concat(rep(lp,w==='A'?'B':'A')),R);pts.push(w);
        pts.forEach(function(s){kill();kill();out.push({ball:s})});
        out.push({round:w,lp:lp*20});
      });
      return out;
    }
    var n=target(mp)/(M.step||1),pool=shuf(rep(n-1,W).concat(rep(loser(n,+mp.p,R),L)),R);
    pool.push(W); // le dernier point revient toujours au vainqueur
    pool.forEach(function(s){
      if(mp.mode==='Slayer'){out.push({kill:s,pt:s});return}
      for(var i=0;i<(mp.mode==='Strongholds'?1:5);i++)kill();
      out.push({pt:s});
    });
    return out;
  }
  function score(mp){
    if(!MODES[mp.mode]||mp.seed==null)return null;
    var a=0,b=0,st=MODES[mp.mode].step||1;
    events(mp,seeded(mp.seed)).forEach(function(e){var s=e.pt||e.round;if(s==='A')a+=st;else if(s==='B')b+=st});
    return [a,b];
  }
  window.SNM={MODES:MODES,seeded:seeded,events:events,score:score,target:target};
})();
