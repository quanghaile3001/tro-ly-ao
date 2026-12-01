// Trợ lý ảo – tiện ích Chrome. Gắn con trợ lý vào mọi trang web, tách biệt giao diện bằng Shadow DOM.
(() => {
if (window.__troLyAo) return;
window.__troLyAo = true;

const CSS = `
:host{all:initial;--c1:#7c5cff;--c2:#21d4fd;--size:84px;--panel:#171a2b;--line:#2a2f48;--text:#e9ebf5;--muted:#9aa0bd}
*{box-sizing:border-box;font-family:"Segoe UI",system-ui,-apple-system,Roboto,sans-serif}
#bot{position:fixed;left:0;top:0;width:var(--size);height:var(--size);z-index:2147483647;cursor:grab;will-change:transform;user-select:none;touch-action:none}
#bot.dragging{cursor:grabbing}
#bot.dragging .orb{transform:scale(1.15)}
#bot.gone{display:none}
#bot .float{width:100%;height:100%;animation:bob 3.2s ease-in-out infinite}
@keyframes bob{0%,100%{transform:translateY(0) rotate(-3deg)}50%{transform:translateY(-14px) rotate(3deg)}}
#bot .orb{position:relative;width:100%;height:100%;border-radius:50%;
  background:radial-gradient(circle at 32% 28%,rgba(255,255,255,.75) 0,rgba(255,255,255,0) 28%),linear-gradient(145deg,var(--c1),var(--c2));
  box-shadow:0 0 28px color-mix(in srgb,var(--c1) 70%,transparent),0 0 60px color-mix(in srgb,var(--c2) 40%,transparent),inset -8px -10px 20px rgba(0,0,0,.25);transition:transform .2s}
#bot:hover .orb{transform:scale(1.08)}
#bot.bounce .orb{animation:jump .6s ease 3}
@keyframes jump{0%,100%{transform:scale(1)}40%{transform:scale(1.18) translateY(-10px)}}
.ring{position:absolute;inset:-10px;border-radius:50%;border:2px solid color-mix(in srgb,var(--c2) 60%,transparent);animation:pulse 2.6s ease-out infinite}
@keyframes pulse{0%{transform:scale(.85);opacity:.9}100%{transform:scale(1.3);opacity:0}}
.eyes{position:absolute;left:50%;top:44%;transform:translate(-50%,-50%);display:flex;gap:calc(var(--size)*.16)}
.eye{width:calc(var(--size)*.17);height:calc(var(--size)*.23);background:#fff;border-radius:50%;position:relative;animation:blink 4.5s infinite;overflow:hidden}
.pupil{position:absolute;width:55%;height:45%;background:#1b1640;border-radius:50%;left:22%;top:28%;transition:transform .08s}
@keyframes blink{0%,92%,100%{transform:scaleY(1)}95%{transform:scaleY(.1)}}
.mouth{position:absolute;left:50%;top:68%;width:calc(var(--size)*.2);height:calc(var(--size)*.09);transform:translateX(-50%);border-bottom:3px solid rgba(255,255,255,.9);border-radius:0 0 50% 50%}
.shadow{position:absolute;left:18%;bottom:-18px;width:64%;height:10px;border-radius:50%;background:rgba(0,0,0,.3);filter:blur(4px);animation:shadow 3.2s ease-in-out infinite}
@keyframes shadow{0%,100%{transform:scaleX(1);opacity:.6}50%{transform:scaleX(.7);opacity:.3}}
.spark{position:absolute;width:6px;height:6px;border-radius:50%;background:var(--c2);opacity:0;pointer-events:none}
#bubble{position:absolute;right:calc(100% + 10px);bottom:60%;background:#fff;color:#1b1d2e;padding:9px 13px;border-radius:14px 14px 4px 14px;font-size:14px;line-height:1.4;width:max-content;max-width:240px;box-shadow:0 8px 24px rgba(0,0,0,.3);opacity:0;transform:translateY(6px);transition:.3s;pointer-events:none}
#bubble.show{opacity:1;transform:none}
#bot.flip #bubble{right:auto;left:calc(100% + 10px);border-radius:14px 14px 14px 4px}
#panel{position:fixed;right:24px;bottom:24px;width:390px;max-width:calc(100vw - 24px);height:600px;max-height:calc(100vh - 48px);
  background:var(--panel);color:var(--text);border:1px solid var(--line);border-radius:20px;box-shadow:0 24px 70px rgba(0,0,0,.5);
  display:flex;flex-direction:column;overflow:hidden;z-index:2147483646;opacity:0;transform:translateY(20px) scale(.97);pointer-events:none;transition:.25s;font-size:14px}
#panel.open{opacity:1;transform:none;pointer-events:auto}
.head{display:flex;align-items:center;gap:10px;padding:14px 16px 12px 100px;background:linear-gradient(135deg,color-mix(in srgb,var(--c1) 35%,#171a2b),color-mix(in srgb,var(--c2) 20%,#171a2b));border-bottom:1px solid var(--line);min-height:64px}
.name{font-weight:700;font-size:16px}
.sub{font-size:12px;color:var(--muted)}
.x{margin-left:auto;background:none;border:0;color:var(--text);font-size:22px;cursor:pointer;opacity:.7}
.tabs{display:flex;border-bottom:1px solid var(--line)}
.tabs button{flex:1;background:none;border:0;border-bottom:2px solid transparent;color:var(--muted);padding:10px;font-size:14px;cursor:pointer}
.tabs button.on{color:var(--text);border-color:var(--c2)}
.view{flex:1;overflow:auto;display:none;padding:14px}
.view.on{display:block}
#chatView.on{display:flex;flex-direction:column;padding:0}
#msgs{flex:1;overflow:auto;padding:14px;display:flex;flex-direction:column;gap:10px}
.m{max-width:85%;padding:9px 13px;border-radius:16px;font-size:14.5px;line-height:1.5;white-space:pre-wrap;word-wrap:break-word}
.m.bot{background:#232842;align-self:flex-start;border-bottom-left-radius:4px}
.m.me{background:linear-gradient(135deg,var(--c1),var(--c2));align-self:flex-end;border-bottom-right-radius:4px;color:#fff}
.m .copy{display:block;margin-top:8px;background:#30365a;border:0;color:var(--text);border-radius:8px;padding:4px 10px;font-size:12px;cursor:pointer}
.typing{display:inline-flex;gap:4px}.typing i{width:6px;height:6px;border-radius:50%;background:var(--muted);animation:t 1s infinite}.typing i:nth-child(2){animation-delay:.15s}.typing i:nth-child(3){animation-delay:.3s}
@keyframes t{0%,100%{opacity:.3}50%{opacity:1}}
.chips{display:flex;gap:6px;flex-wrap:wrap;padding:0 14px 8px}
.chips button{background:#222740;border:1px solid var(--line);color:var(--text);border-radius:999px;padding:5px 11px;font-size:12.5px;cursor:pointer}
.chips button:hover{border-color:var(--c2)}
.composer{display:flex;gap:8px;padding:10px 12px 12px;border-top:1px solid var(--line)}
.composer input{flex:1;background:#10132a;border:1px solid var(--line);color:var(--text);border-radius:12px;padding:11px 13px;font-size:14.5px;outline:none}
.composer input:focus{border-color:var(--c2)}
.composer button,.btn{background:linear-gradient(135deg,var(--c1),var(--c2));border:0;color:#fff;border-radius:12px;padding:0 16px;font-weight:600;font-size:14px;cursor:pointer}
.mode{font-size:11px;padding:2px 8px;border-radius:999px;background:#2b3050;color:var(--muted);margin-left:6px;font-weight:400}
.addrow{display:flex;gap:8px;margin-bottom:12px}
.addrow input{flex:1;background:#10132a;border:1px solid var(--line);color:var(--text);border-radius:10px;padding:9px 11px;font-size:14px}
.task{display:flex;align-items:center;gap:10px;padding:9px 10px;border:1px solid var(--line);border-radius:10px;margin-bottom:7px;background:#1b1f35}
.task input{width:18px;height:18px;accent-color:var(--c2)}
.task span{flex:1;font-size:14px}
.task.done span{text-decoration:line-through;color:var(--muted)}
.task small{color:var(--muted);font-size:11px}
.task .del{background:none;border:0;color:var(--muted);cursor:pointer;font-size:16px}
.sec{font-size:12px;text-transform:uppercase;letter-spacing:.06em;color:var(--muted);margin:14px 0 8px}
.empty{color:var(--muted);font-size:14px;text-align:center;padding:20px}
.f{margin-bottom:13px}
.f label{display:block;font-size:13px;color:var(--muted);margin-bottom:5px}
.f input[type=text],.f input[type=password],.f input[type=time],.f textarea,.f select{width:100%;background:#10132a;border:1px solid var(--line);color:var(--text);border-radius:10px;padding:9px 11px;font-size:14px}
.f textarea{min-height:90px;resize:vertical}
.row2{display:flex;gap:10px}.row2 .f{flex:1}
.swatches{display:flex;gap:8px;flex-wrap:wrap}
.sw{width:30px;height:30px;border-radius:50%;cursor:pointer;border:2px solid transparent}
.sw:hover{border-color:#fff}
.f input[type=color]{width:44px;height:32px;border:0;background:none;padding:0;cursor:pointer}
.hint{font-size:12px;color:var(--muted);line-height:1.5}
.btns{display:flex;gap:8px;flex-wrap:wrap;margin-top:6px;align-items:center}
.btn2{background:#262b48;border:1px solid var(--line);color:var(--text);border-radius:10px;padding:8px 12px;font-size:13px;cursor:pointer}
.toast{position:fixed;left:50%;bottom:30px;transform:translateX(-50%);background:#fff;color:#111;padding:9px 16px;border-radius:10px;font-size:14px;z-index:2147483647;opacity:0;transition:.3s;pointer-events:none}
.toast.show{opacity:1}
`;

const HTML = `
<div id="bot" title="Bấm để trò chuyện">
  <div class="float"><div class="orb"><div class="ring"></div>
    <div class="eyes"><div class="eye"><div class="pupil"></div></div><div class="eye"><div class="pupil"></div></div></div>
    <div class="mouth"></div></div><div class="shadow"></div></div>
  <div id="bubble"></div>
</div>
<div id="panel">
  <div class="head"><div><div class="name"><span id="hName">Trợ lý</span><span class="mode" id="hMode">Demo</span></div><div class="sub" id="hSub"></div></div>
    <button class="x" id="closeBtn" title="Đóng">×</button></div>
  <div class="tabs"><button data-v="chatView" class="on">💬 Trò chuyện</button><button data-v="taskView">✅ Công việc</button><button data-v="setView">⚙️ Cài đặt</button></div>
  <div class="view on" id="chatView">
    <div id="msgs"></div>
    <div class="chips"><button data-q="việc hôm nay">📋 Việc hôm nay</button><button data-q="báo cáo">📊 Báo cáo</button><button data-fill="thêm: ">➕ Thêm việc</button><button data-q="hướng dẫn">❓ Hướng dẫn</button></div>
    <form class="composer" id="form"><input id="inp" placeholder="Nhắn cho trợ lý..." autocomplete="off"><button type="submit">Gửi</button></form>
  </div>
  <div class="view" id="taskView">
    <form class="addrow" id="addForm"><input id="addInp" placeholder="Việc cần làm..."><button class="btn" type="submit">Thêm</button></form>
    <div id="taskList"></div>
  </div>
  <div class="view" id="setView">
    <div class="f"><label>Tên trợ lý</label><input type="text" data-k="name"></div>
    <div class="row2"><div class="f"><label>Trợ lý tự xưng là</label><input type="text" data-k="self" placeholder="em, mình, tớ..."></div>
      <div class="f"><label>Trợ lý gọi bạn là</label><input type="text" data-k="you" placeholder="anh, chị, sếp..."></div></div>
    <div class="f"><label>Câu chào khi mở</label><input type="text" data-k="greeting"></div>
    <div class="f"><label>Tính cách / hướng dẫn cho trợ lý</label><textarea data-k="persona"></textarea>
      <div class="hint">Giống phần "Custom instructions" của ChatGPT. Có tác dụng đầy đủ khi đã gắn API key bên dưới.</div></div>
    <div class="f"><label>Màu sắc</label><div class="swatches" id="swatches"></div>
      <div class="btns"><span class="hint">Tự chọn:</span><input type="color" data-k="c1"><input type="color" data-k="c2"></div></div>
    <div class="row2">
      <div class="f"><label>Kiểu bay</label><select data-k="fly"><option value="hover">Lơ lửng ở góc</option><option value="wander">Lượn quanh màn hình</option><option value="follow">Bay theo chuột</option></select>
        <div class="hint">Kéo con trợ lý để đặt nó ở chỗ khác. <a href="#" id="resetPos" style="color:var(--c2)">Về góc mặc định</a></div></div>
      <div class="f"><label>Kích thước</label><select data-k="size"><option value="64">Nhỏ</option><option value="84">Vừa</option><option value="110">To</option></select></div></div>
    <div class="f"><label>Giờ nhắc báo cáo hằng ngày</label><input type="time" data-k="reportTime"></div>
    <div class="f"><label>Ẩn trợ lý trên các trang (mỗi dòng một tên miền)</label><textarea data-k="hideOn" placeholder="vd: youtube.com" style="min-height:60px"></textarea>
      <div class="hint">Trên trang bị ẩn, bấm biểu tượng tiện ích trên thanh Chrome để gọi trợ lý ra.</div></div>
    <div class="sec">Trả lời thông minh bằng AI (không bắt buộc)</div>
    <div class="f"><label>API key Claude (Anthropic)</label><input type="password" data-k="apiKey" placeholder="sk-ant-... (để trống = chế độ Demo)">
      <div class="hint">Key chỉ lưu trên máy này, không đồng bộ sang máy khác. Có tính phí theo lượt dùng.</div></div>
    <div class="f"><label>Model</label><input type="text" data-k="model"></div>
    <div class="sec">Dữ liệu</div>
    <div class="btns"><button class="btn2" id="exportBtn">⬇️ Xuất dữ liệu</button><button class="btn2" id="importBtn">⬆️ Nhập dữ liệu</button>
      <button class="btn2" id="clearChat">🧹 Xoá lịch sử chat</button><button class="btn2" id="resetBtn">↺ Cài đặt gốc</button><input type="file" id="importFile" accept=".json" hidden></div>
    <div class="hint" style="margin-top:8px">Cài đặt và danh sách việc tự đồng bộ giữa các máy đăng nhập cùng tài khoản Google trong Chrome (bật đồng bộ Chrome).</div>
  </div>
</div>
<div class="toast" id="toast"></div>`;

/* ================= Lưu trữ (đồng bộ qua tài khoản Chrome) ================= */
const hasChrome = typeof chrome !== "undefined" && chrome.storage;
const SYNC_KEYS = ["tla_cfg", "tla_tasks"];
const store = {
  async get(keys){
    if (!hasChrome) return {};
    const [s, l] = await Promise.all([chrome.storage.sync.get(keys).catch(() => ({})), chrome.storage.local.get(keys)]);
    const out = {}; keys.forEach(k => { out[k] = s[k] ?? l[k]; }); return out;
  },
  set(k, v){
    if (!hasChrome) return;
    if (SYNC_KEYS.includes(k)) chrome.storage.sync.set({ [k]: v }).catch(() => chrome.storage.local.set({ [k]: v }));
    else chrome.storage.local.set({ [k]: v });
  }
};

const DEFAULT = {
  name: "Mây", self: "em", you: "anh",
  greeting: "Chào {you}! {Self} là {name}, trợ lý riêng của {you}. Hôm nay mình làm gì nào?",
  persona: "Bạn là trợ lý công việc cá nhân, nhanh nhẹn, vui vẻ, nói ngắn gọn. Giúp theo dõi việc cần làm trong ngày, nhắc việc còn tồn và viết báo cáo cuối ngày rõ ràng.",
  c1: "#7c5cff", c2: "#21d4fd", fly: "hover", size: "84", reportTime: "17:30", hideOn: "", homeX: null, homeY: null,
  apiKey: "", model: "claude-sonnet-5-5"
};
const PRESETS = [["#7c5cff","#21d4fd"],["#ff5f6d","#ffc371"],["#00b09b","#96c93d"],["#f857a6","#ff5858"],["#4776e6","#8e54e9"],["#f7971e","#ffd200"],["#11998e","#38ef7d"],["#232526","#8e9eab"]];

let cfg = { ...DEFAULT }, tasks = [], chat = [];
const saveCfg = () => { const { apiKey, ...rest } = cfg; store.set("tla_cfg", rest); store.set("tla_key", apiKey); };
const saveTasks = () => {
  // giữ gọn dung lượng đồng bộ: bỏ việc đã xong quá 30 ngày
  const cut = new Date(Date.now() - 30 * 864e5).toLocaleDateString("en-CA");
  tasks = tasks.filter(t => !t.done || (t.doneAt || "") >= cut);
  store.set("tla_tasks", tasks);
};

/* ================= Dựng giao diện ================= */
const host = document.createElement("div");
host.id = "tro-ly-ao-root";
const root = host.attachShadow({ mode: "open" });
root.innerHTML = `<style>${CSS}</style>${HTML}`;
["keydown", "keyup", "keypress"].forEach(ev => host.addEventListener(ev, e => e.stopPropagation()));

const $ = s => root.querySelector(s);
const $$ = s => root.querySelectorAll(s);
const today = () => new Date().toLocaleDateString("en-CA");
const viDate = d => new Date(d + "T00:00").toLocaleDateString("vi-VN", { weekday: "long", day: "2-digit", month: "2-digit", year: "numeric" });
const cap = s => s ? s[0].toUpperCase() + s.slice(1) : s;
const fill = t => t.replace(/\{name\}/g, cfg.name).replace(/\{Self\}/g, cap(cfg.self)).replace(/\{self\}/g, cfg.self).replace(/\{You\}/g, cap(cfg.you)).replace(/\{you\}/g, cfg.you);
const plain = s => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d").replace(/Đ/g, "D").toLowerCase().trim();
const shortDate = d => d.split("-").reverse().slice(0, 2).join("/");
function toast(t){ const e = $("#toast"); e.textContent = t; e.classList.add("show"); setTimeout(() => e.classList.remove("show"), 1800); }

const bot = $("#bot"), bubble = $("#bubble"), panel = $("#panel");
let hiddenHere = false;
function applyCfg(){
  host.style.setProperty("--c1", cfg.c1); host.style.setProperty("--c2", cfg.c2); host.style.setProperty("--size", cfg.size + "px");
  $("#hName").textContent = cfg.name;
  $("#hMode").textContent = cfg.apiKey ? "AI" : "Demo";
  $("#hSub").textContent = cfg.apiKey ? "Trả lời bằng AI · " + cfg.model : "Chế độ demo · chưa gắn API key";
  const h = location.hostname.replace(/^www\./, "");
  hiddenHere = (cfg.hideOn || "").split(/\s+/).filter(Boolean).some(d => h === d.replace(/^www\./, "") || h.endsWith("." + d.replace(/^www\./, "")));
  bot.classList.toggle("gone", hiddenHere && !isOpen);
}
function syncInputs(){ $$("[data-k]").forEach(el => el.value = cfg[el.dataset.k] ?? ""); }
function bindSettings(){
  $$("[data-k]").forEach(el => el.addEventListener("input", () => { cfg[el.dataset.k] = el.value; saveCfg(); applyCfg(); }));
  PRESETS.forEach(([a, b]) => {
    const s = document.createElement("div"); s.className = "sw"; s.style.background = `linear-gradient(135deg,${a},${b})`;
    s.onclick = () => { cfg.c1 = a; cfg.c2 = b; saveCfg(); syncInputs(); applyCfg(); };
    $("#swatches").appendChild(s);
  });
}

/* ================= Bay ================= */
let pos = { x: innerWidth - 140, y: innerHeight - 160 }, target = { ...pos }, mouse = { x: innerWidth / 2, y: innerHeight / 2 }, wanderT = 0, isOpen = false;
addEventListener("mousemove", e => { mouse.x = e.clientX; mouse.y = e.clientY; }, { passive: true });
function home(){
  const s = +cfg.size;
  if (isOpen) { const r = panel.getBoundingClientRect(); return { x: r.left + 12, y: r.top - s * 0.35 }; }
  if (cfg.homeX != null) return { x: cfg.homeX * innerWidth, y: cfg.homeY * innerHeight };
  return { x: innerWidth - s - 36, y: innerHeight - s - 40 };
}
let drag = null;
function tick(t){
  const s = +cfg.size;
  if (drag) { requestAnimationFrame(tick); return; }
  if (isOpen || cfg.fly === "hover") target = home();
  else if (cfg.fly === "follow") target = { x: mouse.x + 30, y: mouse.y + 30 };
  else if (t > wanderT) { target = { x: 40 + Math.random() * (innerWidth - s - 80), y: 60 + Math.random() * (innerHeight - s - 120) }; wanderT = t + 3500 + Math.random() * 3500; }
  target.x = Math.max(8, Math.min(innerWidth - s - 8, target.x));
  target.y = Math.max(8, Math.min(innerHeight - s - 8, target.y));
  const k = cfg.fly === "follow" && !isOpen ? 0.06 : 0.025, dx = target.x - pos.x;
  pos.x += dx * k; pos.y += (target.y - pos.y) * k;
  bot.style.transform = `translate(${pos.x}px,${pos.y}px) rotate(${Math.max(-15, Math.min(15, dx * 0.05))}deg)`;
  bot.classList.toggle("flip", pos.x < 280);
  const cx = pos.x + s / 2, cy = pos.y + s / 2, a = Math.atan2(mouse.y - cy, mouse.x - cx), d = Math.min(1, Math.hypot(mouse.x - cx, mouse.y - cy) / 200);
  $$(".pupil").forEach(p => p.style.transform = `translate(${Math.cos(a) * 3.5 * d}px,${Math.sin(a) * 4 * d}px)`);
  if (Math.random() < 0.08 && Math.abs(dx) > 2) sparkle();
  requestAnimationFrame(tick);
}
function sparkle(){
  const sp = document.createElement("div"); sp.className = "spark"; const s = +cfg.size;
  sp.style.left = (s / 2 + (Math.random() - .5) * s * .6) + "px"; sp.style.top = (s * .8) + "px"; bot.appendChild(sp);
  sp.animate([{ opacity: .9, transform: "translateY(0) scale(1)" }, { opacity: 0, transform: `translate(${(Math.random() - .5) * 30}px,${20 + Math.random() * 25}px) scale(.3)` }], { duration: 900 }).onfinish = () => sp.remove();
}
let bubbleTimer;
function say(text, ms = 5000){ if (hiddenHere && !isOpen) return; bubble.textContent = text; bubble.classList.add("show"); clearTimeout(bubbleTimer); bubbleTimer = setTimeout(() => bubble.classList.remove("show"), ms); }
function bounce(){ bot.classList.remove("bounce"); void bot.offsetWidth; bot.classList.add("bounce"); }
function openPanel(v){
  isOpen = v ?? !isOpen; panel.classList.toggle("open", isOpen); bubble.classList.remove("show");
  bot.classList.toggle("gone", hiddenHere && !isOpen);
  if (isOpen) { pos = { ...home() }; setTimeout(() => $("#inp").focus(), 200); }
}
// Kéo thả: giữ chuột trên con trợ lý rồi kéo đi; bấm nhẹ (không kéo) thì mở khung chat
bot.addEventListener("pointerdown", e => {
  if (e.button !== 0) return;
  drag = { sx: e.clientX, sy: e.clientY, ox: e.clientX - pos.x, oy: e.clientY - pos.y, moved: false };
  bot.setPointerCapture(e.pointerId);
});
bot.addEventListener("pointermove", e => {
  if (!drag) return;
  if (!drag.moved && Math.hypot(e.clientX - drag.sx, e.clientY - drag.sy) < 6) return;
  drag.moved = true; bot.classList.add("dragging"); bubble.classList.remove("show");
  const s = +cfg.size;
  pos.x = Math.max(0, Math.min(innerWidth - s, e.clientX - drag.ox));
  pos.y = Math.max(0, Math.min(innerHeight - s, e.clientY - drag.oy));
  bot.style.transform = `translate(${pos.x}px,${pos.y}px)`;
});
bot.addEventListener("pointerup", () => {
  if (!drag) return;
  const moved = drag.moved; drag = null; bot.classList.remove("dragging");
  if (!moved) return openPanel();
  if (isOpen) openPanel(false);
  cfg.homeX = pos.x / innerWidth; cfg.homeY = pos.y / innerHeight; cfg.fly = "hover";
  target = { ...pos }; saveCfg(); syncInputs();
  say(fill("{Self} ở đây nhé! 📍"), 2000);
});
bot.addEventListener("pointercancel", () => { drag = null; bot.classList.remove("dragging"); });
$("#closeBtn").onclick = () => openPanel(false);
$$(".tabs button").forEach(b => b.onclick = () => {
  $$(".tabs button").forEach(x => x.classList.toggle("on", x === b));
  $$(".view").forEach(v => v.classList.toggle("on", v.id === b.dataset.v));
  if (b.dataset.v === "taskView") renderTasks();
});

/* ================= Công việc ================= */
const pending = () => tasks.filter(t => !t.done);
const doneToday = () => tasks.filter(t => t.done && t.doneAt === today());
function addTask(text){ text = text.trim(); if (!text) return null; const t = { id: Date.now() + Math.random(), text, done: false, created: today(), doneAt: null }; tasks.push(t); saveTasks(); renderTasks(); return t; }
function setDone(t, v){ t.done = v; t.doneAt = v ? today() : null; saveTasks(); renderTasks(); }
function removeTask(t){ tasks = tasks.filter(x => x !== t); saveTasks(); renderTasks(); }
function renderTasks(){
  const box = $("#taskList"); box.innerHTML = "";
  const p = pending(), d = doneToday();
  if (!p.length && !d.length) { box.innerHTML = '<div class="empty">Chưa có việc nào. Thêm việc ở ô phía trên nhé!</div>'; return; }
  const sec = (title, list) => {
    if (!list.length) return;
    const h = document.createElement("div"); h.className = "sec"; h.textContent = title; box.appendChild(h);
    list.forEach(t => {
      const row = document.createElement("div"); row.className = "task" + (t.done ? " done" : "");
      const cb = document.createElement("input"); cb.type = "checkbox"; cb.checked = t.done; cb.onchange = () => setDone(t, cb.checked);
      const sp = document.createElement("span"); sp.textContent = t.text;
      const sm = document.createElement("small"); sm.textContent = t.created === today() ? "" : "từ " + shortDate(t.created);
      const del = document.createElement("button"); del.className = "del"; del.textContent = "✕"; del.title = "Xoá"; del.onclick = () => removeTask(t);
      row.append(cb, sp, sm, del); box.appendChild(row);
    });
  };
  sec(`Đang chờ (${p.length})`, p); sec(`Xong hôm nay (${d.length})`, d);
}
$("#addForm").onsubmit = e => { e.preventDefault(); if (addTask($("#addInp").value)) $("#addInp").value = ""; };
function listText(){
  const p = pending();
  if (!p.length) return fill("Hiện không còn việc nào đang chờ. {You} thảnh thơi rồi 😎");
  return fill("Việc {you} cần làm:\n") + p.map((t, i) => `${i + 1}. ${t.text}${t.created !== today() ? " (tồn từ " + shortDate(t.created) + ")" : ""}`).join("\n") + fill("\n\nXong việc nào thì gõ “xong + số” cho {self} nhé.");
}
function reportText(){
  const p = pending(), d = doneToday(), total = p.length + d.length, pct = total ? Math.round(d.length / total * 100) : 0, old = p.filter(t => t.created !== today());
  let r = `📊 BÁO CÁO CÔNG VIỆC\n${cap(viDate(today()))}\n\n`;
  r += `✅ Đã hoàn thành (${d.length}):\n` + (d.length ? d.map(t => "• " + t.text).join("\n") : "• (chưa có)") + "\n\n";
  r += `⏳ Còn tồn (${p.length}):\n` + (p.length ? p.map(t => "• " + t.text).join("\n") : "• (không có)") + "\n\n";
  r += `Tiến độ: ${pct}% (${d.length}/${total})`;
  if (old.length) r += `\n⚠️ ${old.length} việc tồn từ hôm trước.`;
  return r;
}

/* ================= Trò chuyện ================= */
function addMsg(role, text, opts = {}){
  const m = document.createElement("div"); m.className = "m " + (role === "user" ? "me" : "bot"); m.textContent = text;
  if (opts.copy) { const b = document.createElement("button"); b.className = "copy"; b.textContent = "📋 Sao chép báo cáo"; b.onclick = () => { navigator.clipboard.writeText(text); toast("Đã sao chép"); }; m.appendChild(b); }
  $("#msgs").appendChild(m); $("#msgs").scrollTop = 1e9;
  if (!opts.noSave) { chat.push({ role, text, copy: !!opts.copy }); chat = chat.slice(-60); store.set("tla_chat", chat); }
}
function typing(){ const m = document.createElement("div"); m.className = "m bot"; m.innerHTML = '<span class="typing"><i></i><i></i><i></i></span>'; $("#msgs").appendChild(m); $("#msgs").scrollTop = 1e9; return m; }
function localCommand(raw){
  const q = plain(raw); let m;
  if ((m = raw.match(/^\s*(thêm|them|add)\s*(việc|viec)?\s*[:\-]?\s*(.+)$/i))) { const t = addTask(m[3]); return fill(`Đã ghi lại: “${t.text}”. Hiện {you} có ${pending().length} việc đang chờ.`); }
  if ((m = q.match(/^(xong|done|hoan thanh)\s*(\d+)/))) { const t = pending()[+m[2] - 1]; if (!t) return fill("{Self} không thấy việc số " + m[2] + ". Gõ “việc hôm nay” để xem số thứ tự nhé."); setDone(t, true); bounce(); return fill(`Tuyệt! Đã đánh dấu xong “${t.text}” 🎉 Còn ${pending().length} việc.`); }
  if ((m = q.match(/^(xoa|bo)\s*(\d+)/))) { const t = pending()[+m[2] - 1]; if (!t) return fill("{Self} không thấy việc số " + m[2] + "."); removeTask(t); return `Đã xoá “${t.text}”.`; }
  if (/bao cao|report|tong ket/.test(q)) return { text: reportText(), copy: true };
  if (/^(viec|danh sach|todo|hom nay|con gi|lam gi)/.test(q) || /viec hom nay|con viec gi|danh sach viec/.test(q)) return listText();
  if (/huong dan|help|tro giup|lam duoc gi/.test(q)) return fill("{Self} làm được mấy việc này:\n• “thêm: nội dung” – ghi việc mới\n• “việc hôm nay” – xem việc còn chờ\n• “xong 2” – đánh dấu việc số 2 đã xong\n• “xoá 2” – bỏ việc số 2\n• “báo cáo” – viết báo cáo cuối ngày\n\nĐổi tên, tính cách, màu, kiểu bay ở tab Cài đặt nha.");
  return null;
}
function demoReply(raw){
  const q = plain(raw);
  if (/^(chao|hi|hello|alo|xin chao)/.test(q)) return fill("Chào {you}! {Self} đây 👋 " + (pending().length ? `Hôm nay {you} còn ${pending().length} việc, xem không?` : "Hôm nay mình bắt đầu với việc gì nào?"));
  if (/ten gi|la ai|ban la/.test(q)) return fill("{Self} là {name}, trợ lý riêng của {you} đó!");
  if (/cam on|thanks|thank/.test(q)) return fill("Có gì đâu {you} ơi 😊");
  if (/met|chan|stress|buon/.test(q)) return fill("{You} nghỉ tay 5 phút uống miếng nước đi, việc còn đó {self} giữ cho 💪");
  return fill("Ở chế độ Demo {self} mới hiểu các lệnh có sẵn (gõ “hướng dẫn” để xem). Muốn {self} trò chuyện thông minh như ChatGPT thì {you} dán API key ở tab Cài đặt nhé.");
}
function aiReply(){
  const sys = `${cfg.persona}\n\nTên của bạn là "${cfg.name}". Bạn tự xưng là "${cfg.self}" và gọi người dùng là "${cfg.you}". Luôn trả lời bằng tiếng Việt, ngắn gọn, không dùng markdown phức tạp.\nHôm nay: ${viDate(today())}.\nNgười dùng đang xem trang: ${document.title} (${location.hostname}).\nViệc đang chờ: ${JSON.stringify(pending().map(t => ({ viec: t.text, tao_ngay: t.created })))}\nViệc xong hôm nay: ${JSON.stringify(doneToday().map(t => t.text))}\nNgười dùng có thể gõ lệnh "thêm: ...", "xong <số>", "báo cáo" để quản lý việc; hãy gợi ý khi phù hợp.`;
  const msgs = [];
  chat.slice(-20).forEach(c => { const role = c.role === "user" ? "user" : "assistant"; if (msgs.length && msgs[msgs.length - 1].role === role) msgs[msgs.length - 1].content += "\n" + c.text; else msgs.push({ role, content: c.text }); });
  while (msgs.length && msgs[0].role !== "user") msgs.shift();
  return new Promise((ok, fail) => {
    chrome.runtime.sendMessage({ type: "ai", apiKey: cfg.apiKey, body: { model: cfg.model, max_tokens: 1024, system: sys, messages: msgs } }, r => {
      if (chrome.runtime.lastError) return fail(new Error(chrome.runtime.lastError.message));
      r?.error ? fail(new Error(r.error)) : ok(r.text);
    });
  });
}
async function send(text){
  text = text.trim(); if (!text) return;
  addMsg("user", text);
  const tp = typing(), local = localCommand(text);
  let out;
  if (local) { await new Promise(r => setTimeout(r, 450)); out = typeof local === "string" ? { text: local } : local; }
  else if (cfg.apiKey) { try { out = { text: await aiReply() }; } catch (e) { out = { text: "⚠️ Lỗi khi gọi AI: " + e.message + "\nKiểm tra lại API key trong Cài đặt nhé." }; } }
  else { await new Promise(r => setTimeout(r, 600)); out = { text: demoReply(text) }; }
  tp.remove(); addMsg("bot", out.text, { copy: out.copy });
  if (!isOpen) say(out.text.slice(0, 90));
}
$("#form").onsubmit = e => { e.preventDefault(); const v = $("#inp").value; $("#inp").value = ""; send(v); };
$$(".chips button").forEach(b => b.onclick = () => { if (b.dataset.q) send(b.dataset.q); else { $("#inp").value = b.dataset.fill; $("#inp").focus(); } });

/* ================= Nhắc báo cáo ================= */
async function checkReminder(){
  const now = new Date(), [h, mi] = (cfg.reportTime || "17:30").split(":").map(Number);
  if (document.hidden || now.getHours() * 60 + now.getMinutes() < h * 60 + mi) return;
  const { tla_reminded } = await store.get(["tla_reminded"]);
  if (tla_reminded === today()) return;
  store.set("tla_reminded", today());
  bounce(); say(fill("Đến giờ báo cáo rồi {you} ơi! Bấm vào {self} rồi gõ “báo cáo” nhé 📊"), 15000);
}

/* ================= Xuất / nhập ================= */
$("#exportBtn").onclick = () => {
  const { apiKey, ...safeCfg } = cfg;
  const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([JSON.stringify({ cfg: safeCfg, tasks }, null, 2)], { type: "application/json" }));
  a.download = `tro-ly-ao-${today()}.json`; a.click(); toast("Đã xuất (không kèm API key)");
};
$("#resetPos").onclick = e => { e.preventDefault(); cfg.homeX = cfg.homeY = null; saveCfg(); toast("Đã đưa về góc"); };
$("#importBtn").onclick =() => $("#importFile").click();
$("#importFile").onchange = async e => {
  try { const d = JSON.parse(await e.target.files[0].text());
    if (d.cfg) cfg = { ...DEFAULT, ...d.cfg, apiKey: cfg.apiKey }; if (Array.isArray(d.tasks)) tasks = d.tasks;
    saveCfg(); saveTasks(); syncInputs(); applyCfg(); renderTasks(); toast("Đã nhập dữ liệu");
  } catch { toast("File không hợp lệ"); }
  e.target.value = "";
};
$("#clearChat").onclick = () => { chat = []; store.set("tla_chat", chat); $("#msgs").innerHTML = ""; addMsg("bot", fill(cfg.greeting)); toast("Đã xoá lịch sử"); };
$("#resetBtn").onclick = () => { if (!confirm("Đưa cài đặt về mặc định? (Danh sách việc vẫn giữ nguyên)")) return; cfg = { ...DEFAULT, apiKey: cfg.apiKey }; saveCfg(); syncInputs(); applyCfg(); toast("Đã khôi phục"); };

/* ================= Đồng bộ giữa các tab / các máy ================= */
if (hasChrome) {
  chrome.storage.onChanged.addListener(ch => {
    if (ch.tla_cfg) { cfg = { ...DEFAULT, ...ch.tla_cfg.newValue, apiKey: cfg.apiKey }; if (!root.activeElement) syncInputs(); applyCfg(); }
    if (ch.tla_key) { cfg.apiKey = ch.tla_key.newValue || ""; applyCfg(); }
    if (ch.tla_tasks) { tasks = ch.tla_tasks.newValue || []; renderTasks(); }
    if (ch.tla_chat && !root.activeElement) { chat = ch.tla_chat.newValue || []; $("#msgs").innerHTML = ""; chat.forEach(c => addMsg(c.role, c.text, { noSave: true, copy: c.copy })); }
  });
  chrome.runtime.onMessage.addListener(msg => { if (msg.type === "toggle") openPanel(); });
}

/* ================= Khởi động ================= */
(async () => {
  const d = await store.get(["tla_cfg", "tla_key", "tla_tasks", "tla_chat"]);
  cfg = { ...DEFAULT, ...(d.tla_cfg || {}), apiKey: d.tla_key || "" };
  tasks = d.tla_tasks || []; chat = d.tla_chat || [];
  (document.body || document.documentElement).appendChild(host);
  syncInputs(); bindSettings(); applyCfg(); renderTasks();
  if (chat.length) chat.forEach(c => addMsg(c.role, c.text, { noSave: true, copy: c.copy })); else addMsg("bot", fill(cfg.greeting), { noSave: true });
  requestAnimationFrame(tick);
  checkReminder(); setInterval(checkReminder, 30000);
})();
})();
