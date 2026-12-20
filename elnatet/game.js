(function(){
"use strict";
const $=id=>document.getElementById(id);
const fmt=(n,d=0)=>Number(n).toLocaleString("sv-SE",{maximumFractionDigits:d,minimumFractionDigits:d});
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const SX=3.6,SY=7.2,LON0=4,LAT0=71.2,W=97,H=131;
const P=(lo,la)=>({x:(lo-LON0)*SX,y:(LAT0-la)*SY});
const U=(x,y)=>({lo:x/SX+LON0,la:LAT0-y/SY});

const POLY={
 SE:[[24.1,65.8],[23.5,68.0],[20.6,69.06],[18.0,68.4],[16.0,68.0],[15.0,67.0],[14.0,64.5],[12.2,62.5],[12.0,61.0],[12.6,60.2],[11.5,59.1],[11.9,58.0],[12.7,56.2],[12.9,55.4],[14.2,55.4],[14.8,56.2],[16.4,56.6],[16.7,57.5],[16.8,59.3],[18.1,59.4],[18.7,60.4],[17.2,61.8],[17.4,62.6],[17.9,63.8],[19.4,64.0],[21.0,64.5],[22.5,65.6]],
 NO:[[11.5,59.1],[10.5,59.0],[10.2,59.9],[9.5,58.6],[8.0,58.0],[6.5,58.1],[5.6,58.9],[5.2,60.0],[5.0,61.5],[5.2,62.5],[7.0,63.2],[9.5,63.5],[11.0,64.5],[12.5,66.0],[14.2,67.8],[16.0,68.6],[18.5,69.6],[20.5,70.2],[25.5,71.1],[28.5,71.0],[30.5,70.0],[29.0,69.2],[28.5,69.1],[26.0,69.1],[23.0,68.9],[20.6,69.06],[18.0,68.4],[16.0,68.0],[15.0,67.0],[14.0,64.5],[12.2,62.5],[12.0,61.0],[12.6,60.2]],
 FI:[[24.1,65.8],[25.5,65.0],[24.5,64.0],[21.6,63.1],[21.8,61.5],[22.3,60.4],[25.0,60.2],[26.9,60.5],[28.2,61.1],[30.0,62.5],[29.5,65.0],[29.0,67.0],[29.0,69.0],[28.5,69.1],[26.0,69.1],[23.0,68.9],[20.6,69.06],[21.0,68.0],[23.5,68.0]],
 DK:[[8.1,55.0],[8.1,57.0],[9.0,57.5],[10.6,57.7],[10.5,56.5],[10.9,55.8],[9.9,54.9],[9.0,54.8],[8.6,55.0]],
 DK2:[[10.3,55.0],[11.0,55.3],[12.6,56.0],[12.6,55.4],[11.5,55.1],[10.8,54.9]],
 GT:[[18.1,57.9],[18.8,57.9],[18.6,57.1],[18.2,57.1]],
 OL:[[16.5,56.2],[16.6,57.2],[16.4,57.2],[16.4,56.3]]
};
const COUNTRIES=[{n:"SVERIGE",p:["SE","GT","OL"],lo:15.5,la:62.4},{n:"NORGE",p:["NO"],lo:9.0,la:62.2},{n:"FINLAND",p:["FI"],lo:26.0,la:64.5},{n:"DANMARK",p:["DK","DK2"],lo:9.6,la:56.1}];
const RIVERS=[[[23.5,65.9],[22.0,66.6],[20.2,67.9],[20.4,68.4]],[[18.0,67.4],[19.8,66.7],[21.2,65.6]],[[15.4,63.1],[16.5,63.6],[17.4,63.6]],[[14.4,63.0],[15.6,62.9],[16.6,62.6],[17.2,62.4]],[[13.2,61.3],[14.6,60.9],[15.7,60.5],[16.5,60.2]],[[12.2,59.5],[13.3,59.9],[13.6,60.6]],[[15.9,62.1],[16.3,61.6],[16.7,61.1]]];
const BORDERS=[{id:"PL",n:"Polen",lo:16.9,la:54.55,base:50,open:1991},{id:"LT",n:"Litauen",lo:21.2,la:55.7,base:48,open:1991},{id:"LV",n:"Lettland",lo:21.6,la:57.35,base:45,open:1991},{id:"EE",n:"Estland",lo:24.6,la:59.4,base:42,open:1991},{id:"NO",n:"Norge",lo:12.2,la:62.5,base:22},{id:"FI",n:"Finland",lo:23.5,la:68.0,base:30},{id:"DK",n:"Danmark",lo:12.2,la:55.55,base:38},{id:"DE",n:"Tyskland",lo:12.3,la:54.0,base:55}];
const CITY0=[{n:"Stockholm",lo:18.07,la:59.33,pop:180,lc:1.1},{n:"Göteborg",lo:11.97,la:57.7,pop:140,lc:0.9},{n:"Malmö",lo:13.0,la:55.6,pop:110,lc:1.25},{n:"Linköping",lo:15.6,la:58.4,pop:60,lc:1.0},{n:"Sundsvall",lo:17.3,la:62.4,pop:45,lc:0.7},{n:"Umeå",lo:20.26,la:63.83,pop:40,lc:0.6},{n:"Luleå",lo:22.15,la:65.58,pop:35,lc:0.55},{n:"Kiruna",lo:20.22,la:67.85,pop:20,lc:0.5},
 {n:"Uppsala",lo:17.64,la:59.86,pop:45,lc:1.0},{n:"Västerås",lo:16.55,la:59.61,pop:40,lc:1.0},{n:"Örebro",lo:15.21,la:59.27,pop:40,lc:1.0},{n:"Gävle",lo:17.14,la:60.67,pop:35,lc:0.9},{n:"Karlstad",lo:13.5,la:59.38,pop:30,lc:0.95},{n:"Borås",lo:12.94,la:57.72,pop:30,lc:1.0},{n:"Växjö",lo:14.81,la:56.88,pop:25,lc:1.0},{n:"Kalmar",lo:16.36,la:56.66,pop:20,lc:0.95},{n:"Halmstad",lo:12.86,la:56.67,pop:20,lc:1.0},{n:"Östersund",lo:14.64,la:63.18,pop:25,lc:0.7},{n:"Härnösand",lo:17.94,la:62.63,pop:15,lc:0.7},{n:"Hudiksvall",lo:17.1,la:61.73,pop:15,lc:0.8},{n:"Skellefteå",lo:20.95,la:64.75,pop:25,lc:0.6},{n:"Gällivare",lo:20.65,la:66.9,pop:10,lc:0.5},{n:"Ludvika",lo:15.19,la:60.15,pop:12,lc:0.9},{n:"Visby",lo:18.29,la:57.64,pop:10,lc:1.0},{n:"Arjeplog",lo:17.9,la:66.05,pop:4,lc:0.5},{n:"Jokkmokk",lo:19.8,la:66.6,pop:5,lc:0.5}];
const CT={loc:{n:"Lokalnät 130 kV",cap:80,cpu:1.0,max:12,col:"#7b838f",w:0.45,d:"Lokalnät 130 kV: de lokala luftledningarna som når ut till städer och byar. Billigt och kort räckvidd, men låg kapacitet. Kan inte gå över havet."},stam:{n:"Stamnät 400 kV",cap:300,cpu:2.2,max:30,col:"#2b6f9e",w:0.8,d:"Stamnät 400 kV: luftledning som binder ihop landet. Dyrare, men tar mycket mer ström över längre sträckor. Bygg den mellan elområdena för att minska flaskhalsar. Kan inte gå över havet."},hvdc:{n:"Sjökabel HVDC",cap:500,cpu:3.5,max:80,col:"#7b3fa0",w:0.9,d:"Sjökabel HVDC: likströmskabel under havet, tillgänglig från 1954. Dyrast per kilometer, men den enda vägen till Gotland, över Östersjön och till Danmark och Tyskland. Havssträckan gör den inte mycket dyrare, och den räcker långt."}};
const PL={
 vatten:{n:"Vattenkraft",u:1900,c:3.5,lead:3,life:80,fuel:0,co2:0,cf:0.5,nat:12,place:"river",t:"Billig och reglerbar. Byggs vid älvar. Stor naturpåverkan."},
 kol:{n:"Kolkraft",u:1910,c:4,lead:2,life:40,fuel:25,co2:900,cf:0.75,nat:4,place:"land",t:"Billig att bygga men stora CO2-utsläpp."},
 olja:{n:"Oljekraft",u:1950,c:3.5,lead:2,life:40,fuel:12,co2:750,cf:0.6,nat:4,place:"coast",t:"Oljeeldat kraftverk vid kusten. Billig olja före 1973, dyr efter oljekrisen och mycket dyr efter 2020."},
 gas:{n:"Gas och biogas",u:1960,c:5,lead:2,life:35,fuel:55,co2:400,cf:0.6,nat:3,place:"land",t:"Snabb reservkraft. Bränslepriset avgör."},
 sopa:{n:"Avfallseldning",u:1975,c:12,lead:3,life:40,fuel:-5,co2:250,cf:0.7,nat:3,place:"city",t:"Eldar avfall nära städer och får avgift för mottagningen."},
 karn:{n:"Kärnkraft",u:1972,c:25,lead:8,life:60,fuel:8,co2:5,cf:0.88,nat:6,place:"coast",need:"nuc",t:"Stabil och nästan utan CO2. Kräver politiskt beslut och kustläge."},
 vind:{n:"Vindkraft",u:1985,c:9,lead:2,life:25,fuel:0,co2:10,cf:0.33,nat:5,place:"wind",ren:1,t:"Billig men väderberoende. Kust eller bergsrygg."},
 sol:{n:"Solceller",u:1992,c:7,lead:1,life:30,fuel:0,co2:30,cf:0.11,nat:2,place:"land",ren:1,t:"Mest sol på sommaren. Byggs på öppen mark."},
 bat:{n:"Batteri",u:2025,c:3,lead:1,life:15,fuel:40,co2:0,cf:0.3,nat:1,place:"city",t:"Flyttar el från billiga till dyra timmar. Byggs nära städer."},
 vatgas:{n:"Vätgas",u:2030,c:4,lead:2,life:30,fuel:90,co2:0,cf:0.25,nat:1,place:"land",t:"Flexibel reservkraft. Dyr el men inga utsläpp."},
 fusion:{n:"Fusionskraft",u:2070,c:60,lead:10,life:60,fuel:2,co2:0,cf:0.9,nat:1,place:"land",need:"res",t:"Framtidens baskraft. Kräver 80 forskningspoäng."}
};
const CONTRACT={DK:{mw:150,from:1950},DE:{mw:200,from:1990},FI:{mw:100,from:1975},NO:{mw:0,from:9999},PL:{mw:0,from:9999},LT:{mw:0,from:9999},LV:{mw:0,from:9999},EE:{mw:0,from:9999}};
const BUD_T={Effektivisering:"Energisparande hos hushåll och företag. Minskar elbehovet med upp till 15 %.",Nät:"Ökar kapaciteten på alla kablar.",Forskning:"Forskningspoäng. Billigare teknik.",Stöd:"Subvention till vind och sol nästa år.",Beredskap:"Extra reservkraft. Färre avbrott."};
const CTRT={DK:"Danmark",FI:"Finland",DE:"Tyskland"};
function offerEv(id){const S_=S,n=((S_.offer&&S_.offer[id])||{n:0}).n;return{id:"avtal_"+id,ctrId:id,t:CTRT[id]+(n?" frågar igen om el":" vill köpa el"),
 x:()=>(n?CTRT[id]+" behöver fortfarande el och frågar en "+(n===1?"andra":"sista")+" gång. ":"")+CTRT[id]+" vill köpa "+CONTRACT[id].mw+" MW varje år. Du får grannlandets elpris för det du levererar. "+(S.y<1995?"Klarar du inte att leverera blir "+CTRT[id]+" missnöjt, men före EU-tiden finns inga viten.":"Sverige är med i EU, så avtalet är bindande. Levererar du inte kan "+CTRT[id]+" anmäla dig till EU-kommissionen.")+" Du behöver en ledning till gränsstationen.",
 c:[{l:"Teckna avtalet",f:S=>{S.ctr=S.ctr||{};S.ctr[id]=1;S.miss=S.miss||{};S.miss[id]=0;}},{l:"Tacka nej",f:S=>{S.offer=S.offer||{};const o=S.offer[id]||{n:0};o.n++;o.next=S.y+8;S.offer[id]=o;S.rykte-=1;}}]};}
const IND=[
 {id:"i1915",y:1915,c:"Kiruna",mw:30,k:"Industri",t:"Malmbanan ska elektrifieras",x:"Gruvbolaget och järnvägen vill köra malmtågen på el. De behöver 30 MW i Kiruna."},
 {id:"i1927",y:1927,c:"Göteborg",mw:15,k:"Industri",t:"En bilfabrik startar i Göteborg",x:"Den nya bilfabriken behöver 15 MW."},
 {id:"i1940",y:1940,c:"Luleå",mw:40,k:"Industri",t:"Ett järnverk byggs i Luleå",x:"Järnverket behöver 40 MW."},
 {id:"i1955",y:1955,c:"Sundsvall",mw:50,k:"Industri",t:"Massa- och pappersbruken byggs ut",x:"Bruken runt Sundsvall behöver 50 MW mer."},
 {id:"i1965",y:1965,c:"Västerås",mw:30,k:"Industri",t:"Elektroindustrin växer i Västerås",x:"Fabrikerna behöver 30 MW."},
 {id:"i1992",y:1992,c:"Stockholm",mw:25,k:"Datacenter",t:"Datorhallar växer i Stockholm",x:"Banker och telebolag bygger datorhallar som behöver 25 MW."},
 {id:"i2013",y:2013,c:"Luleå",mw:80,k:"Datacenter",t:"Ett stort datacenter vill till Luleå",x:"Ett internationellt teknikbolag vill bygga ett datacenter som behöver 80 MW. Kall luft och billig el lockar."},
 {id:"i2018",y:2018,c:"Västerås",mw:60,k:"Datacenter",t:"Molntjänster vill etablera sig",x:"Ett molntjänstbolag vill bygga datacenter i Västerås som behöver 60 MW."},
 {id:"i2021",y:2021,c:"Skellefteå",mw:150,k:"Industri",t:"En batterifabrik i Skellefteå",x:"En batterifabrik för elbilar behöver 150 MW."},
 {id:"i2025",y:2025,c:"Luleå",mw:300,k:"Industri",t:"Fossilfritt stål med vätgas",x:"Ett stålverk vill ersätta kol med vätgas. Det behöver 300 MW i Luleå."},
 {id:"i2028",y:2028,c:"Gällivare",mw:200,k:"Industri",t:"Gruvan ställer om till fossilfritt",x:"Gruvan och järnsvampsverket behöver 200 MW i Gällivare."},
 {id:"i2035",y:2035,c:"Gävle",mw:250,k:"Datacenter",t:"Ett AI-datacenter vill till Gävle",x:"Ett datacenter för AI-beräkningar behöver 250 MW."}
];
function indEv(d){return{id:"ind_"+d.id,t:d.t,x:()=>d.x+" Tackar du ja öppnar det om två år. Det ökar efterfrågan på el, ger fler jobb och "+fmt(Math.round(d.mw*0.3))+" Mkr i anslutningsavgift. Får de inte el flyttar de efter två år och du förlorar förtroende.",
 c:[{l:"Ja, vi levererar",f:S=>{const c=S.cities.find(q=>q.n===d.c)||S.cities[0];S.loads.push({id:d.id,c:c.id,n:d.k+": "+d.t,mw:d.mw,on:S.y+2,k:d.k,miss:0});S.cash+=Math.round(d.mw*0.3);S.rykte+=2;}},
    {l:"Nej, vi har inte el",f:S=>{S.rykte-=1;}}]};}
function nextIndustry(){
 let d=IND.find(i=>i.y<=S.y&&i.y>=S.y-4&&!S.done.includes("ind_"+i.id));
 if(!d&&S.y>=2040&&Math.random()<0.12){const big=S.cities.filter(c=>c.pop>=30&&!c.off);const c=big[Math.floor(Math.random()*big.length)];if(c){const mw=100+Math.round(Math.random()*20)*10;d={id:"r"+S.y,y:S.y,c:c.n,mw:mw,k:Math.random()<0.6?"Datacenter":"Industri",t:"Ny etablering i "+c.n,x:"Ett företag vill bygga en anläggning i "+c.n+" som behöver "+mw+" MW."};S.indX=S.indX||[];S.indX.push(d);}}
 if(d){S.done.push("ind_"+d.id);return indEv(d);}return null;}
const RIVK={karn:{t:15,c:2.5},fusion:{t:10,c:1.5},vatten:{t:5,c:1.2},kol:{t:4,c:1.0},olja:{t:3,c:0.8},sopa:{t:3,c:0.6},gas:{t:2,c:0.4},vatgas:{t:2,c:0.3},bat:{t:1,c:0.2},vind:{t:1,c:0.15},sol:{t:1,c:0.1}};
function rivInfo(k,mw){const r=RIVK[k]||{t:2,c:0.5};return{t:r.t,c:Math.round(mw*r.c)};}
function toRuin(p,why,san){S.ruins=S.ruins||[];const r={id:"r"+(S.nid++),ruin:1,rk:p.k,n:PL[p.k].n+" (nedlagt)",lo:p.lo,la:p.la,y:S.y,mw:p.mw,why:why};
 if(san){const ri=rivInfo(p.k,p.mw);r.san=1;r.left=ri.t;r.n=PL[p.k].n+" (rivs)";}
 S.ruins.push(r);S.cables.forEach(e=>{if(e.a===p.id)e.a=r.id;if(e.b===p.id)e.b=r.id;});S.plants=S.plants.filter(q=>q!==p);
 if(sel&&sel.id===p.id)sel={kind:"ruin",id:r.id};return r;}
function startSanering(r){const ri=rivInfo(r.rk,r.mw);if(ri.c>S.cash){toast("För lite kassa. Saneringen kostar "+fmt(ri.c)+" Mkr.");return;}
 confirmOr("Sanera och riva?",'<table class="ct"><tr><td>Kostnad</td><td><b>'+fmt(ri.c)+' Mkr</b></td></tr><tr><td>Tid</td><td>'+ri.t+' år</td></tr></table><p class="note">'+(r.rk==="karn"?"Ett kärnkraftverk tar lång tid att riva. Reaktorn måste kylas av och radioaktivt material tas om hand.":r.rk==="kol"||r.rk==="olja"?"Marken är förorenad av kol, aska och olja och måste grävas ur.":"Anläggningen monteras ned och marken återställs.")+' Ledningarna finns kvar. När platsen är sanerad kan du bygga nytt här och använda dem.</p>',"Sanera för "+fmt(ri.c)+" Mkr",()=>{
  if(ri.c>S.cash){toast("För lite kassa.");return;}S.cash-=ri.c;r.san=1;r.left=ri.t;r.n=PL[r.rk].n+" (rivs)";S.log.unshift(S.y+": Saneringen av "+PL[r.rk].n.toLowerCase()+"et har börjat. Klar om "+ri.t+" år.");snap();render();});}
function siteAt(lo,la){return (S.ruins||[]).find(r=>r.clear&&Math.hypot(r.lo-lo,(r.la-la)*2)<0.35)||null;}
function isElection(y){return y>=1902&&(y<1970?(y-1902)%4===0:y<=1994?(y-1970)%3===0:(y-1998)%4===0&&y>=1998);}
function nextElection(y){for(let k=y;k<y+6;k++)if(isElection(k))return k;return y+4;}
const OPP={reserv:{t:"Krav på leveranssäkerhet",x:"Den nya regeringen kräver att minst 35 % av statens elbudget går till beredskap och reservkraft.",min:{Beredskap:35}},
 pristak:{t:"Pristak på el",x:"Den nya regeringen inför ett tak på 35 öre per kWh. Dina intäkter begränsas när priset annars skulle bli högre."},
 fossilskatt:{t:"Skatt på fossil el",x:"Den nya regeringen lägger 20 öre per kWh i extra skatt på kol, olja och gas och kräver minst 30 % av budgeten till stöd för förnybart.",min:{Stöd:30}},
 karnstopp:{t:"Stopp för ny kärnkraft",x:"Den nya regeringen tillåter inga nya kärnkraftsbyggen under mandatperioden."},
 elstod:{t:"Elprisstöd till hushållen",x:"Den nya regeringen betalar ut elprisstöd. Det tas från kassan, 150 Mkr per år."},
 effkrav:{t:"Krav på energisparande",x:"Den nya regeringen kräver att minst 25 % av budgeten går till effektivisering.",min:{Effektivisering:25}}};
function oppActive(k){return S.opp&&S.opp.kind===k&&S.y<S.opp.until;}
function budgetMin(k){return (S.opp&&S.y<S.opp.until&&OPP[S.opp.kind].min&&OPP[S.opp.kind].min[k])||0;}
function voterScore(y){const last=S.lastElection||1898;const h=(S.hist||[]).filter(q=>q.y>last&&q.y<=y);if(!h.length)return{v:55,parts:[]};
 const nojd=h.reduce((a,q)=>a+(q.nojd||0),0)/h.length,avg=h.reduce((a,q)=>a+(q.avg||0),0)/h.length,bo=(h[h.length-1].bo||0)-((S.hist.find(q=>q.y===last)||{bo:0}).bo||0);
 const pr=clamp(100-(avg-basePrice(y))*2.5,0,100),sk=clamp(100-bo*4,0,100),kl=y<1980?70:clamp(100-(S.renShare!=null?(0.6-S.renShare)*150:0),0,100),ft=clamp(S.rykte||50,0,100);
 const v=nojd*0.4+pr*0.2+sk*0.2+kl*0.1+ft*0.1;
 return{v:v,parts:[["Nöjdhet",nojd],["Elpris",pr],["Leveranssäkerhet",sk],["Klimat",kl],["Förtroende",ft]]};}
function electionEv(y){const vs=voterScore(y),tired=Math.min(8,(S.streak||0)*2),share=clamp(Math.round((vs.v-50)*0.6+48-tired+(Math.random()*6-3)),20,70),win=share>=50;S.streak=win?(S.streak||0)+1:0;
 S.lastElection=y;S.elections=(S.elections||0)+1;
 const weak=vs.parts.slice().sort((a,b)=>a[1]-b[1])[0];
 let kind=null;
 if(!win){const nucHeavy=S.plants.filter(p=>p.k==="karn"&&!p.priv).reduce((a,p)=>a+p.mw,0)>S.plants.filter(p=>!p.priv).reduce((a,p)=>a+p.mw,0)*0.5;
  kind=weak[0]==="Leveranssäkerhet"?"reserv":weak[0]==="Elpris"?"pristak":weak[0]==="Klimat"?(nucHeavy&&y>=1976&&y<2006?"karnstopp":"fossilskatt"):weak[0]==="Nöjdhet"?(y>=1975?"elstod":"effkrav"):(nucHeavy&&y>=1976?"karnstopp":"effkrav");
  S.opp={kind:kind,until:nextElection(y+1),since:y};for(const k in (OPP[kind].min||{}))S.budget[k]=Math.max(S.budget[k],OPP[kind].min[k]);}
 else{S.wins=(S.wins||0)+1;S.rykte+=2;S.opp=null;}
 S.log.unshift(y+": Val. Du fick "+share+" % och "+(win?"fortsätter regera.":"förlorade. Oppositionen inför: "+OPP[kind].t+"."));
 const why=vs.parts.map(p=>p[0]+" "+fmt(p[1],0)).join(", ");
 return{id:"val"+y,t:win?"Valet "+y+": du vann!":"Valet "+y+": du förlorade",x:()=>"Du fick "+share+" % av rösterna. Väljarnas betyg (0–100): "+why+"."+(tired?" Efter flera vunna val i rad är väljarna trötta på regeringen (−"+tired+" %).":"")+" "+(win?"Du fortsätter styra fritt till nästa val "+nextElection(y+1)+".":"Svagast var "+weak[0].toLowerCase()+". "+OPP[kind].x+" Det gäller till nästa val "+S.opp.until+". Du styr fortfarande elbolaget men måste följa beslutet."),c:[{l:"Förstått",f:S=>{}}]};}
function redCheck(y){if(!S.red||y<2020)return;const tgt=y<2030?0.5:y<2040?0.65:0.75;const sh=S.renShare||0;
 if(S.renT>0&&sh<tgt){const f=Math.round(100+(tgt-sh)*100*4);S.cash-=f;yrAdd("eu",f);S.log.unshift(y+": EU-böter "+f+" Mkr. Din el är "+fmt(sh*100,0)+" % förnybar, målet är "+fmt(tgt*100,0)+" %.");}}
function checkPrivate(y){S.plants.filter(p=>p.priv).forEach(p=>{
  if((p.pres||0)<0){p.loss=(p.loss||0)+1;if(p.loss<3)S.log.unshift(y+": Det privata "+PL[p.k].n.toLowerCase()+"et går med förlust ("+p.loss+" av 3 år). Bolaget överväger att lägga ned.");}else p.loss=0;
  if((p.loss||0)>=3){toRuin(p,"Lades ned av ett privat bolag efter tre förlustår.",false);
   S.log.unshift(y+": Det privata bolaget lägger ned "+PL[p.k].n.toLowerCase()+"et ("+fmt(p.mw)+" MW) efter tre förlustår. Platsen måste saneras innan den kan användas.");toast("Ett privat "+PL[p.k].n.toLowerCase()+" har lagts ned.");}});}
function checkLoads(y){(S.loads||[]).forEach(l=>{if(l.closed||l.on>y||l.mw<=0)return;const c=S.cities.find(q=>q.id===l.c);if(!c)return;
 if(c.served<0.9){l.miss=(l.miss||0)+1;if(l.miss>=2){l.closed=y;S.rykte-=4;S.log.unshift(y+": "+l.n+" i "+c.n+" fick ingen el och flyttar.");toast(l.n+" flyttar på grund av elbrist.");}else S.log.unshift(y+": "+l.n+" i "+c.n+" får för lite el. De flyttar om det inte blir bättre.");}
 else l.miss=0;});}
function derEv(){return{id:"dereg",t:S.monopol?"EU kräver fortfarande en öppen elmarknad":"Elmarknaden ska avregleras",x:()=>(S.monopol?"Sverige har behållit statens monopol och EU dömer ut böter varje år. ":"")+"Riksdagen vill att el ska handlas på en öppen marknad, Nord Pool. Producenter konkurrerar och priset sätts på börsen. Staten kan då också sälja kraftverk till privata bolag. Behåller du monopolet bryter Sverige mot EU:s regler från 1998 och riskerar böter.",
 c:[{l:"Avreglera elmarknaden",f:S=>{S.dereg=1;S.monopol=0;S.volat=Math.max(S.volat,1.2);}},{l:"Behåll statens monopol",f:S=>{S.monopol=1;S.derNext=S.y+3;S.rykte-=1;}}]};}
function zonEv(){return{id:"zonval",t:S.zoneRefuse?"EU kräver igen att Sverige delas i elområden":"Ska Sverige delas in i elområden?",x:()=>"Danmark har anmält Sverige till EU-kommissionen. När ledningarna söderut är fulla begränsas exporten för att hålla nere priset i södra Sverige. EU föreslår att Sverige delas in i fyra elområden, SE1–SE4, med olika priser. Då blir elen billigare i norr och dyrare i söder, men ingen export stoppas. Väljer du ett enda område måste snitten söderut ha ledig kapacitet. Annars blir det anmälan och böter.",
 c:[{l:"Dela in Sverige i fyra elområden",f:S=>{S.zones=1;S.zoneRefuse=0;S.log.unshift(S.y+": Sverige delas in i elområdena SE1–SE4.");}},{l:"Behåll ett elområde och bygg bort flaskhalsarna",f:S=>{S.zoneRefuse=1;S.zonNext=S.y+3;S.zStrike=0;}}]};}
const hasNuc=S=>S.plants.some(p=>p.k==="karn")||(S.fond||0)>0||S.proj.some(j=>j.k==="karn");
const KAV=[
 {id:"kav1",y:1977,t:"Villkorslagen: vad gör vi med kärnavfallet?",x:"Använt kärnbränsle är farligt i 100 000 år. Riksdagen diskuterar en lag som säger att nya reaktorer bara får laddas om det finns en helt säker metod för slutförvar.",
  c:[{l:"Kräv en säker metod först (+förtroende, kärnkraft tar ett år längre att bygga)",f:S=>{S.villkor="strikt";S.rykte+=5;}},{l:"Bygg först och lös avfallet senare (−förtroende, dyrare slutförvar)",f:S=>{S.villkor="las";S.rykte-=5;}}]},
 {id:"kav2",y:1985,t:"Mellanlager för använt kärnbränsle",x:"Bränslet från reaktorerna måste svalna i vattenbassänger i 30–40 år innan det kan slutförvaras. Ett centralt mellanlager kostar 300 Mkr, som tas ur kärnavfallsfonden.",
  c:[{l:"Bygg mellanlagret",f:S=>{S.clab=1;fondPay(300);}},{l:"Låt kraftverken lagra själva (−förtroende, dyrare rivning)",f:S=>{S.clab=0;S.rykte-=3;}}]},
 {id:"kav3",y:1992,t:"Utredning: var ska slutförvaret ligga?",x:"Kärnbränslet ska kapslas in i kopparkapslar och placeras 500 meter ned i urberget. Var i Sverige ska det ske? En bred utredning med förstudier i flera kommuner tar tid men skapar förtroende.",
  c:[{l:"Förstudier i flera kommuner (150 Mkr ur fonden, +förtroende)",f:S=>{S.kavUtr="bred";fondPay(150);S.rykte+=4;}},{l:"Välj plats snabbt (billigare, risk för protester)",f:S=>{S.kavUtr="snabb";fondPay(40);S.rykte-=4;}}]},
 {id:"kav4",y:2009,t:"Platsval för slutförvaret",x:"Två kommuner återstår efter utredningen. Båda har kärnkraft sedan tidigare och lokalt stöd. Vilken plats väljer du?",
  c:[{l:"Forsmark i Östhammar: tätare berg, lägre kostnad",f:S=>{S.kavPlats="Forsmark";S.slutfCost=0.9;}},{l:"Laxemar vid Oskarshamn: nära mellanlagret, starkare lokalt stöd",f:S=>{S.kavPlats="Oskarshamn";S.slutfCost=1.0;S.rykte+=2;}}]},
 {id:"kav5",y:2022,t:"Regeringen beslutar om slutförvaret",x:S=>"Mark- och miljödomstolen och Strålsäkerhetsmyndigheten har prövat ansökan om slutförvar i "+(S.kavPlats||"den valda kommunen")+". Nu ska regeringen fatta beslut. Bygget kostar 1 200 Mkr ur kärnavfallsfonden.",
  c:[{l:"Ge tillstånd att bygga",f:S=>{S.slutf=1;if(!S.done.includes("kav5"))S.done.push("kav5");fondPay(1200);S.rykte+=3;S.log.unshift(S.y+": Bygget av slutförvaret i "+(S.kavPlats||"den valda kommunen")+" börjar.");}},{l:"Skjut upp beslutet (−förtroende, rivning av kärnkraft blir dyrare)",f:S=>{S.slutf=0;S.rykte-=4;S.kavNext=S.y+5;}}]}
];
function hasNucDecided(){return S.done.includes("kav4")&&S.slutf!==1;}
function fondPay(v){const f=Math.min(S.fond||0,v);S.fond=(S.fond||0)-f;const rest=v-f;if(rest>0){S.cash-=rest;yrAdd("dec",rest);S.log.unshift(S.y+": Kärnavfallsfonden räckte inte. "+fmt(rest)+" Mkr togs ur kassan.");}}
function kavEv(){if(!hasNuc(S))return null;for(const e of KAV){if(S.done.includes(e.id))continue;if(e.id==="kav5"&&S.slutf===0&&S.y<(S.kavNext||0))return null;if(S.y>=e.y)return e;return null;}return null;}
function policyEv(){
 {const k=kavEv();if(k){if(k.id!=="kav5")S.done.push(k.id);return k;}}
 if(S.y>=1996&&!S.dereg&&S.y>=(S.derNext||1996))return derEv();
 if(S.y>=2009&&!S.zones&&S.y>=(S.zonNext||2009))return zonEv();
 return null;}
function getEv(id){if(id&&id.startsWith("val"))return{id:id,t:"Valresultat "+id.slice(3),x:()=>S.log.find(l=>l.startsWith(id.slice(3)+": Val"))||"Valet är avgjort.",c:[{l:"Förstått",f:S=>{}}]};{const k=KAV.find(e=>e.id===id);if(k)return k;}if(id==="dereg")return derEv();if(id==="zonval")return zonEv();if(id&&id.startsWith("ind_")){const d=IND.concat(S.indX||[]).find(i=>"ind_"+i.id===id);return d?indEv(d):null;}
 if(id&&id.startsWith("avtal_"))return offerEv(id.slice(6));
return EV.find(e=>e.id===id)||null;}
function nextOffer(){for(const id of ["DK","FI","DE"]){if(S.y<CONTRACT[id].from||hasCtr(id))continue;const o=(S.offer&&S.offer[id])||{n:0,next:0};if(S.ctr&&S.ctr[id]===2)continue;if(o.n<3&&S.y>=(o.next||0))return offerEv(id);}return null;}
const EV=[
 {id:"varv",y:1977,t:"Varvskrisen",x:"Varven i Göteborg läggs ner. Elbehovet i staden minskar med 25 MW. Har du byggt för mycket där kan du få överskott.",c:[{l:"Förstått",f:S=>{const c=S.cities.find(q=>q.n==="Göteborg");if(c)S.loads.push({id:"varv",c:c.id,n:"Varven läggs ner",mw:-25,on:S.y,k:"Nedläggning"});}}]},
 {id:"effekt",y:1990,t:"Lågenergilampor och värmepumpar",x:"Ny teknik gör att hushållen behöver mindre el för samma nytta. Staten kan skynda på med bidrag.",c:[{l:"Bidrag till effektivisering (−5 % elbehov, 150 Mkr)",f:S=>{S.eff=Math.min(0.15,(S.eff||0)+0.05);S.cash-=150;}},{l:"Låt marknaden sköta det (−2 %)",f:S=>{S.eff=Math.min(0.15,(S.eff||0)+0.02);}}]},
 {id:"elbil",y:2023,t:"Elbilar och värmepumpar ökar elbehovet",x:"Transporter och uppvärmning går över till el. Elbehovet per person väntas öka kraftigt fram till 2050. Bygg ut i tid.",c:[{l:"Förstått",f:S=>{}}]},
 {id:"eu",y:1995,t:"Sverige går med i EU",x:"Sverige blir medlem i EU och den gemensamma elmarknaden. Avtal med grannländer blir nu bindande: den som inte levererar kan anmälas till EU-kommissionen och till slut dömas av EU-domstolen.",c:[{l:"Förstått",f:S=>{}}]},
 {id:"euint",y:2002,t:"EU kräver fler utlandsförbindelser",x:"EU vill knyta ihop medlemsländernas elnät. Sverige ska ha minst 600 MW ledningskapacitet till grannländerna senast 2015. Annars kan EU-domstolen döma ut böter.",c:[{l:"Vi bygger ut",f:S=>{S.euReq=1;S.rykte+=2;}},{l:"Vi avvaktar",f:S=>{S.euReq=1;S.rykte-=2;}}]},
 {id:"vatt",y:1918,t:"Vattenlagen",x:"Fallrättsägare får bygga vattenkraft. Hur snabbt ska tillstånden gå?",c:[{l:"Snabb prövning",f:S=>{S.natMult*=1.3;S.rykte-=3;}},{l:"Noggrann prövning (+2 år)",f:S=>{S.permitAdd+=2;S.natMult*=0.8;S.rykte+=5;}}]},
 {id:"alv",y:1952,t:"Norrlandsälvarna",x:"Stora älvar kan byggas ut. Ska en hel älv användas?",c:[{l:"Bygg ut (billigare, mer natur)",f:S=>{S.costMult*=0.95;S.natMult*=1.5;S.rykte-=8;}},{l:"Skydda älven (dyrare, bättre rykte)",f:S=>{S.natMult*=0.6;S.rykte+=10;}}]},
 {id:"olj",y:1973,t:"Oljekrisen",x:"Oljepriset fyrdubblas. Vad satsar Sverige på?",c:[{l:"Kärnkraft",f:S=>{S.nuc="bygg";S.rykte-=2;}},{l:"Energisparande (långsammare tillväxt)",f:S=>{S.saving=true;S.res+=20;}}]},
 {id:"folk",y:1980,t:"Folkomröstningen om kärnkraft",x:"Tre alternativ. Vilket gäller?",c:[{l:"Avveckla",f:S=>{S.nuc="avveckla";S.rykte+=3;}},{l:"Fasa ut i takt med ersättning",f:S=>{S.nuc="fasa";}},{l:"Bygg ut",f:S=>{S.nuc="bygg";}}]},
 {id:"barse",y:1999,t:"Barsebäck 1 stängs",x:"Ett kärnkraftverk stängs. Dina kärnkraftsanläggningar minskar med 30 %.",c:[{l:"Förstått",f:S=>{S.plants.forEach(p=>{if(p.k==="karn")p.mw=Math.round(p.mw*0.7);});}}]},
 {id:"red",y:2009,t:"EU:s förnybartdirektiv blir bindande",x:"EU kräver att en växande del av elen kommer från förnybara källor: vatten, vind, sol och bioenergi. Din egen produktion ska vara minst 50 % förnybar år 2020, 65 % år 2030 och 75 % från 2040. Den som ligger under målet får böter varje år. Det går inte att satsa på ett enda kraftslag.",c:[{l:"Satsa på förnybart (stödet höjs till minst 35 %, +förtroende)",f:S=>{S.budget.Stöd=Math.max(S.budget.Stöd,35);S.rykte+=4;S.red=1;}},{l:"Vi tar det när det kommer",f:S=>{S.red=1;}}]},
 {id:"co2",y:2020,t:"Koldioxidpriset höjs",x:"Utsläppspriset stiger kraftigt. Vad gör du?",c:[{l:"Ersätt kol och gas (+förtroende)",f:S=>{S.co2P=600;S.rykte+=2;}},{l:"Låt marknaden styra",f:S=>{S.co2P=500;}}]},
 {id:"vgas",y:2030,t:"Vätgasstrategi",x:"Staten vill satsa på vätgas. Investerar du i forskning?",c:[{l:"Satsa forskning (+30 poäng)",f:S=>{S.res+=30;}},{l:"Avvakta",f:S=>{}}]},
 {id:"nat",y:2050,t:"Nätkris",x:"Flaskhalsarna kostar pengar och avbrott.",c:[{l:"Skynda på nätet (+100 MW på alla kablar)",f:S=>{S.cables.forEach(e=>{e.cap+=100;});S.rykte-=2;}},{l:"Låt marknaden lösa det",f:S=>{S.volat=1.5;}}]},
 {id:"fus",y:2070,t:"Fusionsforskningen",x:S=>S.res>=80?"Forskningen har gett fusionen en chans, men den är långt från kommersiell drift.":"Fusion är fortfarande långt borta. Forskningspoängen räcker inte.",c:[{l:"Ok",f:S=>{}}]}
];
const CHANCE=[{p:0.05,t:"Torrår",x:"Vattenkraften ger 30 % mindre i två år.",f:S=>{S.hydroDry=2;}},{p:0.05,t:"Kallvinter",x:"Efterfrågan ökar 6 % i vintern.",f:S=>{S.cold=1;}},{p:0.04,t:"Grannlandet dyrt",x:"Elpriserna i utlandet är högre ett år.",f:S=>{S.nbMult=1.3;}}];

const LANDS=Object.keys(POLY);
const SCACHE={};
function pathOf(ctx,pts){ctx.beginPath();pts.forEach((q,i)=>{const p=P(q[0],q[1]);i?ctx.lineTo(p.x,p.y):ctx.moveTo(p.x,p.y);});ctx.closePath();}
function pointIn(poly,lo,la){let c=false;for(let i=0,j=poly.length-1;i<poly.length;j=i++){const a=poly[i],b=poly[j];if(((a[1]>la)!==(b[1]>la))&&(lo<(b[0]-a[0])*(la-a[1])/(b[1]-a[1])+a[0]))c=!c;}return c;}
function isLand(lo,la){return LANDS.some(k=>pointIn(POLY[k],lo,la));}
function isMount(lo,la){return isLand(lo,la)&&((lo<13.2&&la>61.2)||(lo<16&&la>65.0)||(lo<19.5&&la>67.0));}
function distLines(lo,la,lines){let best=99;for(const L of lines)for(let i=0;i<L.length-1;i++){const a=L[i],b=L[i+1];const dx=b[0]-a[0],dy=b[1]-a[1];const l2=dx*dx+dy*dy||1;let t=((lo-a[0])*dx+(la-a[1])*dy)/l2;t=clamp(t,0,1);best=Math.min(best,Math.hypot(lo-(a[0]+dx*t),(la-(a[1]+dy*t))*2));}return best;}
function seaWithin(lo,la,r){for(let k=0;k<8;k++){const an=k*Math.PI/4;if(!isLand(lo+Math.cos(an)*r,la+Math.sin(an)*r*0.5))return true;}return false;}

let S,pendingEv=null,mode="info",sel=null,pend=null,mouse=null,timer=null;
const ctx=$("cv").getContext("2d");

function fresh(){
 const cities=CITY0.map((c,i)=>({id:"c"+i,n:c.n,lo:c.lo,la:c.la,pop:c.pop,lc:c.lc,happy:60,served:1,lit:false,D:0}));
 return{y:1900,cash:400,cities:cities,subs:[],plants:[],cables:[],nid:1,res:0,nuc:"fasa",co2P:0,rykte:50,nat:0,natMult:1,costMult:1,volat:1,permitAdd:0,saving:false,bo:0,profitTot:0,budget:{Nät:25,Forskning:20,Stöd:20,Beredskap:25,Effektivisering:10},eff:0,loads:[],bered:0,subsidy:0,lastAvg:30,hist:[],log:[],done:[],proj:[],nbP:{NO:22,FI:30,DK:38,DE:55},cityP:{},fond:0,pendingId:null,over:false,stateInc:0,cold:0,nbMult:1,hydroDry:0,hydroMult:1,elcert:false,nojd:60,reqs:[]};
}
function siteNodes(){return S.proj.filter(j=>(j.t==="plant"||j.t==="sub")&&j.nid&&j.lo!=null).map(j=>({id:j.nid,lo:j.lo,la:j.la,n:(j.t==="plant"?PL[j.k].n:"Ställverk")+" (byggs)",site:1,proj:j}));}
function nodeById(id){return BORDERS.find(b=>b.id===id)||S.cities.find(c=>c.id===id)||S.subs.find(c=>c.id===id)||S.plants.find(c=>c.id===id)||(S.ruins||[]).find(c=>c.id===id)||siteNodes().find(c=>c.id===id)||null;}
function nodeNear(lo,la,r){return S.cities.concat(S.subs,S.plants,BORDERS).find(n=>Math.hypot(n.lo-lo,(n.la-la)*2)<r)||null;}
function rd(){return 1-Math.min(0.2,S.res/1000);}
function fuelOf(k,y){y=y||S.y;const tx=(oppActive("fossilskatt")&&(k==="kol"||k==="olja"||k==="gas"))?20:0;return tx+fuelBase(k,y);}
function fuelBase(k,y){if(k==="olja")return y<1973?12:y<1986?48:y<2020?35:75;if(k==="gas")return y<1973?40:y<2020?55:70;return PL[k].fuel;}
function co2c(P_,g){return P_*g/10000;}
function basePrice(y){return y<1950?30:y<1980?36:y<2010?34:32;}
function coTons(y){return y<1990?300:y<2010?150:40;}
const PCK=[[1900,0.5],[1920,0.6],[1950,0.85],[1970,1.25],[1987,1.5],[2010,1.45],[2025,1.5],[2050,1.75],[2100,1.9]];
function perCap(y){for(let i=0;i<PCK.length-1;i++){const a=PCK[i],b=PCK[i+1];if(y<=b[0])return a[1]+(b[1]-a[1])*clamp((y-a[0])/(b[0]-a[0]),0,1);}return PCK[PCK.length-1][1];}
function popGrowth(y){return y<1950?0.0065:y<1970?0.008:y<2000?0.003:y<2025?0.008:y<2060?0.004:0.001;}
function loadAt(cid,y){return (S.loads||[]).filter(l=>l.c===cid&&l.on<=y&&!l.closed).reduce((a,l)=>a+l.mw,0);}
const ZB=[64.6,60.9,57.0];const ZN=["SE1","SE2","SE3","SE4"];
const ZLBL=[{z:1,lo:20.6,la:66.9},{z:2,lo:15.6,la:62.9},{z:3,lo:15.2,la:59.0},{z:4,lo:14.3,la:56.25}];
function zoneOf(n){if(!n||BORDERS.includes(n))return 0;const la=n.la;return la>=ZB[0]?1:la>=ZB[1]?2:la>=ZB[2]?3:4;}
function cityDem(c,y){return Math.max(0,c.pop*perCap(y)*(1-(S.eff||0))*(S.saving?0.97:1)+loadAt(c.id,y));}
function unlocked(k){const p=PL[k];if(S.y<p.u)return false;if(p.need==="res"&&S.res<80)return false;if(p.need==="nuc"&&S.nuc!=="bygg")return false;if(k==="karn"&&oppActive("karnstopp"))return false;return true;}
function ruinNear(lo,la){return (S.ruins||[]).some(r=>!r.clear&&Math.hypot(r.lo-lo,(r.la-la)*2)<0.35);}
function canPlaceSite(k,lo,la){const p=PL[k];const sv=S.ruins;S.ruins=(sv||[]).filter(r=>!(r.clear&&Math.hypot(r.lo-lo,(r.la-la)*2)<0.05));const why=canPlace(k,lo+0.0,la);S.ruins=sv;return why&&why.startsWith("Platsen är upptagen")?null:why;}
function canPlace(k,lo,la){
 const p=PL[k];
 if(!isLand(lo,la))return "Inte på vatten.";
 if(ruinNear(lo,la))return "Här ligger ett nedlagt kraftverk. Sanera platsen först (tryck på den med Info).";
 if(nodeNear(lo,la,0.35))return "Platsen är upptagen.";
 if(p.place==="river"&&distLines(lo,la,RIVERS)>0.6)return "Vattenkraft kräver älv nära.";
 if(p.place==="coast"&&!seaWithin(lo,la,0.3))return p.n+" kräver kustläge.";
 if(p.place==="wind"&&!(seaWithin(lo,la,0.4)||isMount(lo,la)))return "Vind kräver kust eller bergsrygg.";
 if(p.place==="land"&&isMount(lo,la))return "Inte i bergen.";
 if(p.place==="city"&&!S.cities.some(c=>Math.hypot(c.lo-lo,(c.la-la)*2)<1.0))return "Måste ligga nära en stad.";
 return null;
}
function toast(m){const t=$("toast");t.textContent=m;t.classList.add("on");clearTimeout(t._h);t._h=setTimeout(()=>t.classList.remove("on"),2600);}
function snap(){try{window.claude&&window.claude.hot&&window.claude.hot.snapshot&&window.claude.hot.snapshot(()=>S);}catch(e){}}
function cableLen(a,b){const A=P(a.lo,a.la),B=P(b.lo,b.la);return Math.hypot(A.x-B.x,A.y-B.y);}
function isAnyLand(lo,la){return isLand(lo,la)||Object.keys(FOREIGN).some(k=>pointIn(FOREIGN[k],lo,la));}
function seaFrac(a,b){let s=0;const n=40;for(let i=0;i<=n;i++){const lo=a.lo+(b.lo-a.lo)*i/n,la=a.la+(b.la-a.la)*i/n;if(!isAnyLand(lo,la))s++;}return s/(n+1);}
function overSea(a,b){return seaFrac(a,b)>0.1;}
function cableCost(a,b,t){const len=cableLen(a,b);const sf=seaFrac(a,b);return{len:len,cost:len*CT[t].cpu*(1+(t==="hvdc"?0.3:1.5)*sf)};}

/* Ekonomi, dispatch och flöden */
function dijkstra(src){
 const dist={},prev={},done={};dist[src]=0;
 while(true){
  let u=null,ud=Infinity;
  for(const id in dist){if(!done[id]&&dist[id]<ud){u=id;ud=dist[id];}}
  if(u===null)break;
  done[u]=true;
  for(const e of S.cables){
   if(e.cap-e.used<=1e-6)continue;
   let v=null;if(e.a===u)v=e.b;else if(e.b===u)v=e.a;if(!v)continue;
   const nd=ud+e.len;
   if(dist[v]===undefined||nd<dist[v]){dist[v]=nd;prev[v]=[u,e];}
  }
 }
 return{dist,prev};
}
function route(src,amount,remOf,onFlow){
 let left=amount,guard=0;
 while(left>1e-6&&guard++<300){
  const{dist,prev}=dijkstra(src);
  let best=null,bd=Infinity,brem=0;
  for(const id in dist){const rem=remOf(id);if(rem>1e-6&&dist[id]<bd){best=id;bd=dist[id];brem=rem;}}
  if(best===null)break;
  const path=[];let cur=best;
  while(cur!==src){const pr=prev[cur];if(!pr)break;path.push({e:pr[1],from:pr[0]});cur=pr[0];}
  if(cur!==src)break;
  let b=Math.min(left,brem);
  for(const st of path)b=Math.min(b,st.e.cap-st.e.used);
  if(b<=1e-6)break;
  for(const st of path){st.e.used+=b;st.e.f+=(st.e.a===st.from?b:-b);}
  onFlow(best,b);
  left-=b;
 }
 return amount-left;
}
let SC=1,SEA=-1;
const SEAS_D=[1.15,0.85],SEAS_CF={vind:[1.25,0.75],sol:[0.3,1.7],vatten:[0.8,1.2]};
function seaCf(k){return SEA<0?1:((SEAS_CF[k]||[1,1])[SEA]);}
function simYear(sc,sea){SC=sc||1;SEA=sea===undefined?-1:sea;
 const y=S.y;
 S.cables.forEach(e=>{e.used=0;e.f=0;});
 const dem={};S.cities.forEach(c=>{dem[c.id]=cityDem(c,y)*(S.cold?1.06:1)*(SEA<0?1:SEAS_D[SEA]);c.D=dem[c.id];});
 const nbP={};BORDERS.forEach(b=>{const era=y<1950?0.5:y<1990?0.8:y<2010?1:1.1;const sea=[1.1,0.95,0.85,1][Math.floor(Math.random()*4)];nbP[b.id]=Math.round(b.base*era*sea*S.nbMult*(0.92+Math.random()*0.16)*10)/10;});
 S.nbP=nbP;
 const remD={};const cityIds=new Set(S.cities.map(c=>c.id));
 S.cities.forEach(c=>{remD[c.id]=dem[c.id];});
 BORDERS.forEach(b=>{remD[b.id]=hasCtr(b.id)?CONTRACT[b.id].mw:0;});
 const isCityOrContract=id=>(cityIds.has(id)||BORDERS.some(b=>b.id===id))&&remD[id]>1e-6?remD[id]:0;
 const cityOnly=id=>cityIds.has(id)&&remD[id]>1e-6?remD[id]:0;
 const srcs=[];
 S.plants.forEach(p=>{const q=PL[p.k];srcs.push({id:p.id,cost:fuelOf(p.k,y)+co2c(S.co2P,q.co2),avail:p.mw*q.cf*seaCf(p.k)*(p.down?0.5:1)*(p.k==="vatten"?S.hydroMult:1),pl:p,priv:!!p.priv});});
 S.cities.forEach(c=>{if(c.off)return;srcs.push({id:c.id,cost:basePrice(y)*c.lc*(SEA===0?1.15:SEA===1?0.85:1)+co2c(S.co2P,coTons(y)),avail:Math.max(0,dem[c.id]-Math.max(0,loadAt(c.id,y)))*(1.2+Math.min(0.25,S.bered/400)),base:true});});
 srcs.sort((a,b)=>a.cost-b.cost);
 const deliv=[];
 const ctrOnly=id=>BORDERS.some(b=>b.id===id)&&remD[id]>1e-6?remD[id]:0;
 /* 1. Avtalad export går först: dina kraftverk levererar till grannländer med avtal. */
 const usedC={};
 for(const s of srcs){if(s.base||s.priv)continue;const cost=s.cost;
  usedC[s.id]=route(s.id,s.avail,ctrOnly,(tgt,b)=>{remD[tgt]-=b;deliv.push({src:s.id,tgt:tgt,amt:b,cost:cost,player:true,ctr:true});});}
 /* 2. Export när grannen betalar tydligt mer än det egna elområdet. El som bara du kan leverera (industri, nya samhällen) hålls kvar. */
 const usedE={};
 {const reserve=S.cities.reduce((a,c)=>{const baseAv=c.off?0:Math.max(0,dem[c.id]-Math.max(0,loadAt(c.id,y)))*(1.2+Math.min(0.25,S.bered/400));return a+Math.max(0,dem[c.id]-baseAv);},0);
  let budget=Math.max(0,srcs.filter(s=>!s.base&&!s.priv).reduce((a,s)=>a+s.avail-(usedC[s.id]||0),0)-reserve*1.1);
  const exportTo=id=>{const b=BORDERS.find(q=>q.id===id);return b&&!(b.open&&y<b.open)?b:null;};
  for(const s of srcs){if(s.base||s.priv||budget<=1e-6)continue;const p=s.pl,z=zoneOf(p),repl=Math.max(0,...S.cities.filter(c=>!c.off&&(!S.zones||zoneOf(c)===z)).map(c=>basePrice(y)*c.lc*(SEA===0?1.15:SEA===1?0.85:1)+co2c(S.co2P,coTons(y)))),dom=Math.max((S.zones&&S.zoneP?S.zoneP[z]:S.sysP)||0,repl),cost=s.cost;
   const av=Math.min(s.avail-(usedC[s.id]||0),budget);if(av<=1e-6)continue;
   const got=route(s.id,av,id=>{const b=exportTo(id);return b&&nbP[id]>Math.max(dom,cost)+3?Infinity:0;},(tgt,b)=>{deliv.push({src:s.id,tgt:tgt,amt:b,cost:cost,player:true,exp:true});});
   usedE[s.id]=got;budget-=got;}}
 /* 3. Resten går till svenska städer. */
 for(const s of srcs){
  const cost=s.cost,av=s.avail-(usedC[s.id]||0)-(usedE[s.id]||0);if(av<=1e-6)continue;
  route(s.id,av,s.base?cityOnly:isCityOrContract,(tgt,b)=>{if(remD[tgt]!==undefined)remD[tgt]-=b;deliv.push({src:s.id,tgt:tgt,amt:b,cost:cost,player:!s.base&&!s.priv});});
 }
 /* 4. Saknas el till ett avtal kan andra svenska producenter täcka med sitt överskott. */
 for(const s of srcs){if(!s.base)continue;const usedB=deliv.reduce((a,d)=>a+(d.src===s.id?d.amt:0),0),spare=s.avail-usedB;if(spare<=1e-6)continue;
  route(s.id,spare,ctrOnly,(tgt,b)=>{remD[tgt]-=b;deliv.push({src:s.id,tgt:tgt,amt:b,cost:s.cost,player:false,ctr:true,other:true});});}
 {S.ctrDel={};BORDERS.forEach(b=>{if(!hasCtr(b.id))return;const own=deliv.filter(d=>d.tgt===b.id&&d.ctr&&d.player).reduce((a,d)=>a+d.amt,0),oth=deliv.filter(d=>d.tgt===b.id&&d.other).reduce((a,d)=>a+d.amt,0);
  const linked=S.cables.some(e=>e.a===b.id||e.b===b.id);S.ctrDel[b.id]={own:Math.round(own),other:Math.round(oth),need:CONTRACT[b.id].mw,linked:linked};});}
 BORDERS.forEach(b=>{
  route(b.id,1e9,cityOnly,(tgt,amt)=>{remD[tgt]-=amt;deliv.push({src:b.id,tgt:tgt,amt:amt,cost:nbP[b.id],player:false});});
 });
 BORDERS.forEach(b=>{
  const un=remD[b.id];
  if(hasCtr(b.id)&&SEA!==0){S.miss=S.miss||{};if(un>0.5){S.miss[b.id]=(S.miss[b.id]||0)+1;const m_=S.miss[b.id];S.rykte-=1;
   if(y<1995){if(m_>=3){S.ctr[b.id]=0;S.offer=S.offer||{};S.offer[b.id]={n:1,next:y+10};S.log.unshift(y+": "+b.n+" har tröttnat och säger upp avtalet.");}else S.log.unshift(y+": "+b.n+" fick "+fmt(un)+" MW för lite och är missnöjt ("+m_+" av 3 år).");}
   else if(m_===1){S.log.unshift(y+": "+b.n+" fick "+fmt(un)+" MW för lite och anmäler Sverige till EU-kommissionen. Leverera nästa år för att undvika böter.");toast(b.n+" har anmält dig till EU-kommissionen.");}
   else{const pen=un*8760*SC*nbP[b.id]*0.25/1e5;S.cash-=pen;yrAdd("pen",pen);S.log.unshift(y+": EU-domstolen dömer dig att betala "+fmt(pen)+" Mkr till "+b.n+" för utebliven leverans.");toast("EU-domstolen: böter "+fmt(pen)+" Mkr.");}}
  else S.miss[b.id]=0;}
 });
 const cityP={};
 S.cities.forEach(c=>{
  let mx=0;deliv.forEach(d=>{if(d.tgt===c.id&&d.cost>mx)mx=d.cost;});
  const un=remD[c.id];
  const glut=S.bal?clamp(S.bal.spill/Math.max(1,S.bal.dem),0,0.6):0;
  if(un>0.5)mx=300;else mx=Math.max(mx*(1-glut*0.5),(basePrice(y)*0.65*(SEA===0?1.18:SEA===1?0.82:1)+co2c(S.co2P,coTons(y))*0.3)*(1-glut*0.8));
  cityP[c.id]=Math.max(1,Math.round(mx*10)/10);
  c.served=dem[c.id]>0?clamp(1-un/dem[c.id],0,1):1;
  if(un>dem[c.id]*0.01)S.bo++;
 });
 {const zs={1:[],2:[],3:[],4:[]};S.cities.forEach(c=>{if(c.served>=0.5)zs[zoneOf(c)].push(c);});
  const zp={};let nd=0,np=0;
  for(const z of [1,2,3,4]){const L=zs[z];if(!L.length){zp[z]=null;continue;}const mx=Math.max(...L.map(c=>cityP[c.id]));const w=L.reduce((a,c)=>a+dem[c.id],0)||1;const av=L.reduce((a,c)=>a+cityP[c.id]*dem[c.id],0)/w;
   zp[z]=Math.round((0.5*mx+0.5*av)*(1+(Math.random()-0.5)*0.12*S.volat)*10)/10;nd+=w;np+=zp[z]*w;}
  const sys=Math.round(np/Math.max(1,nd)*10)/10;
  for(const z of [1,2,3,4])if(zp[z]==null)zp[z]=sys;
  S.zoneP=zp;S.sysP=sys;
  if(oppActive("pristak")){for(const z of [1,2,3,4])zp[z]=Math.min(zp[z],35);S.sysP=Math.min(S.sysP,35);}
  S.cities.forEach(c=>{if(c.served>=0.5)cityP[c.id]=S.zones?zp[zoneOf(c)]:S.sysP;});
  const sn={1:{cap:0,flow:0},2:{cap:0,flow:0},3:{cap:0,flow:0}};
  S.cables.forEach(e=>{const za=zoneOf(nodeById(e.a)),zb=zoneOf(nodeById(e.b));if(!za||!zb||za===zb)return;const lo_=Math.min(za,zb),hi=Math.max(za,zb);for(let k=lo_;k<hi;k++){sn[k].cap+=e.cap;sn[k].flow+=Math.abs(e.f||0);}});
  S.snitt=sn;}
 S.cities.forEach(c=>{
  const pf=cityP[c.id]<=20?1:cityP[c.id]<=40?0.9:cityP[c.id]<=70?0.8:0.7;
  const hn=clamp(Math.round(c.served*100*pf-(c.served<0.99?10:0)),0,100);
  c.happy=Math.round((c.happy*0.4)+hn*0.6);
  c.lit=c.served>0.95;
 });
 S.cityP=cityP;
 {const cityIds2=new Set(S.cities.map(c=>c.id)),BID=new Set(BORDERS.map(b=>b.id));let own=0,loc=0,imp=0,exp=0;
  deliv.forEach(d=>{if(cityIds2.has(d.tgt)){if(BID.has(d.src))imp+=d.amt;else if(d.player)own+=d.amt;else loc+=d.amt;}else if(BID.has(d.tgt)&&d.player)exp+=d.amt;});
  const demT=Object.values(dem).reduce((a,b)=>a+b,0)||1;let un=0;const outC=[],noLink=[];S.cities.forEach(c=>{const u=Math.max(0,remD[c.id]||0);un+=u;if(u>dem[c.id]*0.01){outC.push(c.n);if(!S.cables.some(e=>e.a===c.id||e.b===c.id))noLink.push(c.n);}});
  const capOwn=srcs.filter(x=>x.pl).reduce((a,x)=>a+x.avail,0);const spill=Math.max(0,capOwn-own-exp);
  const f=50-clamp(un/demT*4,0,1.3)+clamp(spill/demT*0.5,0,0.45);
  S.bal={own:Math.round(own),loc:Math.round(loc),imp:Math.round(imp),exp:Math.round(exp),dem:Math.round(demT),un:Math.round(un),spill:Math.round(spill),f:Math.round(f*100)/100,out:outC,noLink:noLink};
  if(outC.length)S.log.unshift(y+": Avbrott i "+outC.slice(0,5).join(", ")+(outC.length>5?" med flera":"")+". Frekvensen föll till "+fmt(f,2)+" Hz.");}
 S.plants.forEach(p=>{
  const q=PL[p.k];const cost=fuelOf(p.k,y)+co2c(S.co2P,q.co2);
  if(p.priv)return;const av=(srcs.find(s=>s.id===p.id)||{avail:0}).avail;
  const used=deliv.reduce((a,d)=>a+(d.src===p.id?d.amt:0),0);
  const rem=Math.max(0,av-used);
  route(p.id,rem,id=>BORDERS.some(b=>b.id===id)&&S.nbP[id]>cost+2?Infinity:0,(tgt,amt)=>{deliv.push({src:p.id,tgt:tgt,amt:amt,cost:cost,player:true,exp:true});});
 });
 let rev=0,fuel=0,co2=0,co2t=0,ren=0;const out={};S.plants.forEach(p=>{p.rev=0;});
 deliv.forEach(d=>{
  if(!d.player)return;
  const p=S.plants.find(q=>q.id===d.src);if(!p)return;const q=PL[p.k];
  const mwh=d.amt*8760*SC;
  const isB=BORDERS.some(b=>b.id===d.tgt);
  const price=(d.exp||isB)?S.nbP[d.tgt]:(S.zones?S.zoneP[zoneOf(p)]:cityP[d.tgt]);
  rev+=mwh*(price+(q.ren?S.subsidy:0))/1e5;
  fuel+=mwh*fuelOf(p.k,y)/1e5;co2+=mwh*co2c(S.co2P,q.co2)/1e5;co2t+=mwh*q.co2/1000;if(q.ren)ren+=mwh;
  out[p.id]=(out[p.id]||0)+d.amt;
  p.rev=(p.rev||0)+mwh*(price+(q.ren?S.subsidy:0))/1e5;
 });
 S.plants.forEach(p=>{if(!p.priv)p.out=out[p.id]||0;});
 S.plants.forEach(p=>{if(!p.priv)return;const q=PL[p.k];let r=0,f=0,o=0;
  deliv.forEach(d=>{if(d.src!==p.id)return;const mwh=d.amt*8760*SC,pr=BORDERS.some(b=>b.id===d.tgt)?S.nbP[d.tgt]:(S.zones?S.zoneP[zoneOf(p)]:cityP[d.tgt]);r+=mwh*pr/1e5;f+=mwh*(fuelOf(p.k,y)+co2c(S.co2P,q.co2))/1e5;o+=d.amt;});
  const res=r-f-SC*p.capex*(0.02+1/q.life);p.out=o;
  if(SEA===1){p.prev=(p.prev||0)+r;p.pres=(p.pres||0)+res;}else{p.prev=r;p.pres=res;}});
 const own_=S.plants.filter(p=>!p.priv);const fixed=SC*(own_.reduce((a,p)=>a+p.capex*(0.02+1/PL[p.k].life),0)+S.cables.reduce((a,e)=>a+e.cost*0.01,0)+S.subs.length*0.5);
 const avgift=SC*0.3*own_.length+co2t*150/1e6;
 const avs=SC*own_.filter(p=>p.k==="karn").reduce((a,p)=>a+p.mw,0)*0.4;
 S.fond=(S.fond||0)+avs;S.cash-=avs;
 let fh=0;if(S.zones)S.cables.forEach(e=>{const za=zoneOf(nodeById(e.a)),zb=zoneOf(nodeById(e.b));if(!za||!zb||za===zb)return;fh+=Math.abs(e.f||0)*8760*SC*Math.abs(S.zoneP[za]-S.zoneP[zb])/1e5;});
 const profit=rev+fh-fuel-co2-fixed-avgift;
 S.lastAvgift=Math.round(avgift*10)/10;S.lastAvs=Math.round(avs*10)/10;
 S.cash+=profit;S.profitTot+=profit;S.co2tot=(S.co2tot||0)+co2t;
 const servedC=S.cities.filter(c=>c.served>=0.5);const avg=servedC.reduce((a,c)=>a+cityP[c.id],0)/Math.max(1,servedC.length);
 const inc=Math.max(0,profit)*0.25+co2t*S.co2P/1e6;
 S.stateInc=Math.round(inc);
 const tot=Object.values(S.budget).reduce((a,b)=>a+b,0)||1;const sp={};
 for(const k in S.budget)sp[k]=inc*S.budget[k]/tot;
 S.cables.forEach(e=>{e.cap+=sp.Nät/Math.max(1,S.cables.length)*2;});
 S.res+=sp.Forskning*0.5;S.bered=sp.Beredskap;S.eff=Math.min(0.15,(S.eff||0)+(sp.Effektivisering||0)*0.0003);
 S.subsidy=Math.min(30,Math.round((sp.Stöd*1e6/Math.max(ren,1))/10*10)/10);
 S.nat=Math.max(0,S.nat-0.2*(sp.Stöd||0));
 const pop=S.cities.reduce((a,c)=>a+c.pop,0);
 S.nojd=Math.round(S.cities.reduce((a,c)=>a+c.pop*c.happy,0)/Math.max(1,pop));
 S.lastAvg=avg;
 const byType={};S.plants.forEach(p=>{if(p.out>0)byType[p.k]=(byType[p.k]||0)+p.out*8.76*SC;});
 {const RENW={vatten:1,vind:1,sol:1,sopa:0.5,vatgas:1};let tot=0,rn=0;S.mixTot=S.mixTot||{};S.plants.forEach(p=>{if(p.priv||!(p.out>0))return;const g_=p.out*8.76*SC;tot+=g_;rn+=g_*(RENW[p.k]||0);S.mixTot[p.k]=(S.mixTot[p.k]||0)+g_;});
  if(SEA===1){S.renT=(S.renT||0)+tot;S.renR=(S.renR||0)+rn;}else{S.renT=tot;S.renR=rn;}S.renShare=S.renT>0?S.renR/S.renT:0;}
 const cp=Object.entries(cityP).map(([id,v])=>[S.cities.find(c=>c.id===id),v]).filter(q=>q[0]);cp.sort((a,b)=>a[1]-b[1]);
 S.rep={y:y,rev:rev,fh:fh,zoneP:Object.assign({},S.zoneP),sysP:S.sysP,snitt:JSON.parse(JSON.stringify(S.snitt||{})),zones:!!S.zones,fuel:fuel,co2:co2,fixed:fixed,avgift:avgift,avs:avs,profit:profit,co2t:co2t,byType:byType,avg:avg,cheap:cp[0]&&[cp[0][0].n,cp[0][1]],dear:cp.length&&[cp[cp.length-1][0].n,cp[cp.length-1][1]],ren:ren,sub:S.subsidy,inc:S.stateInc,dem:S.bal&&S.bal.dem};
 const half={n:SEA===0?"Vinterhalvåret":SEA===1?"Sommarhalvåret":"Året",avg:avg,zoneP:Object.assign({},S.zoneP),sysP:S.sysP,dem:S.bal&&S.bal.dem,own:S.bal&&S.bal.own,un:S.bal&&S.bal.un};
 if(SEA===0){S.repH=Object.assign({},S.rep,{half:half});return;}
 if(SEA===1&&S.repH&&S.repH.y===y){const h=S.repH,r=S.rep;for(const k of ["rev","fh","fuel","co2","fixed","avgift","avs","profit","co2t","ren"])r[k]=(r[k]||0)+(h[k]||0);
  for(const k in h.byType)r.byType[k]=(r.byType[k]||0)+h.byType[k];r.avg=(r.avg+h.avg)/2;r.halves=[h.half,half];S.repH=null;}
 S.hist.push({y:y,avg:Math.round(S.rep.avg*10)/10,profit:Math.round(S.rep.profit),inc:S.stateInc,bo:S.bo,nat:Math.round(S.nat),nojd:S.nojd,cash:Math.round(S.cash)});
}
function borderCap(){return S.cables.filter(e=>BORDERS.some(b=>b.id===e.a||b.id===e.b)).reduce((a,e)=>a+e.cap,0);}
function euCheck(){euPolicy();euConn();}
function euPolicy(){
 if(S.monopol&&!S.dereg&&S.y>=1998){const f=80;S.cash-=f;yrAdd("eu",f);S.log.unshift(S.y+": EU dömer ut "+f+" Mkr i böter för att elmarknaden inte är öppen.");}
 if(S.zoneRefuse&&!S.zones&&S.y>=2011&&S.snitt){const bad=[1,2,3].some(k=>{const q=S.snitt[k];return !q||!q.cap||q.flow/q.cap>0.9;});
  if(!bad){S.zStrike=0;return;}S.zStrike=(S.zStrike||0)+1;
  if(S.zStrike===1){S.log.unshift(S.y+": Snitten söderut är fulla. Danmark anmäler Sverige till EU-kommissionen igen.");toast("Danmark har anmält Sverige för flaskhalsarna.");}
  else if(S.zStrike<4){const f=150;S.cash-=f;yrAdd("eu",f);S.log.unshift(S.y+": EU-domstolen dömer ut "+f+" Mkr för att exporten begränsas. Bygg stamnät söderut eller inför elområden.");}
  else{S.zones=1;S.zoneRefuse=0;S.log.unshift(S.y+": EU-domstolen tvingar Sverige att införa elområden.");toast("EU tvingar fram elområden SE1–SE4.");}}}
function euConn(){if(!S.euReq||S.y<2015)return;const cap=borderCap();if(cap>=600){if(S.euCase){S.euCase=0;S.log.unshift(S.y+": EU avslutar ärendet om utlandsförbindelser.");}return;}
 if(!S.euCase){S.euCase=1;S.log.unshift(S.y+": EU-kommissionen inleder ett överträdelseärende. Bara "+fmt(cap)+" av 600 MW till grannländer.");toast("EU-kommissionen har inlett ett ärende om utlandsförbindelser.");}
 else{const f=Math.round(40+(600-cap)*0.1);S.cash-=f;yrAdd("eu",f);S.log.unshift(S.y+": EU-domstolen dömer ut böter på "+f+" Mkr. Bygg ledningar till grannländerna.");}}
function hasCtr(id){return !!(S.ctr&&S.ctr[id]&&CONTRACT[id].mw>0);}
function yrAdd(k,v){S.yr=S.yr||{};S.yr[k]=(S.yr[k]||0)+v;}
function decom(p){
 const c=p.mw*2*(S.slutfCost||1)*(S.villkor==="las"?1.3:1)*(S.clab===0?1.2:1)*(S.slutf===1?1:hasNucDecided()?1.5:1);const f=Math.min(S.fond||0,c);S.fond=(S.fond||0)-f;const rest=c-f;
 if(rest>0){S.cash-=rest;yrAdd("dec",rest);S.rykte-=3;S.log.unshift(S.y+": Slutförvar för "+PL[p.k].n+" kostade "+fmt(rest)+" Mkr utöver fonden.");}
 else S.log.unshift(S.y+": Slutförvar för "+PL[p.k].n+" betalt ur fonden.");
}
function breakdowns(y){
 S.plants.forEach(p=>{const pr=p.k==="vind"?0.06:p.k==="karn"?0.02:0.03;p.down=0;
  if(Math.random()<pr){p.down=1;const rep=p.priv?0:p.mw*0.4;S.cash-=rep;yrAdd("rep",rep);S.log.unshift(y+": Oväntat haveri på "+PL[p.k].n+" ("+fmt(p.mw)+" MW). Reparation "+fmt(rep)+" Mkr.");}});
}
function startProj(p){
 const appeal=0.15+0.2*(S.natMult-1)+(S.rykte<40?0.1:0)+(p.nat?0.1:0);
 p.appealed=Math.random()<appeal;if(p.appealed){p.left+=3;toast("Projektet överklagades. Tre år extra i tillståndsprocessen.");}
 if((p.t==="plant"||p.t==="sub")&&!p.nid)p.nid=(p.t==="plant"?"p":"s")+(S.nid++);
 S.proj.push(p);
}
function complete(p){
 if(p.t==="plant"){const nid=p.nid||("p"+(S.nid++));S.plants.push({id:nid,k:p.k,lo:p.lo,la:p.la,mw:p.mw,built:S.y,capex:p.cost,out:0,down:0});if(p.site){S.cables.forEach(e=>{if(e.a===p.site)e.a=nid;if(e.b===p.site)e.b=nid;});S.ruins=(S.ruins||[]).filter(r=>r.id!==p.site);}S.nat+=p.mw*PL[p.k].nat*S.natMult*0.1;S.log.unshift(S.y+": "+PL[p.k].n+" driftsatt.");}
 if(p.t==="upg"){const q=S.plants.find(x=>x.id===p.pid);if(q){q.mw+=p.add;q.lvl=(q.lvl||1)+1;q.capex+=p.cost;S.log.unshift(S.y+": "+PL[q.k].n+" uppgraderad till nivå "+q.lvl+" ("+fmt(q.mw)+" MW).");}}
 if(p.t==="sub"){S.subs.push({id:p.nid||("s"+(S.nid++)),n:"Ställverk",lo:p.lo,la:p.la});S.log.unshift(S.y+": Ställverk klart.");}
 if(p.t==="cable"){S.cables.push({id:"k"+(S.nid++),a:p.a,b:p.b,t:p.ct,cap:CT[p.ct].cap,len:p.len,cost:p.cost,used:0,f:0});S.log.unshift(S.y+": "+CT[p.ct].n+" klar.");}
}
const NEWNAMES=["Tallbacka","Älvkarleby","Ängsholm","Björkåker","Fjällhamn","Solvik","Stensjö","Gladhammar","Hällnäs","Vidsjö","Norrvik","Lillsjö"];
function spawnCity(y){
 let pos=null;
 for(let t=0;t<300&&!pos;t++){const lo=11+Math.random()*13,la=56+Math.random()*12;if(!isLand(lo,la))continue;if(S.cities.concat(S.subs,S.plants,BORDERS).some(n=>Math.hypot(n.lo-lo,(n.la-la)*2)<1.5))continue;pos={lo:lo,la:la};}
 if(!pos)return;
 const used=S.cities.map(c=>c.n);const nm=NEWNAMES.find(n=>!used.includes(n))||("Nybyn "+S.nid);
 const id="n"+(S.nid++);
 S.cities.push({id:id,n:nm,lo:pos.lo,la:pos.la,pop:5+Math.floor(Math.random()*10),lc:0.6+Math.random()*0.6,happy:40,served:0,lit:false,D:0,off:true});
 S.log.unshift(y+": Ett nytt samhälle har vuxit fram: "+nm+". Det saknar el tills du kopplar det.");
}
function newRequest(y){
 S.reqs=S.reqs||[];
 const cands=S.cities.filter(c=>c.off&&!S.reqs.some(r=>r.c===c.id));
 if(!cands.length)return;
 const c=cands[Math.floor(Math.random()*cands.length)];
 S.reqs.push({c:c.id,deadline:y+6,reward:40});
 S.log.unshift(y+": Staten begär att "+c.n+" försörjs med el senast "+(y+6)+".");
 toast("Ny statlig begäran: försörj "+c.n+".");
}
function checkRequests(y){
 S.reqs=(S.reqs||[]).filter(r=>{const c=S.cities.find(q=>q.id===r.c);if(!c)return false;
  if(c.served>0.9){S.cash+=r.reward;yrAdd("bid",r.reward);S.rykte+=3;S.log.unshift(y+": "+c.n+" är försörjt. Staten betalar "+r.reward+" Mkr.");return false;}
  if(y>=r.deadline){S.rykte-=5;S.log.unshift(y+": Uppdraget för "+c.n+" misslyckades.");return false;}
  return true;});
}
function renderReqs(){
 const el=$("reqs");if(!el)return;const rs=S.reqs||[];
 el.innerHTML=rs.length?'<ul class="note">'+rs.map(r=>{const c=S.cities.find(q=>q.id===r.c);return '<li><b>'+(c?c.n:"?")+'</b>: anslut senast '+r.deadline+' för '+r.reward+' Mkr. Missar du: −5 i förtroende.</li>';}).join("")+'</ul>':'<p class="note">Inga aktiva uppdrag just nu. Nya samhällen kan växa fram, och staten kan be dig försörja dem.</p>';
}
function nextYear(){
 if(S.over||pendingEv)return;
 if(S.half){simYear(0.5,1);S.half=0;yearEnd();return;}
 yearStart();
 if(S.halfMode){simYear(0.5,0);S.half=1;lsSet(AKEY,JSON.stringify(S));snap();render();toast("Vinterhalvåret "+S.y+" är klart. Nästa steg är sommarhalvåret.");return;}
 simYear(1,-1);yearEnd();
}
function yearStart(){
 S.yr={};const y=S.y;S._y0={cash:S.cash,nojd:S.nojd,bo:S.bo||0};
 S.plants.forEach(p=>{if(y>=p.built+lifeOf(p)){S.log.unshift(y+": "+PL[p.k].n+(p.priv?" (privat)":"")+" tas ur drift.");if(p.k==="karn"&&!p.priv)decom(p);}});
 S.plants.filter(p=>y>=p.built+lifeOf(p)).forEach(p=>toRuin(p,"Nådde sin livslängd "+y+".",false));
 if(S.nuc==="avveckla"&&y>=2010){S.plants.filter(p=>p.k==="karn").forEach(p=>{if(!p.priv)decom(p);toRuin(p,"Stängdes enligt beslutet att avveckla kärnkraften.",false);});}
 if(S.nuc==="fasa"&&y>=2030){S.plants.filter(p=>p.k==="karn").forEach(p=>{if(!p.priv)decom(p);toRuin(p,"Stängdes när kärnkraften fasades ut.",false);});}
 S.proj.forEach(p=>p.left--);
 (S.ruins||[]).forEach(r=>{if(r.san&&!r.clear){r.left--;if(r.left<=0){r.clear=1;r.san=0;r.n="Sanerad plats";S.log.unshift(y+": Platsen efter "+PL[r.rk].n.toLowerCase()+"et är sanerad. Du kan bygga nytt där och använda ledningarna.");}}});
 S.proj.filter(p=>p.left<=0).forEach(complete);
 S.proj=S.proj.filter(p=>p.left>0);
 S.hydroMult=0.9+Math.random()*0.25;if(S.hydroDry>0){S.hydroMult=0.7;S.hydroDry--;}
 breakdowns(y);
}
function yearEnd(){
 const y=S.y,y0=S._y0||{cash:S.cash,nojd:S.nojd,bo:S.bo||0},cash0=y0.cash,nojd0=y0.nojd,bo0=y0.bo;
 if(S.cash<0){S.log.unshift(y+": Kassan är negativ. Sälj, riv eller minska kostnaderna.");toast("Kassan är negativ. Dina fasta kostnader är större än intäkterna.");}
 S.cold=0;S.nbMult=1;
 if(Math.random()<0.05)S.cold=1;
 if(Math.random()<0.04)S.nbMult=1.3;
 if(Math.random()<0.05){S.hydroDry=2;S.log.unshift(y+": Torrår. Vattenkraften ger mindre i två år.");}
 checkRequests(y);
 checkLoads(y);
 checkPrivate(y);
 if(oppActive("elstod")){S.cash-=150;yrAdd("eu",0);S.yr.stod=(S.yr.stod||0)+150;S.log.unshift(y+": Elprisstöd till hushållen kostade 150 Mkr.");}
 redCheck(y);
 if(isElection(y))S.pendingElection=electionEv(y);
 {const g=popGrowth(y);S.cities.forEach(c=>{const urb=y>=1950?(c.pop>=80?0.003:c.pop<15?-0.003:0):0;c.pop=Math.max(2,c.pop*(1+g+urb));});}
 if(Math.random()<0.12&&y>1920&&S.cities.length<40)spawnCity(y);
 if(Math.random()<0.08&&y>1930)newRequest(y);
 S.y++;
 if(S.y>=2100)S.over=true;
 let ev=null;if(S.pendingElection){ev=S.pendingElection;S.pendingElection=null;}
 if(!ev){ev=EV.find(e=>e.y===S.y&&!S.done.includes(e.id));if(ev){S.done.push(ev.id);}else ev=policyEv()||nextOffer()||nextIndustry();}
 if(ev){S.pendingId=ev.id;pendingEv=ev;}
 euCheck();
 if(S.rep){S.rep.cash0=cash0;S.rep.cash1=S.cash;S.rep.nojd0=nojd0;S.rep.nojd1=S.nojd;S.rep.bo=(S.bo||0)-bo0;S.rep.yr=Object.assign({},S.yr);S.rep.log=S.log.filter(l=>l.startsWith(y+":")||l.startsWith(S.y+":")).slice(0,14);}
 lsSet(AKEY,JSON.stringify(S));
 snap();
 sendProgress(false);
 if(!timer&&$("r-auto").checked&&S.rep){openReport();}
 render();
}
function showEvent(){
 const e=pendingEv;if(!e)return;
 const x=typeof e.x==="function"?e.x(S):e.x;
 $("m-t").textContent=e.t+(String(e.id).startsWith("val")?"":" ("+S.y+")");$("m-x").textContent=x;
 $("m-o").innerHTML=e.c.map((c,i)=>'<button data-ev="'+i+'">'+c.l+'</button>').join("");
 $("modal").classList.add("on");
}
function chooseEv(i){const e=pendingEv;e.c[i].f(S);S.log.unshift(S.y+": "+e.t+" – "+e.c[i].l);pendingEv=null;S.pendingId=null;$("modal").classList.remove("on");stopAuto();snap();render();}

/* Byggen */
function plantCalc(k,mw){const p=PL[k],cost=mw*p.c*rd()*S.costMult,fixed=cost*(0.02+1/p.life),run=fuelOf(k)+co2c(S.co2P,p.co2),gwh=mw*p.cf*8.76,lead=p.lead+S.permitAdd+(k==="karn"&&S.villkor==="strikt"?1:0);
 const appeal=Math.round(clamp(0.15+0.2*(S.natMult-1)+(S.rykte<40?0.1:0)+(p.nat>=6?0.1:0),0,1)*100);
 return{k,cost,fixed,run,gwh,lead,appeal,life:p.life,sys:0.3,karnfond:k==="karn"?mw*0.4:0};}
function fuelTrend(k){return fmt(fuelOf(k),0)+' öre per kWh i dag'+(k==='olja'?'. Oljepriset kan ändras snabbt vid kriser.':'');}
function costRows(c,mw){return '<table class="ct"><tr><td>Byggkostnad</td><td><b>'+fmt(c.cost)+' Mkr</b></td></tr><tr><td>Byggtid</td><td>'+c.lead+' år, risk för överklagan '+c.appeal+' %</td></tr><tr><td>Fasta kostnader</td><td>'+fmt(c.fixed+c.sys+c.karnfond,1)+' Mkr per år</td></tr><tr><td>Rörlig kostnad</td><td>'+fmt(c.run,1)+' öre per kWh</td></tr>'+(c.k==='olja'||c.k==='gas'?'<tr><td>Bränslepris</td><td>'+fuelTrend(c.k)+'</td></tr>':'')+'<tr><td>Produktion</td><td>cirka '+fmt(c.gwh)+' GWh per år</td></tr><tr><td>Livslängd</td><td>'+c.life+' år</td></tr></table>';}
function confirmOr(title,text,btn,go){if(!$("b-confirm")||$("b-confirm").checked){ask(title,"",[{l:btn,f:go},{l:"Avbryt",f:()=>{}}]);$("m-x").innerHTML=text;}else go();}
function build(k,lo,la){
 const site=siteAt(lo,la);if(site){lo=site.lo;la=site.la;}
 const why=site?canPlaceSite(k,lo,la):canPlace(k,lo,la);if(why){toast(why);return;}
 const p=PL[k];const mw=+$("b-mw").value;const c=plantCalc(k,mw),cost=c.cost;
 if(cost>S.cash){toast("För lite kassa. Bygget kostar "+fmt(cost)+" Mkr och du har "+fmt(S.cash)+" Mkr.");return;}
 confirmOr("Bygga "+p.n.toLowerCase()+", "+mw+" MW?",costRows(c,mw)+(site?'<p class="good">Byggs på en sanerad plats och använder '+S.cables.filter(e=>e.a===site.id||e.b===site.id).length+' befintliga ledningar.</p>':'')+'<p class="note">Efter bygget har du '+fmt(S.cash-cost)+' Mkr kvar.</p>',"Bygg för "+fmt(cost)+" Mkr",()=>{
 if(cost>S.cash){toast("För lite kassa.");return;}
 S.cash-=cost;
 if(site)site.reserved=1;
 startProj({t:"plant",k:k,lo:lo,la:la,mw:mw,cost:cost,left:c.lead,nat:p.nat>=6,site:site?site.id:null});
 toast("Bygget startar. Klart om "+(p.lead+S.permitAdd)+" år.");snap();render();});
}
function buildSub(lo,la){
 if(!isLand(lo,la)){toast("Ställverk byggs på land.");return;}
 if(ruinNear(lo,la)){toast("Här ligger ett nedlagt kraftverk. Sanera platsen först.");return;}
 if(nodeNear(lo,la,0.35)){toast("Platsen är upptagen.");return;}
 const c=20;if(c>S.cash){toast("För lite kassa. Ett ställverk kostar 20 Mkr.");return;}
 confirmOr("Bygga ställverk?",'<table class="ct"><tr><td>Byggkostnad</td><td><b>20 Mkr</b></td></tr><tr><td>Byggtid</td><td>'+(1+S.permitAdd)+' år</td></tr><tr><td>Fasta kostnader</td><td>0,5 Mkr per år</td></tr></table><p class="note">Ett ställverk är knutpunkten där stamnät, sjökablar och lokalnät kopplas ihop.</p>',"Bygg för 20 Mkr",()=>{
 S.cash-=c;startProj({t:"sub",lo:lo,la:la,cost:c,left:1+S.permitAdd});toast("Ställverket byggs. Klart om ett år.");snap();render();});
}
function isCity(n){return n&&n.pop!==undefined;}
function subSpot(city,other){
 const dx=other.lo-city.lo,dy=(other.la-city.la)*2,L=Math.hypot(dx,dy)||1;
 for(const [ang,d] of [[0,0.45],[0.6,0.45],[-0.6,0.45],[0,0.3],[1.2,0.4],[-1.2,0.4],[3.14,0.35]]){
  const c=Math.cos(ang),sn_=Math.sin(ang),ux=(dx*c-dy*sn_)/L,uy=(dx*sn_+dy*c)/L;
  const lo=city.lo+ux*d,la=city.la+uy*d/2;
  if(isLand(lo,la)&&!S.subs.concat(S.plants).some(n=>Math.hypot(n.lo-lo,(n.la-la)*2)<0.25))return{lo,la};}
 return{lo:city.lo+0.25,la:city.la};}
function subForCity(city){const ex=S.subs.find(q=>q.city===city.id);return ex||null;}
function askSubstation(a,b,t){
 const cities=[a,b].filter(isCity),need=cities.filter(c=>!subForCity(c));
 const subCost=need.length*25;
 const ea=isCity(a)?(subForCity(a)||{lo:subSpot(a,b).lo,la:subSpot(a,b).la}):a,eb=isCity(b)?(subForCity(b)||{lo:subSpot(b,a).lo,la:subSpot(b,a).la}):b;
 const cc=cableCost(ea,eb,t),tot=cc.cost+subCost;
 const names=cities.map(c=>c.n).join(" och ");
 ask(CT[t].n+" behöver ett ställverk",
  CT[t].n+" kopplas inte direkt in i en stad. Spänningen transformeras ned i ett ställverk, och därifrån går lokalnätet in i "+names+". "+(need.length?"Vill du bygga "+(need.length>1?"ställverk vid båda städerna":"ett ställverk vid "+need[0].n)+" och ansluta det till staden? ":"Ledningen ansluts till stadens befintliga ställverk. ")+"Total kostnad ungefär "+fmt(tot)+" Mkr.",
  [{l:need.length?"Bygg ställverk och ledning ("+fmt(tot)+" Mkr)":"Anslut till ställverket ("+fmt(tot)+" Mkr)",f:()=>{
    if(cc.len>CT[t].max){toast("För långt för "+CT[t].n+". Max "+CT[t].max+" enheter.");return;}
    if(tot>S.cash){toast("För lite kassa. Det kostar "+fmt(tot)+" Mkr.");return;}
    const ends=[a,b].map((n,i)=>{if(!isCity(n))return n;let sb=subForCity(n);if(!sb){const sp=subSpot(n,i?a:b);sb={id:"s"+(S.nid++),n:"Ställverk "+n.n,lo:sp.lo,la:sp.la,city:n.id};S.subs.push(sb);
      S.cables.push({id:"k"+(S.nid++),a:sb.id,b:n.id,t:"loc",cap:CT[t].cap,len:0.5,cost:5,used:0,f:0,trafo:true});S.log.unshift(S.y+": "+sb.n+" byggt och anslutet till staden.");}return sb;});
    S.cash-=tot;
    if(S.cables.some(e=>(e.a===ends[0].id&&e.b===ends[1].id)||(e.a===ends[1].id&&e.b===ends[0].id))){toast("Ledningen finns redan.");snap();render();return;}
    startProj({t:"cable",a:ends[0].id,b:ends[1].id,ct:t,len:cc.len,cost:cc.cost,left:2+S.permitAdd,nat:true});
    toast("Ställverket är klart. Ledningen byggs i "+(2+S.permitAdd)+" år.");snap();render();}},
   {l:"Avbryt",f:()=>{hint("Avbröt. Tips: bygg ett ställverk själv och dra stamnätet dit.");render();}}]);
}
let askOpts=null;
function ask(title,text,opts){askOpts=opts;$("m-t").textContent=title;$("m-x").textContent=text;$("m-o").innerHTML=opts.map((o,i)=>'<button data-ev="'+i+'"'+(i?' class="sec"':'')+'>'+o.l+'</button>').join("");$("modal").classList.add("on");}
function cableAction(node){
 if(node&&node.ruin){toast("Det nedlagda kraftverket kan inte anslutas.");return;}
 if(!pend){pend=node;hint("Klicka på den andra änden av kabeln.");render();return;}
 if(pend.id===node.id){pend=null;hint("Avbröt kabeln.");render();return;}
 const a=pend,b=node;pend=null;
 if(S.cables.some(e=>(e.a===a.id&&e.b===b.id)||(e.a===b.id&&e.b===a.id))){toast("Kabeln finns redan.");render();return;}
 const t=$("b-ct").value;
 const cl=[a,b].find(n=>n.open&&S.y<n.open);if(cl){toast(cl.n+" bakom järnridån. Gränsen öppnas för elhandel "+cl.open+".");render();return;}
 if(t==="hvdc"&&S.y<1954){toast("Sjökabel med likström (HVDC) finns från 1954, då världens första byggdes till Gotland.");render();return;}
 if(t!=="hvdc"&&overSea(a,b)){ask("Luftledningar kan inte gå över havet","Lokalnät och stamnät är luftledningar på stolpar. De kan korsa älvar och smala sund men inte öppet hav. Till Gotland, Finland över Bottenviken, Danmark och Tyskland behövs en sjökabel."+(S.y<1954?" Sjökabel kan byggas från 1954.":""),S.y>=1954?[{l:"Byt till sjökabel",f:()=>{$("b-ct").value="hvdc";renderSelects();cableAction(a);cableAction(b);}},{l:"Avbryt",f:()=>{render();}}]:[{l:"Förstått",f:()=>{render();}}]);return;}
 if((t==="stam"||t==="hvdc")&&(isCity(a)||isCity(b))){askSubstation(a,b,t);return;}
 const cc=cableCost(a,b,t);
 if(cc.len>CT[t].max){toast("För långt för "+CT[t].n+". Max "+CT[t].max+" enheter.");render();return;}
 if(cc.cost>S.cash){toast("För lite kassa. Kabeln kostar "+fmt(cc.cost)+" Mkr.");render();return;}
 const sea=Math.round(seaFrac(a,b)*100);render();
 confirmOr("Bygga "+CT[t].n.toLowerCase()+"?",'<p>'+(a.n||a.id)+' till '+(b.n||b.id)+'</p><table class="ct"><tr><td>Byggkostnad</td><td><b>'+fmt(cc.cost)+' Mkr</b></td></tr><tr><td>Kapacitet</td><td>'+CT[t].cap+' MW</td></tr><tr><td>Längd</td><td>'+fmt(cc.len,1)+' av max '+CT[t].max+' enheter'+(sea?', '+sea+' % över vatten':'')+'</td></tr><tr><td>Byggtid</td><td>'+(2+S.permitAdd)+' år</td></tr><tr><td>Fasta kostnader</td><td>'+fmt(cc.cost*0.01,1)+' Mkr per år</td></tr></table>',"Bygg för "+fmt(cc.cost)+" Mkr",()=>{
 if(cc.cost>S.cash){toast("För lite kassa.");return;}
 S.cash-=cc.cost;
 startProj({t:"cable",a:a.id,b:b.id,ct:t,len:cc.len,cost:cc.cost,left:2+S.permitAdd,nat:t!=="loc"});
 toast("Kabeln byggs. Klart om "+(2+S.permitAdd)+" år.");
 hint("Dra en ny kabel eller välj ett annat verktyg.");snap();render();});
}
function segDist(px,py,a,b){const dx=b.x-a.x,dy=b.y-a.y;const L=dx*dx+dy*dy||1;let t=((px-a.x)*dx+(py-a.y)*dy)/L;t=clamp(t,0,1);return Math.hypot(px-(a.x+dx*t),py-(a.y+dy*t));}
function cableAt(px,py,big){let best=null,bd=(big?24:12)/cam.s;for(const e of S.cables){const a=nodeById(e.a),b=nodeById(e.b);if(!a||!b)continue;const d=segDist(px,py,P(a.lo,a.la),P(b.lo,b.la));if(d<bd){bd=d;best=e;}}return best;}
function nodeAtXY(px,py,r){let best=null,bd=r;for(const n of S.cities.concat(S.subs,S.plants,BORDERS,S.ruins||[],siteNodes())){const q=P(n.lo,n.la);const d=Math.hypot(q.x-px,q.y-py);if(d<bd){bd=d;best=n;}}return best;}
function hint(m){$("hint").textContent=m;}
function lifeOf(p){return PL[p.k].life+(p.ext||0);}
function upgCost(p){return p.mw*0.5*PL[p.k].c*rd()*S.costMult*0.8;}

/* ---------- Kamera ---------- */
const cam={x:43,y:66,s:5,minS:2,maxS:110};
let CW=300,CH=300,DPR=1,night=false,fitted=false;
const RM=!!(window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches);
function w2s(x,y){return{x:(x-cam.x)*cam.s+CW/2,y:(y-cam.y)*cam.s+CH/2};}
function s2w(x,y){return{x:(x-CW/2)/cam.s+cam.x,y:(y-CH/2)/cam.s+cam.y};}
function clampCam(){cam.s=clamp(cam.s,cam.minS,cam.maxS);cam.x=clamp(cam.x,0,W);cam.y=clamp(cam.y,0,H);}
function homeView(){const p=P(16.5,62.3);cam.x=p.x;cam.y=p.y;cam.s=Math.max(cam.minS,Math.min(CW/62,CH/104));clampCam();}
function resize(){const box=$("mapbox");DPR=Math.min(2,window.devicePixelRatio||1);CW=box.clientWidth||300;CH=box.clientHeight||300;const cv=$("cv");cv.width=Math.round(CW*DPR);cv.height=Math.round(CH*DPR);cam.minS=Math.min(CW/W,CH/H)*0.9;if(!fitted){homeView();fitted=true;}clampCam();}
function zoomAt(sx,sy,f){const a=s2w(sx,sy);cam.s*=f;clampCam();const b=s2w(sx,sy);cam.x+=a.x-b.x;cam.y+=a.y-b.y;clampCam();}

/* ---------- Brus (simplex + fbm, i FastNoise-anda) ---------- */
const NP=new Uint8Array(512);(function(){const p=[];for(let i=0;i<256;i++)p[i]=i;let s=1337;for(let i=255;i>0;i--){s=(s*16807)%2147483647;const j=s%(i+1);const t=p[i];p[i]=p[j];p[j]=t;}for(let i=0;i<512;i++)NP[i]=p[i&255];})();
const GR=[1,1,-1,1,1,-1,-1,-1,1,0,-1,0,0,1,0,-1];
function sn(x,y){const F=0.366025403,G=0.211324865;const s=(x+y)*F;const i=Math.floor(x+s),j=Math.floor(y+s);const t=(i+j)*G;const x0=x-(i-t),y0=y-(j-t);const i1=x0>y0?1:0,j1=1-i1;const x1=x0-i1+G,y1=y0-j1+G,x2=x0-1+2*G,y2=y0-1+2*G;const ii=i&255,jj=j&255;let n=0,q,g;
 q=0.5-x0*x0-y0*y0;if(q>0){g=(NP[ii+NP[jj]]&7)*2;q*=q;n+=q*q*(GR[g]*x0+GR[g+1]*y0);}
 q=0.5-x1*x1-y1*y1;if(q>0){g=(NP[ii+i1+NP[jj+j1]]&7)*2;q*=q;n+=q*q*(GR[g]*x1+GR[g+1]*y1);}
 q=0.5-x2*x2-y2*y2;if(q>0){g=(NP[ii+1+NP[jj+1]]&7)*2;q*=q;n+=q*q*(GR[g]*x2+GR[g+1]*y2);}
 return 70*n;}
function fbm(x,y,o){let a=0.5,f=1,s=0,n=0;for(let k=0;k<o;k++){s+=a*sn(x*f,y*f);n+=a;a*=0.5;f*=2.03;}return s/n;}
function boxBlur(src,w,h,r,passes){const a=Float32Array.from(src),b=new Float32Array(src.length),k=1/(2*r+1);
 for(let p=0;p<passes;p++){
  for(let y=0;y<h;y++){const o=y*w;let acc=0;for(let x=-r;x<=r;x++)acc+=a[o+clamp(x,0,w-1)];for(let x=0;x<w;x++){b[o+x]=acc*k;acc+=a[o+Math.min(w-1,x+r+1)]-a[o+Math.max(0,x-r)];}}
  for(let x=0;x<w;x++){let acc=0;for(let y=-r;y<=r;y++)acc+=b[clamp(y,0,h-1)*w+x];for(let y=0;y<h;y++){a[y*w+x]=acc*k;acc+=b[Math.min(h-1,y+r+1)*w+x]-b[Math.max(0,y-r)*w+x];}}
 }return a;}

/* ---------- Grannområden, sjöar och gränser ---------- */
const FOREIGN={
 EU:[[4.0,52.6],[4.6,52.9],[5.2,53.35],[6.8,53.5],[8.2,53.6],[8.7,54.0],[8.9,54.5],[8.6,55.0],[9.0,54.8],[9.9,54.9],[10.8,54.4],[11.2,54.0],[12.4,54.4],[13.3,54.3],[14.2,53.95],[15.5,54.2],[17.0,54.7],[18.5,54.8],[18.6,54.4],[19.6,54.4],[20.0,54.95],[21.2,55.2],[21.05,56.0],[21.0,56.8],[21.6,57.5],[22.6,57.75],[23.5,57.0],[24.3,57.1],[24.4,57.9],[23.6,58.7],[23.4,59.2],[24.8,59.5],[26.5,59.5],[28.0,59.5],[29.0,59.95],[30.3,59.9],[31,60.0],[31,52.6]],
 RU:[[27.8,60.55],[28.2,61.1],[30.0,62.5],[29.5,65.0],[29.0,67.0],[29.0,69.0],[30.5,70.0],[31,69.8],[31,60.0],[30.3,59.9],[29.0,60.15],[28.5,60.6]],
 BH:[[14.7,55.3],[15.15,55.2],[15.1,55.0],[14.7,55.05]],
 OS:[[21.8,58.6],[23.3,58.6],[23.2,58.1],[22.0,57.95]],
 AL:[[19.6,60.0],[20.4,60.4],[20.6,60.1],[19.9,59.95]]
};
const LAKES=[
 [[12.4,58.85],[12.6,59.3],[13.3,59.4],[14.1,59.2],[13.8,58.7],[13.2,58.45],[12.6,58.4]],
 [[14.1,57.85],[14.3,58.1],[14.45,58.55],[14.7,58.85],[14.85,58.7],[14.6,58.2],[14.35,57.85]],
 [[16.2,59.4],[16.8,59.55],[17.4,59.6],[17.9,59.4],[17.4,59.28],[16.8,59.3]],
 [[14.55,60.95],[14.85,61.1],[15.0,60.95],[14.75,60.85]]
];
const BLINES=[
 [[20.6,69.06],[18.0,68.4],[16.0,68.0],[15.0,67.0],[14.0,64.5],[12.2,62.5],[12.0,61.0],[12.6,60.2],[11.5,59.1]],
 [[24.1,65.8],[23.5,68.0],[20.6,69.06]],
 [[20.6,69.06],[23.0,68.9],[26.0,69.1],[28.5,69.1],[29.0,69.0]],
 [[27.8,60.55],[28.2,61.1],[30.0,62.5],[29.5,65.0],[29.0,67.0],[29.0,69.0],[30.5,70.0]],
 [[8.6,55.0],[9.0,54.8],[9.9,54.9]],
 [[14.2,53.95],[14.4,52.6]],[[19.6,54.4],[22.8,54.4]],[[21.05,56.0],[26.6,55.7]],[[21.6,57.5],[25.7,57.9],[27.4,57.6]]
];
const FLABELS=[{n:"TYSKLAND",lo:10.5,la:53.3},{n:"POLEN",lo:17.5,la:53.6},{n:"LITAUEN",lo:23.5,la:55.4},{n:"LETTLAND",lo:24.5,la:56.9},{n:"ESTLAND",lo:26.0,la:58.8},{n:"RYSSLAND",lo:30.0,la:63.5}];
const SEAS=[{n:"Nordsjön",lo:5.5,la:56.5},{n:"Norska havet",lo:8.5,la:66.5},{n:"Östersjön",lo:19.0,la:56.2},{n:"Bottenhavet",lo:19.5,la:61.6},{n:"Bottenviken",lo:22.6,la:64.6},{n:"Barents hav",lo:27.5,la:70.8}];
const KEEL=[[5.5,59.6],[7.5,60.9],[9.0,61.8],[11.5,62.7],[13.0,63.7],[14.3,65.0],[15.8,66.5],[17.5,67.8],[19.5,68.6],[22.0,69.4],[25.0,70.0]].map(q=>P(q[0],q[1]));

/* ---------- Terräng, renderas en gång ---------- */
const TS=10;let TER=null,TREES=[],DETAIL=null;
function buildTerrain(){
 const tw=Math.round(W*TS),th=Math.round(H*TS),N=tw*th;
 const c=document.createElement("canvas");c.width=tw;c.height=th;const g=c.getContext("2d");
 g.setTransform(TS,0,0,TS,0,0);
 const fillP=(pts,col)=>{pathOf(g,pts);g.fillStyle=col;g.fill();};
 for(const k of LANDS)fillP(POLY[k],"#ff0000");
 for(const k in FOREIGN)fillP(FOREIGN[k],"#00ff00");
 for(const L of LAKES)fillP(L,"#0000ff");
 const img=g.getImageData(0,0,tw,th),d=img.data;
 const land=new Float32Array(N),fr=new Uint8Array(N),lake=new Uint8Array(N);
 for(let i=0;i<N;i++){const r=d[i*4],gg=d[i*4+1],b=d[i*4+2];if(b>110){lake[i]=1;land[i]=0;continue;}land[i]=Math.max(r,gg)/255;fr[i]=gg>r?1:0;}
 const bl=boxBlur(land,tw,th,9,3);
 const el=new Float32Array(N),kind=new Uint8Array(N);
 const kx=KEEL.map(p=>p.x),ky=KEEL.map(p=>p.y);
 TREES=[];
 for(let y=0;y<th;y++)for(let x=0;x<tw;x++){
  const i=y*tw+x;if(land[i]<0.5)continue;
  const wx=(x+0.5)/TS,wy=(y+0.5)/TS,lo=wx/SX+LON0,la=LAT0-wy/SY;
  let dm=99;for(let k=0;k<kx.length-1;k++){const ax=kx[k],ay=ky[k],dx=kx[k+1]-ax,dy=ky[k+1]-ay;let t=((wx-ax)*dx+(wy-ay)*dy)/(dx*dx+dy*dy);t=t<0?0:t>1?1:t;const ex=wx-ax-dx*t,ey=wy-ay-dy*t;const dd=ex*ex+ey*ey;if(dd<dm)dm=dd;}
  const m=Math.exp(-dm/52);
  const n1=fbm(wx*0.09,wy*0.09,5)*0.5+0.5;
  let e=0.06+0.26*n1+m*(0.3+0.42*(fbm(wx*0.2+40,wy*0.2,3)*0.5+0.5));
  e*=0.3+0.7*clamp((bl[i]-0.45)*2.2,0,1);
  el[i]=e;
 }
 const out=g.createImageData(tw,th),o=out.data;
 const mix=(a,b,t)=>a+(b-a)*t;
 for(let y=0;y<th;y++)for(let x=0;x<tw;x++){
  const i=y*tw+x,j=i*4;
  const wx=(x+0.5)/TS,wy=(y+0.5)/TS,lo=wx/SX+LON0,la=LAT0-wy/SY;
  let R,G_,B;
  if(lake[i]||land[i]<0.5){
   const dep=clamp(bl[i]*2.1,0,1),nv=sn(wx*0.15,wy*0.15)*0.06;
   R=mix(22,70,dep)+nv*40;G_=mix(60,142,dep)+nv*50;B=mix(96,170,dep)+nv*40;
   if(lake[i]){R=58;G_=118;B=156;}
   else if(bl[i]>0.3&&bl[i]<0.5){const f=1-Math.abs(bl[i]-0.4)/0.1;R+=f*28;G_+=f*30;B+=f*24;}
   o[j]=R;o[j+1]=G_;o[j+2]=B;o[j+3]=255;continue;
  }
  const e=el[i];
  const ex=x>0&&x<tw-1?el[i-1]-el[i+1]:0,ey=y>0&&y<th-1?el[i-tw]-el[i+tw]:0;
  const sh=clamp(1+(ex*0.75+ey*0.65)*15,0.7,1.18);
  const snowT=0.74-(la-60)*0.012;
  const fN=fbm(wx*0.22+11,wy*0.22,3);
  const isF=fr[i];
  let lakeV=false;
  if(!isF){const lN=fbm(wx*0.55+70,wy*0.55,2);if((lo>21.6&&la>60.6&&la<66&&lN>0.48)||(la>61&&la<67.5&&lo>14.5&&e<0.45&&lN>0.62))lakeV=true;}
  if(lakeV){R=62;G_=122;B=158;}
  else if(e>snowT){R=238;G_=240;B=236;}
  else if(e>snowT-0.16){const t=(e-(snowT-0.16))/0.16;R=mix(128,168,t);G_=mix(124,164,t);B=mix(112,156,t);}
  else if(fN>0.02&&la>56.4&&e<snowT-0.2){const t=clamp((la-58)/10,0,1);R=mix(70,52,t);G_=mix(104,84,t);B=mix(58,60,t);
   if(!isF&&((x*7+y*13)%37===0)&&TREES.length<9000)TREES.push([wx,wy,0.7+((x*31+y*17)%10)/14,t]);}
  else if(la<58.6||(isF&&la<56.5)){const fx=Math.floor(lo*7+sn(wx*0.35,wy*0.35)*1.2),fy=Math.floor(la*12+sn(wx*0.3+9,wy*0.3)*0.8);const h=((fx*73856093)^(fy*19349663))>>>0;const v=h%5;
   const P5=[[184,180,122],[164,176,108],[196,188,140],[150,166,100],[176,170,112]];const nz=sn(wx*1.6,wy*1.6)*8;R=P5[v][0]+nz;G_=P5[v][1]+nz;B=P5[v][2]+nz*0.6;}
  else{R=mix(132,150,e);G_=mix(156,152,e);B=mix(96,112,e);}
  if(bl[i]<0.5&&e<0.25){const t=clamp((0.5-bl[i])*2.2,0,0.4);R=mix(R,214,t);G_=mix(G_,204,t);B=mix(B,160,t);}
  R*=sh;G_*=sh;B*=sh;
  if(isF){const lum=R*0.3+G_*0.59+B*0.11;R=mix(R,lum,0.55)+14;G_=mix(G_,lum,0.55)+14;B=mix(B,lum,0.55)+16;}
  o[j]=R;o[j+1]=G_;o[j+2]=B;o[j+3]=255;
 }
 g.setTransform(1,0,0,1,0,0);g.putImageData(out,0,0);
 g.setTransform(TS,0,0,TS,0,0);g.lineCap="round";g.lineJoin="round";
 g.strokeStyle="rgba(20,44,58,.45)";g.lineWidth=0.14;
 for(const k of LANDS){pathOf(g,POLY[k]);g.stroke();}
 for(const k in FOREIGN){pathOf(g,FOREIGN[k]);g.stroke();}
 for(const L of RIVERS){g.beginPath();L.forEach((q,i)=>{const p=P(q[0],q[1]);i?g.lineTo(p.x,p.y):g.moveTo(p.x,p.y);});g.strokeStyle="rgba(230,244,250,.35)";g.lineWidth=0.3;g.stroke();g.strokeStyle="#4a86ad";g.lineWidth=0.17;g.stroke();}
 g.setLineDash([0.6,0.45]);g.strokeStyle="rgba(90,40,50,.55)";g.lineWidth=0.18;
 for(const L of BLINES){g.beginPath();L.forEach((q,i)=>{const p=P(q[0],q[1]);i?g.lineTo(p.x,p.y):g.moveTo(p.x,p.y);});g.stroke();}
 g.setLineDash([]);
 TER=c;
 const dc=document.createElement("canvas");dc.width=dc.height=128;const dg=dc.getContext("2d");const di=dg.createImageData(128,128);
 for(let y=0;y<128;y++)for(let x=0;x<128;x++){const v=128+((x*1103515245+y*12345)^(x*y*2654435761))%46-23;const k=(y*128+x)*4;di.data[k]=di.data[k+1]=di.data[k+2]=v;di.data[k+3]=255;}
 dg.putImageData(di,0,0);DETAIL=dc;
}

/* ---------- Partiklar (rök och ånga) ---------- */
const PART=[];
const EMIT={olja:[[12,-20,"smoke"]],kol:[[10,-19,"smoke"],[16,-15,"smoke"]],gas:[[10,-17,"thin"]],sopa:[[12,-21,"thin"]],karn:[[-9,-14,"steam"],[7,-12,"steam"]],vatgas:[[-12,-6,"vapor"]]};
function emit(p,sp,sz,dt){
 const em=EMIT[p.k];if(!em||RM||p.down||!(p.out>0.05)||PART.length>500)return;
 for(const [ox,oy,kd] of em){
  const rate=kd==="steam"?7:kd==="smoke"?5:3;
  if(Math.random()>rate*dt)continue;
  const k=sz/40/cam.s;
  PART.push({x:P(p.lo,p.la).x+ox*k,y:P(p.lo,p.la).y+oy*k,vx:(0.25+Math.random()*0.2)*k*40*0.05,vy:-(0.5+Math.random()*0.3)*k*40*0.05,life:0,max:kd==="steam"?3.2:2.6,r:(kd==="steam"?3.2:kd==="smoke"?2.4:1.6)*sz/40/cam.s,kd:kd});
 }
}
function drawParticles(g,dt){
 for(let i=PART.length-1;i>=0;i--){const q=PART[i];q.life+=dt;if(q.life>q.max){PART.splice(i,1);continue;}
  q.x+=q.vx*dt*1.4;q.y+=q.vy*dt;q.vy*=0.995;
  const s=w2s(q.x,q.y);if(s.x<-60||s.y<-60||s.x>CW+60||s.y>CH+60)continue;
  const t=q.life/q.max,r=q.r*(1+t*2.6)*cam.s;
  const a=(1-t)*(q.kd==="steam"?0.55:q.kd==="smoke"?0.45:0.3);
  g.fillStyle=q.kd==="smoke"?"rgba(80,78,74,"+a+")":q.kd==="vapor"?"rgba(200,240,245,"+a+")":"rgba(248,248,246,"+a+")";
  g.beginPath();g.arc(s.x,s.y,r,0,6.283);g.fill();
 }
}

/* ---------- Ritfunktioner för objekt ---------- */
function hash(s){let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619);}return h>>>0;}
function rr(g,x,y,w,h,r){g.beginPath();g.moveTo(x+r,y);g.lineTo(x+w-r,y);g.quadraticCurveTo(x+w,y,x+w,y+r);g.lineTo(x+w,y+h-r);g.quadraticCurveTo(x+w,y+h,x+w-r,y+h);g.lineTo(x+r,y+h);g.quadraticCurveTo(x,y+h,x,y+h-r);g.lineTo(x,y+r);g.quadraticCurveTo(x,y,x+r,y);g.closePath();}
function box(g,x,y,w,h,top,side,front){g.fillStyle=front;g.fillRect(x,y,w,h);g.fillStyle=top;g.beginPath();g.moveTo(x,y);g.lineTo(x+3,y-2.5);g.lineTo(x+w+3,y-2.5);g.lineTo(x+w,y);g.closePath();g.fill();g.fillStyle=side;g.beginPath();g.moveTo(x+w,y);g.lineTo(x+w+3,y-2.5);g.lineTo(x+w+3,y+h-2.5);g.lineTo(x+w,y+h);g.closePath();g.fill();}
function tower(g,cx,by,h,w){const gr=g.createLinearGradient(cx-w/2,0,cx+w/2,0);gr.addColorStop(0,"#9ea3a8");gr.addColorStop(0.45,"#eef0f1");gr.addColorStop(1,"#8a9096");
 g.fillStyle=gr;g.beginPath();g.moveTo(cx-w/2,by);g.quadraticCurveTo(cx-w*0.22,by-h*0.55,cx-w*0.36,by-h);g.lineTo(cx+w*0.36,by-h);g.quadraticCurveTo(cx+w*0.22,by-h*0.55,cx+w/2,by);g.closePath();g.fill();
 g.fillStyle="#565c62";g.beginPath();g.ellipse(cx,by-h,w*0.36,1.4,0,0,6.283);g.fill();}
function turbine(g,x,y,h,ang){g.strokeStyle="#7f8890";g.lineWidth=2.2;g.beginPath();g.moveTo(x+0.4,y);g.lineTo(x+0.4,y-h);g.stroke();g.strokeStyle="#f6f8fa";g.lineWidth=1.6;g.beginPath();g.moveTo(x,y);g.lineTo(x,y-h);g.stroke();
 g.fillStyle="#e9edf0";g.fillRect(x-1.6,y-h-1.2,3.6,2.4);
 for(let k=0;k<3;k++){const a=ang+k*2.0944;g.save();g.translate(x,y-h);g.rotate(a);g.fillStyle="#fbfcfd";g.beginPath();g.moveTo(0,-0.7);g.lineTo(11,-0.25);g.lineTo(11,0.25);g.lineTo(0,1.1);g.closePath();g.fill();g.restore();}
 g.fillStyle="#c7ced4";g.beginPath();g.arc(x,y-h,1.1,0,6.283);g.fill();}
function drawPlant(g,p,x,y,sz,now){
 const lvl=p.lvl||1,t=now/1000;
 g.save();g.translate(x,y);g.scale(sz/40,sz/40);
 g.fillStyle="rgba(0,0,0,.22)";g.beginPath();g.ellipse(2,12,22,7,0,0,6.283);g.fill();
 g.fillStyle="rgba(120,116,100,.55)";rr(g,-20,-4,40,20,4);g.fill();
 const k=p.k;
 if(k==="vatten"){
  g.fillStyle="#3b80ad";g.beginPath();g.ellipse(-2,-8,19,9,0,0,6.283);g.fill();
  g.fillStyle="rgba(255,255,255,.25)";g.beginPath();g.ellipse(-6,-10,9,3,0,0,6.283);g.fill();
  g.strokeStyle="#4b93c0";g.lineWidth=4.5;g.beginPath();g.moveTo(0,3);g.quadraticCurveTo(4,10,1,18);g.stroke();
  g.strokeStyle="#cfcabe";g.lineWidth=5;g.beginPath();g.moveTo(-17,0);g.quadraticCurveTo(0,6.5,17,0);g.stroke();
  g.strokeStyle="#9d988c";g.lineWidth=1;g.beginPath();g.moveTo(-17,2.4);g.quadraticCurveTo(0,8.8,17,2.4);g.stroke();
  box(g,6,4,8,6,"#a9aeb4","#7b8086","#8f949a");
  if(!RM&&p.out>0.05){g.fillStyle="rgba(255,255,255,.85)";for(let i=0;i<4;i++){const f=(t*1.2+i/4)%1;g.beginPath();g.arc(1+Math.sin(f*6)*1.2,4+f*13,1.3*(1-f)+0.4,0,6.283);g.fill();}}
  for(let i=1;i<lvl;i++){g.fillStyle="#3b80ad";g.beginPath();g.ellipse(-14-i*3,-14-i*2,6,3,0,0,6.283);g.fill();}
 }else if(k==="kol"){
  g.fillStyle="#222";g.beginPath();g.ellipse(-10,12,9,3,0,0,6.283);g.fill();
  box(g,-15,-4,22,13,"#6b4539","#4f3129","#8c5a48");
  g.fillStyle="#3e2a24";for(let i=0;i<4;i++)g.fillRect(-12+i*5,0,2.5,3);
  g.fillStyle="#b2aea6";g.fillRect(8,-19,4,23);g.fillRect(14,-15,4,19);
  g.fillStyle="#b33";g.fillRect(8,-17,4,1.6);g.fillRect(14,-13,4,1.6);
  if(lvl>1)box(g,-19,2,6,8,"#6b4539","#4f3129","#8c5a48");
 }else if(k==="olja"){
  for(const [tx,ty] of [[-14,6],[-6,8]]){const tg=g.createLinearGradient(tx-4,0,tx+4,0);tg.addColorStop(0,"#b9b3a6");tg.addColorStop(0.5,"#efebe2");tg.addColorStop(1,"#a29c8f");g.fillStyle=tg;g.fillRect(tx-4,ty-6,8,7);g.fillStyle="#e4dfd4";g.beginPath();g.ellipse(tx,ty-6,4,1.5,0,0,6.283);g.fill();}
  box(g,0,-4,12,12,"#7a6a5a","#5e5044","#9a8572");
  g.fillStyle="#c8c2b6";g.fillRect(10,-20,4,24);g.fillStyle="#333";g.fillRect(10,-18,4,1.5);
  if(lvl>1)box(g,-18,-4,7,6,"#7a6a5a","#5e5044","#9a8572");
 }else if(k==="gas"){
  box(g,-14,-3,18,12,"#bdb7aa","#9c968a","#d8d2c4");
  g.fillStyle="#b8b4ac";g.fillRect(8,-17,4,21);g.fillStyle="#d0703a";g.fillRect(8,-15,4,1.5);
  const tg=g.createLinearGradient(9,0,19,0);tg.addColorStop(0,"#c9ccc8");tg.addColorStop(0.5,"#f2f3f0");tg.addColorStop(1,"#a8aca8");
  g.fillStyle=tg;g.fillRect(12,2,8,10);g.fillStyle="#e8eae6";g.beginPath();g.ellipse(16,2,4,1.6,0,0,6.283);g.fill();
  if(lvl>1){g.fillStyle=tg;g.fillRect(-19,3,5,8);}
 }else if(k==="sopa"){
  g.fillStyle="#5d4a36";g.fillRect(-18,10,7,4);g.fillStyle="#e0a52e";g.fillRect(-18,8,5,3);
  box(g,-14,-5,24,14,"#4d6b3c","#3c5530","#6f8a5a");
  g.fillStyle="#d6d1c4";g.fillRect(10,-21,4,25);g.fillStyle="#6a6";g.fillRect(10,-19,4,1.5);
  g.fillStyle="#dfe9d6";g.fillRect(-10,-1,6,4);
 }else if(k==="karn"){
  tower(g,-9,8,22,15);tower(g,7,10,20,14);if(lvl>1)tower(g,-20,12,16,10);
  box(g,10,0,9,9,"#cfd3d6","#a7acb0","#e2e5e7");
  g.fillStyle="#e9ecee";g.beginPath();g.arc(15,0,4.8,Math.PI,0);g.fill();g.strokeStyle="#9aa0a5";g.lineWidth=0.6;g.stroke();
  g.fillStyle="#f2c400";g.beginPath();g.arc(15,6,1.5,0,6.283);g.fill();
 }else if(k==="vind"){
  const n=lvl+1,ang=RM?0.6:t*(p.out>0.05&&!p.down?2.4:0.15);
  const pos=[[-8,10],[8,6],[-1,-2],[13,14]];
  for(let i=0;i<n;i++)turbine(g,pos[i][0],pos[i][1],22,ang+i*0.7);
 }else if(k==="sol"){
  const rows=lvl+2;
  for(let r=0;r<rows;r++)for(let c=0;c<4;c++){const px=-17+c*9-r*1.5,py=-8+r*6;
   const gr=g.createLinearGradient(px,py,px+8,py+4);gr.addColorStop(0,"#1f3d6c");gr.addColorStop(0.55,"#3f6db0");gr.addColorStop(1,"#203f70");
   g.fillStyle=gr;g.beginPath();g.moveTo(px,py+4);g.lineTo(px+2,py);g.lineTo(px+10,py);g.lineTo(px+8,py+4);g.closePath();g.fill();
   g.strokeStyle="rgba(230,240,255,.55)";g.lineWidth=0.4;g.stroke();}
  if(!RM){const f=(t*0.25)%1;g.fillStyle="rgba(255,255,255,.18)";g.fillRect(-20+f*40,-9,3,6*rows+2);}
 }else if(k==="bat"){
  const n=lvl+2;
  for(let i=0;i<n;i++){const bx=-17+(i%3)*12,by=-4+Math.floor(i/3)*9;box(g,bx,by,10,5,"#f1f3f0","#bfc4bf","#e2e6e1");
   g.fillStyle=(!RM&&Math.floor(t*2+i)%2)?"#3ce07a":"#1f8a4a";g.beginPath();g.arc(bx+8,by+2.5,0.9,0,6.283);g.fill();}
 }else if(k==="vatgas"){
  for(let i=0;i<Math.min(3,lvl+1);i++){const cx=-12+i*10,cy=2;const gr=g.createRadialGradient(cx-2,cy-3,1,cx,cy,6);gr.addColorStop(0,"#ffffff");gr.addColorStop(1,"#7fbcbc");g.fillStyle=gr;g.beginPath();g.arc(cx,cy,5.2,0,6.283);g.fill();g.fillStyle="#6b7b7b";g.fillRect(cx-0.6,cy+5,1.2,4);}
  box(g,8,-6,10,8,"#b9dcdc","#8fb4b4","#d4ecec");g.fillStyle="#1f6f6f";g.font="bold 5px system-ui";g.textAlign="center";g.fillText("H₂",13,0);
 }else if(k==="fusion"){
  const pul=RM?0.6:0.5+0.5*Math.sin(t*3);
  g.fillStyle="#d9d6e0";g.beginPath();g.arc(0,8,16,Math.PI,0);g.fill();
  g.globalCompositeOperation="lighter";
  g.strokeStyle="rgba(255,80,200,"+(0.35+0.4*pul)+")";g.lineWidth=7;g.beginPath();g.ellipse(0,-2,13,5,0,0,6.283);g.stroke();
  g.strokeStyle="rgba(255,210,250,"+(0.5+0.4*pul)+")";g.lineWidth=2.2;g.stroke();
  g.globalCompositeOperation="source-over";
 }
 if(lvl>1){g.fillStyle="#f2c400";for(let i=0;i<lvl;i++){g.beginPath();const sx=-6+i*6,sy=20;for(let j=0;j<10;j++){const a=j*Math.PI/5-Math.PI/2,r=j%2?1.2:2.8;g.lineTo(sx+Math.cos(a)*r,sy+Math.sin(a)*r);}g.closePath();g.fill();}}
 if(p.priv){g.fillStyle="rgba(20,28,40,.85)";rr(g,-16,-30,32,10,3);g.fill();g.fillStyle="#fff";g.font="bold 7px system-ui";g.textAlign="center";g.textBaseline="middle";g.fillText("PRIVAT",0,-25);g.textBaseline="alphabetic";}
 if(p.down&&(RM||Math.floor(t*2)%2)){g.fillStyle="#e8a020";g.beginPath();g.moveTo(17,-24);g.lineTo(25,-10);g.lineTo(9,-10);g.closePath();g.fill();g.fillStyle="#222";g.font="bold 10px system-ui";g.textAlign="center";g.fillText("!",17,-12);}
 g.restore();
}
function drawRuin(g,r,x,y,sz){
 if(r.clear){g.save();g.translate(x,y);g.scale(sz/40,sz/40);g.fillStyle="rgba(150,170,110,.55)";rr(g,-18,-4,36,18,3);g.fill();g.strokeStyle="#ffffff";g.lineWidth=1.2;g.setLineDash([3,2]);rr(g,-19,-6,38,21,3);g.stroke();g.setLineDash([]);g.restore();
  if(cam.s>5){g.font="600 10px system-ui";g.textAlign="center";g.textBaseline="top";g.lineWidth=3;g.strokeStyle="rgba(0,0,0,.6)";const t=r.reserved?"Byggs":"Sanerad plats";g.strokeText(t,x,y+sz*0.42);g.fillStyle="#d8f0c0";g.fillText(t,x,y+sz*0.42);}return;}
 g.save();g.translate(x,y);g.scale(sz/40,sz/40);
 g.fillStyle="rgba(0,0,0,.2)";g.beginPath();g.ellipse(2,12,20,6,0,0,6.283);g.fill();
 g.fillStyle="rgba(96,88,76,.8)";rr(g,-18,-4,36,18,3);g.fill();
 g.fillStyle="#6e6a64";g.fillRect(-12,-2,10,9);g.fillStyle="#57534d";g.beginPath();g.moveTo(-12,-2);g.lineTo(-7,-8);g.lineTo(-2,-2);g.closePath();g.fill();
 g.fillStyle="#7d7a73";g.fillRect(4,-12,4,16);g.fillStyle="#3a3732";g.fillRect(4,-12,4,3);
 g.fillStyle="#8a857c";for(const [a,b] of [[-14,9],[-4,10],[10,8],[14,11]]){g.beginPath();g.arc(a,b,1.8,0,6.283);g.fill();}
 g.strokeStyle="#e0a52e";g.lineWidth=1.2;g.setLineDash([2.5,2]);rr(g,-19,-6,38,21,3);g.stroke();g.setLineDash([]);
 g.restore();
 if(r.san){g.strokeStyle="#f2b400";g.lineWidth=2;g.beginPath();g.moveTo(x+sz*0.3,y+sz*0.3);g.lineTo(x+sz*0.3,y-sz*0.55);g.lineTo(x-sz*0.2,y-sz*0.55);g.stroke();}
 if(cam.s>5){const t=r.san?"Rivs · "+r.left+" år":"Nedlagt";g.font="600 10px system-ui";g.textAlign="center";g.textBaseline="top";g.lineWidth=3;g.strokeStyle="rgba(0,0,0,.6)";g.strokeText(t,x,y+sz*0.42);g.fillStyle="#f0d9a0";g.fillText(t,x,y+sz*0.42);}}
function drawSite(g,x,y,sz,left,now,label){
 g.save();g.translate(x,y);g.scale(sz/40,sz/40);
 g.fillStyle="rgba(120,90,60,.55)";rr(g,-18,-4,36,18,3);g.fill();
 g.strokeStyle="#c9a24a";g.lineWidth=1;for(let i=0;i<4;i++){g.strokeRect(-12+i*6,-6,5,12);}
 const a=RM?0.4:Math.sin(now/1600)*0.6;
 g.strokeStyle="#f2b400";g.lineWidth=1.8;g.beginPath();g.moveTo(10,12);g.lineTo(10,-20);g.stroke();
 g.save();g.translate(10,-20);g.rotate(a);g.beginPath();g.moveTo(-8,0);g.lineTo(18,0);g.stroke();g.strokeStyle="#333";g.lineWidth=0.6;g.beginPath();g.moveTo(14,0);g.lineTo(14,10);g.stroke();g.restore();
 g.restore();
 g.font="600 11px system-ui";g.textAlign="center";g.textBaseline="top";
 const txt=(label?label+" · ":"")+left+" år";g.lineWidth=3;g.strokeStyle="rgba(0,0,0,.6)";g.strokeText(txt,x,y+sz*0.42);g.fillStyle="#ffe28a";g.fillText(txt,x,y+sz*0.42);
}
function drawFlag(g,id,x,y,w){const h=w*0.66;g.save();g.translate(x-w/2,y-h/2);
 const R="#c8102e",B="#00205b",Wt="#ffffff";
 if(id==="PL"){g.fillStyle="#fff";g.fillRect(0,0,w,h/2);g.fillStyle="#dc143c";g.fillRect(0,h/2,w,h/2);}
 else if(id==="LT"){g.fillStyle="#fdb913";g.fillRect(0,0,w,h/3);g.fillStyle="#006a44";g.fillRect(0,h/3,w,h/3);g.fillStyle="#c1272d";g.fillRect(0,2*h/3,w,h/3);}
 else if(id==="LV"){g.fillStyle="#9e3039";g.fillRect(0,0,w,h);g.fillStyle="#fff";g.fillRect(0,h*0.4,w,h*0.2);}
 else if(id==="EE"){g.fillStyle="#0072ce";g.fillRect(0,0,w,h/3);g.fillStyle="#000";g.fillRect(0,h/3,w,h/3);g.fillStyle="#fff";g.fillRect(0,2*h/3,w,h/3);}
 else if(id==="DE"){g.fillStyle="#000";g.fillRect(0,0,w,h/3);g.fillStyle="#dd0000";g.fillRect(0,h/3,w,h/3);g.fillStyle="#ffce00";g.fillRect(0,2*h/3,w,h/3);}
 else{const bg=id==="FI"?Wt:R,cr=id==="FI"?"#003580":Wt;g.fillStyle=bg;g.fillRect(0,0,w,h);g.fillStyle=cr;g.fillRect(w*0.3,0,w*0.18,h);g.fillRect(0,h*0.41,w,h*0.18);
  if(id==="NO"){g.fillStyle=B;g.fillRect(w*0.335,0,w*0.11,h);g.fillRect(0,h*0.445,w,h*0.11);}}
 g.strokeStyle="rgba(0,0,0,.5)";g.lineWidth=1;g.strokeRect(0,0,w,h);g.restore();}
function drawCity(g,c,x,y,now){
 const zf=clamp(cam.s/6,0.55,3.2),base=(2.2+Math.sqrt(c.pop)*0.55)*zf;
 const lit=c.lit,req=(S.reqs||[]).some(r=>r.c===c.id);
 if(lit){const gr=g.createRadialGradient(x,y,base*0.3,x,y,base*(night?4.2:2.8));gr.addColorStop(0,night?"rgba(255,214,120,.9)":"rgba(255,224,140,.55)");gr.addColorStop(1,"rgba(255,214,120,0)");g.fillStyle=gr;g.beginPath();g.arc(x,y,base*(night?4.2:2.8),0,6.283);g.fill();}
 if(cam.s<7.5){
  g.fillStyle=lit?"#fff3cf":"#3c424b";g.beginPath();g.arc(x,y,base*0.75,0,6.283);g.fill();g.strokeStyle="rgba(0,0,0,.45)";g.lineWidth=1;g.stroke();
 }else{
  g.fillStyle="rgba(150,140,124,.55)";g.beginPath();g.ellipse(x,y,base*1.25,base*0.95,0,0,6.283);g.fill();
  let h=hash(c.id);const rnd=()=>{h=Math.imul(h^(h>>>15),2246822507)>>>0;return (h&65535)/65535;};
  const n=clamp(Math.round(c.pop/5),4,28),u=base/6;
  const bl=[];for(let i=0;i<n;i++){const a=rnd()*6.283,r=Math.sqrt(rnd())*base*0.95;bl.push([x+Math.cos(a)*r,y+Math.sin(a)*r*0.75,(1.6+rnd()*1.6)*u,(1.2+rnd()*(c.pop>80&&r<base*0.4?5:2.2))*u,rnd()]);}
  bl.sort((a,b)=>a[1]-b[1]);
  for(const [bx,by,bw,bh,v] of bl){
   g.fillStyle=v<0.5?"#b45f4a":"#9b9b96";g.fillRect(bx-bw/2,by-bh,bw,bh);
   g.fillStyle=v<0.5?"#8c3f30":"#6f716f";g.fillRect(bx-bw/2,by-bh-u*0.5,bw,u*0.5);
   if(lit&&(night||bh>3*u)){g.fillStyle="rgba(255,220,120,.9)";const ww=Math.max(1,u*0.35);for(let wy=by-bh+u*0.4;wy<by-u*0.3;wy+=u*0.8)for(let wx=bx-bw/2+u*0.3;wx<bx+bw/2-u*0.3;wx+=u*0.7)if(((wx*7+wy*3)|0)%3)g.fillRect(wx,wy,ww,ww);}
   else if(!lit){g.fillStyle="rgba(20,24,30,.35)";g.fillRect(bx-bw/2,by-bh,bw,bh);}
  }
 }
 const hp=(c.happy||0)/100,hc=hp>0.66?"#3fbf6e":hp>0.33?"#e9b230":"#e0483f",rr_=base*(cam.s<7.5?0.75:1.3)+3;
 g.strokeStyle="rgba(0,0,0,.35)";g.lineWidth=3.5;g.beginPath();g.arc(x,y,rr_,0,6.283);g.stroke();
 g.strokeStyle=hc;g.lineWidth=2.5;g.beginPath();g.arc(x,y,rr_,-Math.PI/2,-Math.PI/2+hp*6.283);g.stroke();
 if(req){const pul=RM?0.5:(now/900)%1;g.strokeStyle="rgba(255,214,60,"+(1-pul)+")";g.lineWidth=2;g.beginPath();g.arc(x,y,rr_+4+pul*10,0,6.283);g.stroke();
  g.fillStyle="#ffd63c";g.beginPath();g.arc(x+rr_,y-rr_,6,0,6.283);g.fill();g.fillStyle="#222";g.font="bold 9px system-ui";g.textAlign="center";g.textBaseline="middle";g.fillText("⚡",x+rr_,y-rr_+0.5);}
 if(c.pop>=40||cam.s>7||req||c.off){
  const fs=clamp(9+cam.s*0.35+(c.pop>=100?2:0),10,17);
  g.font=(c.pop>=100?"700 ":"600 ")+fs+"px system-ui";g.textAlign="center";g.textBaseline="top";
  g.lineWidth=3.2;g.strokeStyle=night?"rgba(0,0,0,.8)":"rgba(255,255,255,.92)";g.strokeText(c.n,x,y+rr_+2);
  g.fillStyle=night?"#ffeec2":(lit?"#1b2231":"#4a4f58");g.fillText(c.n,x,y+rr_+2);
 }
}
function drawSub(g,x,y){const s=clamp(cam.s*0.32,4.5,13);
 g.fillStyle="rgba(0,0,0,.25)";g.fillRect(x-s+2,y-s*0.7+2,s*2,s*1.4);
 g.fillStyle="#7a8088";g.fillRect(x-s,y-s*0.7,s*2,s*1.4);g.strokeStyle="#d8dde3";g.lineWidth=1;g.setLineDash([2,1.5]);g.strokeRect(x-s,y-s*0.7,s*2,s*1.4);g.setLineDash([]);
 for(let i=0;i<3;i++){g.fillStyle="#4a525c";g.fillRect(x-s*0.75+i*s*0.55,y-s*0.35,s*0.38,s*0.6);g.fillStyle="#e8a020";g.fillRect(x-s*0.75+i*s*0.55,y-s*0.42,s*0.38,s*0.1);}}
const ZR={};function seRange(la){if(ZR[la])return ZR[la];let a=null,b=null;for(let lo=10;lo<=25;lo+=0.05){if(pointIn(POLY.SE,lo,la)){if(a===null)a=lo;b=lo;}}return ZR[la]=[a,b];}
function pcol(p,al){return p<25?"rgba(63,191,110,"+al+")":p<45?"rgba(233,178,48,"+al+")":"rgba(224,72,63,"+al+")";}
function drawZones(g){const zp=S.zoneP||{};
 g.save();g.beginPath();POLY.SE.forEach((q,i)=>{const p=P(q[0],q[1]),s_=w2s(p.x,p.y);i?g.lineTo(s_.x,s_.y):g.moveTo(s_.x,s_.y);});g.closePath();g.clip();
 const bands=[[71,ZB[0]],[ZB[0],ZB[1]],[ZB[1],ZB[2]],[ZB[2],54]];
 bands.forEach(([a,b],i)=>{const ya=w2s(0,P(0,a).y).y,yb=w2s(0,P(0,b).y).y;g.fillStyle=pcol(zp[i+1]||30,night?0.12:0.16);g.fillRect(0,ya,CW,yb-ya);});
 g.restore();
 g.setLineDash([10,6]);g.lineWidth=2.5;g.strokeStyle=night?"rgba(255,255,255,.7)":"rgba(30,30,60,.7)";
 ZB.forEach((la,k)=>{const r=seRange(la);if(r[0]==null)return;const A=w2s(P(r[0],la).x,P(r[0],la).y),B=w2s(P(r[1],la).x,P(r[1],la).y);g.beginPath();g.moveTo(A.x,A.y);g.lineTo(B.x,B.y);g.stroke();
  const q=S.snitt&&S.snitt[k+1];const u=q&&q.cap?q.flow/q.cap:0;const tx=q&&q.cap?"Snitt "+(k+1)+": "+fmt(q.flow)+"/"+fmt(q.cap)+" MW":"Snitt "+(k+1)+": ingen ledning";
  g.setLineDash([]);g.font="700 11px system-ui";const w_=g.measureText(tx).width+12;const cx=B.x+8,cy=B.y;
  g.fillStyle=q&&q.cap?(u>0.9?"#b23b3b":u>0.6?"#b07a12":"#2b7a4b"):"#6b7380";rr(g,cx,cy-10,w_,20,6);g.fill();g.fillStyle="#fff";g.textAlign="left";g.textBaseline="middle";g.fillText(tx,cx+6,cy);g.setLineDash([10,6]);});
 g.setLineDash([]);
 for(const L of ZLBL){const p=P(L.lo,L.la),q=w2s(p.x,p.y),pr=zp[L.z];const tx=ZN[L.z-1]+" · "+fmt(pr||0,0)+" öre";g.font="800 13px system-ui";const w_=g.measureText(tx).width+16;
  g.fillStyle="rgba(14,20,30,.82)";rr(g,q.x-w_/2,q.y-13,w_,26,13);g.fill();g.fillStyle=pcol(pr||30,1);g.beginPath();g.arc(q.x-w_/2+10,q.y,4,0,6.283);g.fill();
  g.fillStyle="#fff";g.textAlign="center";g.textBaseline="middle";g.fillText(tx,q.x+5,q.y);}
}
function drawCable(g,e,now){
 const a=nodeById(e.a),b=nodeById(e.b);if(!a||!b)return;
 const pa=P(a.lo,a.la),pb=P(b.lo,b.la),A=w2s(pa.x,pa.y),B=w2s(pb.x,pb.y);
 if(Math.max(A.x,B.x)<-20||Math.min(A.x,B.x)>CW+20||Math.max(A.y,B.y)<-20||Math.min(A.y,B.y)>CH+20)return;
 const len=Math.hypot(B.x-A.x,B.y-A.y)||1,ux=(B.x-A.x)/len,uy=(B.y-A.y)/len,nx=-uy,ny=ux;
 const util=e.cap?Math.abs(e.f||0)/e.cap:0,ct=CT[e.t]||CT.loc;
 const col=util>0.9?"#e0483f":util>0.6?"#e9b230":ct.col;
 const w=clamp(cam.s*0.18,1.2,3.5)*(e.t==="loc"?0.8:1)*(1+Math.min(1,e.cap/900));
 g.lineCap="round";
 if(e.t==="hvdc"){g.strokeStyle="rgba(160,90,220,.35)";g.lineWidth=w*3;g.beginPath();g.moveTo(A.x,A.y);g.lineTo(B.x,B.y);g.stroke();g.setLineDash([8,6]);g.strokeStyle=col;g.lineWidth=w;g.stroke();g.setLineDash([]);}
 else{
  g.strokeStyle="rgba(0,0,0,.3)";g.lineWidth=w+1.5;g.beginPath();g.moveTo(A.x+1,A.y+1.5);g.lineTo(B.x+1,B.y+1.5);g.stroke();
  const off=e.t==="stam"&&cam.s>8?w*0.9:0;
  g.strokeStyle=col;g.lineWidth=off?w*0.6:w;
  for(const sg of off?[-1,1]:[0]){g.beginPath();g.moveTo(A.x+nx*off*sg,A.y+ny*off*sg);g.lineTo(B.x+nx*off*sg,B.y+ny*off*sg);g.stroke();}
  if(cam.s>6){const step=e.t==="stam"?34:26,ps=e.t==="stam"?clamp(cam.s*0.45,3,8):clamp(cam.s*0.3,2,5);g.strokeStyle=e.t==="stam"?"#3b4048":"#5b6068";g.lineWidth=1;
   for(let d=step/2;d<len;d+=step){const cx=A.x+ux*d,cy=A.y+uy*d;g.beginPath();g.moveTo(cx-nx*ps,cy-ny*ps);g.lineTo(cx+nx*ps,cy+ny*ps);if(e.t==="stam"){g.moveTo(cx-nx*ps*0.6-ux*ps*0.5,cy-ny*ps*0.6-uy*ps*0.5);g.lineTo(cx+nx*ps*0.6+ux*ps*0.5,cy+ny*ps*0.6+uy*ps*0.5);}g.stroke();}}
 }
 if(Math.abs(e.f||0)>0.5){const dir=e.f>0?1:-1,n=Math.max(1,Math.round(len/clamp(60-Math.abs(e.f)/8,18,60))),sp=RM?0:now*0.05;
  g.globalCompositeOperation="lighter";
  for(let i=0;i<n;i++){let d=((sp+i*len/n)%len);if(dir<0)d=len-d;const cx=A.x+ux*d,cy=A.y+uy*d;const gr=g.createRadialGradient(cx,cy,0,cx,cy,w*3);gr.addColorStop(0,"rgba(255,255,230,.95)");gr.addColorStop(1,"rgba(255,240,170,0)");g.fillStyle=gr;g.beginPath();g.arc(cx,cy,w*3,0,6.283);g.fill();}
  g.globalCompositeOperation="source-over";}
 if(sel&&sel.id===e.id){g.strokeStyle="rgba(255,255,255,.9)";g.lineWidth=w+4;g.globalAlpha=0.5;g.beginPath();g.moveTo(A.x,A.y);g.lineTo(B.x,B.y);g.stroke();g.globalAlpha=1;}
}
const CLOUDS=[];for(let i=0;i<16;i++){let h=hash("c"+i);const r=()=>{h=Math.imul(h^(h>>>13),1274126177)>>>0;return (h&65535)/65535;};CLOUDS.push({x:r()*W,y:r()*H,s:3+r()*6,b:[0,1,2,3,4].map(()=>[r()*2-1,r()-0.5,0.5+r()*0.7])});}

/* ---------- Huvudritning ---------- */
let lastT=0;
function drawMap(now){
 const dt=lastT?Math.min(0.05,(now-lastT)/1000):0.016;lastT=now;
 const g=ctx;g.setTransform(DPR,0,0,DPR,0,0);
 g.fillStyle="#1a4562";g.fillRect(0,0,CW,CH);
 if(!TER){g.fillStyle="#fff";g.font="16px system-ui";g.textAlign="center";g.fillText("Ritar kartan …",CW/2,CH/2);return;}
 g.setTransform(DPR*cam.s,0,0,DPR*cam.s,DPR*(CW/2-cam.x*cam.s),DPR*(CH/2-cam.y*cam.s));
 g.imageSmoothingEnabled=true;g.imageSmoothingQuality="high";
 g.drawImage(TER,0,0,W,H);
 if(cam.s>12&&DETAIL){const pat=g.createPattern(DETAIL,"repeat");if(pat&&pat.setTransform){pat.setTransform(new DOMMatrix().scale(1/20));g.globalAlpha=clamp((cam.s-12)/20,0,0.18);g.globalCompositeOperation="overlay";g.fillStyle=pat;g.fillRect(0,0,W,H);g.globalCompositeOperation="source-over";g.globalAlpha=1;}}
 g.setTransform(DPR,0,0,DPR,0,0);
 if(cam.s>8.5){const ts=clamp(cam.s*0.28,2,9),tl=s2w(-20,-20),br=s2w(CW+20,CH+20);
  for(const [tx,ty,k,nn] of TREES){if(tx<tl.x||tx>br.x||ty<tl.y||ty>br.y)continue;const s=w2s(tx,ty),h=ts*k;
   g.fillStyle="rgba(0,0,0,.18)";g.beginPath();g.ellipse(s.x+h*0.3,s.y+h*0.15,h*0.45,h*0.18,0,0,6.283);g.fill();
   g.fillStyle=nn>0.5?"#2f5a3c":"#3d6b3f";g.beginPath();g.moveTo(s.x-h*0.42,s.y);g.lineTo(s.x,s.y-h*1.3);g.lineTo(s.x+h*0.42,s.y);g.closePath();g.fill();
   g.fillStyle="rgba(255,255,255,.08)";g.beginPath();g.moveTo(s.x-h*0.1,s.y-h*0.2);g.lineTo(s.x,s.y-h*1.3);g.lineTo(s.x-h*0.42,s.y);g.closePath();g.fill();}}
 if(night){g.fillStyle="rgba(6,12,36,.58)";g.fillRect(0,0,CW,CH);}
 g.textAlign="center";g.textBaseline="middle";
 const lf=clamp(cam.s*2.4,11,30);
 g.font="700 "+lf+"px system-ui";g.fillStyle=night?"rgba(220,230,255,.35)":"rgba(40,52,40,.42)";
 for(const c of COUNTRIES){const p=P(c.lo,c.la),s=w2s(p.x,p.y);g.fillText(c.n.split("").join(" "),s.x,s.y);}
 g.font="600 "+clamp(lf*0.6,10,18)+"px system-ui";g.fillStyle=night?"rgba(220,230,255,.3)":"rgba(60,60,60,.38)";
 for(const c of FLABELS){const p=P(c.lo,c.la),s=w2s(p.x,p.y);g.fillText(c.n.split("").join(" "),s.x,s.y);}
 g.font="italic 500 "+clamp(lf*0.55,10,16)+"px Georgia,serif";g.fillStyle="rgba(210,232,245,.55)";
 for(const c of SEAS){const p=P(c.lo,c.la),s=w2s(p.x,p.y);g.fillText(c.n,s.x,s.y);}
 if(S.zones)drawZones(g);
 for(const e of S.cables)drawCable(g,e,now);
 for(const j of S.proj){
  if(j.t==="cable"){const a=nodeById(j.a),b=nodeById(j.b);if(!a||!b)continue;const A=w2s(P(a.lo,a.la).x,P(a.lo,a.la).y),B=w2s(P(b.lo,b.la).x,P(b.lo,b.la).y);g.setLineDash([4,5]);g.strokeStyle="rgba(255,200,80,.9)";g.lineWidth=2;g.beginPath();g.moveTo(A.x,A.y);g.lineTo(B.x,B.y);g.stroke();g.setLineDash([]);
   g.font="600 11px system-ui";g.fillStyle="#ffe28a";g.fillText(j.left+" år",(A.x+B.x)/2,(A.y+B.y)/2-8);}
 }
 for(const s of S.subs){const p=P(s.lo,s.la),q=w2s(p.x,p.y);drawSub(g,q.x,q.y);}
 for(const r of S.ruins||[]){const p=P(r.lo,r.la),q=w2s(p.x,p.y);if(q.x<-60||q.y<-60||q.x>CW+60||q.y>CH+60)continue;drawRuin(g,r,q.x,q.y,clamp(cam.s*2.6,18,120));}
 for(const b of BORDERS){const p=P(b.lo,b.la),q=w2s(p.x,p.y);const fw=clamp(cam.s*2.4,18,36);const closed=b.open&&S.y<b.open;g.globalAlpha=closed?0.45:1;
  g.fillStyle="rgba(20,28,40,.8)";rr(g,q.x-fw*0.62,q.y-fw*0.5,fw*1.24,fw*0.98,4);g.fill();
  drawFlag(g,b.id,q.x,q.y-2,fw);g.font="700 11px system-ui";g.textBaseline="top";const bt=b.n+" · "+(closed?"stängd till "+b.open:fmt((S.nbP&&S.nbP[b.id])||b.base,0)+" öre");g.lineWidth=3;g.strokeStyle="rgba(0,0,0,.75)";g.strokeText(bt,q.x,q.y+fw*0.62+2);g.fillStyle="#fff";g.fillText(bt,q.x,q.y+fw*0.62+2);g.textBaseline="middle";g.globalAlpha=1;}
 const sz=clamp(cam.s*2.6,18,120);
 const vis=(x,y,m)=>x>-m&&y>-m&&x<CW+m&&y<CH+m;
 const items=[];
 for(const c of S.cities){const p=P(c.lo,c.la),q=w2s(p.x,p.y);if(vis(q.x,q.y,80))items.push([q.y,0,c,q]);}
 for(const p of S.plants){const w_=P(p.lo,p.la),q=w2s(w_.x,w_.y);if(vis(q.x,q.y,sz))items.push([q.y,1,p,q]);}
 for(const j of S.proj){if(j.t!=="plant"&&j.t!=="sub")continue;const w_=P(j.lo,j.la),q=w2s(w_.x,w_.y);if(vis(q.x,q.y,sz))items.push([q.y,2,j,q]);}
 items.sort((a,b)=>a[0]-b[0]);
 for(const [,t,o,q] of items){
  if(t===0)drawCity(g,o,q.x,q.y,now);
  else if(t===1){const s2=sz*(1+0.15*((o.lvl||1)-1));drawPlant(g,o,q.x,q.y,s2,now);emit(o,q,s2,dt);}
  else drawSite(g,q.x,q.y,sz,o.left,now,cam.s>6?(o.t==="sub"?"Ställverk":PL[o.k].n):"");
 }
 for(const j of S.proj){if(j.t!=="upg")continue;const p=S.plants.find(q=>q.id===j.pid);if(!p)continue;const w_=P(p.lo,p.la),q=w2s(w_.x,w_.y);
  g.strokeStyle="#f2b400";g.lineWidth=2;g.beginPath();g.moveTo(q.x+sz*0.45,q.y+sz*0.3);g.lineTo(q.x+sz*0.45,q.y-sz*0.6);g.lineTo(q.x-sz*0.1,q.y-sz*0.6);g.stroke();
  g.font="600 11px system-ui";g.fillStyle="#ffe28a";g.fillText("Uppgraderas",q.x,q.y-sz*0.7);}
 drawParticles(g,dt);
 if(sel&&sel.kind!=="cable"){const n=nodeById(sel.id);if(n){const p=P(n.lo,n.la),q=w2s(p.x,p.y),r=sel.kind==="plant"?sz*0.65:22;g.strokeStyle="#fff";g.lineWidth=2;g.setLineDash([5,4]);g.lineDashOffset=-now/60;g.beginPath();g.arc(q.x,q.y,r,0,6.283);g.stroke();g.setLineDash([]);}}
 if(pend&&mouse){const p=P(pend.lo,pend.la),A=w2s(p.x,p.y),M=w2s(mouse.x,mouse.y);g.setLineDash([6,5]);g.strokeStyle="#fff";g.lineWidth=2;g.beginPath();g.moveTo(A.x,A.y);g.lineTo(M.x,M.y);g.stroke();g.setLineDash([]);
  const pa={lo:pend.lo,la:pend.la},u=U(mouse.x,mouse.y),cc=cableCost(pa,{lo:u.lo,la:u.la},$("b-ct").value);g.font="600 12px system-ui";g.fillStyle="#fff";g.strokeStyle="rgba(0,0,0,.7)";g.lineWidth=3;const tx="≈ "+fmt(cc.cost)+" Mkr";g.strokeText(tx,M.x,M.y-14);g.fillText(tx,M.x,M.y-14);}
 const ca=clamp((9-cam.s)/6,0,0.32);
 if(ca>0&&!night){for(const c of CLOUDS){const x=((c.x+now/1000*0.25)%(W+20))-10,q=w2s(x,c.y);for(const [bx,by,br] of c.b){const r=c.s*br*cam.s;const gr=g.createRadialGradient(q.x+bx*c.s*cam.s,q.y+by*c.s*cam.s,0,q.x+bx*c.s*cam.s,q.y+by*c.s*cam.s,r);gr.addColorStop(0,"rgba(255,255,255,"+ca+")");gr.addColorStop(1,"rgba(255,255,255,0)");g.fillStyle=gr;g.beginPath();g.arc(q.x+bx*c.s*cam.s,q.y+by*c.s*cam.s,r,0,6.283);g.fill();}}}
}
function drawHud(now){
 const b=S.bal,cv=$("h-freq");if(!cv)return;
 if(b){const tot=Math.max(b.dem,b.own+b.loc+b.imp);const pc=v=>(v/tot*100).toFixed(1)+"%";
  $("h-own").style.width=pc(b.own);$("h-loc").style.width=pc(b.loc);$("h-imp").style.width=pc(b.imp);$("h-un").style.width=pc(b.un);
  $("h-txt").textContent="Behov "+fmt(b.dem)+" MW · täckt "+fmt(Math.min(b.dem,b.own+b.loc+b.imp))+" MW";
  $("h-out").textContent=b.un>0?"Brist "+fmt(b.un)+" MW: "+b.out.slice(0,3).map(n=>(b.noLink||[]).includes(n)?n+" saknar ledning":n+", ledningen räcker inte").join(" · ")+(b.out.length>3?" …":""):(b.spill>0?"Överskott "+fmt(b.spill)+" MW som inte säljs":"Allt behov är täckt");
  $("h-out").className=b.un>0?"bad":"good";}
 const zp=S.zoneP;$("h-zone").textContent=zp?(S.zones?[1,2,3,4].map(z=>ZN[z-1]+" "+fmt(zp[z],0)).join(" · ")+" öre":"Systempris "+fmt(S.sysP||0,0)+" öre"):"";
 const g=cv.getContext("2d"),w=cv.width,h=cv.height,dp=w/150;g.setTransform(dp,0,0,dp,0,0);g.clearRect(0,0,150,78);
 const f0=b?b.f:50,f=f0+(RM?0:Math.sin(now/700)*0.012+Math.sin(now/1900)*0.01),cx=75,cy=66,r=52;
 const ang=v=>Math.PI+(clamp(v,49,51)-49)/2*Math.PI;
 for(const [a0,a1,c] of [[49,49.5,"#e0483f"],[49.5,49.9,"#e9b230"],[49.9,50.1,"#3fbf6e"],[50.1,50.5,"#e9b230"],[50.5,51,"#e0483f"]]){g.strokeStyle=c;g.lineWidth=7;g.beginPath();g.arc(cx,cy,r,ang(a0),ang(a1));g.stroke();}
 g.fillStyle="#cfd6df";g.font="9px system-ui";g.textAlign="center";g.fillText("49",cx-r-2,cy+11);g.fillText("51",cx+r+2,cy+11);g.fillText("50",cx,cy-r-6);
 const a=ang(f);g.strokeStyle="#fff";g.lineWidth=2;g.beginPath();g.moveTo(cx,cy);g.lineTo(cx+Math.cos(a)*(r-6),cy+Math.sin(a)*(r-6));g.stroke();g.fillStyle="#fff";g.beginPath();g.arc(cx,cy,3.5,0,6.283);g.fill();
 g.fillStyle="rgba(14,20,30,.92)";g.fillRect(cx-34,cy-32,68,19);g.font="700 14px system-ui";g.textBaseline="middle";g.fillStyle=Math.abs(f0-50)>0.5?"#ff8a80":Math.abs(f0-50)>0.1?"#ffd166":"#9ff0b8";g.fillText(fmt(f,2)+" Hz",cx,cy-22);g.textBaseline="alphabetic";
}
function loop(now){drawMap(now);drawHud(now);requestAnimationFrame(loop);}

/* ---------- Klick, panorering och zoom ---------- */
let touch=false;
function onMapClick(sx,sy){
 const w=s2w(sx,sy),px=w.x,py=w.y,u=U(px,py),pr=Math.max(1.2,(touch?32:20)/cam.s);
 if(px<0||py<0||px>W||py>H)return;
 if(mode==="info"){
  let n=nodeAtXY(px,py,pr);const ce=cableAt(px,py,touch);if(n&&ce){const q=P(n.lo,n.la),dn=Math.hypot(q.x-px,q.y-py),a=nodeById(ce.a),b=nodeById(ce.b),dc=segDist(px,py,P(a.lo,a.la),P(b.lo,b.la));if(dn>(touch?14:9)/cam.s&&dc<dn*0.5)n=null;}
  if(n){sel={kind:n.site?"site":n.ruin?"ruin":BORDERS.includes(n)?"border":n.pop!==undefined?"city":n.k?"plant":"sub",id:n.id};}
  else{const e=ce;sel=e?{kind:"cable",id:e.id}:null;}
  renderPanel();return;
 }
 if(mode==="build"){build($("b-k").value,u.lo,u.la);return;}
 if(mode==="sub"){buildSub(u.lo,u.la);return;}
 if(mode==="cable"){const n=nodeAtXY(px,py,pr);if(n)cableAction(n);else{pend=null;hint("Klicka på en stad, ställverk, kraftverk eller gränsstation.");render();}return;}
 if(mode==="up"){const e=cableAt(px,py,touch);if(!e){toast("Tryck på en ledning. Du kan också välja Info, trycka på en stad och förstärka dess ledningar där.");return;}upgCable(e);return;}
 if(mode==="rm"){const n=nodeAtXY(px,py,pr);
  if(n&&n.ruin){if(n.clear)toast("Platsen är redan sanerad.");else if(n.san)toast("Saneringen pågår, "+n.left+" år kvar.");else startSanering(n);return;}
  if(n&&n.k&&n.priv){toast("Kraftverket ägs av ett privat bolag och kan inte rivas.");return;}
  if(n&&n.k){const ri=rivInfo(n.k,n.mw);if(ri.c>S.cash){toast("För lite kassa. Rivningen kostar "+fmt(ri.c)+" Mkr.");return;}
   confirmOr("Riva "+PL[n.k].n.toLowerCase()+"et?",'<table class="ct"><tr><td>Rivning och sanering</td><td><b>'+fmt(ri.c)+' Mkr</b></td></tr><tr><td>Tid</td><td>'+ri.t+' år</td></tr>'+(n.k==="karn"?'<tr><td>Slutförvar</td><td>'+fmt(n.mw*2)+' Mkr, betalas ur kärnavfallsfonden</td></tr>':'')+'</table><p class="note">Kraftverket slutar producera direkt. Ledningarna finns kvar, så när platsen är sanerad kan du bygga nytt här.</p>',"Riv för "+fmt(ri.c)+" Mkr",()=>{
    if(ri.c>S.cash){toast("För lite kassa.");return;}S.cash-=ri.c;if(n.k==="karn")decom(n);toRuin(n,"Revs "+S.y+".",true);S.log.unshift(S.y+": Rivningen av "+PL[n.k].n.toLowerCase()+"et har börjat. Klar om "+ri.t+" år.");snap();render();});return;}
  else if(n&&S.subs.includes(n)){S.subs=S.subs.filter(s=>s.id!==n.id);S.cables=S.cables.filter(e=>e.a!==n.id&&e.b!==n.id);toast("Ställverket revs.");}
  else{const e=cableAt(px,py,touch);if(e){S.cables=S.cables.filter(q=>q.id!==e.id);S.cash+=e.cost*0.3;toast("Kabeln revs.");}else toast("Inget att riva där.");}
  snap();render();return;}
}
function initPointer(){
 const cv=$("cv"),ptrs=new Map();let drag=null,pinch=null,moved=0;
 const pos=e=>{const r=cv.getBoundingClientRect();return{x:e.clientX-r.left,y:e.clientY-r.top};};
 cv.addEventListener("pointerdown",e=>{try{cv.setPointerCapture(e.pointerId);}catch(_){}const p=pos(e);ptrs.set(e.pointerId,p);
  if(ptrs.size===1){drag={x:p.x,y:p.y,cx:cam.x,cy:cam.y};moved=0;touch=e.pointerType==="touch"||e.pointerType==="pen";}
  else if(ptrs.size===2){const [a,b]=[...ptrs.values()];pinch={d:Math.hypot(a.x-b.x,a.y-b.y)||1,s:cam.s};drag=null;moved=99;}});
 cv.addEventListener("pointermove",e=>{const p=pos(e);mouse=s2w(p.x,p.y);if(!ptrs.has(e.pointerId))return;ptrs.set(e.pointerId,p);
  if(pinch&&ptrs.size>=2){const [a,b]=[...ptrs.values()];const d=Math.hypot(a.x-b.x,a.y-b.y)||1;zoomAt((a.x+b.x)/2,(a.y+b.y)/2,(pinch.s*d/pinch.d)/cam.s);}
  else if(drag){const dx=p.x-drag.x,dy=p.y-drag.y;moved=Math.max(moved,Math.hypot(dx,dy));if(moved>(touch?14:6)){cam.x=drag.cx-dx/cam.s;cam.y=drag.cy-dy/cam.s;clampCam();cv.style.cursor="grabbing";}}});
 const up=e=>{const p=pos(e);const wasDrag=drag;ptrs.delete(e.pointerId);if(ptrs.size<2)pinch=null;cv.style.cursor="";
  if(wasDrag&&moved<=(touch?14:6)&&e.type==="pointerup")onMapClick(p.x,p.y);drag=null;};
 cv.addEventListener("pointerup",up);cv.addEventListener("pointercancel",up);
 cv.addEventListener("wheel",e=>{e.preventDefault();const p=pos(e);zoomAt(p.x,p.y,Math.exp(-e.deltaY*0.0015));},{passive:false});
}

/* Paneler */
function renderBar(){
 $("k-year").textContent=S.y+(S.half?" · vinter klar":"");$("btn-next").textContent=S.halfMode?(S.half?"Nästa: sommar":"Nästa: vinter"):"Nästa år";$("btn-step").textContent="Steg: "+(S.halfMode?"halvår":"år");$("k-cash").textContent=fmt(S.cash);$("k-cash").className=S.cash<0?"bad":"";
 $("k-spot").textContent=S.hist.length?fmt(S.lastAvg,1)+" öre":"–";
 $("k-bo").textContent=S.bo||0;$("k-nat").textContent=fmt(S.nat);
 const n=S.nojd??60;const el=$("k-nojd");el.textContent=n+" %";el.className=n>66?"good":n>33?"warn":"bad";
 $("b-inc").textContent=fmt(S.stateInc||0);
}
function renderPanel(){renderPanel0();if(sel&&["city","plant","sub","site"].includes(sel.kind))$("panel").insertAdjacentHTML("beforeend",linesHtml(sel.id));}
function cName(id){const n=nodeById(id);return n?(n.n||(n.k?PL[n.k].n:id)):id;}
function linesHtml(id){const L=S.cables.filter(e=>e.a===id||e.b===id);const P2=S.proj.filter(q=>q.t==="cable"&&(q.a===id||q.b===id));
 let h='<div class="lines"><h3>Ledningar härifrån</h3>';
 if(!L.length&&!P2.length)h+='<p class="note">Inga ännu.</p>';
 L.forEach(e=>{const o=e.a===id?e.b:e.a,u=e.cap?Math.round(Math.abs(e.f||0)/e.cap*100):0;h+='<div class="ln"><span>'+CT[e.t].n.split(" ")[0]+' till '+esc(cName(o))+'<small>'+fmt(e.cap)+' MW · <b class="'+(u<60?"good":u<90?"warn":"bad")+'">'+u+' %</b></small></span><button class="sec" data-act="cupg" data-e="'+e.id+'">Förstärk '+fmt(e.cost*0.6)+' Mkr</button></div>';});
 P2.forEach(q=>{const o=q.a===id?q.b:q.a;h+='<div class="ln"><span>'+CT[q.ct].n.split(" ")[0]+' till '+esc(cName(o))+'<small>byggs, klar om '+q.left+' år</small></span></div>';});
 return h+'<button data-act="cfrom" data-n="'+id+'">Dra ny ledning härifrån</button></div>';}
function upgCable(e){const c=e.cost*0.6;if(c>S.cash){toast("För lite kassa. Förstärkningen kostar "+fmt(c)+" Mkr.");return;}
 confirmOr("Förstärka ledningen?",'<p>'+esc(cName(e.a))+' till '+esc(cName(e.b))+'</p><table class="ct"><tr><td>Kostnad</td><td><b>'+fmt(c)+' Mkr</b></td></tr><tr><td>Kapacitet</td><td>'+fmt(e.cap)+' till '+fmt(Math.round(e.cap*1.3))+' MW</td></tr><tr><td>Klar</td><td>direkt</td></tr></table>',"Förstärk för "+fmt(c)+" Mkr",()=>{if(c>S.cash){toast("För lite kassa.");return;}S.cash-=c;e.cap=Math.round(e.cap*1.3);toast("Ledningen förstärkt till "+e.cap+" MW.");snap();render();});}
function setMode(m){mode=m;pend=null;const H_={build:"Klicka på en plats för kraftverket. Kostnaden för vald typ och storlek står under Bygga.",sub:"Klicka på land för ett ställverk. Det kostar 20 Mkr och tar ett år.",cable:"Klicka på två noder för att dra en kabel.",up:"Klicka på en kabel för att förstärka den.",rm:"Klicka på en anläggning eller kabel för att riva den.",info:"Klicka på städer, kraftverk, kablar eller gränser för info."};hint(H_[mode]);render();}
function renderPanel0(){
 const P_=$("panel");
 if(!sel){P_.innerHTML='<h2>Info</h2><p class="note">Klicka på en stad, ett kraftverk, ett ställverk, en kabel eller en gräns för detaljer.</p>';return;}
 if(sel.kind==="city"){const c=S.cities.find(q=>q.id===sel.id);if(!c){sel=null;renderPanel();return;}const pr=S.cityP[c.id]||0;
  P_.innerHTML='<h2>'+c.n+'</h2><p>Befolkning: '+fmt(c.pop)+' tusen</p><p>Efterfrågan: '+fmt(c.D||0,1)+' MW</p>'+((S.loads||[]).filter(l=>l.c===c.id&&!l.closed&&l.mw>0).map(l=>'<p class="note">'+l.n+': '+l.mw+' MW'+(l.on>S.y?' från '+l.on:'')+'</p>').join(''))+'<p>Elförsörjning: '+fmt((c.served||0)*100)+' %</p><p>Elpris: <b class="'+(pr<20?"good":pr<40?"warn":"bad")+'">'+fmt(pr,1)+' öre/kWh</b>'+(S.zones?' i elområde '+ZN[zoneOf(c)-1]:'')+'</p><p>Nöjdhet: <b>'+(c.happy||0)+' %</b></p><p class="note">'+(c.lit?"Staden lyser. Här finns el.":"Mörkt. Här saknas el.")+'</p>';return;}
 if(sel.kind==="plant"){const p=S.plants.find(q=>q.id===sel.id);if(!p){sel=null;renderPanel();return;}const q=PL[p.k];
  P_.innerHTML='<h2>'+q.n+'</h2><p>Kapacitet: '+fmt(p.mw)+' MW</p><p>Levererar: '+fmt(p.out||0,1)+' MW i snitt</p><p>Livslängd kvar: '+(p.built+lifeOf(p)-S.y)+' år</p><p>Intäkt förra året: <b>'+fmt(p.rev||0,1)+' Mkr</b></p><p>Fasta kostnader per år: <b>'+fmt(p.capex*(0.02+1/q.life),1)+' Mkr</b></p>'+(p.down?'<p class="warn">Driftstörning i år</p>':'')+'<p>Nivå: <b>'+(p.lvl||1)+' av 3</b></p>'+plantButtons(p)+'<p class="note">'+q.t+'</p>';return;}
 if(sel.kind==="site"){const n=siteNodes().find(q=>q.id===sel.id);if(!n){sel=null;renderPanel();return;}const j=n.proj,nl=S.cables.filter(e=>e.a===n.id||e.b===n.id).length+S.proj.filter(q=>q.t==="cable"&&(q.a===n.id||q.b===n.id)).length;
  P_.innerHTML='<h2>'+n.n+'</h2>'+(j.t==="plant"?'<p>'+fmt(j.mw)+' MW</p>':'')+'<p>Klart om <b>'+j.left+' år</b>'+(j.appealed?' (överklagat)':'')+'.</p><p>Ledningar hit, klara eller under bygge: '+nl+'</p><p class="note">Du kan redan nu dra ledningar hit. Bygg dem samtidigt som '+(j.t==="plant"?"kraftverket":"ställverket")+', så kan elen flöda direkt när allt är klart.</p>';return;}
 if(sel.kind==="ruin"){const r=(S.ruins||[]).find(q=>q.id===sel.id);if(!r){sel=null;renderPanel();return;}const ri=rivInfo(r.rk,r.mw),nl=S.cables.filter(e=>e.a===r.id||e.b===r.id).length;
  P_.innerHTML='<h2>'+r.n+'</h2><p>'+(r.why||"Nedlagt "+r.y+".")+' '+fmt(r.mw)+' MW.</p><p>Ledningar kvar: '+nl+'</p>'+(r.clear?'<p class="good">Platsen är sanerad. '+(r.reserved?'Ett nytt kraftverk byggs här.':'Välj Kraftverk och tryck här för att bygga nytt och använda ledningarna.')+'</p>':r.san?'<p class="warn">Sanering pågår, '+r.left+' år kvar.</p>':'<p class="note">Platsen är avspärrad och måste saneras innan den kan användas igen.</p><button data-act="san" data-r="'+r.id+'">Sanera: '+fmt(ri.c)+' Mkr, '+ri.t+' år</button>');return;}
 if(sel.kind==="sub"){const sb=S.subs.find(q=>q.id===sel.id);const nl=S.cables.filter(e=>e.a===sel.id||e.b===sel.id);P_.innerHTML='<h2>'+(sb?sb.n:"Ställverk")+'</h2><p>Anslutna ledningar: '+nl.length+'</p><p class="note">Ett ställverk är en knutpunkt där stamnätets höga spänning transformeras ned till lokalnätet. Stamnät och sjökablar ska alltid sluta i ett ställverk, ett kraftverk eller en gränsstation.</p>';return;}
 if(sel.kind==="border"){const b=BORDERS.find(q=>q.id===sel.id);P_.innerHTML='<h2>'+b.n+'</h2>'+(b.open&&S.y<b.open?'<p class="warn">Gränsen är stängd för elhandel till '+b.open+'.</p>':'')+'<p>Grannens elpris: '+fmt(S.nbP[b.id]||b.base,1)+' öre/kWh</p><p>Leveransavtal: '+(hasCtr(b.id)?CONTRACT[b.id].mw+' MW (tecknat)'+ctrInfo(b.id):CONTRACT[b.id].mw?'inget tecknat':'inget')+'</p>'+(hasCtr(b.id)?'<button class="sec" data-act="ctrstop" data-b="'+b.id+'">Säg upp avtalet (engångsvite '+fmt(CONTRACT[b.id].mw*0.5)+' Mkr)</button>':'')+'<p class="note">Utan avtal säljer du bara när grannens pris är högre än ditt. Med avtal måste du leverera den avtalade mängden.</p>';return;}
 if(sel.kind==="cable"){const e=S.cables.find(q=>q.id===sel.id);if(!e){sel=null;renderPanel();return;}
  const u=e.cap?Math.round(Math.abs(e.f||0)/e.cap*100):0;
  P_.innerHTML='<h2>'+CT[e.t].n+'</h2><p>Kapacitet: '+fmt(e.cap)+' MW</p><p>Belastning: <b class="'+(u<60?"good":u<90?"warn":"bad")+'">'+u+' %</b></p><p class="note">'+CT[e.t].d+'</p><p class="note">Vid full belastning blir kabeln en flaskhals. Förstärk den här eller med verktyget Förstärk.</p><button data-act="cupg" data-e="'+e.id+'">Förstärk för '+fmt(e.cost*0.6)+' Mkr (+30 %)</button>';return;}
}
function saleValue(p){const q=PL[p.k],left=Math.max(0,p.built+lifeOf(p)-S.y),fixed=p.capex*(0.02+1/q.life);return Math.max(p.capex*0.1,p.capex*left/q.life*0.6+5*Math.max(0,(p.rev||0)-fixed));}
function ctrInfo(id){const q=S.ctrDel&&S.ctrDel[id];if(!q)return "";const tot=q.own+q.other,short=Math.max(0,q.need-tot);
 let why="";if(!q.linked)why="Det finns ingen ledning till gränsstationen.";else if(short>0)why=q.own===0?"Inget av dina kraftverk når kabeln, eller så räcker inte kabelns kapacitet. Koppla ett kraftverk till samma nät som kabeln.":"Kabeln eller dina kraftverk räcker inte till hela mängden.";
 return '</p><p>Förra året: <b class="'+(short>0?"bad":"good")+'">'+fmt(tot)+' av '+q.need+' MW</b> levererades'+(q.other?' ('+fmt(q.own)+' MW från dig, '+fmt(q.other)+' MW från andra svenska producenter)':'')+'.'+(why?'<br><span class="note">'+why+'</span>':'');}
function plantButtons(p){if(p.priv)return '<p>Bolagets resultat förra året: <b class="'+((p.pres||0)<0?'bad':'good')+'">'+fmt(p.pres||0,1)+' Mkr</b></p>'+((p.loss||0)?'<p class="warn">Förlust '+p.loss+' år i rad. Efter 3 år läggs kraftverket ned.</p>':'')+'<p class="note">Ägs av ett privat bolag sedan '+p.priv+'. Kraftverket levererar fortfarande el till nätet, men du får inga intäkter och har inga kostnader för det.</p>';const q=PL[p.k],lvl=p.lvl||1,busy=S.proj.some(j=>j.t==="upg"&&j.pid===p.id);let h='<div style="display:grid;gap:6px;margin:8px 0">';
 if(busy)h+='<p class="note">Uppgradering pågår.</p>';
 else if(lvl<3)h+='<button data-act="upg">Uppgradera till nivå '+(lvl+1)+': +'+fmt(Math.round(p.mw*0.5))+' MW för '+fmt(upgCost(p))+' Mkr (1 år)</button>';
 else h+='<p class="note">Högsta nivån är nådd.</p>';
 if(S.dereg)h+='<button class="sec" data-act="sell">Sälj till privat bolag för '+fmt(saleValue(p))+' Mkr</button>';
 if(!p.ext)h+='<button class="sec" data-act="ext">Livstidsförläng +'+Math.round(q.life/2)+' år för '+fmt(p.capex*0.35)+' Mkr</button>';
 return h+'</div>';}
function panelAct(e){const b=e.target.closest("[data-act]");if(b&&b.dataset.act==="cupg"){const ce=S.cables.find(q=>q.id===b.dataset.e);if(ce)upgCable(ce);return;}if(b&&b.dataset.act==="cfrom"){const n=nodeById(b.dataset.n);setMode("cable");if(n){cableAction(n);hint("Tryck på andra änden av ledningen: ett ställverk, kraftverk, en stad eller ett bygge.");toast("Tryck nu på andra änden av ledningen på kartan.");}const cv=$("cv"),r=cv.getBoundingClientRect();if(r.top<0||r.bottom>innerHeight)cv.scrollIntoView({block:"center"});return;}if(b&&b.dataset.act==="san"){const r=(S.ruins||[]).find(q=>q.id===b.dataset.r);if(r)startSanering(r);return;}if(b&&b.dataset.act==="ctrstop"){const id=b.dataset.b,c=CONTRACT[id].mw*0.5;S.cash-=c;S.ctr[id]=0;S.rykte-=2;S.log.unshift(S.y+": Avtalet med "+CTRT[id]+" sades upp. Vite "+fmt(c)+" Mkr.");toast("Avtalet är uppsagt.");snap();render();return;}if(!b||!sel||sel.kind!=="plant")return;const p=S.plants.find(q=>q.id===sel.id);if(!p)return;
 if(b.dataset.act==="upg"){const c=upgCost(p);if(c>S.cash){toast("För lite kassa. Uppgraderingen kostar "+fmt(c)+" Mkr.");return;}S.cash-=c;S.proj.push({t:"upg",pid:p.id,add:Math.round(p.mw*0.5),cost:c,left:1});toast("Uppgraderingen startar. Klar nästa år.");}
 if(b.dataset.act==="sell"){const v=saleValue(p);ask("Sälja "+PL[p.k].n.toLowerCase()+"?","Ett privat bolag köper kraftverket för "+fmt(v)+" Mkr. Det fortsätter leverera el, men intäkterna och kostnaderna blir bolagets. Du kan inte köpa tillbaka det.",[{l:"Sälj för "+fmt(v)+" Mkr",f:()=>{S.cash+=v;yrAdd("bid",v);p.priv=S.y;S.log.unshift(S.y+": "+PL[p.k].n+" såldes till ett privat bolag för "+fmt(v)+" Mkr.");snap();render();}},{l:"Avbryt",f:()=>{}}]);return;}
 if(p.priv)return;
 if(b.dataset.act==="ext"){const c=p.capex*0.35;if(c>S.cash){toast("För lite kassa.");return;}S.cash-=c;p.ext=Math.round(PL[p.k].life/2);toast("Livslängden förlängd med "+p.ext+" år.");}
 snap();render();}
function renderBudget(){
 const ne=nextElection(S.y),vs=voterScore(S.y-1);
 const head='<div class="valbox"><b>Nästa val: '+ne+'</b> · opinionen just nu cirka '+fmt(clamp(Math.round((vs.v-50)*0.6+48-Math.min(8,(S.streak||0)*2)),20,70),0)+' %'+(S.opp&&S.y<S.opp.until?'<br><span class="warn">Oppositionen styr politiken: '+OPP[S.opp.kind].t.toLowerCase()+' till '+S.opp.until+'.</span>':'')+(S.red?'<br>Förnybart i din el: <b>'+fmt((S.renShare||0)*100,0)+' %</b>'+(S.y<2040?' (mål '+(S.y<2030?50:65)+' % år '+(S.y<2020?2020:S.y<2030?2030:2040)+')':' (mål 75 %)'):'')+'</div>';
 $("budget").innerHTML=head+Object.keys(S.budget).map(k=>'<label style="display:block;margin:6px 0">'+k+': <b>'+fmt(S.budget[k])+'</b><input type="range" min="0" max="60" step="1" value="'+S.budget[k]+'" data-bud="'+k+'"><span class="note">'+BUD_T[k]+'</span></label>').join("");
}
function renderBuildInfo(){const k=$("b-k").value,mw=+$("b-mw").value,c=plantCalc(k,mw);$("b-mwv").textContent=mw;
 $("b-info").innerHTML=costRows(c,mw)+(c.cost>S.cash?'<p class="bad">Du har bara '+fmt(S.cash)+' Mkr.</p>':'')+'<p class="note">'+PL[k].t+'</p>';}
function renderSelects(){
 const s=$("b-k");const cur=s.value;
 const mw=+$("b-mw").value;
 s.innerHTML=Object.keys(PL).map(k=>'<option value="'+k+'"'+(unlocked(k)?'':' disabled')+'>'+PL[k].n+(unlocked(k)?' · '+fmt(plantCalc(k,mw).cost)+' Mkr':' (låst)')+'</option>').join("");
 if(cur&&unlocked(cur))s.value=cur;
 renderBuildInfo();
 const ct=$("b-ct");if(!ct.options.length)ct.innerHTML=Object.keys(CT).map(k=>'<option value="'+k+'">'+CT[k].n+' ('+CT[k].cap+' MW)</option>').join("");
 $("b-ctinfo").textContent=CT[ct.value].d;
}
function renderFees(){
 $("fees").innerHTML='<p>Kärnavfallsfond: <b>'+fmt(S.fond||0)+' Mkr</b></p>'+(hasNuc(S)?'<p class="note">Slutförvar: '+(S.slutf===1?'byggs i '+(S.kavPlats||'vald kommun'):S.kavPlats?'plats vald ('+S.kavPlats+'), väntar på regeringens beslut':S.kavUtr?'utredning pågår':S.villkor?'metod krävs enligt villkorslagen':'inte utrett')+(S.clab?'. Mellanlager finns.':S.clab===0?'. Inget mellanlager.':'')+'</p>':'')+'<p class="note">0,4 Mkr per MW kärnkraft och år avsätts. Slutförvar betalas ur fonden när anläggningen tas ur drift.</p><p>Senaste år: avgifter <b>'+fmt(S.lastAvgift||0,1)+' Mkr</b>, avsättning <b>'+fmt(S.lastAvs||0,1)+' Mkr</b></p><p>Leveransavtal: '+(Object.keys(CONTRACT).filter(hasCtr).map(k=>BORDERS.find(b=>b.id===k).n+' '+CONTRACT[k].mw+' MW').join(", ")||'inga tecknade')+'</p><p class="note">Grannländer frågar om avtal under spelets gång och kan fråga igen om du tackar nej. Före 1995 leder utebliven leverans bara till missnöje. Efter EU-inträdet kan det bli anmälan och böter.</p>';
}
function renderLog(){$("log").innerHTML=S.log.slice(0,20).map(l=>"<li>"+l+"</li>").join("")||"<li>Inget ännu.</li>";}
function render(){
 renderBar();renderBudget();renderSelects();renderPanel();renderLog();renderFees();renderReqs();
 document.querySelectorAll("[data-m]").forEach(b=>b.setAttribute("aria-pressed",b.dataset.m===mode?"true":"false"));
 if(pendingEv&&!askOpts&&!repOpen&&!menuOpen)showEvent();
 if(S.over&&!S.endShown&&!pendingEv&&!repOpen)openEnd();
}
/* ---------- Årsrapport och prognos ---------- */
let repOpen=false,menuOpen=false;
function forecast(){
 const y=S.y,f=[];
 const demNow=S.cities.reduce((a,c)=>a+cityDem(c,y-1),0),demNext=S.cities.reduce((a,c)=>a+cityDem(c,y),0);
 const gr=(demNext/Math.max(1,demNow)-1)*100,pc=(perCap(y)/perCap(y-1)-1)*100,newL=(S.loads||[]).filter(l=>l.on===y);
 const why=[];if(Math.abs(pc)>=0.3)why.push("elanvändning per person "+(pc>0?"+":"")+fmt(pc,1)+" %");why.push("befolkning +"+fmt(popGrowth(y-1)*100,1)+" %");if(newL.length)why.push(newL.map(l=>(l.mw>0?"+":"")+l.mw+" MW "+l.k.toLowerCase()).join(", "));if(S.eff)why.push("effektivisering −"+fmt(S.eff*100,0)+" %");
 f.push(["Efterfrågan",fmt(demNext)+" MW ("+(gr>=0?"+":"")+fmt(gr,1)+" %): "+why.join(", "),"info"]);
 const b_=S.bal;if(b_&&b_.spill>Math.max(20,0.15*(b_.own+b_.spill)))f.push(["Överkapacitet",fmt(b_.spill)+" MW av din kraft kunde inte säljas. Den kostar men ger inga intäkter, och överskottet pressar elpriset. Vänta med nya kraftverk, bygg ledning för export eller tacka ja till industri.","warn"]);
 const soon=(S.loads||[]).filter(l=>l.on>y&&l.on<=y+3&&l.mw>0);if(soon.length)f.push(["Ny industri på väg",soon.map(l=>l.n.split(": ")[1]+" "+l.mw+" MW ("+l.on+")").join(", "),"warn"]);

 const capNow=S.plants.filter(p=>!p.priv).reduce((a,p)=>a+p.mw*PL[p.k].cf,0);
 const done=S.proj.filter(j=>j.left<=1);const doneCap=done.filter(j=>j.t==="plant").reduce((a,j)=>a+j.mw*PL[j.k].cf,0);
 const ret=S.plants.filter(p=>y>=p.built+lifeOf(p));const retCap=ret.reduce((a,p)=>a+p.mw*PL[p.k].cf,0);
 f.push(["Din kapacitet",fmt(capNow+doneCap-retCap)+" MW i snitt"+(doneCap?", varav "+fmt(doneCap)+" MW nytt":"")+(retCap?", "+fmt(retCap)+" MW stängs":""),retCap>doneCap?"warn":"info"]);
 if(done.length)f.push(["Blir klart nästa år",done.map(j=>j.t==="plant"?PL[j.k].n+" "+j.mw+" MW":j.t==="sub"?"Ställverk":j.t==="upg"?"Uppgradering":CT[j.ct].n).join(", "),"good"]);
 const dark=S.cities.filter(c=>c.served<0.9);
 if(dark.length)f.push(["Risk för avbrott",dark.map(c=>c.n).slice(0,6).join(", ")+" får inte tillräckligt med el. Dra en ledning dit.","bad"]);
 if(S.zones&&S.snitt){for(const k of [1,2,3]){const q=S.snitt[k];if(q&&q.cap&&q.flow/q.cap>0.9)f.push(["Flaskhals mellan "+ZN[k-1]+" och "+ZN[k],"ledningarna går fullt. Priset i söder blir högre än i norr.","warn"]);}}
 const full=S.cables.filter(e=>e.cap&&Math.abs(e.f||0)/e.cap>0.9);
 if(full.length)f.push(["Flaskhalsar",full.length+" ledning"+(full.length>1?"ar":"")+" går nästan fullt. Förstärk dem eller bygg en parallell ledning.","warn"]);
 const sanDone=(S.ruins||[]).filter(r=>r.san&&r.left<=1);if(sanDone.length)f.push(["Sanering klar",sanDone.map(r=>PL[r.rk].n).join(", ")+". Platsen kan byggas på igen med befintliga ledningar.","good"]);
 const risk=S.plants.filter(p=>p.priv&&(p.loss||0)>=1);if(risk.length)f.push(["Privata kraftverk i fara",risk.map(p=>PL[p.k].n+" "+fmt(p.mw)+" MW ("+p.loss+" av 3 förlustår)").join(", ")+". Läggs de ned försvinner deras el från nätet.","warn"]);
 const old=S.plants.filter(p=>p.built+lifeOf(p)-y<=5&&p.built+lifeOf(p)>y);
 if(old.length)f.push(["Stängs inom 5 år",old.map(p=>PL[p.k].n+" ("+(p.built+lifeOf(p))+")").slice(0,4).join(", ")+". Livstidsförläng eller ersätt.","warn"]);
 if(S.plants.some(p=>p.k==="karn")){const cy=S.nuc==="avveckla"?2010:S.nuc==="fasa"?2030:0;if(cy&&cy-y<=8&&cy>=y)f.push(["Kärnkraftsbeslut","Med nuvarande politik stängs din kärnkraft "+cy+".","bad"]);}
 const r=S.rep;if(r){const nxt=S.cash+r.profit-r.avs;f.push(["Kassa om ett år","cirka "+fmt(nxt)+" Mkr om året blir som i år",nxt<0?"bad":"info"]);}
 const h=S.hist.slice(-4);if(h.length>=3){const d=h[h.length-1].avg-h[0].avg;f.push(["Elpris",d>2?"stigande, "+fmt(h[0].avg,0)+" till "+fmt(h[h.length-1].avg,0)+" öre":d<-2?"sjunkande, "+fmt(h[0].avg,0)+" till "+fmt(h[h.length-1].avg,0)+" öre":"stabilt runt "+fmt(h[h.length-1].avg,0)+" öre per kWh","info"]);}
 Object.keys(CONTRACT).filter(hasCtr).forEach(id=>{const linked=S.cables.some(e=>e.a===id||e.b===id);if(!linked)f.push(["Leveransavtal "+CTRT[id],S.y<1995?"ingen ledning till gränsen. "+CTRT[id]+" blir missnöjt och säger upp avtalet efter tre år.":(S.miss&&S.miss[id]?"anmält till EU-kommissionen. Levereras inget i år blir det böter på cirka "+fmt(CONTRACT[id].mw*8760*(S.nbP[id]||40)*0.25/1e5)+" Mkr.":"ingen ledning till gränsen. Utebliven leverans anmäls till EU-kommissionen."),"bad"]);});
 {const ne=nextElection(y);const vs=voterScore(y-1);const op=clamp(Math.round((vs.v-50)*0.6+48-Math.min(8,(S.streak||0)*2)),20,70);if(ne-y<=1)f.push(["Val "+ne,"opinionen ligger runt "+op+" %. "+(op<50?"Du riskerar att förlora. Svagast: "+vs.parts.slice().sort((a,b)=>a[1]-b[1])[0][0].toLowerCase()+".":"Du leder."),op<50?"bad":"good"]);}
 if(S.opp&&y<S.opp.until)f.push(["Oppositionens krav",OPP[S.opp.kind].t+" till valet "+S.opp.until,"warn"]);
 if(S.red&&y>=2015){const tgt=y<2030?50:y<2040?65:75,sh=Math.round((S.renShare||0)*100);if(sh<tgt)f.push(["EU:s förnybartsmål",sh+" % förnybart i din el, målet är "+tgt+" %"+(y<2020?" år 2020":"")+". Under målet blir det böter.",y>=2018?"bad":"warn"]);}
 if(S.monopol&&!S.dereg)f.push(["EU och monopolet","böter på 80 Mkr per år tills elmarknaden avregleras","bad"]);
 if(S.zoneRefuse&&!S.zones&&S.snitt)f.push(["Ett elområde",[1,2,3].map(k=>{const q=S.snitt[k];return "snitt "+k+": "+(q&&q.cap?Math.round(q.flow/q.cap*100)+" %":"ingen ledning");}).join(", ")+". Över 90 % leder till anmälan och böter.",S.zStrike?"bad":"warn"]);
 if(S.euReq&&borderCap()<600)f.push(["EU-krav",fmt(borderCap())+" av 600 MW till grannländer"+(S.y<2015?", senast 2015":S.euCase?". Ärende pågår, böter varje år":""),S.y>=2010?"bad":"warn"]);
 (S.reqs||[]).forEach(q=>{const c=S.cities.find(x=>x.id===q.c);if(c)f.push(["Statligt uppdrag",c.n+" ska ha el senast "+q.deadline+" ("+(q.deadline-y)+" år kvar)","warn"]);});
 const ev=EV.filter(e=>e.y>=y&&e.y<=y+10&&!S.done.includes(e.id)).slice(0,2);ev.forEach(e=>f.push(["Politiskt beslut "+e.y,e.t,"info"]));
 return f;
}
function spark(vals,col,w,h){if(vals.length<2)return "";const mn=Math.min(...vals),mx=Math.max(...vals),rg=mx-mn||1;const pts=vals.map((v,i)=>(i/(vals.length-1)*w).toFixed(1)+","+(h-4-(v-mn)/rg*(h-8)).toFixed(1)).join(" ");
 const zero=mn<0&&mx>0?'<line x1="0" x2="'+w+'" y1="'+(h-4-(0-mn)/rg*(h-8)).toFixed(1)+'" y2="'+(h-4-(0-mn)/rg*(h-8)).toFixed(1)+'" stroke="currentColor" stroke-opacity=".25" stroke-dasharray="3 3"/>':"";
 return '<svg viewBox="0 0 '+w+' '+h+'" width="100%" height="'+h+'" preserveAspectRatio="none">'+zero+'<polyline fill="none" stroke="'+col+'" stroke-width="2" points="'+pts+'"/><circle cx="'+w+'" cy="'+(h-4-(vals[vals.length-1]-mn)/rg*(h-8)).toFixed(1)+'" r="3" fill="'+col+'"/></svg>';}
function halvesBlock(r){if(!r.halves)return "";return '<h3>Vinter och sommar</h3><table class="ct"><tr><td></td><td>Elpris</td><td>Behov</td><td>Din el</td></tr>'+r.halves.map(h=>'<tr><td>'+h.n+'</td><td><b>'+fmt(h.avg,1)+' öre</b></td><td>'+fmt(h.dem||0)+' MW</td><td>'+fmt(h.own||0)+' MW</td></tr>').join("")+'</table><p class="note">På vintern behövs mer el och vindkraften ger mer. På sommaren ger solcellerna mest och vårfloden fyller vattenmagasinen.</p>';}
function zoneBlock(r){if(!r.zoneP)return "";const zp=r.zoneP,sp=Math.max(...[1,2,3,4].map(z=>zp[z]))-Math.min(...[1,2,3,4].map(z=>zp[z]));
 const rows=[1,2,3,4].map(z=>'<tr><td>'+ZN[z-1]+'</td><td><b>'+fmt(zp[z],1)+' öre</b></td><td>'+(z<4?snittTxt(r.snitt,z):'')+'</td></tr>').join("");
 return '<h3>'+(r.zones?'Elområden':'Elpris i landets delar')+'</h3>'+(r.zones?'':'<p class="note">Sverige är ett enda prisområde. Systempriset var '+fmt(r.sysP,1)+' öre. Kolumnen visar vad priset hade blivit om landet varit uppdelat.</p>')+'<table class="ct"><tr><td>Område</td><td>Pris</td><td>Snitt söderut</td></tr>'+rows+'</table>'+(r.zones&&sp>5?'<p class="note">Prisskillnaden mellan billigast och dyrast område är '+fmt(sp,1)+' öre. Det betyder att ledningarna söderut inte räcker till. Fler stamnätsledningar över snitten jämnar ut priset och ger dig flaskhalsintäkter.</p>':'');}
function snittTxt(sn,k){const q=sn&&sn[k];if(!q||!q.cap)return '<span class="bad">ingen ledning</span>';const u=Math.round(q.flow/q.cap*100);return fmt(q.flow)+' av '+fmt(q.cap)+' MW <span class="'+(u>90?"bad":u>60?"warn":"good")+'">('+u+' %)</span>';}
function demandBlock(){const y=S.y-1;const ld=(S.loads||[]).filter(l=>l.on<=y&&!l.closed);const ind=ld.reduce((a,l)=>a+l.mw,0),tot=S.cities.reduce((a,c)=>a+cityDem(c,y),0),pop=S.cities.reduce((a,c)=>a+c.pop,0);
 return '<h3>Elbehov</h3><table class="ct"><tr><td>Totalt</td><td><b>'+fmt(tot)+' MW</b></td></tr><tr><td>Hushåll och service</td><td>'+fmt(tot-ind)+' MW</td></tr><tr><td>Industri och datacenter</td><td>'+fmt(ind)+' MW'+(ld.filter(l=>l.mw>0).length?' ('+ld.filter(l=>l.mw>0).length+' anläggningar)':'')+'</td></tr><tr><td>Befolkning i städerna</td><td>'+fmt(pop*1000)+' personer</td></tr><tr><td>El per tusen invånare</td><td>'+fmt(perCap(y)*(1-(S.eff||0)),2)+' MW</td></tr><tr><td>Effektivisering</td><td>−'+fmt((S.eff||0)*100,1)+' %</td></tr></table>';}
function openReport(){
 const r=S.rep;repOpen=true;
 if(!r){$("rep-body").innerHTML='<p class="note">Spela ett år för att få din första årsrapport.</p>';$("repmodal").classList.add("on");return;}
 const m=v=>'<td class="r '+(v<0?"bad":"")+'">'+(v<0?"−":"")+fmt(Math.abs(v),1)+'</td>';
 const yr=r.yr||{},known=-(yr.rep||0)-(yr.pen||0)-(yr.dec||0)-(yr.eu||0)-(yr.stod||0)+(yr.bid||0),other=(r.cash1-r.cash0)-(r.profit-r.avs)-known;
 const res='<table class="ct rt"><tr><td>Intäkter från elförsäljning</td>'+m(r.rev)+'</tr>'+(r.fh?'<tr><td>Flaskhalsintäkter från dina ledningar</td>'+m(r.fh)+'</tr>':'')+'<tr><td>Bränsle</td>'+m(-r.fuel)+'</tr><tr><td>Utsläppsrätter (CO2)</td>'+m(-r.co2)+'</tr><tr><td>Drift, underhåll och avskrivning</td>'+m(-r.fixed)+'</tr><tr><td>Avgifter</td>'+m(-r.avgift)+'</tr><tr class="sum"><td>Resultat</td>'+m(r.profit)+'</tr><tr><td>Till kärnavfallsfonden</td>'+m(-r.avs)+'</tr>'+(yr.rep?'<tr><td>Reparationer efter haverier</td>'+m(-yr.rep)+'</tr>':'')+(yr.pen?'<tr><td>Böter för utebliven leverans</td>'+m(-yr.pen)+'</tr>':'')+(yr.eu?'<tr><td>EU-böter</td>'+m(-yr.eu)+'</tr>':'')+(yr.stod?'<tr><td>Elprisstöd (oppositionens krav)</td>'+m(-yr.stod)+'</tr>':'')+(yr.dec?'<tr><td>Slutförvar utöver fonden</td>'+m(-yr.dec)+'</tr>':'')+(yr.bid?'<tr><td>Statliga bidrag</td>'+m(yr.bid)+'</tr>':'')+(Math.abs(other)>=0.5?'<tr><td>Övrigt</td>'+m(other)+'</tr>':'')+'<tr class="sum"><td>Kassan förändrades</td>'+m(r.cash1-r.cash0)+'</tr></table>';
 const tot=Object.values(r.byType).reduce((a,b)=>a+b,0);
 const prod=tot?Object.entries(r.byType).sort((a,b)=>b[1]-a[1]).map(([k,v])=>'<div class="pb"><span>'+PL[k].n+'</span><i style="width:'+(v/tot*100).toFixed(1)+'%;background:'+(PC[k]||"#888")+'"></i><b>'+fmt(v,0)+' GWh</b></div>').join(""):'<p class="note">Dina kraftverk producerade ingenting i år. Bygg kraftverk och koppla dem till städer med ledningar.</p>';
 const b=S.bal||{};
 const dn=(r.nojd1||0)-(r.nojd0||0);
 const kpi='<div class="rk"><div><span>Resultat</span><b class="'+(r.profit<0?"bad":"good")+'">'+fmt(r.profit,0)+' Mkr</b></div><div><span>Medelpris</span><b>'+fmt(r.avg,1)+' öre</b></div><div><span>Nöjdhet</span><b>'+(r.nojd1||0)+' % <small class="'+(dn<0?"bad":"good")+'">'+(dn>=0?"+":"")+dn+'</small></b></div><div><span>Avbrott</span><b class="'+(r.bo?"bad":"good")+'">'+(r.bo||0)+'</b></div><div><span>Din andel</span><b>'+fmt(b.dem?b.own/b.dem*100:0,0)+' %</b></div><div><span>CO2</span><b>'+fmt(r.co2t/1000,0)+' kt</b></div></div>';
 const h=S.hist.slice(-30);
 const charts='<div class="rc"><div><span>Kassa senaste '+h.length+' åren</span>'+spark(h.map(q=>q.cash??0),"#1f6f8b",260,54)+'</div><div><span>Elpris</span>'+spark(h.map(q=>q.avg),"#b07a12",260,54)+'</div></div>';
 const prices=r.cheap?'<p class="note">Billigast el i '+r.cheap[0]+' ('+fmt(r.cheap[1],1)+' öre)'+(r.dear[1]>=250?', '+r.dear[0]+' saknade el.':', dyrast i '+r.dear[0]+' ('+fmt(r.dear[1],1)+' öre).')+(b.exp?' Export: '+fmt(b.exp)+' MW.':'')+(b.imp?' Import: '+fmt(b.imp)+' MW.':'')+'</p>':'';
 const fc=forecast().map(q=>'<li class="'+q[2]+'"><b>'+q[0]+':</b> '+q[1]+'</li>').join("");
 const lg=(r.log||[]).map(l=>'<li>'+l+'</li>').join("")||'<li>Inga särskilda händelser.</li>';
 $("rep-t").textContent="Årsrapport "+r.y;
 $("rep-body").innerHTML=kpi+'<h3>Ekonomi (Mkr)</h3>'+res+charts+halvesBlock(r)+zoneBlock(r)+'<h3>Produktion</h3>'+prod+(b.spill?'<p class="note">Osåld kapacitet: '+fmt(b.spill)+' MW i snitt. Du betalar för den men får inga intäkter.</p>':'')+prices+demandBlock()+'<h3>Prognos för '+S.y+'</h3><ul class="fc">'+fc+'</ul><h3>Det här hände</h3><ul class="log rl">'+lg+'</ul>';
 $("repmodal").classList.add("on");
}
function closeReport(){repOpen=false;$("repmodal").classList.remove("on");render();}
const PC={olja:"#8a5a2b",vatten:"#2f6f9f",kol:"#565d66",gas:"#c5762b",karn:"#8f5bb0",sopa:"#7d5a3a",vind:"#4f8fb5",sol:"#e0b23a",bat:"#3c9a66",vatgas:"#1f8c8c",fusion:"#c03f8c"};
function openMenu(){menuOpen=true;stopAuto();const m=lsGet(SKEY);let info="";try{if(m)info="Senast sparat: år "+JSON.parse(m).y+".";}catch(e){}$("mn-info").textContent=info||"Spelet sparas också automatiskt varje år.";$("menumodal").classList.add("on");}
function closeMenu(){menuOpen=false;$("menumodal").classList.remove("on");render();}
function saveNow(){return lsSet(SKEY,JSON.stringify(S))&&lsSet(AKEY,JSON.stringify(S));}
function newGame(){
 const go=()=>{reset();hideStart();closeMenu();toast("Nytt spel startat. Året är 1900.");};
 if(S&&S.y>1900){ask("Starta nytt spel?","Ditt nuvarande spel är år "+S.y+". Vill du spara det innan du börjar om?",[{l:"Spara och starta nytt",f:()=>{saveNow();go();}},{l:"Starta nytt utan att spara",f:go},{l:"Avbryt",f:()=>{}}]);}
 else go();
}
function showStart(msg){stopAuto();const m=lsGet(SKEY),a=lsGet(AKEY);let best=null;
 for(const x of [a,m]){try{const v=x&&JSON.parse(x);if(v&&v.cities&&v.y>1900&&(!best||v.y>=best.y))best=v;}catch(e){}}
 $("st-cont").hidden=!best;if(best)$("st-cont").textContent="Fortsätt (år "+best.y+", kassa "+fmt(best.cash)+" Mkr)";
 $("st-msg").textContent=msg||"";$("startscreen").classList.add("on");$("startscreen")._best=best;startTicker();}
async function startTicker(){const el=$("st-live");if(!el||!GH)return;el.textContent="Hämtar ställningen …";const r=await fetchScores();const L=r.live||[],D=r.rows||[];
 if(!L.length&&!D.length){el.textContent="Ingen har spelat än. Bli först på topplistan!";return;}
 el.innerHTML=(L.length?'<b>'+L.length+'</b> '+(L.length===1?"regering spelar":"regeringar spelar")+' just nu. Leder: <b>'+esc(L[0].tag)+'</b> med '+fmt(L[0].score)+' poäng (år '+L[0].y+').':'')+(D.length?'<br>Bäst hittills till 2100: <b>'+esc(D[0].tag)+'</b>, '+fmt(D[0].score)+' poäng.':'');}
function hideStart(){$("startscreen").classList.remove("on");}
function initMenus(){
 $("btn-menu").addEventListener("click",openMenu);$("btn-report").addEventListener("click",openReport);
 $("rep-close").addEventListener("click",closeReport);
 $("mn-close").addEventListener("click",closeMenu);
 $("mn-save").addEventListener("click",()=>{toast(saveNow()?"Spelet är sparat (år "+S.y+").":"Webbläsaren tillåter inte sparning. Använd sparkoden.");closeMenu();});
 $("mn-quit").addEventListener("click",()=>{const ok=saveNow();closeMenu();showStart(ok?"Spelet är sparat på år "+S.y+". Du kan stänga fliken nu.":"Kunde inte spara i webbläsaren. Använd sparkoden under Ladda sparkod.");});
 $("mn-new").addEventListener("click",()=>{closeMenu();newGame();});
 $("mn-code").addEventListener("click",()=>{closeMenu();openSave();});
 $("st-new").addEventListener("click",()=>{const t=$("st-tag").value.trim();if(t)lsSet("elnatet-tag",t.replace(/\s+/g," ").slice(0,24));newGame();});
 $("st-cont").addEventListener("click",()=>{const t=$("st-tag").value.trim();if(t)lsSet("elnatet-tag",t.replace(/\s+/g," ").slice(0,24));const b=$("startscreen")._best;if(b){loadState(b,"Välkommen tillbaka! Året är "+b.y+".");}hideStart();});
 $("st-load").addEventListener("click",()=>{openSave();});
}
function stopAuto(){if(timer){clearInterval(timer);timer=null;}$("btn-auto").textContent="Spela";$("btn-auto").setAttribute("aria-pressed","false");}
function toggleAuto(){if(timer){stopAuto();return;}$("btn-auto").textContent="Pausa";$("btn-auto").setAttribute("aria-pressed","true");timer=setInterval(()=>{if(pendingEv||S.over){stopAuto();return;}nextYear();},1600);}
function reset(){S=fresh();lsSet(AKEY,JSON.stringify(S));getTicket();pendingEv=null;sel=null;pend=null;stopAuto();$("modal").classList.remove("on");snap();render();}
const SKEY="elnatet-norden-spar",AKEY="elnatet-norden-auto";
function lsGet(k){try{return localStorage.getItem(k);}catch(e){return null;}}
function lsSet(k,v){try{localStorage.setItem(k,v);return true;}catch(e){return false;}}
function encodeSave(){return btoa(unescape(encodeURIComponent(JSON.stringify(S))));}
function decodeSave(code){return JSON.parse(decodeURIComponent(escape(atob(code.trim()))));}
function loadState(d,msg){if(!d||!d.cities){toast("Sparfilen gick inte att läsa.");return;}hideStart();pendingEv=null;askOpts=null;sel=null;pend=null;stopAuto();$("modal").classList.remove("on");start(d);snap();toast(msg);}
function saveInfo(){const m=lsGet(SKEY),a=lsGet(AKEY);let t=[];try{if(m)t.push("Sparat spel: år "+JSON.parse(m).y+".");}catch(e){}try{if(a)t.push("Autosparat: år "+JSON.parse(a).y+".");}catch(e){}
 $("sv-info").textContent=(t.join(" ")||"Inget sparat än.")+" Spelet sparas också automatiskt varje år i den här webbläsaren.";}
function openSave(){saveInfo();$("sv-code").value="";$("savemodal").classList.add("on");}
function initSave(){
  $("sv-close").addEventListener("click",()=>$("savemodal").classList.remove("on"));
 $("sv-save").addEventListener("click",()=>{if(lsSet(SKEY,JSON.stringify(S))){toast("Spelet är sparat (år "+S.y+").");saveInfo();}else toast("Webbläsaren tillåter inte sparning här. Använd sparkoden i stället.");});
 $("sv-load").addEventListener("click",()=>{const m=lsGet(SKEY)||lsGet(AKEY);if(!m){toast("Det finns inget sparat spel.");return;}try{loadState(JSON.parse(m),"Sparat spel laddat.");$("savemodal").classList.remove("on");}catch(e){toast("Sparfilen gick inte att läsa.");}});
 $("sv-copy").addEventListener("click",()=>{const c=encodeSave();$("sv-code").value=c;$("sv-code").select();
  if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(c).then(()=>toast("Sparkoden är kopierad."),()=>toast("Markera koden i rutan och kopiera den."));else toast("Markera koden i rutan och kopiera den.");});
 $("sv-import").addEventListener("click",()=>{const c=$("sv-code").value;if(!c.trim()){toast("Klistra in en sparkod först.");return;}try{const dd=decodeSave(c);dd.fromSave=1;loadState(dd,"Spelet är laddat från koden."+(GH?" Resultatet räknas som ej verifierat på topplistan.":""));$("savemodal").classList.remove("on");}catch(e){toast("Koden gick inte att läsa. Kontrollera att hela koden kom med.");}});
}
function start(d){
 const base=fresh();
 if(d&&typeof d==="object"&&d.cities){Object.assign(base,d);}
 S=base;
 CITY0.forEach((c,i)=>{if(!S.cities.some(q=>q.id==="c"+i))S.cities.push({id:"c"+i,n:c.n,lo:c.lo,la:c.la,pop:c.pop,lc:c.lc,happy:60,served:1,lit:false,D:0});});
 (S.proj||[]).forEach(j=>{if((j.t==="plant"||j.t==="sub")&&!j.nid)j.nid=(j.t==="plant"?"p":"s")+(S.nid++);});
 if(S.budget&&S.budget.Effektivisering===undefined)S.budget.Effektivisering=10;S.loads=S.loads||[];
 if(S.pendingId)pendingEv=getEv(S.pendingId);
 render();
}

/* ---------- Poäng, topplista och diplom ---------- */
const TITLES=[[10500,"Sveriges bästa regering"],[9000,"Statsminister med stjärnglans"],[7300,"Stabil och omtyckt regering"],[5500,"Godkänd energiminister"],[3600,"Minoritetsregering i gungning"],[0,"Avgår i förtid"]];
function mixShares(){const m=S.mixTot||{},t=Object.values(m).reduce((a,b)=>a+b,0);return t?Object.entries(m).map(([k,v])=>[k,v/t]).sort((a,b)=>b[1]-a[1]):[];}
function mixScore(){const sh=mixShares();if(!sh.length)return 0;const hhi=sh.reduce((a,q)=>a+q[1]*q[1],0);const ff=sh.filter(q=>!["kol","olja","gas"].includes(q[0])).reduce((a,q)=>a+q[1],0);return Math.round(clamp((1-hhi)*1000+ff*400,0,1200));}
function mixText(){const sh=mixShares();return sh.length?sh.slice(0,2).map(q=>PL[q[0]].n.toLowerCase()+" "+Math.round(q[1]*100)+" %").join(", "):"ingen egen produktion";}
function scoreParts(){const h=S.hist||[],nojd=h.length?h.reduce((a,q)=>a+(q.nojd||0),0)/h.length:S.nojd||0;
 const p=[["Nöjdhet",Math.round(nojd*30),"snitt "+fmt(nojd,0)+" % över alla år"],
  ["Leveranssäkerhet",Math.round(clamp(1500-(S.bo||0)*5,0,1500)),fmt(S.bo||0)+" avbrott"],
  ["Ekonomi",Math.round(clamp(S.cash/40,-1000,1500)+clamp((S.profitTot||0)/400,0,1000)),"kassa "+fmt(S.cash)+" Mkr"],
  ["Klimat",Math.round(clamp(1500-(S.co2tot||0)/2e5,0,1500)),fmt((S.co2tot||0)/1e6,1)+" Mt CO2 totalt"],
  ["Natur",Math.round(clamp(1000-(S.nat||0)*1.5,0,1000)),"naturpåverkan "+fmt(S.nat||0)],
  ["Förtroende",Math.round(clamp((S.rykte||0)*15,0,1500)),"förtroende "+fmt(S.rykte||0)],
  ["Energimix",mixScore(),mixText()],
  ["Val",Math.round(S.elections?clamp((S.wins||0)/S.elections*1200,0,1200):0),(S.wins||0)+" av "+(S.elections||0)+" val vunna"]];
 return{parts:p,total:p.reduce((a,q)=>a+q[1],0),nojd:nojd};}
function titleFor(sc){return (TITLES.find(t=>sc>=t[0])||TITLES[TITLES.length-1])[1];}
const LKEY="elnatet-norden-topplista";
const CFG=window.ELNATET_CONFIG||{},GH=!!CFG.scoreUrl,VER=CFG.version||"1.0";
function deviceId(){let d=lsGet("elnatet-device");if(!d){d="d"+Math.random().toString(36).slice(2,12)+Date.now().toString(36);lsSet("elnatet-device",d);}return d;}
function myTag(){return (lsGet("elnatet-tag")||"").trim();}
let lastProg=0;
async function sendProgress(force){if(!GH||!S||!S.ticket||S.y<=1900)return;const tag=myTag();if(tag.length<2)return;if(!force&&S.y%5!==0)return;if(Date.now()-lastProg<15000&&!force)return;lastProg=Date.now();
 const sc=scoreParts();try{await fetch(CFG.scoreUrl,{method:"POST",headers:{"Content-Type":"text/plain;charset=utf-8"},body:JSON.stringify({action:"progress",ticket:S.ticket,tag:tag,y:S.y,score:sc.total,nojd:Math.round(sc.nojd),cash:Math.round(S.cash)})});}catch(e){}}
async function getTicket(){if(!GH||!S)return;S.ticket=null;S.fromSave=0;try{const r=await fetch(CFG.scoreUrl+"?action=ticket&v="+encodeURIComponent(VER)+"&d="+encodeURIComponent(deviceId()));const j=await r.json();if(j.ok){S.ticket=j.ticket;S.season=j.season;snap();lsSet(AKEY,JSON.stringify(S));}}catch(e){}}
let DB=null,UID=null;
(async()=>{try{if(!window.claude||!window.claude.use)return;DB=await window.claude.use("db");const u=await window.claude.use("user");if(u&&u.id)UID=await u.id();}catch(e){DB=null;}})();
async function fetchScores(){
 if(GH){try{const r=await fetch(CFG.scoreUrl+"?action=top");const j=await r.json();if(j.ok)return {shared:true,season:j.season,rows:j.rows.map(q=>Object.assign({id:"gh_"+q.tag},q)),live:j.live||[]};}catch(e){}return {shared:false,rows:[],error:"Topplistan kunde inte hämtas. Kontrollera internetanslutningen."};}
 if(DB){try{const snap=await Promise.race([DB.collection("scores").orderBy("score","desc").limit(200).get(),new Promise((_,rej)=>setTimeout(()=>rej(new Error("timeout")),10000))]);return {shared:true,rows:snap.docs.map(d=>Object.assign({id:d.id},d.data()))};}catch(e){}}
 let rows=[];try{rows=JSON.parse(lsGet(LKEY)||"[]");}catch(e){}rows.sort((a,b)=>b.score-a.score);return {shared:false,rows:rows};}
async function submitScore(tag,sc){
 if(GH){const body={ticket:S.ticket,tag:tag,device:deviceId(),version:VER,fromSave:!!S.fromSave,
   stats:{nojd:sc.nojd,bo:S.bo||0,cash:S.cash,profitTot:S.profitTot||0,co2tot:S.co2tot||0,nat:S.nat||0,rykte:S.rykte||0,wins:S.wins||0,elections:S.elections||0,ren:S.renShare||0},
   mix:Object.entries(S.mixTot||{}),hist:(S.hist||[]).map(q=>({y:q.y,nojd:q.nojd,avg:q.avg,bo:q.bo,cash:q.cash}))};
  try{const r=await fetch(CFG.scoreUrl,{method:"POST",headers:{"Content-Type":"text/plain;charset=utf-8"},body:JSON.stringify(body)});const j=await r.json();
   if(!j.ok)return {error:j.error||"Resultatet godkändes inte."};S.ticket=null;snap();return {shared:true,row:{score:j.score},place:j.place,of:j.of,status:j.status,season:j.season,serverScore:j.score,title:j.title};}
  catch(e){return {error:"Kunde inte nå topplistan. Kontrollera internetanslutningen och försök igen."};}}
 const row={tag:tag.slice(0,24),score:sc.total,title:titleFor(sc.total),nojd:Math.round(sc.nojd),bo:S.bo||0,cash:Math.round(S.cash),co2:Math.round((S.co2tot||0)/1e6*10)/10,at:new Date().toISOString().slice(0,10)};
 if(DB&&UID){try{const ref=DB.doc("scores/"+UID);const old=await ref.get();const prev=old.exists?old.data():null;
   if(!prev||row.score>=prev.score||prev.tag!==row.tag){await ref.set(Object.assign({},row,{plays:((prev&&prev.plays)||0)+1}));}else{await ref.update({plays:((prev&&prev.plays)||0)+1});}
   return {shared:true,row:row,best:prev&&prev.score>row.score?prev.score:row.score};}catch(e){}}
 let rows=[];try{rows=JSON.parse(lsGet(LKEY)||"[]");}catch(e){}rows.push(Object.assign({id:"local"+Date.now()},row));rows.sort((a,b)=>b.score-a.score);lsSet(LKEY,JSON.stringify(rows.slice(0,50)));return {shared:false,row:row};}
function esc(t){return String(t).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
let BOARDTAB="live",BOARDDATA=null;
function liveRows(list){const mine=myTag().toLowerCase();return '<ol class="board">'+list.slice(0,50).map((q,i)=>'<li class="'+(q.tag.toLowerCase()===mine?"me":"")+'"><span class="bn">'+(i+1)+'</span><span class="tg">'+esc(q.tag)+'<small>År '+q.y+' · '+esc(q.title||titleFor(q.score))+(q.ago<90?' · aktiv nyss':'')+'</small><span class="yb"><i style="width:'+Math.round(clamp((q.y-1900)/200,0,1)*100)+'%"></i></span></span><b>'+fmt(q.score)+'</b></li>').join("")+'</ol>';}
function renderBoard(){const r=BOARDDATA;if(!r)return;
 document.querySelectorAll("[data-bt]").forEach(b=>b.setAttribute("aria-selected",b.dataset.bt===BOARDTAB?"true":"false"));
 if(BOARDTAB==="live"){const L=r.live||[];$("bd-src").textContent=GH?"Alla som spelar just nu, sorterade på poäng hittills. Uppdateras var femte spelår.":"Pågående spel syns i spelet på floppyaidev.github.io/elnatet.";
  $("bd-list").innerHTML=L.length?liveRows(L):'<p class="note">Ingen spelar just nu. Välj ett spelnamn på startskärmen och starta ett nytt spel, så hamnar du här.</p>';return;}
 renderDone(r);}
async function openBoard(highlight){
 $("bd-list").innerHTML='<p class="note">Hämtar topplistan …</p>';$("boardmodal").classList.add("on");
 const r=await fetchScores();BOARDDATA=r;if(!GH)BOARDTAB="done";if(BOARDTAB==="live"){renderBoard();return;}renderDone(r,highlight);}
function renderDone(r,highlight){
 document.querySelectorAll("[data-bt]").forEach(b=>b.setAttribute("aria-selected",b.dataset.bt==="done"?"true":"false"));
 $("bd-src").textContent=r.error?r.error:GH?"Gemensam topplista"+(r.season?", "+r.season:"")+". En rad per tag med bästa resultatet.":r.shared?"Gemensam topplista för alla som spelar via spelets länk. En rad per spelare med bästa resultatet.":"Topplistan sparas bara i den här webbläsaren. Logga in på claude.ai och öppna spelets länk för att tävla mot andra.";
 if(!r.rows.length){$("bd-list").innerHTML='<p class="note">Ingen har klarat sig till 2100 än. Bli först!</p>';return;}
 $("bd-list").innerHTML='<ol class="board">'+r.rows.slice(0,50).map((q,i)=>'<li class="'+((highlight&&q.id===highlight)||(UID&&q.id===UID)?"me":"")+'"><span class="bn">'+(i+1)+'</span><span class="tg">'+esc(q.tag||"Okänd")+'<small>'+esc(q.title||titleFor(q.score))+(q.status&&q.status!=="OK"?' · '+esc(q.status.toLowerCase()):'')+'</small></span><b>'+fmt(q.score)+'</b></li>').join("")+'</ol>';}
let LASTRES=null;
function openEnd(){
 const sc=scoreParts();S.endShown=1;
 $("end-score").textContent=fmt(sc.total);$("end-title").textContent=titleFor(sc.total);
 $("end-parts").innerHTML='<table class="ct">'+sc.parts.map(p=>'<tr><td>'+p[0]+'</td><td>'+esc(p[2])+'</td><td style="text-align:right"><b>'+fmt(p[1])+'</b></td></tr>').join("")+'<tr class="sum"><td>Totalt</td><td></td><td style="text-align:right"><b>'+fmt(sc.total)+'</b></td></tr></table>';
 $("end-tag").value=lsGet("elnatet-tag")||"";$("end-res").textContent="";$("end-dip").hidden=!LASTRES;
 $("endmodal").classList.add("on");}
async function sendScore(){
 const tag=$("end-tag").value.trim().replace(/\s+/g," ");if(tag.length<2){toast("Skriv din tag, minst två tecken.");return;}
 lsSet("elnatet-tag",tag);$("end-send").disabled=true;$("end-res").textContent="Skickar …";
 const sc=scoreParts();const res=await submitScore(tag,sc);
 if(res.error){$("end-res").textContent=res.error;$("end-send").disabled=false;return;}
 let place=res.place,of=res.of,shared=res.shared;
 if(!place){const list=await fetchScores();place=list.rows.filter(q=>q.score>sc.total).length+1;of=Math.max(list.rows.length,place);shared=list.shared;}
 const total=res.serverScore||sc.total;
 LASTRES={tag:tag,score:total,title:res.title||titleFor(total),place:place,of:of,parts:sc.parts,shared:shared,season:res.season,date:new Date().toLocaleDateString("sv-SE")};
 $("end-res").textContent="Plats "+place+" av "+of+(shared?" på den gemensamma topplistan"+(res.season?" ("+res.season+")":"")+".":" i den här webbläsaren.")+(res.status&&res.status!=="OK"?" Status: "+res.status.toLowerCase()+".":"")+(res.best&&res.best>sc.total?" Ditt bästa resultat, "+fmt(res.best)+", står kvar på listan.":"");
 $("end-send").disabled=false;$("end-dip").hidden=false;}
async function drawDiploma(d){
 try{await Promise.all(["700 120px 'Cormorant Garamond'","italic 600 90px 'Cormorant Garamond'","400 110px 'Great Vibes'"].map(f=>document.fonts.load(f)));}catch(e){}
 const W2=2000,H2=1414,c=document.createElement("canvas");c.width=W2;c.height=H2;const g=c.getContext("2d");
 const SER="'Cormorant Garamond',Georgia,serif",SCR="'Great Vibes','Cormorant Garamond',Georgia,serif";
 const bg=g.createRadialGradient(W2/2,H2/2,200,W2/2,H2/2,1200);bg.addColorStop(0,"#fdf8ec");bg.addColorStop(1,"#efe3c6");g.fillStyle=bg;g.fillRect(0,0,W2,H2);
 for(let i=0;i<5000;i++){g.fillStyle="rgba(120,90,40,"+(Math.random()*0.035)+")";g.fillRect(Math.random()*W2,Math.random()*H2,2,2);}
 g.strokeStyle="#1d3557";g.lineWidth=14;g.strokeRect(50,50,W2-100,H2-100);
 g.strokeStyle="#b8923a";g.lineWidth=4;g.strokeRect(78,78,W2-156,H2-156);g.lineWidth=1.5;g.strokeRect(92,92,W2-184,H2-184);
 const corner=(x,y,sx,sy)=>{g.save();g.translate(x,y);g.scale(sx,sy);g.strokeStyle="#b8923a";g.lineWidth=3;for(let k=0;k<3;k++){g.beginPath();g.arc(0,0,40+k*22,0,Math.PI/2);g.stroke();}g.fillStyle="#1d3557";g.beginPath();g.moveTo(18,0);g.lineTo(0,18);g.lineTo(-6,-6);g.closePath();g.fill();g.restore();};
 corner(110,110,1,1);corner(W2-110,110,-1,1);corner(110,H2-110,1,-1);corner(W2-110,H2-110,-1,-1);
 g.textAlign="center";g.textBaseline="alphabetic";
 g.fillStyle="#1d3557";g.font="600 30px "+SER;g.fillText("E L N Ä T E T   ·   N O R D E N   1 9 0 0 – 2 1 0 0",W2/2,215);
 g.font="700 150px "+SER;g.fillText("Diplom",W2/2,370);
 const orn=(y)=>{g.strokeStyle="#b8923a";g.lineWidth=2.5;g.beginPath();g.moveTo(W2/2-320,y);g.lineTo(W2/2-40,y);g.moveTo(W2/2+40,y);g.lineTo(W2/2+320,y);g.stroke();g.fillStyle="#b8923a";g.beginPath();g.moveTo(W2/2,y-14);g.lineTo(W2/2+14,y);g.lineTo(W2/2,y+14);g.lineTo(W2/2-14,y);g.closePath();g.fill();};
 orn(410);
 g.fillStyle="#3b3a36";g.font="italic 500 44px "+SER;g.fillText("Härmed intygas att",W2/2,490);
 let fs=130;g.font="400 "+fs+"px "+SCR;while(g.measureText(d.tag).width>1300&&fs>60){fs-=6;g.font="400 "+fs+"px "+SCR;}
 g.fillStyle="#1d3557";g.fillText(d.tag,W2/2,630);
 g.strokeStyle="#1d3557";g.lineWidth=1.5;g.beginPath();g.moveTo(W2/2-520,660);g.lineTo(W2/2+520,660);g.stroke();
 g.fillStyle="#3b3a36";g.font="italic 500 42px "+SER;g.fillText("har styrt Sveriges elförsörjning från 1900 till 2100 och utnämns till",W2/2,730);
 g.fillStyle="#8a6a1f";g.font="700 84px "+SER;g.fillText(d.title,W2/2,830);
 g.fillStyle="#1d3557";g.font="600 46px "+SER;g.fillText("Plats "+d.place+" av "+d.of+(d.shared?" på topplistan"+(d.season?", "+d.season:""):"")+"   ·   "+fmt(d.score)+" poäng",W2/2,910);
 orn(950);
 const parts=d.parts,per=4,cw=300;
 parts.forEach((p,i)=>{const r=Math.floor(i/per),n=Math.min(per,parts.length-r*per),x=840-cw*n/2+cw/2+(i%per)*cw,y0=990+r*98;
  g.fillStyle="#6b5a3a";g.font="600 20px "+SER;g.fillText(p[0].toUpperCase(),x,y0);g.fillStyle="#1d3557";g.font="700 38px "+SER;g.fillText(fmt(p[1]),x,y0+37);
  g.fillStyle="#6b5a3a";g.font="italic 19px "+SER;g.fillText(p[2].length>30?p[2].slice(0,29)+"…":p[2],x,y0+61);});
 const sx=W2-330,sy=H2-260;
 g.fillStyle="#a51c30";g.beginPath();g.moveTo(sx-50,sy+40);g.lineTo(sx-80,sy+190);g.lineTo(sx-35,sy+160);g.lineTo(sx-10,sy+200);g.lineTo(sx+5,sy+50);g.fill();g.beginPath();g.moveTo(sx+50,sy+40);g.lineTo(sx+80,sy+190);g.lineTo(sx+35,sy+160);g.lineTo(sx+10,sy+200);g.lineTo(sx-5,sy+50);g.fill();
 const sg=g.createRadialGradient(sx-30,sy-30,10,sx,sy,120);sg.addColorStop(0,"#f6e08a");sg.addColorStop(0.6,"#c99a2e");sg.addColorStop(1,"#8a6516");g.fillStyle=sg;
 g.beginPath();for(let k=0;k<48;k++){const a=k*Math.PI/24,r=k%2?108:120;g.lineTo(sx+Math.cos(a)*r,sy+Math.sin(a)*r);}g.closePath();g.fill();
 g.strokeStyle="rgba(90,60,10,.6)";g.lineWidth=3;g.beginPath();g.arc(sx,sy,88,0,6.283);g.stroke();
 g.fillStyle="#5a3e08";g.beginPath();g.moveTo(sx+12,sy-62);g.lineTo(sx-30,sy+8);g.lineTo(sx-2,sy+8);g.lineTo(sx-14,sy+62);g.lineTo(sx+30,sy-10);g.lineTo(sx+2,sy-10);g.closePath();g.fill();
 g.fillStyle="#5a3e08";g.font="700 20px "+SER;g.fillText("2 1 0 0",sx,sy+84);
 g.textAlign="left";g.fillStyle="#3b3a36";g.font="italic 34px "+SER;g.fillText(d.date,240,H2-200);
 g.strokeStyle="#3b3a36";g.lineWidth=1.5;g.beginPath();g.moveTo(240,H2-185);g.lineTo(620,H2-185);g.stroke();
 g.font="600 24px "+SER;g.fillStyle="#6b5a3a";g.fillText("DATUM",240,H2-150);
 g.font="400 64px "+SCR;g.fillStyle="#1d3557";g.fillText("Elnätet",760,H2-195);
 g.beginPath();g.moveTo(740,H2-185);g.lineTo(1120,H2-185);g.stroke();g.font="600 24px "+SER;g.fillStyle="#6b5a3a";g.fillText("SPELETS DOMARE",740,H2-150);
 return c;}
async function downloadDiploma(){
 if(!LASTRES){toast("Skicka in resultatet först.");return;}
 const c=await drawDiploma(LASTRES);const fn="Diplom Elnatet "+LASTRES.tag.replace(/[^A-Za-z0-9ÅÄÖåäö _-]/g,"")+".png";
 const url=c.toDataURL("image/png");$("dip-img").src=url;$("dipmodal").classList.add("on");
 let dl=null;try{dl=await window.claude.use("downloads");}catch(e){}
 const direct=!dl&&!window.claude;
 $("dip-save").hidden=!dl&&!direct;$("dip-hint").textContent=dl||direct?"Tryck Spara för att ladda ned diplomet som bild.":"Håll fingret på bilden eller högerklicka för att spara diplomet.";
 if(direct){$("dip-save").onclick=()=>{const a=document.createElement("a");a.href=url;a.download=fn;document.body.appendChild(a);a.click();a.remove();};return;}
 $("dip-save").onclick=async()=>{try{const blob=await new Promise(r=>c.toBlob(r,"image/png"));await dl.save({filename:fn,data:blob});toast("Diplomet är sparat.");}catch(e){toast(e&&e.code==="declined"?"Nedladdningen avbröts.":e&&e.code==="host_unavailable"?"Appen kan inte spara filer. Öppna spelet i en webbläsare.":"Kunde inte spara. Håll fingret på bilden för att spara den.");}};}
function initScore(){
 $("end-send").addEventListener("click",sendScore);$("end-dip").addEventListener("click",downloadDiploma);
 $("end-board").addEventListener("click",()=>openBoard(UID));$("end-close").addEventListener("click",()=>$("endmodal").classList.remove("on"));
 $("end-new").addEventListener("click",()=>{$("endmodal").classList.remove("on");newGame();});
 $("bd-close").addEventListener("click",()=>$("boardmodal").classList.remove("on"));
 document.querySelectorAll("[data-bt]").forEach(b=>b.addEventListener("click",()=>{BOARDTAB=b.dataset.bt;renderBoard();}));
 $("st-tag").value=myTag();$("st-tag").addEventListener("change",()=>{const t=$("st-tag").value.trim().replace(/\s+/g," ").slice(0,24);lsSet("elnatet-tag",t);if(S&&S.ticket)sendProgress(true);});
 $("dip-close").addEventListener("click",()=>$("dipmodal").classList.remove("on"));
 $("mn-board").addEventListener("click",()=>{closeMenu();openBoard(UID);});$("st-board").addEventListener("click",()=>openBoard(UID));
 $("mn-score").addEventListener("click",()=>{closeMenu();if(S.over)openEnd();else{const sc=scoreParts();toast("Om spelet slutade nu: "+fmt(sc.total)+" poäng, "+titleFor(sc.total)+". Topplistan öppnar år 2100.");}});
}

/* Musik */
let AC=null,musicOn=false,musicTimer=null,noteIdx=0;
const SCALE=[0,2,4,7,9,12,14,16];const CHORDS=[[0,4,7],[5,9,12],[7,11,14],[0,4,7]];
function mtof(m){return 440*Math.pow(2,(m-69)/12);}
function tone(f,t,dur,type,vol){const o=AC.createOscillator(),g=AC.createGain(),lp=AC.createBiquadFilter();o.type=type;o.frequency.value=f;lp.type="lowpass";lp.frequency.value=2200;g.gain.setValueAtTime(0.0001,t);g.gain.exponentialRampToValueAtTime(vol,t+0.02);g.gain.exponentialRampToValueAtTime(0.0001,t+dur);o.connect(lp);lp.connect(g);g.connect(AC.destination);o.start(t);o.stop(t+dur+0.05);}
function musicStep(){
 const beat=0.45,t0=AC.currentTime+0.05;const bar=Math.floor(noteIdx/8)%CHORDS.length;const root=48+CHORDS[bar][0];
 for(let i=0;i<8;i++){const t=t0+i*beat*0.5;const deg=SCALE[(noteIdx+i*3)%SCALE.length];tone(mtof(60+deg),t,beat*0.9,"square",0.035);}
 CHORDS[bar].forEach((c,i)=>tone(mtof(root+c-12),t0+i*0.02,beat*4,"triangle",0.03));
 noteIdx+=8;
}
function toggleMusic(){
 musicOn=!musicOn;const b=$("btn-music");b.setAttribute("aria-pressed",musicOn?"true":"false");b.textContent=musicOn?"Musik på":"Musik av";
 if(musicOn){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();AC.resume&&AC.resume();}catch(e){toast("Ljud stöds inte här.");musicOn=false;return;}musicStep();musicTimer=setInterval(musicStep,1800);}
 else{clearInterval(musicTimer);musicTimer=null;}
}

/* Händelser */
initPointer();
$("panel").addEventListener("click",panelAct);
$("btn-night").addEventListener("click",()=>{night=!night;$("btn-night").setAttribute("aria-pressed",night?"true":"false");});
$("btn-home").addEventListener("click",homeView);
document.querySelectorAll("[data-m]").forEach(b=>b.addEventListener("click",()=>setMode(b.dataset.m)));
$("btn-next").addEventListener("click",()=>{stopAuto();nextYear();});
$("btn-auto").addEventListener("click",toggleAuto);
$("btn-music").addEventListener("click",toggleMusic);
initMenus();
initScore();
$("btn-step").addEventListener("click",()=>{S.halfMode=!S.halfMode;toast(S.halfMode?"Spelet går nu ett halvår i taget: vinter och sommar.":"Spelet går nu ett år i taget."+(S.half?" Sommarhalvåret körs klart först.":""));snap();render();});
$("zp").addEventListener("click",()=>zoomAt(CW/2,CH/2,1.4));
$("zm").addEventListener("click",()=>zoomAt(CW/2,CH/2,1/1.4));
$("b-k").addEventListener("change",renderBuildInfo);
$("b-ct").addEventListener("change",()=>{$("b-ctinfo").textContent=CT[$("b-ct").value].d;});
$("b-mw").addEventListener("input",()=>{renderBuildInfo();const s=$("b-k"),mw=+$("b-mw").value;[...s.options].forEach(o=>{if(!o.disabled)o.textContent=PL[o.value].n+" · "+fmt(plantCalc(o.value,mw).cost)+" Mkr";});});
$("m-o").addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;if(askOpts){const o=askOpts[+b.dataset.ev];askOpts=null;$("modal").classList.remove("on");if(o&&o.f)o.f();return;}chooseEv(+b.dataset.ev);});
$("budget").addEventListener("input",e=>{const t=e.target;if(t.dataset.bud){const k=t.dataset.bud,m=budgetMin(k);S.budget[k]=Math.max(m,+t.value);if(+t.value<m)toast("Oppositionen kräver minst "+m+" % till "+k.toLowerCase()+" till valet "+S.opp.until+".");snap();renderBudget();}});
window.addEventListener("resize",resize);
if(window.ResizeObserver)new ResizeObserver(resize).observe($("mapbox"));
resize();
setTimeout(()=>{const t0=performance.now();try{buildTerrain();}catch(err){console.error(err);}window.__terrainMs=Math.round(performance.now()-t0);},30);
initSave();
function boot(d){if(d&&d.cities){start(d);return;}let v=null;try{v=JSON.parse(lsGet(AKEY)||"null");}catch(e){}start(v&&v.cities?v:{});if(GH&&!S.ticket&&S.y===1900)getTicket();showStart();}
if(window.claude&&window.claude.hot&&window.claude.hot.ready){window.claude.hot.ready(boot);}
else{boot((window.claude&&window.claude.hot&&window.claude.hot.data)||{});}
requestAnimationFrame(loop);
if(!GH||CFG.debug)window.__elnat={cable:(a,b)=>{pend=null;cableAction(nodeById(a));cableAction(nodeById(b));},state:()=>S,next:()=>nextYear(),cam:cam,render:()=>render(),focus:(id,f)=>{const n=nodeById(id),p=P(n.lo,n.la);cam.x=p.x;cam.y=p.y;cam.s*=f;clampCam();},scr:id=>{const n=nodeById(id),p=P(n.lo,n.la),q=w2s(p.x,p.y);return [q.x,q.y];}};
})();
