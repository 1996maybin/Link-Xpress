(function(){
const C=Object.assign({supabaseUrl:"",supabaseKey:"",center:[-14.8,24.8]},window.LX_CONFIG||{}),LIVE=!!(C.supabaseUrl&&C.supabaseKey);
const ADMIN=window.LX_APP==="admin";
// Approximate town points. Correct them in config.js if the map shows them in the wrong place.
const TOWNS=(window.LX_CONFIG&&window.LX_CONFIG.towns)||[{name:"Kaoma",p:[-14.80,24.80],cars:2},{name:"Luampa",p:[-15.05,24.4167],cars:1},{name:"Nkeyema",p:[-14.8508,25.1493],cars:1}];
const $=id=>document.getElementById(id);
const esc=s=>String(s==null?"":s).replace(/[&<>"']/g,c=>"&#"+c.charCodeAt(0)+";");
const load=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))||d}catch(e){return d}},put=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
const P=(d,f,x)=>'<path d="'+d+'" fill="'+f+'" '+(x||'stroke="#17203a" stroke-width="1.4" stroke-linejoin="round"')+'/>';
const soft=(d,o,c)=>P(d,c||"#fff",'opacity="'+o+'"');
const art=b=>'<svg class="art" viewBox="0 0 120 66" aria-hidden="true"><ellipse cx="61" cy="59" rx="55" ry="5" fill="#000" opacity=".18"/>'+b+'</svg>';
const wh=(x,r)=>{r=r||10;let h='<circle cx="'+x+'" cy="50" r="'+(r+2.5)+'" fill="#17203a"/><circle cx="'+x+'" cy="50" r="'+r+'" fill="#2b3147"/><circle cx="'+x+'" cy="50" r="'+r*.6+'" fill="#cfd6e6"/>';for(let i=0;i<5;i++){const a=i*1.2566;h+='<circle cx="'+(x+Math.cos(a)*r*.36).toFixed(1)+'" cy="'+(50+Math.sin(a)*r*.36).toFixed(1)+'" r="'+r*.11+'" fill="#59627c"/>'}return h+'<circle cx="'+x+'" cy="50" r="'+r*.14+'" fill="#17203a"/>'};
const win=d=>P(d,"#274568")+'';
const lamp=(x,y,c)=>'<rect x="'+x+'" y="'+y+'" width="5" height="5" rx="2" fill="'+(c||"#fff3b0")+'" stroke="#17203a" stroke-width=".8"/>';
const shine=(x,y,w)=>'<path d="M'+x+' '+y+'h'+w+'" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".7"/>';
const CATS=[["taxi","Standard Taxi",4,art(P("M5 50V39q1-6 8-8l17-4 15-14q3-3 8-3h25q6 0 10 4l13 14 10 3q5 2 5 7v12z","#ffbe1f")+soft("M6 43h109v8H6z",.22,"#8a4b00")+win("M36 27l12-12q1-1 3-1h11v13zM66 14h11q4 0 7 3l9 10H66z")+soft("M42 25l9-10h5L46 26zM70 16h6l8 9h-5z",.35)+'<rect x="52" y="2" width="22" height="9" rx="2" fill="#17203a"/><text x="63" y="9" text-anchor="middle" font-size="7" font-weight="700" fill="#ffd45a">TAXI</text><g fill="#17203a">'+[0,1,2,3,4,5].map(i=>'<rect x="'+(40+i*8)+'" y="'+(i%2?37:33)+'" width="8" height="4"/>').join("")+'</g>'+shine(14,34,18)+lamp(110,38)+lamp(5,38,"#ff5a4f")+wh(30)+wh(92))],
["bike","Motorbike",1,art('<path d="M28 50L48 30M92 50L78 20h-10" fill="none" stroke="#59627c" stroke-width="5" stroke-linecap="round"/>'+P("M34 34q10-10 26-8l6-5q8-3 14 2l4 10-14 12H48z","#e02f39")+soft("M44 39h31l-5 6H49z",.3,"#600")+P("M26 31q8-6 28-4v6H31z","#17203a")+P("M47 42h24l-4 10H52z","#8d96ac")+'<path d="M52 52H18" stroke="#8d96ac" stroke-width="4" stroke-linecap="round"/><path d="M68 20l14-5" stroke="#17203a" stroke-width="4" stroke-linecap="round"/>'+shine(61,27,12)+lamp(83,23)+wh(27,11)+wh(93,11))],
["minibus","Minibus",15,art(P("M5 50V14q0-8 9-8h70q7 0 12 7l16 22q3 4 3 9v6z","#2f6fe4")+soft("M6 39h108v11H6z",.25,"#04164a")+P("M6 33h106v4H6z","#fff",'opacity=".9"')+win("M11 12h18v18H11zM33 12h18v18H33zM55 12h18v18H55zM77 12h8q3 0 6 3l11 15H77z")+soft("M14 28l10-15h5L19 28zM36 28l10-15h5L41 28zM58 28l10-15h5L63 28z",.28)+shine(16,9,55)+lamp(110,40)+lamp(5,40,"#ff5a4f")+wh(30)+wh(91))],
["pickup","Pickup",2,art(P("M4 50V32q0-3 3-3h48V15q0-5 5-5h23q6 0 9 5l12 17 9 3q4 2 4 7v8z","#159a63")+soft("M5 41h111v9H5z",.25,"#02331f")+win("M61 15h10v16H61zM75 15h8q3 0 5 3l9 13H75z")+soft("M63 29l7-12v6l-4 7zM78 29l6-12 3 3-4 10z",.35)+'<path d="M10 35h40M55 31v17" stroke="#0b5c3b" stroke-width="2"/>'+shine(11,32,32)+lamp(111,38)+lamp(4,35,"#ff5a4f")+wh(28)+wh(91))],
["delivery","Delivery",0,art(P("M5 50V11q0-4 4-4h61v43z","#f5f7fc")+P("M70 19h22q5 0 8 5l14 19q2 2 2 5v2H70z","#7c4dea")+soft("M70 40h45v10H70z",.25,"#220066")+win("M77 24h14q2 0 4 2l10 14H77z")+soft("M80 37l8-11h4l-8 11z",.35)+P("M20 18h30v22H20z","#f0a64a")+'<path d="M35 18v22M20 26h30" stroke="#a8631a" stroke-width="2"/>'+shine(11,11,50)+lamp(110,42)+wh(27)+wh(93))],
["truck","Truck",2,art(P("M3 45V7q0-3 3-3h66v41z","#d7deed")+'<path d="M14 7v35M25 7v35M36 7v35M47 7v35M58 7v35" stroke="#9aa5c0" stroke-width="2"/>'+P("M74 17h21q6 0 9 5l11 17q2 3 2 6v5H74z","#f26b1d")+soft("M74 38h43v12H74z",.25,"#5a1d00")+win("M81 22h13q3 0 5 3l8 12H81z")+soft("M84 34l7-10h4l-7 10z",.35)+P("M3 43h72v6H3z","#17203a")+lamp(112,41)+wh(19,9)+wh(41,9)+wh(96,9))]];
const COLOR={taxi:"#ffbe1f",bike:"#e02f39",minibus:"#2f6fe4",pickup:"#159a63",delivery:"#7c4dea",truck:"#f26b1d"};
function topView(c){const col=COLOR[c],r=(x,y,w,h,f,q,o)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+(q||3)+'" fill="'+f+'" '+(o?'opacity="'+o+'"':'stroke="#17203a" stroke-width="1"')+'/>';
const lights=(y)=>r(12.5,y,4,2.5,"#fff3b0",1)+r(23.5,y,4,2.5,"#fff3b0",1)+r(12.5,36.5,4,2,"#ff5a4f",1)+r(23.5,36.5,4,2,"#ff5a4f",1);
if(c==="bike")return r(17.5,1,5,12,"#17203a",2.5)+r(17.5,27,5,12,"#17203a",2.5)+'<path d="M9 12q11-4 22 0" fill="none" stroke="#17203a" stroke-width="3" stroke-linecap="round"/><path d="M20 8q8 6 6 16l-3 9h-6l-3-9q-2-10 6-16z" fill="'+col+'" stroke="#17203a"/>'+r(17,22,6,10,"#17203a",3)+'<circle cx="20" cy="18" r="5.500" fill="#f5f7fc" stroke="#17203a"/><path d="M16 16q4-3 8 0" stroke="#274568" stroke-width="2" fill="none"/>';
const wheels=[7,27].map(y=>r(7.5,y,5,8,"#17203a",2)+r(27.5,y,5,8,"#17203a",2)).join(""),mirror=y=>r(6,y,5,2.5,col,1)+r(29,y,5,2.5,col,1),gl=r(12.5,3,3,32,"#fff",1.5,.28);
if(c==="truck")return wheels+mirror(9)+r(10,1,20,12,col,5)+r(12.5,3.5,15,4.5,"#274568",2)+r(8.500,14,23,25,"#e3e8f5",2)+[19,24,29,34].map(y=>'<path d="M10 '+y+'h20" stroke="#9aa5c0"/>').join("");
if(c==="delivery")return wheels+mirror(9)+r(10,2,20,36,col,6)+r(12.5,6,15,6,"#274568",2.5)+r(11,15,18,22,"#f5f7fc",2)+lights(2.500);
if(c==="pickup")return wheels+mirror(11)+r(10,2,20,36,col,7)+r(12.5,10,15,5.500,"#274568",2)+r(13,16,14,6,col,2)+r(12.5,24,15,12,"#0b4a30",2)+gl+lights(2.500);
if(c==="minibus")return wheels+mirror(6)+r(10,1,20,38,col,7)+r(12.5,4,15,6,"#274568",2.5)+r(13,13,14,21,"#fff",3,.85)+r(15,17,10,2,col,1,1)+r(15,22,10,2,col,1,1)+r(15,27,10,2,col,1,1)+lights(1.500);
return wheels+mirror(11)+r(10,2,20,36,col,9)+'<path d="M13 15q7-6 14 0l-1.500 5h-11z" fill="#274568"/>'+r(13,20,14,9,col,2)+'<path d="M14.500 29h11L27 33q-7 3-14 0z" fill="#274568"/>'+r(15.500,22,9,5,"#17203a",1.500)+r(17,23.500,6,2,"#ffd45a",.8)+gl+lights(2.500)}
const ICON=p=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+p+'</svg>';
const NAVI={ride:ICON('<path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/>'),drive:ICON('<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="2.5"/><path d="M3.5 10h6M14.5 10h6M12 14.5V21"/>'),
trips:ICON('<path d="M6 3h12v18l-3-2-3 2-3-2-3 2z"/><path d="M9 8h6M9 12h6"/>'),earn:ICON('<rect x="3" y="6" width="18" height="13" rx="3"/><path d="M16 12.5h.1M3 10h18"/>'),
account:ICON('<circle cx="12" cy="8" r="4"/><path d="M4 21c1-4.5 4-6 8-6s7 1.5 8 6"/>'),map:ICON('<path d="M9 4L3 6v14l6-2 6 2 6-2V4l-6 2zM9 4v14M15 6v14"/>'),
drivers:ICON('<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.8-4 3.2-5.5 6.5-5.5s5.700 1.5 6.5 5.5M16 5a3.5 3.5 0 0 1 0 6.500M18 15c2 .7 3.200 2.300 3.5 5"/>'),fares:ICON('<path d="M3 12V4h8l10 10-8 8z"/><circle cx="8" cy="9" r="1.5"/>'),
sound:ICON('<path d="M4 9v6h4l5 4V5L8 9zM16.5 8.5a5 5 0 0 1 0 7M19 6a8.500 8.500 0 0 1 0 12"/>'),gps:ICON('<circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="1.5"/><path d="M12 2v4M12 18v4M2 12h4M18 12h4"/>'),search:ICON('<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>')};
const cat=id=>CATS.find(c=>c[0]===id)||CATS[0],K=n=>"K"+(+n).toFixed(2),OPEN=["searching","accepted","to_pickup","arrived","started"];
const NAME={searching:"Finding a driver",accepted:"Driver accepted",to_pickup:"Driver is coming",arrived:"Driver has arrived",started:"Trip in progress",completed:"Trip completed",cancelled:"Cancelled"};
const fresh=()=>({from:null,to:null,route:null,pick:"to",cat:"taxi",auto:true,trip:null,trips:[],commission:10,
fares:{taxi:[10,6,.5,20],bike:[5,3,.3,10],minibus:[40,12,1,80],pickup:[30,10,.8,60],delivery:[20,8,.6,40],truck:[100,20,1.5,200]}});
let S=load("lxm_state",null)||fresh(),query="",filter="all",me=null,tab="home",mode="in",role="customer",note="",gps=null,people=[],pos="",drag=null,dragged=false,reset=null,ask=null,tip="",ticked=false,installer=null,drivers=[],busy=false,recovering=false;
const prices=()=>{const p=load("lxm_prices",null);if(p){S.fares=p.fares;S.commission=p.commission}};prices();
const save=()=>ADMIN?put("lxm_prices",{fares:S.fares,commission:S.commission}):put("lxm_state",S),open=()=>S.trip&&OPEN.includes(S.trip.status);
let theme=load("lxm_theme","blue");const paint=()=>document.documentElement.setAttribute("data-lx",theme);paint();
// ---------- smart assistant ----------
// Built-in rules work everywhere. With Supabase + the ai-assist function (see README) a real AI reads the sentence instead.
const WORDS=[["bike",/\b(motor ?bike|motorcycle|bike)\b/],["minibus",/\b(mini ?bus|bus)\b/],["pickup",/\bpick-?up truck\b|\bpickup\b/],["delivery",/\b(parcel|deliver\w*|package)\b/],["truck",/\b(truck|lorry)\b/],["taxi",/\b(taxi|car|cab)\b/]];
function understand(text){const t=text.toLowerCase(),r={from:null,to:null,cat:null};
TOWNS.map((x,i)=>[t.indexOf(x.name.toLowerCase()),i]).filter(x=>x[0]>=0).sort((a,b)=>a[0]-b[0]).forEach(x=>{if(/from\s+(the\s+)?$/.test(t.slice(Math.max(0,x[0]-14),x[0])))r.from=x[1];else r.to=x[1]});
if(r.from!==null&&r.from===r.to)r.to=null;const w=WORDS.find(x=>x[1].test(t));if(w)r.cat=w[0];return r}
function clean(d){const n=TOWNS.map(x=>x.name.toLowerCase()),i=v=>{const k=n.indexOf(String(v||"").toLowerCase());return k<0?null:k},c=CATS.some(x=>x[0]===d.cat)?d.cat:null;return{from:i(d.from),to:i(d.to),cat:c}}
async function assist(text){text=(text||"").trim();if(!text)throw new Error("Type where you want to go.");let r=null,src="built-in rules";
if(LIVE&&C.aiAssist&&sb){try{const x=await sb.functions.invoke("ai-assist",{body:{text:text.slice(0,300),towns:TOWNS.map(t=>t.name),cats:CATS.map(c=>c[0])}});if(x.data&&!x.error){r=clean(x.data);src="AI"}}catch(e){}}
if(!r||r.to===null&&r.from===null&&!r.cat){r=understand(text);src="built-in rules"}
if(r.to===null&&r.from===null&&!r.cat)throw new Error("I could not find a place or vehicle. Try: Take me to Luampa by taxi.");
if(open())throw new Error("Finish your current ride first.");
if(r.cat)S.cat=r.cat;if(r.from!==null)await setPoint("from",TOWNS[r.from].p,TOWNS[r.from].name+" centre");if(r.to!==null)await setPoint("to",TOWNS[r.to].p,TOWNS[r.to].name+" centre");
tip="Understood ("+src+"): "+(r.from!==null?TOWNS[r.from].name:S.from?"your pick-up":"pick-up not set")+" to "+(r.to!==null?TOWNS[r.to].name:S.to?"your destination":"destination not set")+" by "+cat(S.cat)[1]+". Check it, then order."}
const cheap=()=>{const l=CATS.map(c=>[c,quote(c[0])]).filter(x=>x[1]).sort((a,b)=>a[1].fare-b[1].fare)[0];return l?'<p class="mute">Cheapest for this trip: <b>'+l[0][1]+'</b> '+K(l[1].fare)+' (practice fare)</p>':""};
// ---------- accounts ----------
async function hash(id,pw){const t=id+"|"+pw;if(window.crypto&&crypto.subtle){const d=await crypto.subtle.digest("SHA-256",new TextEncoder().encode(t));return [...new Uint8Array(d)].map(x=>x.toString(16).padStart(2,"0")).join("")}let h=5381;for(const c of t)h=(h*33^c.charCodeAt(0))>>>0;return "x"+h}
async function setPassword(id,pw){const u=demo(),x=u.find(y=>y.id===id);x.pw=await hash(id,pw);put("lxm_users",u);if(me&&me.id===id)me=x}
// stops with a message unless this is the signed-in person's password
async function confirmPassword(pw){if(!pw)throw new Error("Type your password.");if(LIVE){const r=await sb.auth.signInWithPassword({email:me.email,password:pw});if(r.error)throw new Error("Wrong password.")}else{const x=demo().find(y=>y.id===me.id);if(!x||x.pw!==await hash(me.id,pw))throw new Error("Wrong password.")}}
let sb=null;
const demo=()=>load("lxm_users",[{id:"driver",name:"Practice Driver",email:"driver@practice",role:"driver",status:"approved",vehicle:"taxi",plate:"TEST 101"},{id:"admin",name:"Practice Admin",email:"admin@practice",role:"admin",status:"approved"},{id:"customer",name:"Practice Customer",email:"customer@practice",role:"customer",status:"approved"}]);
const ok=r=>{if(r.error)throw new Error(r.error.message);return r.data};
async function profile(){const s=ok(await sb.auth.getSession()).session;return s?ok(await sb.from("profiles").select("*").eq("id",s.user.id).single()):null}
async function refresh(){if(LIVE){me=await profile();if(me&&me.role==="admin")people=ok(await sb.from("profiles").select("*").eq("role","driver"))}else{const u=demo();people=u.filter(x=>x.role==="driver");if(me)me=u.find(x=>x.id===me.id)||null}}
async function enter(u){if(u&&(u.role==="admin")!==ADMIN){if(LIVE)await sb.auth.signOut();me=null;throw new Error(ADMIN?"Only administrator accounts can open this app.":"Administrators use the separate Admin app.")}me=u;tab="home";note="";if(u){if(!LIVE)put(("lxm_me_"+(ADMIN?"admin":"ride")),u.id);await refresh()}else if(!LIVE)put(("lxm_me_"+(ADMIN?"admin":"ride")),null)}
async function run(fn){if(busy)return;busy=true;note="";const kept=[...document.querySelectorAll("input,select")].map(i=>[i.id,i.value]);let bad=false;try{await fn()}catch(x){bad=true;note=x.message||"Something went wrong."}busy=false;render();if(bad)kept.forEach(k=>{if(k[0]&&$(k[0]))$(k[0]).value=k[1]})}
const field=(id,l,a)=>'<label for="'+id+'">'+l+'<input id="'+id+'" '+a+'></label>';
const btn=(a,l,c,x)=>'<button type="button" class="'+(c||"")+'" data-a="'+a+'" '+(x||"")+'>'+l+'</button>';
const msg=()=>note?'<p class="err" role="alert">'+esc(note)+'</p>':'';
async function sendCode(email){if(!/^\S+@\S+(\.\S+)?$/.test(email))throw new Error("Enter your email address.");
if(LIVE){if(reset.sent&&Date.now()-reset.sent<60000)throw new Error("Wait one minute before asking for another code.");ok(await sb.auth.resetPasswordForEmail(email));reset={step:2,email,sent:Date.now()}}
else{const x=demo().find(y=>y.email===email);if(!x||x.role==="admin")throw new Error("No practice account with that email.");const n=new Uint32Array(1);crypto.getRandomValues(n);reset={step:2,email,code:String(100000+n[0]%900000),until:Date.now()+600000,tries:0}}}
async function newPassword(code,pw,again){if(!reset.verified&&!/^\d{6,10}$/.test(code))throw new Error("Type the code (numbers only).");if(pw.length<8)throw new Error("Use a password of at least 8 characters.");if(pw!==again)throw new Error("The two passwords are not the same.");
if(LIVE){if(!reset.verified){const r=await sb.auth.verifyOtp({email:reset.email,token:code,type:"recovery"});if(r.error)throw new Error("That code is wrong or too old. Ask for a new one.");reset.verified=true}ok(await sb.auth.updateUser({password:pw}));await sb.auth.signOut()}
else{if(Date.now()>reset.until||reset.tries>=5)throw new Error("This code has expired. Ask for a new one.");if(code!==reset.code){reset.tries++;throw new Error("Wrong code.")}await setPassword(demo().find(y=>y.email===reset.email).id,pw)}
reset=null;mode="in";note="Password changed. Sign in with your new password."}
function resetForm(){const one=reset.step===1;return '<h2 style="margin:0">Forgot password</h2><form id="'+(one?"sendcode":"setpw")+'" novalidate>'+(one?'<p class="mute">Type your email. We send a one-time code (OTP) to it.</p>'+field("email","Email",'type="email" autocomplete="email" value="'+esc(reset.email)+'"'):
(LIVE?'<p class="mute">If '+esc(reset.email)+' has an account, a code was sent to it. Check your inbox and spam folder.</p>':'<p class="practice"><b>Practice mode cannot send email.</b> Your practice code is <b id="demo">'+reset.code+'</b>. In the live app the code goes only to your email.</p>')+field("otp","Code",'inputmode="numeric" autocomplete="one-time-code" maxlength="10"')+field("pw","New password",'type="password" autocomplete="new-password"')+field("pw2","Type the new password again",'type="password" autocomplete="new-password"'))+msg()+'<button class="big">'+(one?"Send code":"Save new password")+'</button></form>'+(one?'':btn("resend","Send a new code","ghost"))+btn("resetback","Back to sign in","ghost")}
function gate(){let f;
if(reset)f=resetForm();else if(recovering)f='<h2 style="margin:0">Choose a new password</h2><form id="newpw">'+field("pw","New password",'type="password" autocomplete="new-password"')+msg()+'<button class="big">Save password</button></form>';
else if(ADMIN){f='<h2 style="margin:0">Administrator sign in</h2><form id="auth" novalidate>'+(LIVE?field("email","Email",'type="email" autocomplete="email"')+field("pw","Password",'type="password" autocomplete="current-password"')+msg()+'<button class="big">Sign in</button></form>'+btn("forgot","Forgot password?","ghost"):'</form><p class="practice"><b>Practice admin.</b> No password. Anyone with this practice page can open it.</p>'+msg()+btn("quick","Open practice dashboard","big",'data-v="admin"'))}
else{const up=mode==="up";f=(up&&role==="driver"?'<h2 style="margin:0">Driver sign up</h2>':'')+'<div class="row">'+btn("mode","Sign in",up?"ghost":"",'data-v="in"')+btn("mode","Create account",up?"":"ghost",'data-v="up"')+'</div><form id="auth" novalidate>'+
(up?'<div class="row">'+btn("role","I need a ride",role==="customer"?"sun":"ghost",'data-v="customer"')+btn("role","I am a driver",role==="driver"?"sun":"ghost",'data-v="driver"')+'</div>'+field("name","Full name",'autocomplete="name"')+field("phone","Phone number",'type="tel" autocomplete="tel"'):'')+
field("email","Email",'type="email" autocomplete="email"')+field("pw",up?"Password (8 or more characters)":"Password",'type="password" autocomplete="'+(up?"new-password":"current-password")+'"')+
(up&&role==="driver"?'<label for="vehicle">Vehicle<select id="vehicle">'+CATS.map(c=>'<option value="'+c[0]+'">'+c[1]+'</option>').join("")+'</select></label>'+field("plate","Number plate",'')+field("licence","Driver\'s licence number",''):'')+msg()+'<button class="big">'+(up?"Create account":"Sign in")+'</button></form>'+(up&&role==="driver"?'':btn("joindriver",CATS[0][3]+"<span>Drivers: sign up here</span>","sun joindriver"))+(!up?btn("forgot","Forgot password?","ghost"):'')+
(LIVE?'':'<p class="practice"><b>Practice sign-in.</b> Accounts and passwords stay on this phone. Do not use a password you use elsewhere. Ready accounts (password <b>practice123</b>):</p><div class="row">'+btn("quick","Customer","ghost",'data-v="customer"')+btn("quick","Driver","ghost",'data-v="driver"')+'</div>')}
return '<div class="brand"><img src="icon-192.png" alt=""><h1>Link-Xpress'+(ADMIN?" Admin":"")+'</h1><div>'+(ADMIN?"Run your transport business":"Your ride in Kaoma")+'</div><div class="parade">'+CATS.map(c=>c[3]).join("")+'</div></div><div class="gatecard">'+f+'</div>'}
// ---------- map ----------
let map,layer,car,gpsDot;
if(window.L){map=L.map("map",{zoomControl:false}).setView(C.center,14);
const tiles=L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png",{maxZoom:19,attribution:'&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'}).addTo(map);
map.attributionControl.setPosition("topright");layer=L.layerGroup().addTo(map);
tiles.once("tileerror",()=>{note="The map could not load. Check your internet.";render()});
map.panBy([0,innerHeight*(ADMIN?.17:.24)],{animate:false});
map.on("dragstart",()=>centred=false);
map.on("click",e=>{if(!me||me.role!=="customer"||tab!=="home"||open())return;setPoint(S.pick,[e.latlng.lat,e.latlng.lng])})}
const icon=(h,s)=>L.divIcon({html:h,className:"",iconSize:[s,s],iconAnchor:[s/2,s===22?26:s/2]});
const km=(a,b)=>{const r=x=>x*Math.PI/180,h=Math.sin(r(b[0]-a[0])/2)**2+Math.cos(r(a[0]))*Math.cos(r(b[0]))*Math.sin(r(b[1]-a[1])/2)**2;return 12742*Math.asin(Math.sqrt(h))};
const compass=(a,b)=>["north","north-east","east","south-east","south","south-west","west","north-west"][Math.round(((bearing(a,b)+360)%360)/45)%8];
const far=d=>d<1?Math.max(10,Math.round(d*100)*10)+" metres":d.toFixed(1)+" kilometres";
function sayStep(st){const m=st.maneuver,on=st.name?" onto "+st.name:"",mod=m.modifier||"";
if(m.type==="depart")return "Head "+["north","north-east","east","south-east","south","south-west","west","north-west"][Math.round((m.bearing_after||0)/45)%8]+(st.name?" on "+st.name:"");
if(m.type==="arrive")return "You have arrived";
if(m.type==="roundabout"||m.type==="rotary")return "At the roundabout, take exit "+(m.exit||1)+on;
if(mod==="uturn")return "Make a U turn";
if(mod==="straight"||!mod)return "Continue straight"+on;
if(m.type==="fork")return "Keep "+mod.replace("slight ","")+on;
return "Turn "+mod+on}
// drawn-map sample: follow the drawn roads
function gridRoute(a,b){const E=L.CRS.EPSG3857,px=p=>E.latLngToPoint(L.latLng(p),14),ll=(x,y)=>{const g=E.pointToLatLng(L.point(x,y),14);return[g.lat,g.lng]};
const A=px(a),B=px(b),road=y=>{const t=Math.floor(y/256)*256;return[t-64,t+64,t+192,t+320].sort((m,n)=>Math.abs(m-y)-Math.abs(n-y))[0]},h1=road(A.y),h2=road(B.y),vx=Math.round(((A.x+B.x)/2-128)/256)*256+128;
const line=[a,ll(A.x,h1),ll(vx,h1),ll(vx,h2),ll(B.x,h2),b].filter((p,i,l)=>!i||km(l[i-1],p)>.005);let d=0;const at=[0];for(let i=1;i<line.length;i++){d+=km(line[i-1],line[i]);at.push(d)}
const steps=[];for(let i=0;i<line.length-1;i++){const name=sampleName([(line[i][0]+line[i+1][0])/2,(line[i][1]+line[i+1][1])/2]).split(",")[0],h=compass(line[i],line[i+1]);steps.push({f:d?at[i]/d:0,km:at[i+1]-at[i],name,text:(i?"Turn and head ":"Head ")+h+" on "+name})}
steps.push({f:1,km:0,text:"You have arrived"});return{line,km:d,min:d*2,road:true,steps}}
async function road(a,b){try{const c=new AbortController(),t=setTimeout(()=>c.abort(),9000);
const j=await(await fetch("https://router.project-osrm.org/route/v1/driving/"+a[1]+","+a[0]+";"+b[1]+","+b[0]+"?overview=full&geometries=geojson&steps=true",{signal:c.signal})).json();clearTimeout(t);
const r=j.routes[0];let run=0;const steps=r.legs[0].steps.map(st=>{const o={f:r.distance?run/r.distance:0,km:st.distance/1000,name:st.name||"",text:sayStep(st)};run+=st.distance;return o});
return{line:[a].concat(r.geometry.coordinates.map(p=>[p[1],p[0]]),[b]),km:r.distance/1000,min:r.duration/60,road:true,steps}}
catch(e){if(DRAWN)return gridRoute(a,b);const d=km(a,b)*1.3;return{line:[a,b],km:d,min:d*2,road:false,steps:[{f:0,km:d,text:"Head "+compass(a,b)+" towards the destination. This is a straight line guide, not a road"},{f:1,km:0,text:"You have arrived"}]}}}
// ---------- spoken directions ----------
const talk=window.speechSynthesis;let voice=load("lxm_voice",{on:true,name:"",rate:1}),said="Voice directions are ready.";
function speak(text,force){said=text;const el=$("caption");if(el)el.textContent=text;if(!talk||(!voice.on&&!force))return;
try{talk.cancel();const u=new SpeechSynthesisUtterance(text),v=talk.getVoices().find(x=>x.name===voice.name);if(v)u.voice=v;u.lang=v?v.lang:"en-GB";u.rate=voice.rate;talk.speak(u)}catch(e){}}
const routeNow=t=>t.status==="started"||t.status==="arrived"?t.route:t.approachRoute;
function streetNow(t){if(DRAWN&&t.pos)return sampleName(t.pos);const r=routeNow(t);let n="";if(r)for(const x of r.steps)if(x.f<=(t.step||0)+.001)n=x.name||"";return[n||"Unnamed road",t.pos?localPlace(t.pos):""].filter(Boolean).join(", ")}
const goingTo=t=>(["accepted","to_pickup"].includes(t.status)?t.from:t.to).label;
const going=t=>'<div class="going"><small>'+(["accepted","to_pickup"].includes(t.status)?"Driver is going to your pick-up":"Going to")+'</small><b id="gdest">'+esc(goingTo(t))+'</b><small>'+(["to_pickup","started"].includes(t.status)?"Now on":"Vehicle is at")+'</small><b id="gstreet">'+esc(t.pos?streetNow(t):"…")+'</b></div>';
const voiceBar=()=>'<div class="voice"><span aria-hidden="true">'+NAVI.sound+'</span><b id="caption">'+esc(said)+'</b></div><div class="row">'+btn("mute",voice.on?"Voice on":"Voice off",voice.on?"ok":"ghost")+btn("repeat","Say again","ghost")+'</div>'+(talk?'':'<p class="mute">This browser cannot speak. Read the directions on screen.</p>');
const stepList=r=>'<details><summary>Route directions ('+r.steps.length+' steps)</summary><ol class="steps">'+r.steps.map(x=>'<li>'+esc(x.text)+(x.km>=.01?'<small>'+far(x.km)+'</small>':'')+'</li>').join("")+'</ol></details>';
// speaks the next turn shortly before it is reached
function guide(t){const r=t.status==="started"?t.route:t.approachRoute;if(!r)return;const i=t.next||1,x=r.steps[i];if(!x)return;
const left=(x.f-t.step)*r.km;if(left<=Math.max(.25,r.km*.08)){t.next=i+1;speak(i===r.steps.length-1?(t.status==="started"?"You are arriving at the destination.":"You are arriving at the pick-up."):"In "+far(Math.max(left,.05))+", "+x.text.charAt(0).toLowerCase()+x.text.slice(1)+".")}}
const ANNOUNCE={accepted:"A driver has accepted the ride.",arrived:"The driver has arrived at the pick-up.",completed:"Trip completed.",cancelled:"The ride was cancelled."};
let asked=0;
const PLACES=C.places||[];  // your own compound names from config.js
const localPlace=p=>{const x=PLACES.map(q=>({n:q.name,d:km(q.p,p)})).sort((a,b)=>a.d-b.d)[0];return x&&x.d<=.7?x.n:""};
function sampleName(p){const q=L.CRS.EPSG3857.latLngToPoint(L.latLng(p),14),m=(a,b)=>((a%b)+b)%b,tx=Math.floor(q.x/256),ty=Math.floor(q.y/256),h=Math.min(Math.abs(m(q.y,256)-64),Math.abs(m(q.y,256)-192)),v=Math.abs(m(q.x,256)-128);
return(h<=v?"Sample Road "+(m(ty*2+(m(q.y,256)>128?1:0),9)+1):"Sample Avenue "+(m(tx,9)+1))+", Sample Compound "+(m(tx*3+ty*5,8)+1)}
let queue=Promise.resolve(),names={};
// one request at a time, at least 1.1 s apart (free service rule)
const polite=fn=>{const r=queue.then(fn);queue=r.catch(()=>{}).then(()=>new Promise(d=>setTimeout(d,1100)));return r};
async function nameFor(p){const own=localPlace(p);if(DRAWN)return own||sampleName(p);const k=p[0].toFixed(4)+","+p[1].toFixed(4);if(names[k]!==undefined)return[own,names[k]].filter(Boolean).join(", ");
try{const j=await polite(async()=>(await fetch("https://nominatim.openstreetmap.org/reverse?format=json&zoom=17&addressdetails=1&lat="+p[0]+"&lon="+p[1])).json()),a=j.address||{};
names[k]=[...new Set([a.road,own?"":a.neighbourhood||a.suburb||a.quarter||a.hamlet||a.village])].filter(Boolean).join(", ")}catch(e){return own}return[own,names[k]].filter(Boolean).join(", ")}
let loading=false;
async function loadLoops(){if(loading||LIVE)return;loading=true;
if(DRAWN){const z=14;TOWNS.forEach((t,i)=>{const q=L.CRS.EPSG3857.latLngToPoint(L.latLng(t.p),z),tx=Math.floor(q.x/256)*256,ty=Math.floor(q.y/256)*256;
const make=(x1,y1,x2,y2)=>{const line=[[x1,y1],[x2,y1],[x2,y2],[x1,y2],[x1,y1]].map(c=>{const g=L.CRS.EPSG3857.pointToLatLng(L.point(c[0],c[1]),z);return[g.lat,g.lng]}),m=measure(line);return{line,names:[0,1,2,3].map(n=>({d:m.at[n],name:sampleName([(line[n][0]+line[n+1][0])/2,(line[n][1]+line[n+1][1])/2]).split(",")[0]}))}};
LOOPS[i]=[make(tx+128,ty+64,tx+384,ty+192),make(tx-128,ty-64,tx+128,ty+64)]});return}
for(let i=0;i<TOWNS.length;i++){if(LOOPS[i]&&LOOPS[i].length)continue;const c=TOWNS[i].p,got=[];
for(const w of[[[.006,.006],[-.004,.008]],[[-.006,-.005],[.005,-.007]]]){try{const pts=[[0,0],...w,[0,0]].map(o=>(c[1]+o[1])+","+(c[0]+o[0])).join(";");
const j=await polite(async()=>(await fetch("https://router.project-osrm.org/route/v1/driving/"+pts+"?overview=full&geometries=geojson&steps=true")).json()),r=j.routes[0];let run=0;const nm=[];r.legs.forEach(g=>g.steps.forEach(st=>{nm.push({d:run/1000,name:st.name||""});run+=st.distance}));
if(r.distance>200)got.push({line:r.geometry.coordinates.map(x=>[x[1],x[0]]),names:nm})}catch(e){}}
if(got.length){LOOPS[i]=got;put("lxm_loops2",LOOPS)}}loading=false}
async function setPoint(which,p,label){const generic=!label||label==="My location"||/ centre$/.test(label);
if(generic&&window.L)nameFor(p).then(t=>{const x=S[which];if(t&&x&&x.p===p){x.label=label&&label!=="My location"?label+" · "+t:t;if(S.trip&&open()&&S.trip[which]&&S.trip[which].p===p)S.trip[which].label=x.label;save();render()}});S[which]={p,label:label||"Pin "+p[0].toFixed(4)+", "+p[1].toFixed(4)};if(which==="from")S.pick="to";S.route=null;if(S.trip&&!open())S.trip=null;const n=++asked;note="";render();
if(S.from&&S.to){const r=await road(S.from.p,S.to.p);if(n!==asked)return;S.route=r;render();if(map)map.fitBounds(r.line,{paddingTopLeft:[40,120],paddingBottomRight:[40,innerHeight*.6]})}}
function draw(){if(!map)return;layer.clearLayers();car=null;if(!me)return;const t=open()?S.trip:null,from=t?t.from:S.from,to=t?t.to:S.to,r=t?t.route:S.route;
if(me.role==="customer"&&!t&&!LIVE&&inKaoma(here()))L.circle(here(),{radius:NEAR*1000,color:"#2733a8",weight:1.5,fillOpacity:.05,interactive:false}).addTo(layer);
TOWNS.forEach(t=>L.circleMarker(t.p,{radius:5,color:"#17203a",fillColor:"#fff",fillOpacity:1,weight:2,interactive:false}).bindTooltip(t.name,{permanent:true,direction:"bottom",className:"town"}).addTo(layer));
if(t&&["accepted","to_pickup"].includes(t.status)&&t.approachRoute)L.polyline(t.approachRoute.line,{color:"#f26b1d",weight:5,opacity:.9}).addTo(layer);
const pin=(x,c)=>x&&L.marker(x.p,{icon:icon('<div class="pin" style="background:'+c+'"></div>',22),title:x.label}).addTo(layer);
if(r)L.polyline(r.line,{color:"#2733a8",weight:5,opacity:.85,dashArray:r.road?null:"8 8"}).addTo(layer);pin(from,"#0b7a4b");pin(to,"#b3261e");
if(open()&&S.trip.status==="searching"&&from)L.marker(from.p,{icon:icon('<div class="pulse"></div>',90),interactive:false}).addTo(layer);vehicles()}
function locate(first){if(!navigator.geolocation){note="This phone cannot give a location. Tap the map instead.";return render()}
navigator.geolocation.getCurrentPosition(g=>{gps=[g.coords.latitude,g.coords.longitude];if(map){if(gpsDot)gpsDot.remove();gpsDot=L.circleMarker(gps,{radius:8,color:"#fff",weight:3,fillColor:"#1677ff",fillOpacity:1}).addTo(map);map.setView(gps,15,{animate:false});map.panBy([0,innerHeight*.24],{animate:false})}
if(g.coords.accuracy>500){note="GPS is not accurate here. Tap the map to set your pick-up.";return render()}
if(!open()&&me&&me.role==="customer")setPoint("from",gps,"My location")},()=>{if(!first){note="Location is off or blocked. Allow it, or tap the map.";render()}},{enableHighAccuracy:true,timeout:15000})}
async function search(){const q=$("q").value.trim();if(!q)return;note="Searching…";render();try{const j=await(await fetch("https://nominatim.openstreetmap.org/search?format=json&limit=1&countrycodes=zm&q="+encodeURIComponent(q))).json();
if(!j[0]){note="Place not found. Tap it on the map instead.";return render()}const p=[+j[0].lat,+j[0].lon];if(map)map.setView(p,15);setPoint(S.pick,p,j[0].display_name.split(",").slice(0,2).join(","))}catch(e){note="Search is not available. Tap the map instead.";render()}}
// ---------- practice vehicles: position depends only on the clock, so both apps agree ----------
const FLEET=TOWNS.flatMap((town,ti)=>CATS.flatMap((c,i)=>Array.from({length:town.cars},(_,n)=>({id:"v"+ti+"-"+i+n,cat:c[0],town:ti,n:i*2+n+ti,plate:"TEST "+(201+ti*100+i*2+n),name:town.name+" practice driver "+(i*town.cars+n+1)}))));
const DRAWN=false;   // true in the drawn-map sample
let LOOPS=load("lxm_loops2",{});
function measure(line){let t=0;const at=[0];for(let i=1;i<line.length;i++){t+=km(line[i-1],line[i]);at.push(t)}return{at,len:t}}
// position d km along a loop, plus the street name there
function onLoop(l,d){if(!l.m)Object.defineProperty(l,"m",{value:measure(l.line),writable:true});d=((d%l.m.len)+l.m.len)%l.m.len;let i=1;while(i<l.m.at.length-1&&l.m.at[i]<d)i++;const a=l.line[i-1],b=l.line[i],k=(d-l.m.at[i-1])/((l.m.at[i]-l.m.at[i-1])||1);
let street="";for(const x of l.names||[])if(x.d<=d)street=x.name;return{p:[a[0]+(b[0]-a[0])*k,a[1]+(b[1]-a[1])*k],street}}
const loopFor=v=>{const l=LOOPS[v.town];return l&&l.length?l[v.n%l.length]:null};
const along2=(v,time)=>{const l=loopFor(v);if(!l)return null;const speed=18+(v.n*5)%15;return onLoop(l,time/3600000*speed+v.n*.83)};
function spot(v,time){const r=along2(v,time);if(r)return r.p;const a=time/90000*(v.n%2?1:-1)+v.n*2.4,rx=.0035+(v.n%5)*.0017,ry=.003+((v.n*3)%7)*.0012,o=TOWNS[v.town].p;return[o[0]+ry*Math.sin(a)+((v.n%3)-1)*.002,o[1]+rx*Math.cos(a)]}
const bearing=(a,b)=>Math.atan2((b[1]-a[1])*Math.cos(a[0]*Math.PI/180),b[0]-a[0])*180/Math.PI;
const nearest=(c,p)=>{const now=Date.now();return FLEET.filter(v=>v.cat===c).sort((x,y)=>km(spot(x,now),p)-km(spot(y,now),p))[0]};
const eta=c=>{if(LIVE||!S.from)return cat(c)[2]?cat(c)[2]+(cat(c)[2]>1?" seats":" seat"):"Goods";return Math.max(1,Math.ceil(km(spot(nearest(c,S.from.p),Date.now()),S.from.p)*2.6))+" min"};
let fleetLayer,trackLayer,follow=null,centred=true,tail=[];const marks={};
const DIRS=["north","north-east","east","south-east","south","south-west","west","north-west"],dir=h=>DIRS[Math.round(((h%360)+360)%360/45)%8];
const townOf=p=>TOWNS.slice().sort((a,b)=>km(a.p,p)-km(b.p,p))[0];
const where=p=>{const t=townOf(p),d=km(t.p,p);return d<.15?"At "+t.name+" centre":(d<1?Math.round(d*100)*10+" m ":d.toFixed(1)+" km ")+dir(bearing(t.p,p))+" of "+t.name+" centre"};
const vcat=id=>id==="trip"?S.trip.cat:marks[id]?marks[id].c:"taxi";
function startFollow(id){follow=id;centred=true;tail=[];tab="home";small=false;const v=FLEET.find(x=>x.id===id);if(map&&(map.getZoom()<13))map.setView(v?spot(v,Date.now()):S.trip&&S.trip.pos||C.center,14,{animate:false});render()}
function centreOn(p){const h=pos==="side"?0:$("panel").offsetHeight||0,pt=map.project(p,map.getZoom()).add([0,h/2]);map.panTo(map.unproject(pt,map.getZoom()),{animate:true,duration:.5,easeLinearity:1})}
function track(){if(!map)return;if(!trackLayer)trackLayer=L.layerGroup().addTo(map);trackLayer.clearLayers();if(!follow)return;const o=marks[follow];if(!o){follow=null;return render()}
const v=FLEET.find(x=>x.id===follow),now=Date.now();let past,speed=0;
if(v){past=[];for(let k=45;k>=0;k--)past.push(spot(v,now-k*1000));const next=[];for(let k=0;k<=20;k++)next.push(spot(v,now+k*1000));L.polyline(next,{color:COLOR[o.c],weight:4,opacity:.7,dashArray:"3 9"}).addTo(trackLayer);speed=km(spot(v,now),spot(v,now+1000))*3600}
else{const last=tail[tail.length-1];if(!last||km(last.p,o.at)>.002)tail.push({p:o.at,t:now});if(tail.length>60)tail.shift();past=tail.map(x=>x.p)}
if(past.length>1){L.polyline(past,{color:"#fff",weight:9,opacity:.9}).addTo(trackLayer);L.polyline(past,{color:COLOR[o.c],weight:5}).addTo(trackLayer)}
L.circleMarker(o.at,{radius:27,color:COLOR[o.c],weight:3,fillOpacity:.12,interactive:false}).addTo(trackLayer);
const set=(i,t)=>{if($(i))$(i).textContent=t};const st=v?(along2(v,now)||{}).street:S.trip&&streetNow(S.trip);set("fstreet",(v?[st||"Unnamed road",localPlace(o.at)].filter(Boolean).join(", "):st)||"");set("fdest",!v&&S.trip&&open()?"Going to "+goingTo(S.trip):"");set("fwhere",where(o.at));set("fcoord",o.at[0].toFixed(5)+", "+o.at[1].toFixed(5));set("fspeed",v?Math.round(speed)+" km/h":S.trip&&["to_pickup","started"].includes(S.trip.status)&&S.trip.step<1?"Moving":"Stopped");set("fhead",v||o.head?dir(o.head):"—");set("faway",S.from&&me.role==="customer"?km(S.from.p,o.at).toFixed(2)+" km":km(townOf(o.at).p,o.at).toFixed(2)+" km");
if(centred)centreOn(o.at)}
function detail(){const o=marks[follow],c=vcat(follow),v=FLEET.find(x=>x.id===follow),who=v?v:follow==="trip"?S.trip.driver:{name:"Your vehicle",plate:me.plate};
return '<div class="hero-v" style="--v:'+COLOR[c]+'">'+cat(c)[3]+'</div><div><h2 style="margin:0">'+esc(who.name)+'</h2><p class="mute">'+cat(c)[1]+' · '+esc(who.plate)+' · <span class="live">Practice movement</span></p></div><div class="going"><small>On street</small><b id="fstreet"></b><b id="fdest"></b></div><div class="item"><b id="fwhere"></b><p class="mute" id="fcoord"></p></div><div class="stats three"><div>Speed<b id="fspeed"></b></div><div>Heading<b id="fhead"></b></div><div>'+(me.role==="customer"?"From pick-up":"From town")+'<b id="faway"></b></div></div><div class="row">'+btn("recentre","Follow on map")+btn("unfollow","Close","ghost")+'</div>'}
const NEAR=2,SERVICE=35,here=()=>S.from?S.from.p:C.center,inKaoma=p=>km(townOf(p).p,p)<=SERVICE;
const nearby=()=>{const p=here(),now=Date.now();return FLEET.map(v=>({v,d:km(spot(v,now),p)})).filter(x=>x.d<=NEAR).sort((a,b)=>a.d-b.d)};
const dist=d=>d<1?Math.max(10,Math.round(d*100)*10)+" m":d.toFixed(1)+" km";
function nearHtml(){if(LIVE)return '<p class="mute">Nearby real drivers will appear after driver phones are connected.</p>';
if(!inKaoma(here()))return '<p class="err">Your pick-up is outside the Kaoma, Luampa and Nkeyema area. Tap a town button, then set a pick-up there.</p>';
const l=nearby();return '<h3>'+(l.length?l.length+" vehicle"+(l.length>1?"s":"")+" near your pick-up":"No vehicle within "+NEAR+" km right now")+'</h3><div class="near">'+l.map(x=>'<button type="button" data-a="follow" data-v="'+x.v.id+'">'+cat(x.v.cat)[3]+'<b>'+cat(x.v.cat)[1]+'</b><small>'+dist(x.d)+' · '+Math.max(1,Math.ceil(x.d*2.6))+' min</small></button>').join("")+'</div>'}
setInterval(()=>{const n=$("nearby");if(!n||!me)return;const o=n.querySelector(".near"),x=o?o.scrollLeft:0;if(n.matches(":active"))return;n.innerHTML=nearHtml();const q=n.querySelector(".near");if(q)q.scrollLeft=x},4000);
const vrow=v=>{const p=spot(v,Date.now());return '<button type="button" class="vrow" data-a="follow" data-v="'+v.id+'">'+cat(v.cat)[3]+'<span><b>'+v.name+'</b><small>'+cat(v.cat)[1]+' · '+v.plate+'<br>'+where(p)+'</small></span><em>Track</em></button>'};
function vehicles(){if(!map)return;if(!fleetLayer)fleetLayer=L.layerGroup().addTo(map);const now=Date.now(),want={},t=open()?S.trip:null;
const add=(id,c,p,head,dim,label)=>want[id]={c,p,head,dim,label};
if(me&&!LIVE){if(ADMIN||(me.role==="customer"&&!t))FLEET.forEach(v=>{if(map.getZoom()<11&&follow!==v.id)return;if(t&&t.driver&&t.driver.id===v.id)return;add(v.id,v.cat,spot(v,now),bearing(spot(v,now),spot(v,now+1000)),!ADMIN&&v.cat!==S.cat,v.name+" · "+cat(v.cat)[1]+" · "+v.plate)});
if(me.role==="driver"&&me.online&&!(t&&t.driver&&t.driver.id===me.id))add(me.id,me.vehicle,[C.center[0]+.001,C.center[1]-.001],0,false,"Your vehicle")}
if(me&&t&&t.pos&&t.driver){const o=marks.trip,head=o&&km(o.at,t.pos)>.001?bearing(o.at,t.pos):o?o.head:0;add("trip",t.cat,t.pos,head,false,t.driver.name+" · "+t.driver.plate+" · on a trip")}
for(const id in marks)if(!want[id]||marks[id].c!==want[id].c){marks[id].m.remove();delete marks[id]}
for(const id in want){const v=want[id];let o=marks[id];if(!o){o=marks[id]={c:v.c,m:L.marker(v.p,{icon:L.divIcon({className:"vm",iconSize:[48,48],iconAnchor:[24,24],html:'<div class="veh-top"><svg viewBox="0 0 40 40">'+topView(v.c)+'</svg></div>'}),title:v.label,zIndexOffset:id==="trip"?900:0}).on("click",()=>startFollow(id)).addTo(fleetLayer)}}
o.at=v.p;o.head=v.head;o.m.setLatLng(v.p);const el=o.m.getElement();if(el){o.turn=o.turn===undefined?v.head:o.turn+((((v.head-o.turn)%360)+540)%360-180);el.firstChild.style.transform="rotate("+o.turn+"deg)";el.style.opacity=v.dim&&follow!==id?.55:1}}track()}
setInterval(vehicles,500);
// ---------- rides (practice) ----------
function quote(c){if(!S.route)return null;const r=S.route,f=S.fares[c],min=Math.max(1,Math.ceil(r.min));return{km:+r.km.toFixed(2),min,fare:+Math.max(f[3],f[0]+f[1]*r.km+f[2]*min).toFixed(2)}}
function go(s){const t=S.trip;t.status=s;t.wait=0;if(s==="to_pickup"||s==="started"){const r=s==="started"?t.route:t.approachRoute;t.path=r?r.line:t.approach;t.step=0;t.next=1;t.ticks=Math.min(120,Math.max(30,Math.round((r?r.km:1)*6)));t.pos=t.path[0];if(r)speak((s==="started"?"Trip started. ":"Going to the pick-up. ")+far(r.km)+". "+r.steps[0].text+".")}
if(ANNOUNCE[s])speak(ANNOUNCE[s]);
if(s==="completed"){t.com=+(t.fare*S.commission/100).toFixed(2)}if(!OPEN.includes(s))S.trips.unshift(t)}
function accept(driver){const t=S.trip,a=t.from.p;if(driver){t.driver=driver;t.pos=[a[0]+.006,a[1]+.005]}else{const v=nearest(t.cat,a);t.driver={id:v.id,name:v.name,plate:v.plate};t.pos=spot(v,Date.now())}t.approach=[t.pos,a];go("accepted");road(t.pos,a).then(r=>{const c=S.trip;if(c&&c.ref===t.ref&&["accepted","arrived","to_pickup"].includes(c.status)){c.approachRoute=r;if(c.status!=="to_pickup")c.approach=r.line;save()}})}
const along=(line,f)=>{const d=line.slice(1).map((p,i)=>km(line[i],p));let x=d.reduce((a,b)=>a+b,0)*f;for(let i=0;i<d.length;i++){if(x<=d[i]){const k=d[i]?x/d[i]:0;return[line[i][0]+(line[i+1][0]-line[i][0])*k,line[i][1]+(line[i+1][1]-line[i][1])*k]}x-=d[i]}return line[line.length-1]};
const near=()=>S.trip.step>=1;
setInterval(()=>{if(!me||!open()||me.role==="admin")return;const t=S.trip,auto=S.auto&&me.role==="customer",before=t.status+(t.step>=1);t.wait++;
if(t.status==="searching"){if(auto&&t.wait>=6)accept()}
else if(t.status==="accepted"){if(auto&&t.wait>=4)go("to_pickup")}
else if(t.status==="arrived"){if(auto&&t.wait>=14)go("started")}
else{t.step=Math.min(1,(t.step||0)+1/(t.ticks||30));t.pos=along(t.path,t.step);guide(t);if($("gstreet"))$("gstreet").textContent=streetNow(t);if($("dloc"))$("dloc").textContent=driverPlace(t);if(auto&&near())go(t.status==="to_pickup"?"arrived":"completed")}
save();if(before!==t.status+(t.step>=1))render()},500);
// ---------- screens ----------
// who is on the booking, and where they are
const custName=t=>t.customer&&t.customer.name||"Customer";
const driverPlace=t=>t.pos?[streetNow(t),where(t.pos)].filter(Boolean).join(" · "):"Not moving yet";
function parties(t){const person=(role,name,extra,rows)=>'<div class="person"><span class="avatar" aria-hidden="true">'+esc(name.trim().charAt(0).toUpperCase()||"?")+'</span><div><small>'+role+'</small><b>'+esc(name)+'</b>'+(extra?'<p class="mute">'+extra+'</p>':'')+rows.map(r=>'<small>'+r[0]+'</small><span'+(r[2]?' id="'+r[2]+'"':'')+'>'+esc(r[1])+'</span>').join("")+'</div></div>';
const accepted=!!t.driver,phone=t.customer&&t.customer.phone;
let h=person("Customer",custName(t),accepted&&phone?"Phone: "+esc(phone):"",[["Pick-up location",t.from.label],["Destination",t.to.label]]);
if(accepted)h+=person("Driver",t.driver.name,cat(t.cat)[1]+" · "+esc(t.driver.plate)+(t.driver.phone?"<br>Phone: "+esc(t.driver.phone):""),open()&&S.trip.ref===t.ref?[["Driver's location now",driverPlace(t),"dloc"]]:[]);return h}
const info=t=>'<div class="route">'+esc(t.from.label)+'<br>'+esc(t.to.label)+'</div><p class="mute">Customer: <b>'+esc(custName(t))+'</b>'+(t.driver?'<br>Driver: <b>'+esc(t.driver.name)+'</b>':'')+'</p><p class="mute">'+t.ref+' · '+cat(t.cat)[1]+' · '+t.km+' km · about '+t.min+' min · <b>'+K(t.fare)+'</b> cash</p>';
function ride(){let t=S.trip;
if(t&&t.owner!==me.id){if(open())return '<h2 style="margin:0">A ride is open</h2><p class="mute">Another account on this phone has a ride in progress. Sign in to that account to see it.</p>';t=null;S.trip=null}
if(!t){const q=quote(S.cat),spot=(k,l)=>'<button type="button" class="spot" data-a="pick" data-v="'+k+'" aria-pressed="'+(S.pick===k)+'"><small>'+l+'</small>'+esc(S[k]?S[k].label:"Tap, then touch the map")+'</button>';
return '<h3>Where to, '+esc(me.name.split(" ")[0])+'?</h3><div class="where"><input id="ask" aria-label="Tell the assistant where to go" placeholder="Say it: Take me to Luampa by taxi">'+btn("assist","Go","sun")+'</div>'+(tip?'<p class="practice">'+esc(tip)+'</p>':'<p class="mute">Smart assistant: type a sentence, I set the trip for you.</p>')+'<div id="nearby" class="stack">'+nearHtml()+'</div><div class="where">'+spot("from","Pick-up")+btn("gps",NAVI.gps,"ghost square",'aria-label="Use my location"')+'</div><div class="where">'+spot("to","Destination")+'</div><div class="chips"><span>Go to</span>'+TOWNS.map((t,i)=>btn("goto",t.name,"ghost",'data-v="'+i+'"')).join("")+'</div><div class="where"><input id="q" aria-label="Search a place" placeholder="Search a place">'+btn("search",NAVI.search,"ghost square",'aria-label="Search"')+'</div><div class="cats">'+CATS.map(c=>{const x=quote(c[0]);return '<button type="button" data-a="cat" data-v="'+c[0]+'" aria-pressed="'+(S.cat===c[0])+'">'+c[3]+c[1]+'<small>'+eta(c[0])+'</small><b>'+(x?K(x.fare):"—")+'</b></button>'}).join("")+'</div>'+
(S.route&&q?stepList(S.route)+btn("preview","Hear the route","ghost")+cheap():"")+(q?'<p class="mute">'+q.km+' km · about '+q.min+' min'+(S.route.road?"":" (straight-line estimate)")+' · practice fare</p>':S.from&&S.to?'<div class="bar"></div>':'')+msg()+btn("order","Order "+cat(S.cat)[1]+(q?" · "+K(q.fare):""),"sun big")+'<label class="check" for="auto"><input type="checkbox" id="auto"'+(S.auto?" checked":"")+'>Practice driver answers by itself</label>'}
let h='<h2 style="margin:0">'+NAME[t.status]+'</h2>'+msg()+parties(t);
if(t.status==="searching")h+='<div class="bar"></div><p class="mute">'+(S.auto?"Looking for a practice driver.":"Sign out, then sign in as Driver to accept.")+'</p>';
if(open()&&t.driver)h+=going(t)+voiceBar()+stepList(t.status==="started"||!t.approachRoute?t.route:t.approachRoute);
if(t.driver&&open())h+=btn("follow","Track vehicle on map","",'data-v="trip"');

if(["accepted","to_pickup","arrived"].includes(t.status))h+='<p class="mute">Your trip start code</p><div class="code">'+t.code+'</div>';
h+=info(t);if(open()&&t.status!=="started")h+=btn("cancel","Cancel ride","ghost");
if(t.status==="completed")h+='<div class="price">Pay '+K(t.fare)+' cash</div>'+(t.rating?'<p class="mute">Thank you for rating.</p>':'<p class="mute">Rate your driver</p><div class="row">'+[1,2,3,4,5].map(n=>btn("rate",n+" ★","ghost",'data-v="'+n+'" style="flex:1 1 50px"')).join("")+'</div>');
if(!open())h+=btn("new","New ride","big");return h}
function drive(){if(me.status!=="approved")return '<h2 style="margin:0">'+(me.status==="pending"?"Waiting for approval":"Account "+me.status)+'</h2><p class="mute">The administrator must approve you before you receive rides.</p>'+btn("check","Check again")+(window.LX_SAMPLE&&me.status==="pending"?'<p class="practice">Sample only: the real app waits for the administrator.</p>'+btn("selfok","Practice: approve my account","ok"):"")+msg();
if(LIVE)return '<h2 style="margin:0">You are approved</h2><p class="mute">Receiving rides from other phones comes in the next stage.</p>';
const t=S.trip,mine=t&&t.driver&&t.driver.id===me.id;
if(!me.online)return '<h2 style="margin:0">You are offline</h2>'+btn("online","Go online","ok big")+msg();
if(t&&t.status==="searching"&&t.cat===me.vehicle)return '<h2 style="margin:0">New ride request</h2>'+parties(t)+info(t)+'<div class="row">'+btn("accept","Accept","ok big")+btn("online","Decline and go offline","ghost")+'</div>'+msg();
if(mine&&(open()||(t.status==="completed"&&!t.paid))){let h='<h2 style="margin:0">'+NAME[t.status]+'</h2>'+parties(t)+info(t)+msg();
if(open())h+=going(t)+voiceBar()+stepList(t.status==="started"||t.status==="arrived"||!t.approachRoute?t.route:t.approachRoute);
if(t.status==="accepted")h+=btn("drive","Drive to pick-up","big");if(t.status==="to_pickup")h+=near()?btn("arrive","I have arrived","sun big"):'<div class="bar"></div>';
if(t.status==="arrived")h+=field("code","Customer\'s start code",'inputmode="numeric" maxlength="4"')+btn("start","Start trip","sun big");
if(t.status==="started")h+=near()?btn("finish","Complete trip","ok big"):'<div class="bar"></div>';
if(t.status==="completed")h+=btn("cash","I received "+K(t.fare)+" cash","ok big");if(open()&&t.status!=="started")h+=btn("cancel","Cancel ride","ghost");return h}
return '<h2 style="margin:0">You are online</h2><p class="mute">Waiting for a '+cat(me.vehicle)[1]+' request.</p>'+btn("online","Go offline","ghost")+msg()}
const stats=a=>'<div class="stats">'+a.map(s=>'<div>'+s[0]+'<b>'+s[1]+'</b></div>').join("")+'</div>';
function history(){const l=S.trips.filter(t=>me.role==="driver"?t.driver&&t.driver.id===me.id:t.owner===me.id),done=l.filter(t=>t.status==="completed"),sum=k=>done.reduce((a,t)=>a+t[k],0);
return (me.role==="driver"?'<h3>Earnings (practice)</h3>'+stats([["Fares",K(sum("fare"))],["Commission",K(sum("com"))],["You keep",K(sum("fare")-sum("com"))],["Trips",done.length]]):'<h3>My trips</h3>')+(l.map(t=>'<div class="item"><b>'+NAME[t.status]+'</b>'+info(t)+(me.role==="customer"?btn("again","Book again","",'data-v="'+t.ref+'"'):'')+'</div>').join("")||'<p class="mute">Finished trips will appear here.</p>')}
const everyTrip=()=>(open()?[S.trip]:[]).concat(S.trips);
function admin(){const n=x=>people.filter(p=>p.status===x).length,l=everyTrip(),done=l.filter(t=>t.status==="completed"),sum=k=>done.reduce((a,t)=>a+t[k],0);
if(LIVE)return '<h3>Overview</h3>'+stats([["Approved drivers",n("approved")],["Waiting",n("pending")]])+'<p class="mute">Live rides and vehicle positions are not connected yet.</p>'+btn("check","Refresh","ghost")+msg();
const bars=CATS.map(c=>[c,done.filter(t=>t.cat===c[0]).length]),max=Math.max(1,...bars.map(b=>b[1]));
return '<h3>Overview (practice)</h3>'+stats([["Vehicles on map",FLEET.length+(open()&&S.trip.driver&&S.trip.driver.id[0]!=="v"?1:0)],["Active rides",open()?1:0],["Waiting drivers",n("pending")],["Completed",done.length],["Fares",K(sum("fare"))],["Commission",K(sum("com"))]])+'<h3>Completed rides by vehicle</h3>'+bars.map(b=>'<div class="barrow"><span>'+b[0][1]+'</span><i><u style="width:'+(b[1]/max*100)+'%;background:'+COLOR[b[0][0]]+'"></u></i><b>'+b[1]+'</b></div>').join("")+'<h3>Vehicles and locations</h3>'+FLEET.map(vrow).join("")+msg()}
function peopleList(){const q=query.toLowerCase();return people.filter(p=>(filter==="all"||p.status===filter)&&(p.name+" "+p.plate).toLowerCase().includes(q)).sort((a,b)=>(b.status==="pending")-(a.status==="pending")).map(p=>{const act=(v,l,c)=>btn("status",l,c,'data-v="'+v+'" data-id="'+esc(p.id)+'"');return '<div class="item"><div class="who">'+cat(p.vehicle)[3]+'<div><b>'+esc(p.name)+'</b><br><span class="tag '+esc(p.status)+'">'+esc(p.status)+'</span></div></div><p class="mute">'+esc(cat(p.vehicle)[1])+' · '+esc(p.plate)+'<br>Licence: '+esc(p.licence||"—")+'<br>'+esc(p.phone||"")+'</p><div class="row">'+(p.status==="approved"?act("suspended","Suspend","ghost"):act("approved","Approve","ok")+(p.status==="pending"?act("rejected","Reject","ghost"):''))+'</div></div>'}).join("")||'<p class="mute">No drivers match.</p>'}
const driversTab=()=>'<h3>Drivers</h3><input id="find" aria-label="Search drivers" placeholder="Search name or number plate" value="'+esc(query)+'"><div class="chips">'+["all","pending","approved","suspended","rejected"].map(f=>btn("filter",f,filter===f?"":"ghost",'data-v="'+f+'"')).join("")+'</div>'+msg()+btn("check","Refresh","ghost")+'<div id="plist" class="stack">'+peopleList()+'</div>';
const tripsTab=()=>'<h3>Trips</h3>'+(LIVE?'<p class="mute">Live trips are not connected yet.</p>':everyTrip().map(t=>'<div class="item"><b>'+NAME[t.status]+'</b>'+(t.driver?'<p class="mute">'+esc(t.driver.name)+' · '+esc(t.driver.plate)+'</p>':'')+info(t)+'</div>').join("")||'<p class="mute">Rides made in the ride app on this same website appear here.</p>');
function fares(){return '<h3>Practice fares</h3>'+CATS.map(c=>'<div class="item"><b>'+c[1]+'</b><div class="row">'+["Base","Per km","Per min","Minimum"].map((l,k)=>'<label>'+l+'<input type="number" min="0" step="0.5" id="f_'+c[0]+k+'" data-f="'+c[0]+'" data-k="'+k+'" value="'+S.fares[c[0]][k]+'"></label>').join("")+'</div></div>').join("")+field("com","Commission %",'type="number" min="0" max="100" value="'+S.commission+'"')}
const voiceSettings=()=>{const l=talk?talk.getVoices().filter(v=>v.lang.startsWith("en")):[];return '<h3>Direction voice</h3><label for="vname">Voice<select id="vname"><option value="">Phone default</option>'+l.map(v=>'<option value="'+esc(v.name)+'"'+(v.name===voice.name?" selected":"")+'>'+esc(v.name)+'</option>').join("")+'</select></label><label for="vrate">Speed<select id="vrate">'+[[.8,"Slow"],[1,"Normal"],[1.2,"Fast"]].map(x=>'<option value="'+x[0]+'"'+(voice.rate===x[0]?" selected":"")+'>'+x[1]+'</option>').join("")+'</select></label><div class="row">'+btn("mute",voice.on?"Voice on":"Voice off",voice.on?"ok":"ghost")+btn("testvoice","Test voice","ghost")+'</div>'};
// ---------- settings: install, remove from this phone, delete account ----------
addEventListener("beforeinstallprompt",e=>{e.preventDefault();installer=e});
if(!window.LX_SAMPLE&&!DRAWN&&"serviceWorker" in navigator)navigator.serviceWorker.register("sw.js").catch(()=>{});
const ASK={install:["Install the app","Link-Xpress will be added to your home screen.","Install now"],
remove:["Remove the app from this phone","You will be signed out, and your colour, voice and trip history saved on this phone will be erased. Your account is NOT deleted.","Remove from this phone"],
erase:["Delete my account","Your account will be deleted for ever. You cannot get it back. Drivers must apply and be approved again.","Delete my account for ever"]};
const practiceAdmin=()=>ADMIN&&!LIVE;
function settings(){let h='<h3>Settings</h3>';if(!ask)return h+msg()+btn("ask","Install the app","",'data-v="install"')+btn("ask","Remove the app from this phone","ghost",'data-v="remove"')+(ADMIN?'<p class="mute">Administrator accounts cannot be deleted inside the app.</p>':btn("ask","Delete my account","danger",'data-v="erase"'));
const q=ASK[ask];return h+'<form id="confirm" class="warn" novalidate><b>'+(ask==="install"?"":"&#9888; Warning: ")+q[0]+'</b><p>'+q[1]+'</p>'+(ask==="install"?'':'<label class="check"><input type="checkbox" id="sure"'+(ticked?" checked":"")+'> I have read the warning</label>')+(practiceAdmin()?field("word","Practice admin has no password. Type YES",'autocomplete="off"'):field("cpw","Type your password to confirm",'type="password" autocomplete="current-password"'))+msg()+'<button class="big'+(ask==="erase"?" danger":"")+'">'+q[2]+'</button>'+btn("ask","Cancel","ghost",'data-v=""')+'</form>'}
function confirmAction(){const what=ask,pw=$("cpw")?$("cpw").value:"",word=$("word")?$("word").value.trim().toUpperCase():"",sure=!$("sure")||$("sure").checked;ticked=sure;
run(async()=>{if(!sure)throw new Error("Tick the box to show you have read the warning.");if(practiceAdmin()){if(word!=="YES")throw new Error("Type YES to confirm.")}else await confirmPassword(pw);
if(what!=="install"&&open()&&(S.trip.owner===me.id||S.trip.driver&&S.trip.driver.id===me.id))throw new Error("Finish or cancel your current ride first.");
if(what==="install"){ask=null;if(installer){const i=installer;installer=null;await i.prompt();const c=await i.userChoice;note=c&&c.outcome==="accepted"?"Installing. Look for Link-Xpress on your home screen.":"Installation was cancelled."}
else note=window.LX_SAMPLE||DRAWN?"This sample cannot be installed. Open your own website link (Netlify) and install it from there.":"On Android: open this page in Chrome, tap the three dots, then Install app or Add to Home screen. On iPhone: open in Safari, tap Share, then Add to Home Screen. If it is already installed, look on your home screen."}
else if(what==="remove"){const id=me.id;if(S.trip&&!open())S.trip=null;S.trips=S.trips.filter(t=>t.owner!==id);if(!ADMIN)save();if(LIVE)ok(await sb.auth.signOut());await enter(null);
try{["lxm_theme","lxm_voice","lxm_loops2","lxm_me_"+(ADMIN?"admin":"ride")].forEach(k=>localStorage.removeItem(k))}catch(e){}theme="blue";paint();
try{if(navigator.serviceWorker)for(const r of await navigator.serviceWorker.getRegistrations())await r.unregister();if(window.caches)for(const k of await caches.keys())await caches.delete(k)}catch(e){}
ask=null;mode="in";note="Your data on this phone is erased. Last step: press and hold the Link-Xpress icon, then tap Uninstall or Remove. The app cannot remove its own icon."}
else if(what==="erase"){if(ADMIN)throw new Error("Administrator accounts cannot be deleted here.");const id=me.id;if(LIVE){ok(await sb.rpc("delete_my_account"));await sb.auth.signOut({scope:"local"})}else put("lxm_users",demo().filter(x=>x.id!==id));
if(S.trip&&S.trip.owner===id)S.trip=null;S.trips=S.trips.filter(t=>t.owner!==id);save();ask=null;await enter(null);mode="up";note="Your account has been deleted."}})}
const account=()=>(ADMIN?"":voiceSettings())+'<h3>'+esc(me.name)+'</h3><p class="mute">'+esc(me.email)+' · '+esc(me.role)+'</p><h3>Colour</h3><div class="row themes">'+[["blue","Blue"],["red","Red"],["dark","Dark"],["eye","Eye protector"]].map(t=>btn("theme",t[1],"",'data-v="'+t[0]+'" aria-pressed="'+(theme===t[0])+'"')).join("")+'</div>'+settings()+btn("out","Sign out","big")+'<p class="mute"><a href="privacy.html">Privacy policy</a></p>';
let last="";
const bar=()=>'<div class="grabbar">'+btn("size","","grab",'aria-label="Drag the panel up, down or aside"')+'<div class="panelctl">'+btn("panel","&#9650; Up","",'data-v="full"')+btn("panel","&#9660; Down","",'data-v="min"')+btn("panel","&#9664; Aside","",'data-v="side"')+'</div></div>';
const back=document.createElement("button");back.type="button";back.id="showpanel";back.dataset.a="panel";back.dataset.v="";back.textContent="Show panel \u25B6";document.body.appendChild(back);
document.addEventListener("pointerdown",e=>{dragged=false;if(e.target.closest(".grab"))drag={x:e.clientX,y:e.clientY}});
document.addEventListener("pointercancel",()=>{if(drag){drag=null;render()}});
document.addEventListener("pointerup",e=>{if(!drag)return;const dx=e.clientX-drag.x,dy=e.clientY-drag.y;drag=null;if(Math.max(Math.abs(dx),Math.abs(dy))<30)return;dragged=true;const now=$("panel").className;
if(Math.abs(dx)>Math.abs(dy))pos="side";else if(dy<0)pos=now==="min"?"":"full";else pos=now==="full"&&tab==="home"?"":"min";render()});
function render(){if(drag&&me)return;const g=$("gate");g.hidden=!!me&&!recovering&&!reset;if(!me||recovering||reset){const was=(g.querySelector("form")||{}).id,typed=[...g.querySelectorAll("input")].map(i=>[i.id,i.value]);g.innerHTML=gate();document.body.className="";if(was===(g.querySelector("form")||{}).id)typed.forEach(k=>{if($(k[0]))$(k[0]).value=k[1]});$("panel").innerHTML=$("nav").innerHTML="";draw();return}
g.innerHTML="";prices();const r=me.role,tabs=r==="admin"?[["home","Live map","map"],["drivers","Drivers","drivers"],["trips","Trips","trips"],["fares","Fares","fares"],["account","Account","account"]]:[["home",r==="driver"?"Drive":"Ride",r==="driver"?"drive":"ride"],["history",r==="driver"?"Earnings":"My trips",r==="driver"?"earn":"trips"],["account","Account","account"]];
const view=tab==="drivers"?driversTab:tab==="trips"?tripsTab:tab==="account"?account:tab==="history"?history:tab==="fares"?fares:r==="admin"?admin:r==="driver"?drive:ride,key=r+tab+follow,p=$("panel");
const typed=[...p.querySelectorAll("#q,#ask,#code,#cpw,#word")].map(i=>[i.id,i.value]),y=p.scrollTop,x=(p.querySelector(".cats")||{}).scrollLeft||0;
const size=()=>pos==="min"?"min":pos==="side"?"side":pos==="full"||tab!=="home"&&!follow?"full":ADMIN&&!follow?"low":"";if(follow&&(tab!=="home"||!marks[follow]))follow=null;
p.innerHTML=bar()+(follow?detail():view());p.className=size();document.body.className=pos==="side"?"fullmap":"";
if(key===last){p.scrollTop=y;if(p.querySelector(".cats"))p.querySelector(".cats").scrollLeft=x;typed.forEach(k=>{if($(k[0]))$(k[0]).value=k[1]})}else p.scrollTop=0;last=key;
$("top").innerHTML='<div class="pill">Link-<span>Xpress</span>'+(ADMIN?" Admin":"")+'</div><div class="mapbtns">'+(ADMIN?"":btn("nearme",NAVI.gps+"<span>Near me</span>","pill"))+TOWNS.map((t,i)=>btn("town",NAVI.map+"<span>"+t.name+"</span>","pill",'data-v="'+i+'"')).join("")+btn("town",NAVI.ride+"<span>All area</span>","pill",'data-v="all"')+'</div>';
$("nav").innerHTML=tabs.map(t=>'<a href="#" data-tab="'+t[0]+'"'+(tab===t[0]?' aria-current="page"':'')+'>'+NAVI[t[2]]+'<span>'+t[1]+'</span></a>').join("");draw();save()}
document.addEventListener("click",e=>{const n=e.target.closest("[data-tab]");if(n){e.preventDefault();tab=n.dataset.tab;note="";pos="";ask=null;return render()}
const b=e.target.closest("[data-a]");if(!b)return;const a=b.dataset.a,v=b.dataset.v,t=S.trip;note="";
if(a==="mode")mode=v;if(a==="joindriver"){mode="up";role="driver"}
if(a==="selfok"&&window.LX_SAMPLE&&!LIVE){const u=demo(),x=u.find(y=>y.id===me.id);x.status="approved";me=x;put("lxm_users",u)}if(a==="role")role=v;
if(a==="quick")return run(async()=>{if(v!=="admin"&&demo().some(u=>u.id===v&&!u.pw))await setPassword(v,"practice123");const q=demo().find(u=>u.id===v);if(!q)throw new Error("That ready account was deleted. Create a new account.");await enter(q);if(me&&me.role==="customer"&&!S.from)locate(true)});
if(a==="forgot"){reset={step:1,email:$("email")?$("email").value.trim().toLowerCase():""};return render()}
if(a==="resetback")return run(async()=>{const done=reset&&reset.verified;reset=null;if(done)await sb.auth.signOut()});
if(a==="resend")return run(()=>sendCode(reset.email));
if(a==="out")return run(async()=>{mode="in";ask=null;pos="";if(LIVE)ok(await sb.auth.signOut());if(S.trip&&!open())S.trip=null;await enter(null)});
if(a==="check")return run(refresh);
if(a==="status")return run(async()=>{if(LIVE)ok(await sb.rpc("set_driver_status",{driver:b.dataset.id,new_status:v}));else{const u=demo();u.find(x=>x.id===b.dataset.id).status=v;put("lxm_users",u)}await refresh()});
if(a==="mute"){voice.on=!voice.on;put("lxm_voice",voice);if(!voice.on&&talk)talk.cancel();else speak("Voice directions are on.")}
if(a==="repeat")return speak(said,true);if(a==="testvoice")return speak("In two hundred metres, turn left.",true);
if(a==="preview")return speak(S.route.km.toFixed(1)+" kilometres. "+S.route.steps.slice(0,6).map(x=>x.text).join(". ")+".",true);
if(a==="follow")return startFollow(v);if(a==="unfollow"){follow=null;if(map)map.setView(C.center,14,{animate:false}),map.panBy([0,innerHeight*(ADMIN?.17:.24)],{animate:false})}if(a==="town"&&v==="all"){follow=null;tab="home";render();if(map)map.fitBounds(TOWNS.map(t=>t.p),{paddingTopLeft:[50,120],paddingBottomRight:[50,innerHeight*.55],animate:false});return}
if(a==="goto"){const t=TOWNS[+v];return setPoint("to",t.p,t.name+" centre")}
if(a==="town"||a==="nearme"){follow=null;tab="home";if(a==="nearme"&&!window.LX_SAMPLE){render();return locate()}const c=a==="town"?TOWNS[+v].p:here();render();if(map){map.setView(c,14,{animate:false});map.panBy([0,innerHeight*(ADMIN?.17:.24)],{animate:false})}return}if(a==="recentre"){centred=true;return track()}if(a==="assist")return run(()=>assist($("ask").value));if(a==="filter")filter=v;if(a==="size"){if(dragged){dragged=false;return}pos=pos==="min"?"":"min"}if(a==="panel")pos=v;if(a==="ask"){ask=v||null;ticked=false}if(a==="theme"){theme=v;put("lxm_theme",v);paint()}
if(a==="pick"){S.pick=v;pos=""}if(a==="cat")S.cat=v;if(a==="gps")return locate();if(a==="search")return search();
if(a==="order"){const q=quote(S.cat);if(!q)note="Set your pick-up and destination first.";else if(q.km<.1)note="The destination is too close.";else if(!inKaoma(S.from.p)||!inKaoma(S.to.p))note="Pick-up and destination must be within the Kaoma, Luampa and Nkeyema area.";else S.trip=Object.assign({ref:"LX-"+Math.random().toString(36).slice(2,8).toUpperCase(),owner:me.id,customer:{name:me.name,phone:me.phone||""},from:S.from,to:S.to,route:S.route,cat:S.cat,status:"searching",wait:0,code:String(1000+Math.floor(Math.random()*9000))},q)}
if(a==="online"){const u=demo(),x=u.find(y=>y.id===me.id);x.online=!x.online;me=x;put("lxm_users",u)}
if(a==="accept"){accept({id:me.id,name:me.name,plate:me.plate,phone:me.phone||""});S.auto=false}
if(a==="drive")go("to_pickup");if(a==="arrive")go("arrived");if(a==="finish")go("completed");
if(a==="start"){if($("code").value===t.code)go("started");else note="Wrong code. Ask the customer."}
if(a==="cash")t.paid=true;if(a==="cancel")go("cancelled");if(a==="new"){tip="";S.trip=null;S.to=S.route=null;S.pick="to"}
if(a==="rate"){t.rating=+v;const h=S.trips.find(x=>x.ref===t.ref);if(h)h.rating=t.rating}
if(a==="cash"){const h=S.trips.find(x=>x.ref===t.ref);if(h)h.paid=true}
if(a==="again"){const h=S.trips.find(x=>x.ref===v);if(open())note="Finish your current ride first.";else{S.trip=null;S.from=h.from;S.to=h.to;S.route=h.route;S.cat=h.cat}tab="home"}
render()});
document.addEventListener("change",e=>{const i=e.target;if(i.id==="vname"){voice.name=i.value;put("lxm_voice",voice)}if(i.id==="vrate"){voice.rate=+i.value;put("lxm_voice",voice)}if(i.id==="sure")ticked=i.checked;if(i.id==="auto"){S.auto=i.checked;save()}if(i.id==="com"){S.commission=Math.min(100,Math.max(0,+i.value||0));save()}if(i.dataset.f){S.fares[i.dataset.f][+i.dataset.k]=Math.max(0,+i.value||0);save()}});
document.addEventListener("input",e=>{if(e.target.id==="find"){query=e.target.value;$("plist").innerHTML=peopleList()}});
// the other app changed something (same website, same phone)
addEventListener("storage",e=>{if(!["lxm_state","lxm_users","lxm_prices"].includes(e.key)||busy)return;if(ADMIN&&e.key==="lxm_state"){const before=S.trip&&S.trip.status,count=S.trips.length;S=load("lxm_state",S);prices();if(before===(S.trip&&S.trip.status)&&count===S.trips.length)return vehicles()}
const f=document.activeElement;if(f&&/INPUT|SELECT/.test(f.tagName))return;(LIVE?Promise.resolve():refresh()).then(render)});
document.addEventListener("keydown",e=>{if(e.key==="Enter"&&e.target.id==="q")search();if(e.key==="Enter"&&e.target.id==="ask")run(()=>assist(e.target.value))});
document.addEventListener("submit",e=>{e.preventDefault();const val=k=>$(k)?$(k).value.trim():"",bad=m=>{note=m;render()};
if(e.target.id==="sendcode"){const m=val("email").toLowerCase();reset.email=m;return run(()=>sendCode(m))}
if(e.target.id==="setpw")return run(()=>newPassword(val("otp"),$("pw").value,$("pw2").value));
if(e.target.id==="confirm")return confirmAction();
if(e.target.id==="newpw"){const pw=$("pw").value;if(pw.length<8)return bad("Use at least 8 characters.");return run(async()=>{ok(await sb.auth.updateUser({password:pw}));recovering=false;await enter(await profile())})}
const up=mode==="up",email=val("email").toLowerCase(),pw=$("pw")?$("pw").value:"",p={name:val("name"),phone:val("phone"),email,role};
if(up&&(!p.name||p.phone.replace(/\D/g,"").length<9))return bad("Enter your full name and phone number.");
if(!/^\S+@\S+(\.\S+)?$/.test(email))return bad("Enter your email address.");if(pw.length<(up?8:1))return bad(up?"Use a password of at least 8 characters.":"Enter your password.");
if(up&&role==="driver"){p.vehicle=val("vehicle");p.plate=val("plate").toUpperCase();p.licence=val("licence");if(!p.plate||!p.licence)return bad("Enter your number plate and licence number.")}
run(async()=>{if(LIVE){if(up){const d=ok(await sb.auth.signUp({email,password:pw,options:{data:p}}));if(!d.session){mode="in";note="Check your email to confirm, then sign in.";return}}else ok(await sb.auth.signInWithPassword({email,password:pw}));await enter(await profile())}
else{const u=demo();let x=u.find(y=>y.email===email);if(up){if(x)throw new Error("That email already has an account.");x=Object.assign({id:"u"+Date.now(),status:role==="driver"?"pending":"approved"},p);u.push(x);put("lxm_users",u);await setPassword(x.id,pw)}else{if(!x)throw new Error("No account with that email. Create one first.");
if(!x.pw){if(pw.length<8)throw new Error("This practice account has no password yet. Type a new one with 8 or more characters.");await setPassword(x.id,pw)}else if(x.pw!==await hash(x.id,pw))throw new Error("Wrong password.")}await enter(demo().find(y=>y.id===x.id))}
if(me&&me.role==="customer")locate(true)})});
render();
if(window.L)loadLoops();
run(async()=>{if(LIVE){if(!window.supabase)throw new Error("Could not connect. Check your internet and reload.");sb=window.supabase.createClient(C.supabaseUrl,C.supabaseKey,{auth:{storageKey:"lx-"+(ADMIN?"admin":"ride")}});sb.auth.onAuthStateChange(ev=>{if(ev==="PASSWORD_RECOVERY"&&!reset){recovering=true;render()}});await enter(await profile())}
else{const id=load(("lxm_me_"+(ADMIN?"admin":"ride")),null),u=demo().find(x=>x.id===id);if(u)await enter(u)}});
})();
