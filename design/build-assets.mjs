import { writeFileSync, mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';
const root = fileURLToPath(new URL('../', import.meta.url));
const out = join(root, 'assets');
mkdirSync(out, { recursive: true });
const C = { bg:'#0B0F14', panel:'#141B23', edge:'#303945', white:'#F6F7F9', soft:'#C0CAD5', orange:'#FFAB5C', copper:'#A75D34', dark:'#211B18' };
const sans = 'Inter, Segoe UI, Arial, sans-serif';
const mono = 'Cascadia Mono, Consolas, monospace';
const esc = s => s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const t = (x,y,s,size=20,fill=C.white,weight=500,opts={}) =>
  '<text x="'+x+'" y="'+y+'" fill="'+fill+'" font-size="'+size+'" font-weight="'+weight+'" font-family="'+(opts.mono?mono:sans)+'"'+(opts.extra?' '+opts.extra:'')+'>'+esc(s)+'</text>';
const route = (d,i=0) => '<path d="'+d+'" fill="none" stroke="#76513B" stroke-width="1.6"/><path d="'+d+'" fill="none" stroke="'+C.orange+'" stroke-width="3" stroke-linecap="round" stroke-dasharray="10 138" class="signal" style="animation-delay:'+i+'ms"/>';
const card = (x,y,w,label,sub) => '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="55" rx="8" fill="'+C.panel+'" stroke="#4A5159"/><rect x="'+(x+11)+'" y="'+(y+11)+'" width="4" height="33" rx="2" fill="'+C.orange+'"/>'+t(x+25,y+23,label,15,C.white,650)+t(x+25,y+42,sub,12,C.soft,400,{mono:true});
const common = (title,h) => '<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="'+h+'" viewBox="0 0 1200 '+h+'" role="img" aria-labelledby="title desc"><title id="title">'+esc(title)+'</title><desc id="desc">Decorative conceptual system illustration with a short opening animation. All profile and project information is also available in the README text.</desc><defs>'+
'<linearGradient id="surface" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#1B232D"/><stop offset=".48" stop-color="#10151C"/><stop offset="1" stop-color="#0B0F14"/></linearGradient>'+
'<radialGradient id="ambient"><stop stop-color="#A7572A" stop-opacity=".22"/><stop offset="1" stop-color="#A7572A" stop-opacity="0"/></radialGradient>'+
'<linearGradient id="metal" x1="0" y1="0" x2=".8" y2="1"><stop stop-color="#3D4652"/><stop offset="1" stop-color="#222A34"/></linearGradient>'+
'<linearGradient id="edge" x1="0" y1="0" x2="1" y2="0"><stop stop-color="#292C33"/><stop offset=".5" stop-color="#FFAB5C"/><stop offset="1" stop-color="#292C33"/></linearGradient>'+
'<linearGradient id="shine"><stop stop-color="#FFAB5C" stop-opacity="0"/><stop offset=".42" stop-color="#FFAB5C" stop-opacity=".8"/><stop offset=".53" stop-color="#FFF0D8"/><stop offset=".68" stop-color="#FFAB5C" stop-opacity=".85"/><stop offset="1" stop-color="#FFAB5C" stop-opacity="0"/></linearGradient>'+
'<pattern id="grid" width="24" height="24" patternUnits="userSpaceOnUse"><path d="M24 0H0V24" fill="none" stroke="#99A8B8" stroke-opacity=".075"/></pattern>'+
'<clipPath id="bounds"><rect x="1" y="1" width="1198" height="'+(h-2)+'" rx="18"/></clipPath>'+
'<style>.signal{opacity:0;animation:signal 3900ms linear 1 both}.edge-light{animation:edge-light 4300ms ease-in-out 1 both}.name-shine{opacity:0;animation:name-shine 4600ms cubic-bezier(.24,.03,.35,1) 1 both}.entry-name{animation:entry-name 700ms ease-out 1 both}.scan{opacity:0;animation:scan 4500ms ease-out 1 both}.orbit{animation:orbit 4500ms ease-out 1 both}@keyframes signal{0%,100%{opacity:0;stroke-dashoffset:0}15%{opacity:1}85%{opacity:1;stroke-dashoffset:-444}}@keyframes edge-light{0%,100%{opacity:.7}30%,65%{opacity:1}}@keyframes name-shine{0%,10%{opacity:0;transform:translateX(0)}20%{opacity:1}74%{opacity:1;transform:translateX(950px)}90%,100%{opacity:0;transform:translateX(950px)}}@keyframes entry-name{from{transform:translateY(5px)}to{transform:translateY(0)}}@keyframes scan{0%{transform:translateY(-60px);opacity:0}17%{opacity:.22}85%{transform:translateY(450px);opacity:.22}100%{opacity:0;transform:translateY(450px)}}@keyframes orbit{from{stroke-dashoffset:56}to{stroke-dashoffset:0}}@media(prefers-reduced-motion:reduce){.signal,.edge-light,.name-shine,.entry-name,.scan,.orbit{animation:none!important}.signal,.name-shine,.scan{opacity:0!important}}</style></defs>'+
'<rect x="1" y="1" width="1198" height="'+(h-2)+'" rx="18" fill="url(#surface)" stroke="'+C.edge+'"/><g clip-path="url(#bounds)"><rect x="754" y="1" width="445" height="'+(h-2)+'" fill="url(#grid)"/><ellipse cx="1010" cy="'+Math.round(h*.58)+'" rx="306" ry="'+Math.round(h*.8)+'" fill="url(#ambient)"/>'+
'<path d="M0 42H23L44 21H151M1200 25H1167L1149 43H1107M0 '+(h-28)+'H16L30 '+(h-42)+'H95M1200 '+(h-37)+'H1178L1154 '+(h-13)+'H1082" fill="none" stroke="#B36C3F" stroke-opacity=".6"/>'+
'<path d="M755 1V'+h+'M762 34H790" stroke="#36404B"/><rect x="756" y="-36" width="443" height="20" fill="url(#shine)" opacity="0" class="scan"/></g>';
function chip(cx,cy,scale=1) {
 return '<g transform="translate('+cx+' '+cy+') scale('+scale+')"><ellipse rx="100" ry="40" cy="47" fill="#080B0F" opacity=".48"/><path d="M-90 36L0 76L90 36L0 -3Z" fill="#171E26" stroke="#554334"/><path d="M-70 31L0 62L70 31L0 0Z" fill="#2C2827" stroke="#D2854B"/>'+
 [-14,-36,-58].map((y,i)=>'<g transform="translate(0 '+y+')"><path d="M-66 1L0 30L66 1V17L0 46L-66 17Z" fill="#222830" stroke="#454C55"/><path d="M-66 1L0 -28L66 1L0 30Z" fill="url(#metal)" stroke="#56606B"/><path d="M-66 17L0 46L66 17" fill="none" stroke="url(#edge)" stroke-width="2.6" class="edge-light"/><circle cx="45" cy="19" r="2.6" fill="#FFAB5C" class="edge-light"/><circle cx="53" cy="15" r="2.6" fill="#FFAB5C" class="edge-light"/></g>').join('')+
 '<path d="M-28 -59L0 -71L28 -59L0 -47Z" fill="#151B24" stroke="#C37E47"/><path d="M-10 -59L0 -64L10 -59L0 -54Z" fill="#FFAB5C"/></g>';
}
const heroName = t(48,136,'DO VIET HOANG',77,C.white,750,{extra:'letter-spacing="-1.8" textLength="650" lengthAdjust="spacingAndGlyphs"'});
let hero = common('Do Viet Hoang — Software Engineer, Co-founder at LIVENTO',400)+
 '<defs><clipPath id="name-mask">'+heroName+'</clipPath></defs>'+
 '<rect x="48" y="41" width="5" height="20" rx="2" fill="'+C.orange+'"/>'+t(66,56,'ENGINEERING PORTFOLIO',17,C.orange,650,{mono:true,extra:'letter-spacing="1.7"'})+
 '<g class="entry-name">'+heroName+'<g clip-path="url(#name-mask)"><rect x="-235" y="59" width="210" height="98" fill="url(#shine)" class="name-shine"/></g></g>'+
 t(50,187,'Software Engineer',39,C.white,650)+t(51,230,'Co-founder at LIVENTO',29,C.orange,650)+
 '<path d="M50 253H705" stroke="#46515E"/>'+
 t(51,291,'Backend Engineering  /  Distributed Systems',24,C.soft,500)+
 t(51,324,'Infrastructure Engineering',24,C.soft,500)+
 '<path d="M50 349H70L80 359H326" fill="none" stroke="#A86A40"/>'+
 t(50,377,'DESIGN  /  BUILD  /  VERIFY',15,C.soft,500,{mono:true,extra:'letter-spacing="1.1"'})+
 t(788,42,'SYSTEMS ENGINEERING',13,C.orange,650,{mono:true,extra:'letter-spacing="1.3"'})+
 '<circle cx="982" cy="201" r="124" fill="none" stroke="#514338"/><circle cx="982" cy="201" r="97" fill="none" stroke="#525B67" stroke-dasharray="3 7" class="orbit"/>'+
 route('M982 118V88',100)+route('M914 197H849V189',300)+route('M1050 197H1107V189',0)+route('M982 271V321',500)+
 card(908,58,150,'SERVICES','Go / .NET')+card(780,164,136,'API','REST / gRPC')+card(1050,164,134,'DATA','SQL / streams')+card(894,315,175,'DELIVERY','Docker / CI')+
 chip(982,210,.92)+
 '</svg>';
function project(kind){
 const liv=kind==='livento', title=liv?'LIVENTO':'LONGEVITY DIET', name=liv?'AI live commerce platform':'Distributed .NET application';
 let s=common(liv?'LIVENTO — software architecture and engineering':'Longevity Diet Companion — distributed application',310);
 s+='<rect x="48" y="30" width="5" height="19" rx="2" fill="'+C.orange+'"/>'+t(66,45,liv?'01 / PRODUCT ENGINEERING':'02 / UNIVERSITY PROJECT',15,C.orange,600,{mono:true,extra:'letter-spacing="1.2"'});
 s+=t(46,112,title,liv?66:56,C.white,750,{extra:'letter-spacing="-1.2"'});
 if(!liv)s+=t(48,148,'COMPANION',30,C.white,650,{extra:'letter-spacing="1.3"'});
 s+=t(49,liv?158:188,name,28,C.soft,500);
 s+=t(49,liv?203:224,liv?'Co-founder · Architecture & Engineering':'Full-stack Developer · Identity & Data',23,C.orange,650);
 s+='<path d="M49 '+(liv?224:242)+'H708" stroke="#46515E"/>';
 s+=t(49,liv?254:272,liv?'Go · Python runtime · PostgreSQL':'C# · ASP.NET Core · SQL Server',21,C.white,500);
 s+=t(49,liv?284:296,liv?'Retry-safe orchestration · Release integration':'JWT security · EF Core history · Docker Compose',18,C.soft,500);
 s+=t(787,34,liv?'SESSION ORCHESTRATION':'SERVICE INTEGRATION',12,C.orange,600,{mono:true,extra:'letter-spacing="1.1"'});
 s+=route('M982 96V124',100)+route('M928 158H859V153',300)+route('M1036 158H1113V153',0)+route('M982 211V249',500)+card(905,43,154,liv?'STUDIO':'ONBOARDING','React / TS')+card(772,128,147,liv?'AI RUNTIME':'IDENTITY',liv?'Python':'JWT / sessions')+card(1046,128,144,liv?'REPORTING':'CATALOG',liv?'PostgreSQL':'EF Core / SQL')+card(898,241,168,liv?'RELEASE PIPELINE':'LOCAL DEPLOYMENT',liv?'CI / Terraform':'Docker Compose')+chip(982,163,.7);
 return s+'</svg>';
}
for(const [name,svg] of [['engineering-hero.svg',hero],['engineering-livento.svg',project('livento')],['engineering-longevity.svg',project('diet')]]) {
 writeFileSync(join(out,name),svg+'\n','utf8');
 const staticSvg=svg.replace(/<style>[\s\S]*?<\/style>/,'<style>.signal,.name-shine,.scan{opacity:0!important}.edge-light{opacity:.7}</style>');
 writeFileSync(join(out,name.replace('.svg','-still.svg')),staticSvg+'\n','utf8');
}
console.log('Built three self-contained SVGs.');
