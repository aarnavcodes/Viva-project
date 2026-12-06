(() => {
  'use strict';
  const COLORS = [
    ['Marigold','#ffb000'],['Orange','#ff6a13'],['Red','#e0201f'],['Magenta','#d6177a'],['Purple','#7b2cbf'],
    ['Blue','#1f6fd1'],['Green','#1fa35a'],['Yellow','#ffe14d'],['White','#fff7e8']
  ];
  const STORE = 'diyarang.designs';
  const $ = id => document.getElementById(id);
  const canvas = $('board'), ctx = canvas.getContext('2d');

  let n = 17, cells, diyos, color = 0, tool = 'paint', sym = 4, history = [], drawing = false;

  const blank = () => ({cells: Array(n*n).fill(-1), diyos: Array(n*n).fill(false)});
  function reset(){ ({cells, diyos} = blank()); history = []; render(); }

  // ---------- palette ----------
  const pal = $('palette');
  COLORS.forEach(([name,hex],i) => {
    const b = document.createElement('button');
    b.type='button'; b.className='swatch'+(i===0?' on':''); b.style.background=hex; b.title=name; b.setAttribute('aria-label',name);
    b.onclick = () => selectColor(i); pal.appendChild(b);
  });
  const er = document.createElement('button');
  er.type='button'; er.className='swatch erase'; er.title='Eraser'; er.setAttribute('aria-label','Eraser');
  er.onclick = () => selectColor(-1); pal.appendChild(er);
  function selectColor(i){
    color = i; tool = 'paint'; syncSeg('tool','paint');
    [...pal.children].forEach((b,k) => b.classList.toggle('on', (i===-1 ? k===COLORS.length : k===i)));
  }

  function syncSeg(id,val){ [...$(id).children].forEach(b => b.classList.toggle('on', b.dataset.v===String(val))); }
  $('tool').onclick = e => { const v=e.target.dataset.v; if(v){tool=v; syncSeg('tool',v);} };
  $('sym').onclick = e => { const v=e.target.dataset.v; if(v!==undefined){sym=+v; syncSeg('sym',v);} };
  $('size').onchange = e => { n = +e.target.value; reset(); };

  // ---------- symmetry ----------
  function mirrored(x,y){
    if(sym===0) return [[x,y]];
    const m = n-1, pts = [[x,y],[m-x,y],[x,m-y],[m-x,m-y]];
    if(sym===8) pts.push([y,x],[m-y,x],[y,m-x],[m-y,m-x]);
    const seen = new Set();
    return pts.filter(([a,b]) => { const k=a*n+b; if(seen.has(k)) return false; seen.add(k); return true; });
  }

  // ---------- painting ----------
  let lastKey = null, toggleTo = null;
  function cellAt(e){
    const r = canvas.getBoundingClientRect();
    const x = Math.floor((e.clientX-r.left)/r.width*n), y = Math.floor((e.clientY-r.top)/r.height*n);
    return (x<0||y<0||x>=n||y>=n) ? null : [x,y];
  }
  function apply(x,y){
    const key = x*n+y; if(key===lastKey) return; lastKey = key;
    if(tool==='diyo'){
      if(toggleTo===null) toggleTo = !diyos[y*n+x];
      mirrored(x,y).forEach(([a,b]) => diyos[b*n+a] = toggleTo);
    } else {
      mirrored(x,y).forEach(([a,b]) => cells[b*n+a] = color);
    }
    render();
  }
  canvas.addEventListener('pointerdown', e => {
    const c = cellAt(e); if(!c) return;
    canvas.setPointerCapture(e.pointerId);
    history.push({cells:[...cells], diyos:[...diyos]}); if(history.length>50) history.shift();
    drawing = true; lastKey = null; toggleTo = null; apply(...c);
  });
  canvas.addEventListener('pointermove', e => { if(!drawing) return; const c=cellAt(e); if(c) apply(...c); });
  ['pointerup','pointercancel'].forEach(t => canvas.addEventListener(t, () => drawing=false));

  $('undo').onclick = () => { const h=history.pop(); if(h){cells=h.cells; diyos=h.diyos; render();} };
  $('clear').onclick = () => { history.push({cells:[...cells], diyos:[...diyos]}); cells.fill(-1); diyos.fill(false); render(); };

  // ---------- drawing ----------
  function draw(c, withGrid=true){
    const W = c.width, s = W/n, g = c.getContext('2d');
    g.fillStyle = '#120a1d'; g.fillRect(0,0,W,W);
    for(let y=0;y<n;y++) for(let x=0;x<n;x++){
      const v = cells[y*n+x], cx=x*s+s/2, cy=y*s+s/2;
      if(v>=0){
        g.fillStyle = COLORS[v][1]; g.beginPath(); g.arc(cx,cy,s*.46,0,Math.PI*2); g.fill();
      } else if(withGrid){
        g.fillStyle = 'rgba(255,255,255,.12)'; g.beginPath(); g.arc(cx,cy,s*.07,0,Math.PI*2); g.fill();
      }
    }
    for(let y=0;y<n;y++) for(let x=0;x<n;x++) if(diyos[y*n+x]) drawDiyo(g,x*s+s/2,y*s+s/2,s);
  }
  function drawDiyo(g,cx,cy,s){
    const glow = g.createRadialGradient(cx,cy,0,cx,cy,s*.9);
    glow.addColorStop(0,'rgba(255,210,63,.55)'); glow.addColorStop(1,'rgba(255,210,63,0)');
    g.fillStyle = glow; g.beginPath(); g.arc(cx,cy,s*.9,0,Math.PI*2); g.fill();
    g.fillStyle = '#c4622d'; g.beginPath(); g.ellipse(cx,cy+s*.14,s*.3,s*.17,0,0,Math.PI); g.fill();
    g.fillStyle = '#8a3d17'; g.beginPath(); g.ellipse(cx,cy+s*.14,s*.3,s*.07,0,0,Math.PI*2); g.fill();
    g.fillStyle = '#ffd23f'; g.beginPath(); g.moveTo(cx,cy-s*.3);
    g.quadraticCurveTo(cx+s*.16,cy-s*.05,cx,cy+s*.08); g.quadraticCurveTo(cx-s*.16,cy-s*.05,cx,cy-s*.3); g.fill();
    g.fillStyle = '#fff'; g.beginPath(); g.ellipse(cx,cy-s*.04,s*.04,s*.08,0,0,Math.PI*2); g.fill();
  }
  function render(){ draw(canvas); updateStats(); }

  // ---------- diyo planner ----------
  const num = id => Math.max(0, parseFloat($(id).value) || 0);
  const fmt = v => (Math.round(v*100)/100).toLocaleString('en-IN');
  function updateStats(){
    const d = diyos.filter(Boolean).length;
    const oil = d*num('oilPer'), wicks = d*num('wickPer');
    const cost = d*num('diyoPrice') + oil/1000*num('oilPrice') + wicks*num('wickPrice');
    $('sDiyos').textContent = d; $('sOil').textContent = fmt(oil)+' ml';
    $('sWicks').textContent = wicks; $('sCost').textContent = 'Rs '+fmt(cost);
  }
  ['oilPer','wickPer','oilPrice','wickPrice','diyoPrice'].forEach(id => $(id).addEventListener('input', updateStats));

  // ---------- download ----------
  $('download').onclick = () => {
    const out = document.createElement('canvas'); out.width = out.height = 1200;
    draw(out,false);
    const a = document.createElement('a');
    a.download = (($('name').value.trim()||'diyarang-design').replace(/[^\w\-]+/g,'_'))+'.png';
    a.href = out.toDataURL('image/png'); a.click(); toast('Image downloaded');
  };

  // ---------- saved designs ----------
  const load = () => { try { return JSON.parse(localStorage.getItem(STORE)) || []; } catch { return []; } };
  const store = list => { try { localStorage.setItem(STORE, JSON.stringify(list)); return true; } catch { toast('Could not save. Browser storage is unavailable.'); return false; } };
  function list(){
    const ul = $('saved'), items = load(); ul.innerHTML = '';
    if(!items.length){ ul.innerHTML = '<li class="empty">No saved designs yet. Name your design and select Save.</li>'; return; }
    items.forEach(it => {
      const li = document.createElement('li');
      li.innerHTML = '<span class="nm"></span><small></small><button type="button">Open</button><button type="button">Delete</button>';
      li.children[0].textContent = it.name;
      li.children[1].textContent = new Date(it.date).toLocaleDateString();
      li.children[2].onclick = () => { n=it.n; $('size').value=n; cells=it.cells; diyos=it.diyos; history=[]; $('name').value=it.name; render(); toast('Opened "'+it.name+'"'); };
      li.children[3].onclick = () => { store(load().filter(x => x.id!==it.id)); list(); toast('Deleted'); };
      ul.appendChild(li);
    });
  }
  $('save').onclick = () => {
    const name = $('name').value.trim();
    if(!name){ toast('Enter a design name first'); $('name').focus(); return; }
    const items = load(), ex = items.find(x => x.name===name);
    const rec = {id: ex ? ex.id : Date.now(), name, n, cells:[...cells], diyos:[...diyos], date: Date.now()};
    if(store(ex ? items.map(x => x.id===ex.id ? rec : x) : [rec, ...items])){ list(); toast('Saved "'+name+'"'); }
  };

  let tt; function toast(m){ const t=$('toast'); t.textContent=m; t.classList.add('show'); clearTimeout(tt); tt=setTimeout(()=>t.classList.remove('show'),2200); }

  reset(); list();
})();
