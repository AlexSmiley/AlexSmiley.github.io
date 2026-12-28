const featured=[
["VoiceBridge Desktop","voicebridge-ai","Dub English videos into Macedonian on your computer. Edit the translation, adjust each speaker’s timing, and export a dubbed MP4, a WAV track, and SRT subtitles."],
["Neural Networks 3D","neural-networks-3d","Explore seven neural networks in 3D. Step through backpropagation, follow training across a loss landscape, and test a model with a hand-drawn digit. Requires WebGL.","https://neural-networks-3d-new.vercel.app/"],
["VisionShift AI","visionshift-ai","WebGL live camera filters, video recording, manual WebRTC signaling and optional PyTorch neural style worker with authenticated access. Prototype; trained weights and device validation required.","https://visionshift-ai.vercel.app/"],
["VoiceShift AI","voiceshift-ai","Browser and Android microphone DSP prototype with eight pitch/echo presets, AudioWorklet, waveform and browser recording. Neural voice conversion is not implemented.","https://voiceshift-ai.vercel.app/"],
["Audio Recognition","Audio-recognition","Deep-learning musical instrument classifier using Python and audio signal analysis. Identifies piano, trumpet, xylophone, drums and violin.","https://audio-recognition-acme-fdd1.vercel.app/"],
["React Native Gaussian Splat Viewer","react-native-gaussian-splat-viewer","React Native/Expo Android and iOS viewer with offline WebGL, Gaussian PLY, binary SPLAT and standard point-cloud PLY imports. Browser demo supports local files without upload.","https://react-native-gaussian-splat-viewer.vercel.app/"],
["Suburbia","Suburbia","Australian suburb and postcode lookup application with Java Spring Boot, Node.js and React implementations.","https://suburbia-eta.vercel.app/"],
["Chase The Game","ChaseTheGame","Multiplayer 3D chase game originally built with Java/JOGL and extended with a WebGL browser edition.","https://chasethegame-webgl.vercel.app/"],
["Stadium","stadium","3D football stadium visualization originally built with C/OpenGL and modernized for the browser using WebGL.","https://stadium-webgl.vercel.app/"],
["DISOMAT Tersus","disomat-tersus","Industrial weighing application using C#/.NET, Windows Forms and TCP/IP hardware integration."],
["RoboL Compiler","compiler","Educational compiler for a Macedonian-keyword programming language, with a robot-world simulator and Node.js frontend.","https://compiler-iota-mauve.vercel.app/"]];
const demos=[
["Highcharts","highcharts","Data visualization examples combining JavaFX chart samples with a modern web dashboard.","https://highcharts-rust.vercel.app/"],
["Bus Station Management","bus_station","Bus station management system for routes, schedules and ticketing, modernized from a Java desktop application.","https://bus-station-seven.vercel.app/"],
["Web Scrapers","scrapers","Python scraping tools for property, automotive and classified listings, with a React dashboard.","https://scrapers-phi.vercel.app/"],
["Unicode AVL Trie","unicode-avl-trie","Unicode dictionary implementation in C combining trie traversal with AVL-balanced character branches.","https://unicode-avl-trie-web.vercel.app/"],
["Keras Gaussian Splatting","keras-gaussian-splatting","Experimental TensorFlow/Keras image and video reconstruction, YouTube ingestion, PLY/SPLAT export and authenticated Vercel proxy. Requires a separately configured worker.","https://keras-gaussian-splatting.vercel.app/"],
["StreetSplat AI","streetsplat-ai","Authorized photos or MP4 to Gaussian PLY using COLMAP and Nerfstudio Splatfacto, with Google Maps location metadata, persistent job status and authenticated GPU worker.","https://streetsplat-ai-acme-fdd1.vercel.app/"],
["YouTube Splat AI","youtube-splat-ai","React/Vite video-to-3D reconstruction studio with FastAPI GPU worker, FFmpeg, COLMAP, Splatfacto and experimental Keras rendering; cached processing, progress tracking and PLY export. Requires a separate GPU worker.","https://youtube-splat-ai.vercel.app/"],
["PhotonLogic","photonlogic","Experimental all-optical computing research and React modeling dashboard exploring optical logic, regeneration and nanocavity switching. Hardware and native 3D validation remain outstanding.","https://photonlogic.vercel.app/"]];
const additional=[
["TreeLogic","treelogic","C++23 V0.5 experimental bit-level tries, adaptive radix and Patricia trees, RGB octrees and spatial quadtrees with exact lookup, lossless image reconstruction and local benchmark lab."],
["MacedonianVoice AI","macedonianvoice-ai","V0.3 Macedonian text front-end for normalization, stress, accentual units and phonetic analysis, with eSpeak NG baseline synthesis. Neural training and linguistic validation remain outstanding."],
["Freefall (upstream project)","freefall","Upstream macOS voice and screen agent by walidboulanouar with model-provider support, dry-run mode and safety-gated desktop interaction."],
["DashSplat","dashsplat","Transforms multi-camera driving footage into reconstructed 3D driving environments using Gaussian splatting and generative rendering."],
["DopplerTrack","dopplertrack","Acoustic geolocation research analyzing aircraft propeller Doppler signatures and flight data."],
["SkyTrace","skytrace-doppler-geolocation","Interactive acoustic geolocation research workstation combining Doppler signal processing and ADS-B trajectories."],
["BeamNG.Earth","BeamNG.Earth","Upstream-derived BeamNG.drive terrain-streaming project featuring real elevation, satellite imagery, Earth curvature and distance-based detail. Original project: TecnaGamer/BeamNG.Earth."],
["C Dictionary","c-dictionary","Custom C-language dictionary focused on word storage, lookup and efficient data structures."],
["Produce-Consume","produce-consume","Java messaging demonstration with Apache Camel and JMS producer-consumer patterns."],
["English Words","english-words","English vocabulary dataset for dictionaries, spell checking, autocomplete and NLP."],
["English Dictionary Dataset","english-dictionary-dataset","English vocabulary collection supporting text, JSON and trie-oriented dictionary applications."],
["Wordlist","wordlist","Upstream English Speller Database resource for spell-checking and dictionary processing."]];

const $ = selector => document.querySelector(selector);
const $$ = selector => Array.from(document.querySelectorAll(selector));
// Each row identifies a tile in an artwork sheet by repository, independent
// of the current section and display order. Tiles are numbered from top left.
const artwork = new Map();
function addCovers(sheet,columns,tiles) {
  tiles.forEach((tile,i)=>{
    if(!tile)return; // Keep tile positions when a cover moves to its own file.
    const [repo,category]=tile;
    artwork.set(repo,{
      sheet,category,columns,
      x: (i%columns+.5)/columns,
      y: (Math.floor(i/columns)+.5)/columns
    });
  });
}
artwork.set('voicebridge-ai',{sheet:'voicebridge-ai',category:'AI dubbing',width:1903,height:826});
artwork.set('neural-networks-3d',{sheet:'neural-networks-3d',category:'Machine learning',width:1902,height:827});
artwork.set('ChaseTheGame',{sheet:'chase-maze',category:'3D maze game',width:1918,height:820});
addCovers('featured',3,[
  ['visionshift-ai','Computer vision'],['voiceshift-ai','Voice processing'],['Audio-recognition','Deep learning'],
  ['react-native-gaussian-splat-viewer','3D rendering'],['Suburbia','Location search'],null,
  ['stadium','WebGL'],['disomat-tersus','Industrial software'],['compiler','Compiler design']
]);
addCovers('data-tools',2,[
  ['highcharts','Data visualization'],['bus_station','Transport'],
  ['scrapers','Web scraping'],['unicode-avl-trie','Data structures']
]);
addCovers('imaging',2,[
  ['keras-gaussian-splatting','Gaussian splatting'],['streetsplat-ai','Street mapping'],
  ['youtube-splat-ai','Video to 3D'],['photonlogic','Optical computing']
]);
addCovers('systems',2,[
  ['treelogic','Spatial indexing'],['macedonianvoice-ai','Speech synthesis'],
  ['freefall','Desktop agent'],['dashsplat','3D reconstruction']
]);
addCovers('tracking',2,[
  ['dopplertrack','Acoustic tracking'],['skytrace-doppler-geolocation','Flight tracking'],
  ['BeamNG.Earth','Terrain streaming'],['c-dictionary','C programming']
]);
addCovers('language',2,[
  ['produce-consume','Messaging'],['english-words','Vocabulary'],
  ['english-dictionary-dataset','Language data'],['wordlist','Spell checking']
]);
const projects = [...featured,...demos,...additional];
const withWeb = projects.filter(entry => entry[3]);
$('#allCount').textContent=projects.length;
$('#webCount').textContent=withWeb.length;
$('#featuredCount').textContent=featured.length;
const read = key => {try {return localStorage.getItem('alexsmiley.'+key)} catch {return null}};
function save(key,value){try {localStorage.setItem('alexsmiley.'+key,String(value))}catch {}}

function element(tag,cls,content) {
  const el=document.createElement(tag);
  if(cls) el.className=cls;
  if(content) el.textContent=content;
  return el;
}
function icon(id) {
  const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
  const use=document.createElementNS(svg.namespaceURI,'use');
  use.setAttribute('href','#'+id);
  svg.setAttribute('aria-hidden','true');
  svg.append(use);
  return svg;
}
function link(url,text,cls) {
  const el=element('a',cls,text);
  el.href=url;
  el.target='_blank';
  el.rel='noopener noreferrer';
  return el;
}
function createCard(entry) {
  const [name,repo,description,demo]=entry;
  const art=artwork.get(repo);
  // Visitors can use the public demo without access to the private source.
  const publicSource=repo!=='neural-networks-3d';
  const url=publicSource?'https://github.com/AlexSmiley/'+encodeURIComponent(repo):null;
  const article=element('article','card');
  if(art) {
    const cover=link(demo || url,'','cover');
    const tile=element('span','art');
    const img=element('img');
    img.alt='';
    img.loading=featured.includes(entry)?'eager':'lazy';
    img.decoding='async';
    if(!art.columns) {
      cover.classList.add('single');
      cover.style.setProperty('--art-ratio',art.width+'/'+art.height);
      img.width=art.width;
      img.height=art.height;
    } else {
      img.width=1774;
      img.height=887;
      // A small bleed around each tile keeps adjacent panels out at all sizes.
      img.style.width=art.columns*102+'%';
      img.style.translate=(-100*art.x)+'% '+(-100*art.y)+'%';
    }
    img.src='assets/'+art.sheet+'.webp';
    tile.append(img);
    if(art.sheet==='featured')cover.classList.add('wide');
    cover.setAttribute('aria-label',name+(demo?' demo':' on GitHub'));
    cover.tabIndex=-1;
    cover.append(tile,element('span','type',art.category));
    article.append(cover);
  }
  const body=element('div','card-body');
  const title=element('h3');
  title.append(link(url || demo,name));
  const actions=element('div','actions');
  if(publicSource) {
    const repoLink=link(url,demo?'GitHub':'View on GitHub','repo');
    repoLink.setAttribute('aria-label',name+' on GitHub');
    repoLink.prepend(icon('git'));
    actions.append(repoLink);
  }
  if(demo) {
    const demoLink=link(demo,publicSource?'Vercel demo':'Open Vercel demo','demo');
    demoLink.setAttribute('aria-label',name+' on Vercel');
    demoLink.prepend(icon('vercel'));
    actions.append(demoLink);
  }
  body.append(title,element('p','',description),actions);
  article.append(body);
  return article;
}

const search=$('#query'), groups=$('#groups'),work=$('#projects');
const cards = new Map(projects.map(entry=>[entry,createCard(entry)]));
let scope='all';
function render(){
  const words=search.value.toLowerCase().trim().split(/\s+/).filter(Boolean);
  const searching=words.length>0;
  const filtered=scope!=='all'||searching;
  const pool=scope==='web'?withWeb:scope==='featured'?featured:projects;
  const matches=pool.filter(entry=>{
    const text=[...entry,artwork.get(entry[1])?.category].join(' ').toLowerCase();
    return words.every(word=>text.includes(word));
  });
  search.setAttribute('aria-label',scope==='web'?'Search web demos':scope==='featured'?'Search featured projects':'Search all projects');
  $('#clear').hidden=!search.value;
  $('.searchbox kbd').hidden=!!search.value;
  $('#work-heading span').textContent=searching?'Search results':scope==='web'?'Web demos':'Featured Projects';
  $('#filterbar').hidden=!filtered;
  $('#result').textContent=matches.length+(matches.length===1?' project':' projects')+
    (scope==='all'?'':scope==='web'?' with web demos':' in Featured');
  const content=document.createDocumentFragment();
  function section(items,title,symbol) {
    if(title){
      const h=element('h2','',title);
      h.prepend(icon(symbol));
      content.append(h);
    }
    const grid=element('div','grid');
    if(!searching&&items[0]===featured[0]&&scope!=='web')grid.classList.add('has-lead');
    for(const entry of items) grid.append(cards.get(entry));
    content.append(grid);
  }
  if(!matches.length) {
    content.append(element('p','empty','No matching projects. Try a different name or technology.'));
  } else if(filtered) {
    section(matches);
  } else {
    section(featured);
    section(demos,'More projects with web demos','web');
    section(additional,'Additional GitHub projects','folder');
  }
  groups.replaceChildren(content);
  $('.note').hidden=matches.length===0;
  requestAnimationFrame(alignBar);
}
function changeScope(next) {
  scope=next;
  search.value='';
  render();
}
search.addEventListener('input',render);
$('#clear').onclick=()=>{search.value='';render();search.focus()};
$('.clear-filter').onclick=()=>{changeScope('all');search.focus({preventScroll:true})};
$$('[data-scope]').forEach(a=>a.addEventListener('click',()=>changeScope(a.dataset.scope)));
$('nav a[href="#projects"]').addEventListener('click',()=>changeScope('all'));
function layout(view){
  work.classList.toggle('list',view==='list');
  $$('[data-view]').forEach(button=>button.setAttribute('aria-pressed',button.dataset.view===view));
}
$$('[data-view]').forEach(button=>button.onclick=()=>{
  layout(button.dataset.view);
  save('view',button.dataset.view);
});
layout(read('view')==='list'?'list':'grid');
render();

// Keep navigation in sync with the last visible section.
const bar=$('#bar'), navLinks=$$('nav a');
let selected;
function alignBar() {
  bar.classList.toggle('pinned',window.scrollY>35);
  const atEnd=window.scrollY>0 && window.scrollY+window.innerHeight>=document.documentElement.scrollHeight-3;
  const next=atEnd||work.getBoundingClientRect().top<bar.offsetHeight+55?'#projects':'#overview';
  if(next===selected)return;
  selected=next;
  navLinks.forEach(a=>a.hash===next?a.setAttribute('aria-current','location'):a.removeAttribute('aria-current'));
}
window.addEventListener('scroll',alignBar,{passive:true});
window.addEventListener('resize',alignBar);
alignBar();

const formatter=new Intl.DateTimeFormat('en-GB',{timeZone:'Europe/Skopje',hour:'2-digit',minute:'2-digit',timeZoneName:'short'});
function clock(){
  const parts=formatter.formatToParts(new Date());
  const part=type=>parts.find(p=>p.type===type).value;
  const time=part('hour')+':'+part('minute');
  $('#zone').textContent=part('timeZoneName');
  $('#clock').textContent=time;
  $('#clock').dateTime=time;
  $('#clock').setAttribute('aria-label',time+' '+part('timeZoneName'));
}
clock();
setInterval(clock,10000);

const prefs=$('#preferences'),toggle=$('#settings');
function showSettings(open,restore=false){
  prefs.hidden=!open;
  toggle.setAttribute('aria-expanded',open);
  if(open)$('#closeSettings').focus({preventScroll:true});
  else if(restore)toggle.focus({preventScroll:true});
}
toggle.onclick=()=>showSettings(prefs.hidden);
$('#closeSettings').onclick=()=>showSettings(false,true);
document.addEventListener('click',e=>{
  if(!prefs.hidden&&!prefs.contains(e.target)&&!toggle.contains(e.target)) showSettings(false);
});
document.addEventListener('focusin',e=>{
  if(!prefs.hidden&&!prefs.contains(e.target)&&!toggle.contains(e.target))showSettings(false);
});
document.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&!prefs.hidden){showSettings(false,true);return}
  if(e.key==='Escape'&&e.target===search) {
    e.preventDefault();
    if(search.value){search.value='';render()}else search.blur();
  }
  if(e.key==='/'&&!e.altKey&&!e.ctrlKey&&!e.metaKey&&!e.target.matches('input,textarea,[contenteditable]')){
    e.preventDefault();
    showSettings(false);
    work.scrollIntoView();
    search.focus({preventScroll:true});
    search.select();
  }
});
function palette(color) {
  document.documentElement.dataset.palette=color;
  $$('[data-color]').forEach(el=>el.setAttribute('aria-pressed',el.dataset.color===color));
}
$$('[data-color]').forEach(el=>el.onclick=()=>{
  palette(el.dataset.color);
  save('color',el.dataset.color);
});
const savedColor=read('color');
palette(['mint','violet'].includes(savedColor)?savedColor:'copper');

// Perspective-projected particles above the ridge. Never animate a hidden hero.
const hero=$('.hero'),scene=$('.mountains'),canvas=$('#stars'),ctx=canvas.getContext('2d');
const motion=$('#motion'),reduced=matchMedia('(prefers-reduced-motion: reduce)');
let active=true,frame=0,previous=0,elapsed=0,dx=0,dy=0,targetX=0,targetY=0;
const points=Array.from({length:190},()=>({
  x:Math.random()*1.4-.7,y:Math.random()*1.1-.55,z:.5+Math.random()*1.32,
  phase:Math.random()*6.283,speed:.006+Math.random()*.012
}));
let w,h;
function resize() {
  w=hero.clientWidth;h=hero.clientHeight;
  const dpr=Math.min(devicePixelRatio||1,2);
  canvas.width=w*dpr;canvas.height=h*dpr;
  ctx?.setTransform(dpr,0,0,dpr,0,0);
}
function paint(now){
  frame=requestAnimationFrame(paint);
  if(now-previous<32)return;
  elapsed+=Math.min(.06,(now-previous)/1000);
  previous=now;
  dx+=(targetX-dx)*.08;
  dy+=(targetY-dy)*.08;
  scene.style.transform='translate3d('+dx*5+'px,'+dy*3+'px,0)';
  ctx.clearRect(0,0,w,h);
  for(const p of points){
    const x=w*.70+(w*p.x+dx*13+6*Math.sin(elapsed*.37+p.phase))/p.z;
    const y=h*.45+(h*((p.y+1.65-elapsed*p.speed%1.1)%1.1-.55)+dy*9)/p.z;
    if(x<w*.28||x>w||y<0||y>h*.88) continue;
    const a=Math.min(1,y/50,(h*.88-y)/70,(x-w*.28)/140)*(.52+.35*Math.sin(p.phase+elapsed*1.35));
    ctx.fillStyle='rgba(255,205,170,'+a+')';
    ctx.beginPath();
    ctx.arc(x,y,.7/p.z,0,2*Math.PI);
    ctx.fill();
  }
}
function animate(){
  cancelAnimationFrame(frame);
  if(active&&motion.checked&&!document.hidden&&ctx){
    previous=performance.now();
    frame=requestAnimationFrame(paint);
  } else if(!motion.checked){
    scene.style.transform='';
    ctx?.clearRect(0,0,w,h);
  }
}
motion.checked=read('motion')===null?!reduced.matches:read('motion')==='true';
motion.onchange=()=>{save('motion',motion.checked);animate()};
reduced.addEventListener('change',()=>{if(read('motion')===null){motion.checked=!reduced.matches;animate()}});
hero.addEventListener('pointermove',e=>{
  if(e.pointerType==='touch'||!motion.checked)return;
  const box=hero.getBoundingClientRect();
  targetX=1-2*(e.clientX-box.left)/w;targetY=1-2*(e.clientY-box.top)/h;
});
hero.addEventListener('pointerleave',()=>{targetX=targetY=0});
document.addEventListener('visibilitychange',animate);
new ResizeObserver(resize).observe(hero);
new IntersectionObserver(([state])=>{active=state.isIntersecting;animate()}).observe(hero);
resize();animate();
