import { useState, useEffect, useRef, useCallback } from "react";
import {
  Sun, Calendar as CalIcon, Repeat, Moon, Settings as Cog, Mic,
  Plus, Check, Trash2, X, Bell, ChevronLeft, ChevronRight, Clock,
  Edit3, Dumbbell, BookOpen, Briefcase, Utensils, Phone, ShoppingCart,
  Sparkles, Home, MicOff, Share, PlusSquare, CheckCircle2, Circle
} from "lucide-react";

/* ============================== THEME / STYLE ============================== */
const STYLE = `
@import url('https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400;9..144,500;9..144,600&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap');

:root{
  --bg:#f6f4ef; --paper:#fffdf9; --ink:#2c322e; --ink-soft:#6b7269;
  --line:#e8e3d9; --accent:#4f6b57; --accent-soft:#e8efe8; --accent-ink:#3a5141;
  --shadow:0 1px 2px rgba(44,50,46,.04), 0 8px 24px rgba(44,50,46,.06);
}
*{box-sizing:border-box}
.app{font-family:'Plus Jakarta Sans',system-ui,sans-serif;background:var(--bg);color:var(--ink);
  min-height:100dvh;width:100%;-webkit-font-smoothing:antialiased}
.serif{font-family:'Fraunces',Georgia,serif}
.shell{max-width:520px;margin:0 auto;padding:0 18px 120px;min-height:100dvh}
.header{padding:26px 2px 14px}
.kicker{font-size:13px;letter-spacing:.04em;color:var(--ink-soft);text-transform:uppercase;font-weight:600}
.h1{font-size:30px;font-weight:500;line-height:1.1;margin:4px 0 0}
.card{background:var(--paper);border:1px solid var(--line);border-radius:20px;box-shadow:var(--shadow)}
.section-title{font-size:15px;font-weight:700;display:flex;align-items:center;gap:8px;margin:24px 4px 12px}
.muted{color:var(--ink-soft)}
.btn{border:none;border-radius:14px;font-family:inherit;font-weight:600;cursor:pointer;
  display:inline-flex;align-items:center;justify-content:center;gap:8px;transition:.15s;font-size:15px}
.btn:active{transform:scale(.97)}
.btn-primary{background:var(--accent);color:#fff;padding:14px 18px}
.btn-primary:hover{background:var(--accent-ink)}
.btn-ghost{background:var(--accent-soft);color:var(--accent-ink);padding:12px 16px}
.btn-line{background:transparent;border:1px solid var(--line);color:var(--ink);padding:12px 16px}
.pill{font-size:12px;font-weight:600;padding:4px 10px;border-radius:999px}
.event{display:flex;gap:12px;padding:14px;border-radius:16px;background:var(--paper);
  border:1px solid var(--line);align-items:flex-start;transition:.15s}
.event:hover{border-color:#d8d2c5}
.event.done{opacity:.55}
.event.done .ev-title{text-decoration:line-through}
.swatch{width:6px;border-radius:6px;align-self:stretch;flex:0 0 6px}
.ev-title{font-weight:600;font-size:15px;line-height:1.25}
.ev-time{font-size:12.5px;color:var(--ink-soft);display:flex;align-items:center;gap:5px;margin-top:3px}
.tick{width:26px;height:26px;border-radius:9px;border:1.6px solid var(--line);background:transparent;
  display:flex;align-items:center;justify-content:center;cursor:pointer;flex:0 0 26px}
.tick.on{background:var(--accent);border-color:var(--accent)}
.nav{position:fixed;bottom:0;left:0;right:0;background:rgba(255,253,249,.92);
  backdrop-filter:blur(12px);border-top:1px solid var(--line);z-index:40}
.nav-in{max-width:520px;margin:0 auto;display:flex;justify-content:space-around;padding:8px 6px 22px}
.nav-btn{background:none;border:none;display:flex;flex-direction:column;align-items:center;gap:3px;
  cursor:pointer;color:var(--ink-soft);font-family:inherit;font-size:10.5px;font-weight:600;padding:6px 10px;border-radius:12px}
.nav-btn.active{color:var(--accent)}
.fab{position:fixed;right:calc(50% - 260px + 18px);bottom:96px;z-index:45}
@media(max-width:556px){.fab{right:22px}}
.fab-mic{width:62px;height:62px;border-radius:50%;background:var(--accent);color:#fff;border:none;
  box-shadow:0 8px 22px rgba(79,107,87,.4);cursor:pointer;display:flex;align-items:center;justify-content:center}
.fab-mic.live{background:#c0584f;animation:pulse 1.3s infinite}
@keyframes pulse{0%{box-shadow:0 0 0 0 rgba(192,88,79,.5)}70%{box-shadow:0 0 0 16px rgba(192,88,79,0)}100%{box-shadow:0 0 0 0 rgba(192,88,79,0)}}
.overlay{position:fixed;inset:0;background:rgba(40,44,40,.34);z-index:60;display:flex;align-items:flex-end;justify-content:center}
.sheet{background:var(--paper);width:100%;max-width:520px;border-radius:24px 24px 0 0;padding:22px 20px 30px;
  max-height:92dvh;overflow:auto;animation:up .25s ease}
@keyframes up{from{transform:translateY(40px);opacity:.6}to{transform:translateY(0);opacity:1}}
.field{margin-top:14px}
.label{font-size:12.5px;font-weight:600;color:var(--ink-soft);margin-bottom:6px;display:block}
.input,.area,select.input{width:100%;border:1px solid var(--line);border-radius:13px;padding:13px;
  font-family:inherit;font-size:15px;background:var(--paper);color:var(--ink)}
.input:focus,.area:focus{outline:none;border-color:var(--accent)}
.area{min-height:80px;resize:vertical}
.row{display:flex;gap:10px}
.color-dot{width:30px;height:30px;border-radius:50%;cursor:pointer;border:2px solid transparent}
.color-dot.sel{border-color:var(--ink)}
.toast{position:fixed;left:50%;transform:translateX(-50%);bottom:160px;background:var(--ink);color:#fff;
  padding:12px 18px;border-radius:14px;font-size:14px;z-index:80;box-shadow:var(--shadow);max-width:90%}
.empty{text-align:center;padding:34px 16px;color:var(--ink-soft);font-size:14px}
.dgrid{display:grid;grid-template-columns:repeat(7,1fr);gap:4px}
.dcell{aspect-ratio:1;border-radius:12px;display:flex;flex-direction:column;align-items:center;justify-content:center;
  cursor:pointer;font-size:14px;font-weight:600;position:relative;border:1px solid transparent}
.dcell.other{color:#c4bfb3}
.dcell.today{background:var(--accent-soft);color:var(--accent-ink)}
.dcell.sel{border-color:var(--accent)}
.dots{display:flex;gap:2px;position:absolute;bottom:6px}
.dot{width:4px;height:4px;border-radius:50%}
.seg{display:flex;background:var(--accent-soft);border-radius:13px;padding:3px;gap:3px}
.seg button{flex:1;border:none;background:none;padding:8px;border-radius:10px;font-family:inherit;
  font-weight:600;font-size:13.5px;color:var(--accent-ink);cursor:pointer}
.seg button.on{background:var(--paper);box-shadow:var(--shadow)}
.chip{padding:8px 12px;border-radius:11px;border:1px solid var(--line);background:var(--paper);
  font-size:13px;font-weight:600;cursor:pointer;font-family:inherit;color:var(--ink)}
.chip.on{background:var(--accent);color:#fff;border-color:var(--accent)}
.switch{width:46px;height:28px;border-radius:999px;background:var(--line);position:relative;cursor:pointer;transition:.2s;border:none;flex:0 0 46px}
.switch.on{background:var(--accent)}
.knob{width:22px;height:22px;border-radius:50%;background:#fff;position:absolute;top:3px;left:3px;transition:.2s}
.switch.on .knob{left:21px}
.confirm-heard{background:var(--accent-soft);border-radius:16px;padding:16px;font-size:16px;line-height:1.4}
`;

/* ============================== CATEGORIES ============================== */
const CATS = {
  routine:     { label: "Routine",     color: "#7c9885", Icon: Sparkles },
  work:        { label: "Work/School", color: "#6b8caf", Icon: Briefcase },
  gym:         { label: "Gym",         color: "#c08552", Icon: Dumbbell },
  meal:        { label: "Meal",        color: "#d4a373", Icon: Utensils },
  study:       { label: "Study",       color: "#8b7fa8", Icon: BookOpen },
  appointment: { label: "Appointment", color: "#b07d8b", Icon: CalIcon },
  errand:      { label: "Errand",      color: "#8a96a3", Icon: ShoppingCart },
  call:        { label: "Reminder",    color: "#6fa6a0", Icon: Phone },
};
const CAT_KEYS = Object.keys(CATS);

/* ============================== DATE HELPERS ============================== */
const pad = (n) => String(n).padStart(2, "0");
const toStr = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const todayStr = () => toStr(new Date());
const fromStr = (s) => { const [y, m, d] = s.split("-").map(Number); return new Date(y, m - 1, d); };
const addDays = (s, n) => { const d = fromStr(s); d.setDate(d.getDate() + n); return toStr(d); };
const dow = (s) => fromStr(s).getDay();
const WD = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const WDL = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const MO = ["January","February","March","April","May","June","July","August","September","October","November","December"];

function prettyDate(s) {
  const d = fromStr(s), t = todayStr();
  if (s === t) return "Today";
  if (s === addDays(t, 1)) return "Tomorrow";
  if (s === addDays(t, -1)) return "Yesterday";
  return `${WD[d.getDay()]}, ${MO[d.getMonth()].slice(0,3)} ${d.getDate()}`;
}
function fmtTime(hhmm) {
  if (!hhmm) return "";
  let [h, m] = hhmm.split(":").map(Number);
  const ap = h >= 12 ? "PM" : "AM";
  h = h % 12 || 12;
  return `${h}:${pad(m)} ${ap}`;
}
function nowHHMM() { const d = new Date(); return `${pad(d.getHours())}:${pad(d.getMinutes())}`; }

/* ============================== VOICE PARSER ============================== */
function parseTime(str, eveningHint) {
  const m = str.match(/(\d{1,2})(?::(\d{2}))?\s*(am|pm|a\.m\.|p\.m\.)?/i);
  if (!m) return null;
  let h = parseInt(m[1], 10);
  let min = m[2] ? parseInt(m[2], 10) : 0;
  let ap = m[3] ? m[3].toLowerCase().replace(/\./g, "") : null;
  if (ap === "pm" && h < 12) h += 12;
  else if (ap === "am" && h === 12) h = 0;
  else if (!ap) {
    if (eveningHint && h < 12) h += 12;
    else if (h >= 1 && h <= 6) h += 12; // bare 1-6 → afternoon/evening
    else if (h === 12) h = 12;
  }
  if (h > 23) h = 23;
  return `${pad(h)}:${pad(min)}`;
}

function parseCommand(raw) {
  const text = " " + raw.toLowerCase().trim() + " ";
  const t = todayStr();
  const evening = /tonight|evening|night|pm\b/.test(text);
  let date = t;
  let recurring = false;

  if (/every ?day|each day|daily/.test(text)) recurring = true;
  if (/tomorrow/.test(text)) date = addDays(t, 1);
  else if (/today|tonight/.test(text)) date = t;
  else {
    // next weekday / weekday
    for (let i = 0; i < 7; i++) {
      const name = WDL[i].toLowerCase();
      if (new RegExp(`\\b${name}\\b`).test(text)) {
        let cur = dow(t), target = i, diff = (target - cur + 7) % 7;
        if (diff === 0 || /next/.test(text)) diff = diff === 0 ? 7 : diff;
        date = addDays(t, diff);
        break;
      }
    }
  }

  // time range "from X to Y" / "X to Y"
  let start = null, end = null;
  const range = text.match(/(?:from\s+)?(\d{1,2}(?::\d{2})?\s*(?:am|pm)?)\s*(?:to|until|-|–)\s*(\d{1,2}(?::\d{2})?\s*(?:am|pm)?)/i);
  if (range) {
    end = parseTime(range[2], evening);
    start = parseTime(range[1], evening || (end && parseInt(end) >= 12));
  } else {
    const at = text.match(/at\s+(\d{1,2}(?::\d{2})?\s*(?:am|pm)?)/i);
    if (at) start = parseTime(at[1], evening);
    else {
      const any = text.match(/(\d{1,2}(?::\d{2})?\s*(?:am|pm))/i);
      if (any) start = parseTime(any[1], evening);
    }
  }
  if (start && !end) {
    const [h, m] = start.split(":").map(Number);
    end = `${pad(Math.min(h + 1, 23))}:${pad(m)}`;
  }

  // category guess
  let category = "appointment";
  if (/gym|workout|lift|run|exercise|train/.test(text)) category = "gym";
  else if (/study|homework|read|class|exam|test/.test(text)) category = "study";
  else if (/call|text|email|remind/.test(text)) category = "call";
  else if (/eat|lunch|dinner|breakfast|meal/.test(text)) category = "meal";
  else if (/work|meeting|shift|job/.test(text)) category = "work";
  else if (/buy|store|grocery|errand|pick up|chore|clean|laundry/.test(text)) category = "errand";
  else if (/dentist|doctor|appointment|appt/.test(text)) category = "appointment";

  // title: strip command + date/time words
  let title = raw.trim()
    .replace(/^(add|put|schedule|create|set up|remind me to|remind me|reminder to)\s+/i, "")
    .replace(/\b(every ?day|each day|daily|tomorrow|today|tonight|this evening|next)\b/gi, "")
    .replace(new RegExp(`\\b(${WDL.join("|")})\\b`, "gi"), "")
    .replace(/(?:from\s+)?\d{1,2}(?::\d{2})?\s*(?:am|pm)?\s*(?:to|until|-|–)\s*\d{1,2}(?::\d{2})?\s*(?:am|pm)?/gi, "")
    .replace(/\bat\s+\d{1,2}(?::\d{2})?\s*(?:am|pm)?/gi, "")
    .replace(/\b\d{1,2}(?::\d{2})?\s*(?:am|pm)\b/gi, "")
    .replace(/\s{2,}/g, " ")
    .replace(/^[\s,.-]+|[\s,.-]+$/g, "");
  if (!title) title = CATS[category].label;
  title = title.charAt(0).toUpperCase() + title.slice(1);

  return { title, date, startTime: start || "09:00", endTime: end || "10:00", category, recurring };
}

/* ============================== STORAGE ============================== */
const KEY = "schedule-app-v1";
const DEFAULT_STATE = {
  onboarded: false,
  events: [],
  routines: [],
  completions: {},        // { 'date': { routineId: true } }
  tomorrowPlans: {},       // { 'date': { text, planned } }
  settings: { nightlyEnabled: true, nightlyTime: "19:45", notifications: false },
};

function loadState() {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) return { ...DEFAULT_STATE, ...JSON.parse(raw) };
  } catch (e) { /* no data yet */ }
  return null;
}
function saveState(state) {
  try { localStorage.setItem(KEY, JSON.stringify(state)); }
  catch (e) { console.error("save failed", e); }
}

/* ============================== DEFAULT ROUTINES ============================== */
const SEED_ROUTINES = [
  { title: "Morning routine",   time: "07:00", cat: "routine" },
  { title: "Class / Work block", time: "09:00", cat: "work" },
  { title: "Gym / Workout",     time: "16:00", cat: "gym" },
  { title: "Meals",             time: "12:30", cat: "meal" },
  { title: "Homework / Study",  time: "18:00", cat: "study" },
  { title: "Chores",            time: "20:00", cat: "errand" },
  { title: "Night routine",     time: "21:30", cat: "routine" },
  { title: "Prepare for tomorrow", time: "21:45", cat: "routine" },
];
const newId = () => Math.random().toString(36).slice(2, 10);

/* ============================== APP ============================== */
export default function App() {
  const [state, setState] = useState(() => loadState() || DEFAULT_STATE);
  const [tab, setTab] = useState("today");
  const [toast, setToast] = useState("");
  const [editor, setEditor] = useState(null);     // event being added/edited
  const [routineEditor, setRoutineEditor] = useState(null);
  const [voice, setVoice] = useState(null);        // { listening, heard, parsed }
  const firedRef = useRef(new Set());

  // persist on every change
  useEffect(() => { saveState(state); }, [state]);

  const flash = useCallback((m) => { setToast(m); setTimeout(() => setToast(""), 2600); }, []);
  const patch = (p) => setState((s) => ({ ...s, ...(typeof p === "function" ? p(s) : p) }));

  /* ---- reminder + nightly checker ---- */
  useEffect(() => {
    if (!state) return;
    const iv = setInterval(() => {
      const now = new Date();
      const hm = `${pad(now.getHours())}:${pad(now.getMinutes())}`;
      const tdy = todayStr();
      // event reminders
      state.events.forEach((e) => {
        if (e.date !== tdy || e.completed || !e.reminder || e.reminder === "none") return;
        const off = { attime:0, m5:5, m15:15, m30:30, h1:60 }[e.reminder] ?? 0;
        const [h, m] = e.startTime.split(":").map(Number);
        const fire = new Date(now); fire.setHours(h, m - off, 0, 0);
        const tag = "ev" + e.id + tdy;
        if (Math.abs(fire - now) < 30000 && !firedRef.current.has(tag)) {
          firedRef.current.add(tag);
          notify(`${e.title}`, off ? `in ${off} min · ${fmtTime(e.startTime)}` : `now · ${fmtTime(e.startTime)}`, flash);
        }
      });
      // nightly planning
      if (state.settings.nightlyEnabled) {
        const tag = "nightly" + tdy;
        if (hm === state.settings.nightlyTime && !firedRef.current.has(tag)) {
          firedRef.current.add(tag);
          notify("Plan tomorrow", "Plan tomorrow on your real-life calendar.", flash);
        }
      }
    }, 20000);
    return () => clearInterval(iv);
  }, [state, flash]);

  if (!state.onboarded) return <Onboarding onDone={(payload) => patch({ ...payload, onboarded: true })} />;

  // build today's items = events for date + active routines for that weekday
  const buildDay = (date) => {
    const evs = state.events.filter((e) => e.date === date).map((e) => ({ ...e, kind: "event" }));
    const rts = state.routines.filter((r) => r.active && r.days.includes(dow(date))).map((r) => ({
      kind: "routine", id: r.id, title: r.title, startTime: r.time, endTime: addH(r.time),
      category: r.cat, color: CATS[r.cat].color, notes: r.notes,
      completed: !!(state.completions[date] && state.completions[date][r.id]),
    }));
    return [...evs, ...rts].sort((a, b) => (a.startTime || "").localeCompare(b.startTime || ""));
  };

  const toggleDone = (item, date) => {
    if (item.kind === "routine") {
      patch((s) => {
        const day = { ...(s.completions[date] || {}) };
        day[item.id] = !day[item.id];
        return { completions: { ...s.completions, [date]: day } };
      });
    } else {
      patch((s) => ({ events: s.events.map((e) => e.id === item.id ? { ...e, completed: !e.completed } : e) }));
    }
  };
  const deleteEvent = (id) => patch((s) => ({ events: s.events.filter((e) => e.id !== id) }));
  const saveEvent = (ev) => {
    patch((s) => ({
      events: ev.id && s.events.some((e) => e.id === ev.id)
        ? s.events.map((e) => e.id === ev.id ? ev : e)
        : [...s.events, { ...ev, id: ev.id || newId() }],
    }));
    flash(ev.id && state.events.some((e) => e.id === ev.id) ? "Event updated" : "Added to calendar");
  };

  return (
    <div className="app">
      <style>{STYLE}</style>
      <div className="shell">
        {tab === "today"    && <Today state={state} day={buildDay(todayStr())} onToggle={(i)=>toggleDone(i,todayStr())} onEdit={openEdit} onAdd={()=>setEditor(blank())} goPlan={()=>setTab("plan")} />}
        {tab === "calendar" && <CalendarView state={state} buildDay={buildDay} onToggle={toggleDone} onEdit={openEdit} onAdd={(d)=>setEditor(blank(d))} />}
        {tab === "routines" && <Routines state={state} setEdit={setRoutineEditor} patch={patch} flash={flash} />}
        {tab === "plan"     && <PlanTomorrow state={state} patch={patch} flash={flash} />}
        {tab === "settings" && <SettingsView state={state} patch={patch} flash={flash} />}
      </div>

      {/* mic */}
      <div className="fab">
        <button className={"fab-mic" + (voice?.listening ? " live" : "")} onClick={startVoice} aria-label="Voice add">
          {voice?.listening ? <MicOff size={26}/> : <Mic size={26}/>}
        </button>
      </div>

      {/* bottom nav */}
      <nav className="nav"><div className="nav-in">
        {[["today",Sun,"Today"],["calendar",CalIcon,"Calendar"],["routines",Repeat,"Routines"],["plan",Moon,"Tomorrow"],["settings",Cog,"Settings"]].map(([k,Ic,l])=>(
          <button key={k} className={"nav-btn"+(tab===k?" active":"")} onClick={()=>setTab(k)}>
            <Ic size={21}/>{l}
          </button>
        ))}
      </div></nav>

      {editor && <EventEditor init={editor} onClose={()=>setEditor(null)} onSave={(e)=>{saveEvent(e);setEditor(null);}} onDelete={(id)=>{deleteEvent(id);setEditor(null);flash("Deleted");}} />}
      {routineEditor && <RoutineEditor init={routineEditor} onClose={()=>setRoutineEditor(null)}
        onSave={(r)=>{patch((s)=>({routines:r.id&&s.routines.some(x=>x.id===r.id)?s.routines.map(x=>x.id===r.id?r:x):[...s.routines,{...r,id:r.id||newId()}]}));setRoutineEditor(null);flash("Routine saved");}}
        onDelete={(id)=>{patch((s)=>({routines:s.routines.filter(x=>x.id!==id)}));setRoutineEditor(null);flash("Routine removed");}} />}

      {voice && <VoiceSheet voice={voice} setVoice={setVoice} onConfirm={(p)=>{saveEvent(toEvent(p));setVoice(null);}} onEdit={(p)=>{setEditor(toEvent(p));setVoice(null);}} />}

      {toast && <div className="toast">{toast}</div>}
    </div>
  );

  function openEdit(item) {
    if (item.kind === "routine") { setTab("routines"); flash("Edit recurring items in Routines"); return; }
    setEditor({ ...item });
  }
  function startVoice() {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) { setVoice({ listening:false, heard:"", parsed:null, noSupport:true }); return; }
    const rec = new SR();
    rec.lang = "en-US"; rec.interimResults = false; rec.maxAlternatives = 1;
    setVoice({ listening:true, heard:"", parsed:null });
    rec.onresult = (e) => {
      const said = e.results[0][0].transcript;
      setVoice({ listening:false, heard:said, parsed:parseCommand(said) });
    };
    rec.onerror = () => setVoice({ listening:false, heard:"", parsed:null, error:true });
    rec.onend = () => setVoice((v)=> v && v.listening ? { ...v, listening:false } : v);
    rec.start();
  }
}

const addH = (hhmm) => { const [h,m]=hhmm.split(":").map(Number); return `${pad(Math.min(h+1,23))}:${pad(m)}`; };
const blank = (date) => ({ id:null, title:"", description:"", date:date||todayStr(), startTime:"09:00", endTime:"10:00", category:"appointment", reminder:"m15", completed:false });
const toEvent = (p) => ({ id:null, title:p.title, description:"", date:p.date, startTime:p.startTime, endTime:p.endTime, category:p.category, reminder:"m15", completed:false });

function notify(title, body, flash) {
  try {
    if ("Notification" in window && Notification.permission === "granted") {
      new Notification(title, { body }); return;
    }
  } catch (e) {}
  flash(`🔔 ${title} — ${body}`);
}

/* ============================== BOOT ============================== */
function Boot() {
  return (<div className="app"><style>{STYLE}</style>
    <div className="shell" style={{display:"flex",alignItems:"center",justifyContent:"center"}}>
      <div className="muted" style={{marginTop:"40dvh"}}>Loading your schedule…</div>
    </div></div>);
}

/* ============================== ONBOARDING ============================== */
function Onboarding({ onDone }) {
  const [step, setStep] = useState(0);
  const [wake, setWake] = useState("07:00");
  const [work, setWork] = useState("09:00");
  const [gym, setGym] = useState("16:00");
  const [study, setStudy] = useState("18:00");
  const [bed, setBed] = useState("22:00");
  const [picked, setPicked] = useState(SEED_ROUTINES.map((r) => r.title));
  const [nightly, setNightly] = useState(true);

  const toggle = (t) => setPicked((p) => p.includes(t) ? p.filter((x)=>x!==t) : [...p, t]);

  const finish = (notifGranted) => {
    const timeFor = (t) => {
      if (/morning/i.test(t)) return wake;
      if (/class|work/i.test(t)) return work;
      if (/gym|workout/i.test(t)) return gym;
      if (/homework|study/i.test(t)) return study;
      if (/night routine/i.test(t)) return bed;
      const seed = SEED_ROUTINES.find((s)=>s.title===t); return seed?seed.time:"08:00";
    };
    const routines = SEED_ROUTINES.filter((s)=>picked.includes(s.title)).map((s)=>({
      id:newId(), title:s.title, time:timeFor(s.title), cat:s.cat,
      days:[0,1,2,3,4,5,6], reminderEnabled:true, reminderTime:"m15", notes:"", active:true,
    }));
    onDone({ routines, settings:{ nightlyEnabled:nightly, nightlyTime:"19:45", notifications:notifGranted } });
  };

  const askNotif = () => {
    if ("Notification" in window) Notification.requestPermission().then((p)=>finish(p==="granted")).catch(()=>finish(false));
    else finish(false);
  };

  return (
    <div className="app"><style>{STYLE}</style>
      <div className="shell" style={{paddingBottom:40}}>
        <div className="header">
          <div className="kicker">Step {step+1} of 4</div>
          <h1 className="h1 serif">{["Welcome","Your day, roughly","Pick your routines","Stay on track"][step]}</h1>
        </div>

        {step===0 && <div className="card" style={{padding:22}}>
          <p style={{lineHeight:1.5,margin:0}}>Let's set up a calendar built around your real routine. Takes about a minute, and you can change everything later.</p>
          <button className="btn btn-primary" style={{width:"100%",marginTop:20}} onClick={()=>setStep(1)}>Get started</button>
        </div>}

        {step===1 && <div className="card" style={{padding:20}}>
          <TimeField label="I usually wake up at" v={wake} set={setWake}/>
          <TimeField label="Class / work starts around" v={work} set={setWork}/>
          <TimeField label="I work out around" v={gym} set={setGym}/>
          <TimeField label="I study around" v={study} set={setStudy}/>
          <TimeField label="I go to bed around" v={bed} set={setBed}/>
          <button className="btn btn-primary" style={{width:"100%",marginTop:18}} onClick={()=>setStep(2)}>Next</button>
        </div>}

        {step===2 && <div className="card" style={{padding:20}}>
          <p className="muted" style={{margin:"0 0 14px",fontSize:14}}>Tap the things you do most days. They'll appear on your calendar automatically.</p>
          <div style={{display:"flex",flexWrap:"wrap",gap:8}}>
            {SEED_ROUTINES.map((r)=>(
              <button key={r.title} className={"chip"+(picked.includes(r.title)?" on":"")} onClick={()=>toggle(r.title)}>{r.title}</button>
            ))}
          </div>
          <button className="btn btn-primary" style={{width:"100%",marginTop:20}} onClick={()=>setStep(3)}>Next</button>
        </div>}

        {step===3 && <div className="card" style={{padding:20}}>
          <div style={{display:"flex",alignItems:"center",gap:12,padding:"6px 0 14px"}}>
            <Moon size={20} style={{color:"var(--accent)"}}/>
            <div style={{flex:1}}>
              <div style={{fontWeight:600}}>Nightly planning reminder</div>
              <div className="muted" style={{fontSize:13}}>Each night ~7:45 PM: "Plan tomorrow."</div>
            </div>
            <button className={"switch"+(nightly?" on":"")} onClick={()=>setNightly(!nightly)}><span className="knob"/></button>
          </div>
          <p className="muted" style={{fontSize:14,lineHeight:1.5}}>Last step: turn on notifications so reminders can reach you.</p>
          <button className="btn btn-primary" style={{width:"100%",marginTop:8}} onClick={askNotif}><Bell size={18}/>Enable notifications & finish</button>
          <button className="btn btn-line" style={{width:"100%",marginTop:10}} onClick={()=>finish(false)}>Skip for now</button>
        </div>}
      </div>
    </div>
  );
}
function TimeField({label,v,set}){return(<div className="field"><label className="label">{label}</label>
  <input className="input" type="time" value={v} onChange={(e)=>set(e.target.value)}/></div>);}

/* ============================== TODAY DASHBOARD ============================== */
function Today({ state, day, onToggle, onEdit, onAdd, goPlan }) {
  const now = new Date();
  const greet = now.getHours()<12?"Good morning":now.getHours()<18?"Good afternoon":"Good evening";
  const routines = day.filter((i)=>i.kind==="routine");
  const doneCount = day.filter((i)=>i.completed).length;
  const upcoming = day.filter((i)=>!i.completed && i.startTime>=nowHHMM()).slice(0,3);

  return (<>
    <div className="header">
      <div className="kicker">{WDL[now.getDay()]} · {MO[now.getMonth()]} {now.getDate()}</div>
      <h1 className="h1 serif">{greet}.</h1>
    </div>

    <div className="card" style={{padding:18,display:"flex",gap:14,alignItems:"center"}}>
      <div style={{width:52,height:52,borderRadius:14,background:"var(--accent-soft)",display:"flex",alignItems:"center",justifyContent:"center"}}>
        <Sun size={24} style={{color:"var(--accent)"}}/>
      </div>
      <div style={{flex:1}}>
        <div style={{fontWeight:700,fontSize:16}}>{day.length} things today</div>
        <div className="muted" style={{fontSize:13.5}}>{doneCount} done · {day.length-doneCount} to go</div>
      </div>
      <button className="btn btn-ghost" onClick={onAdd}><Plus size={17}/>Add</button>
    </div>

    {upcoming.length>0 && <>
      <div className="section-title"><Clock size={16}/>Up next</div>
      {upcoming.map((i)=><EventRow key={i.kind+i.id} item={i} onToggle={()=>onToggle(i)} onEdit={()=>onEdit(i)}/>)}
    </>}

    <div className="section-title"><CalIcon size={16}/>Today's schedule</div>
    {day.length===0
      ? <div className="card empty">Nothing scheduled. Tap the mic or "Add" to start.</div>
      : day.map((i)=><EventRow key={i.kind+i.id} item={i} onToggle={()=>onToggle(i)} onEdit={()=>onEdit(i)}/>)}

    {routines.length>0 && <>
      <div className="section-title"><Repeat size={16}/>Daily routine</div>
      <div className="card" style={{padding:8}}>
        {routines.map((r)=>(
          <div key={r.id} className="event" style={{border:"none",boxShadow:"none",padding:"10px 8px"}}>
            <button className={"tick"+(r.completed?" on":"")} onClick={()=>onToggle(r)}>{r.completed&&<Check size={15} color="#fff"/>}</button>
            <div style={{flex:1}}>
              <div className="ev-title" style={{textDecoration:r.completed?"line-through":"none",opacity:r.completed?.55:1}}>{r.title}</div>
              <div className="ev-time">{fmtTime(r.startTime)}</div>
            </div>
          </div>
        ))}
      </div>
    </>}

    <button className="card" onClick={goPlan} style={{width:"100%",padding:18,marginTop:24,display:"flex",alignItems:"center",gap:14,cursor:"pointer",textAlign:"left",fontFamily:"inherit"}}>
      <Moon size={22} style={{color:"var(--accent)"}}/>
      <div style={{flex:1}}><div style={{fontWeight:700,fontSize:15}}>Plan tomorrow</div>
        <div className="muted" style={{fontSize:13}}>Set up the day ahead</div></div>
      <ChevronRight size={20} className="muted"/>
    </button>
  </>);
}

function EventRow({ item, onToggle, onEdit }) {
  const C = CATS[item.category] || CATS.appointment;
  const Icon = C.Icon;
  return (
    <div className={"event"+(item.completed?" done":"")} style={{marginBottom:8}}>
      <div className="swatch" style={{background:item.color||C.color}}/>
      <button className={"tick"+(item.completed?" on":"")} onClick={onToggle}>{item.completed&&<Check size={15} color="#fff"/>}</button>
      <div style={{flex:1,cursor:"pointer"}} onClick={onEdit}>
        <div className="ev-title">{item.title}</div>
        <div className="ev-time">
          <Icon size={13}/>{fmtTime(item.startTime)}{item.endTime?` – ${fmtTime(item.endTime)}`:""}
          {item.kind==="routine" && <span className="pill" style={{background:"var(--accent-soft)",color:"var(--accent-ink)",marginLeft:6}}>daily</span>}
        </div>
      </div>
    </div>
  );
}

/* ============================== CALENDAR ============================== */
function CalendarView({ state, buildDay, onToggle, onEdit, onAdd }) {
  const [mode, setMode] = useState("day");
  const [sel, setSel] = useState(todayStr());
  const [cursor, setCursor] = useState(() => { const d=fromStr(todayStr()); d.setDate(1); return d; });

  return (<>
    <div className="header"><div className="kicker">Calendar</div><h1 className="h1 serif">{prettyDate(sel)}</h1></div>
    <div className="seg" style={{marginBottom:18}}>
      {["day","week","month"].map((m)=><button key={m} className={mode===m?"on":""} onClick={()=>setMode(m)}>{m[0].toUpperCase()+m.slice(1)}</button>)}
    </div>

    {mode==="day" && <DayMode sel={sel} setSel={setSel} buildDay={buildDay} onToggle={onToggle} onEdit={onEdit} onAdd={onAdd}/>}
    {mode==="week" && <WeekMode sel={sel} setSel={setSel} buildDay={buildDay} onToggle={onToggle} onEdit={onEdit}/>}
    {mode==="month" && <MonthMode cursor={cursor} setCursor={setCursor} sel={sel} setSel={setSel} buildDay={buildDay} onEdit={onEdit} onAdd={onAdd}/>}
  </>);
}

function DayMode({ sel, setSel, buildDay, onToggle, onEdit, onAdd }) {
  const items = buildDay(sel);
  return (<>
    <div className="row" style={{alignItems:"center",marginBottom:14}}>
      <button className="btn btn-line" style={{padding:12}} onClick={()=>setSel(addDays(sel,-1))}><ChevronLeft size={18}/></button>
      <div style={{flex:1,textAlign:"center",fontWeight:600}}>{WDL[dow(sel)]}</div>
      <button className="btn btn-line" style={{padding:12}} onClick={()=>setSel(addDays(sel,1))}><ChevronRight size={18}/></button>
    </div>
    <button className="btn btn-ghost" style={{width:"100%",marginBottom:14}} onClick={()=>onAdd(sel)}><Plus size={17}/>Add to this day</button>
    {items.length===0?<div className="card empty">Nothing scheduled.</div>
      :items.map((i)=><EventRow key={i.kind+i.id} item={i} onToggle={()=>onToggle(i,sel)} onEdit={()=>onEdit(i)}/>)}
  </>);
}

function WeekMode({ sel, setSel, buildDay, onToggle, onEdit }) {
  const start = addDays(sel, -dow(sel));
  const days = Array.from({length:7},(_,i)=>addDays(start,i));
  return (<>
    <div className="row" style={{alignItems:"center",marginBottom:14}}>
      <button className="btn btn-line" style={{padding:12}} onClick={()=>setSel(addDays(sel,-7))}><ChevronLeft size={18}/></button>
      <div style={{flex:1,textAlign:"center",fontWeight:600,fontSize:14}}>{prettyDate(days[0])} – {prettyDate(days[6])}</div>
      <button className="btn btn-line" style={{padding:12}} onClick={()=>setSel(addDays(sel,7))}><ChevronRight size={18}/></button>
    </div>
    {days.map((d)=>{ const items=buildDay(d); return (
      <div key={d} style={{marginBottom:18}}>
        <div className="section-title" style={{margin:"0 4px 8px",color:d===todayStr()?"var(--accent)":"var(--ink)"}}>
          {WDL[dow(d)]} <span className="muted" style={{fontWeight:500}}>· {fromStr(d).getDate()}</span>
        </div>
        {items.length===0?<div className="muted" style={{fontSize:13,padding:"0 6px 4px"}}>—</div>
          :items.map((i)=><EventRow key={i.kind+i.id} item={i} onToggle={()=>onToggle(i,d)} onEdit={()=>onEdit(i)}/>)}
      </div>);})}
  </>);
}

function MonthMode({ cursor, setCursor, sel, setSel, buildDay, onEdit, onAdd }) {
  const y=cursor.getFullYear(), m=cursor.getMonth();
  const first=new Date(y,m,1), startPad=first.getDay();
  const cells=[];
  for(let i=0;i<42;i++){ const d=new Date(y,m,1-startPad+i); cells.push(d); }
  const items=buildDay(sel);
  return (<>
    <div className="row" style={{alignItems:"center",marginBottom:14}}>
      <button className="btn btn-line" style={{padding:12}} onClick={()=>setCursor(new Date(y,m-1,1))}><ChevronLeft size={18}/></button>
      <div style={{flex:1,textAlign:"center",fontWeight:600}}>{MO[m]} {y}</div>
      <button className="btn btn-line" style={{padding:12}} onClick={()=>setCursor(new Date(y,m+1,1))}><ChevronRight size={18}/></button>
    </div>
    <div className="card" style={{padding:12}}>
      <div className="dgrid" style={{marginBottom:6}}>{WD.map((d)=><div key={d} className="muted" style={{textAlign:"center",fontSize:11,fontWeight:600}}>{d[0]}</div>)}</div>
      <div className="dgrid">{cells.map((d,i)=>{ const ds=toStr(d); const dItems=buildDay(ds);
        const cls=["dcell",d.getMonth()!==m?"other":"",ds===todayStr()?"today":"",ds===sel?"sel":""].join(" ");
        return (<div key={i} className={cls} onClick={()=>setSel(ds)}>
          {d.getDate()}
          <div className="dots">{dItems.slice(0,3).map((it,j)=><span key={j} className="dot" style={{background:it.color||CATS[it.category].color}}/>)}</div>
        </div>);})}</div>
    </div>
    <div className="section-title" style={{justifyContent:"space-between"}}>
      <span>{prettyDate(sel)}</span>
      <button className="btn btn-ghost" style={{padding:"7px 12px",fontSize:13}} onClick={()=>onAdd(sel)}><Plus size={15}/>Add</button>
    </div>
    {items.length===0?<div className="card empty">Nothing scheduled.</div>
      :items.map((i)=><EventRow key={i.kind+i.id} item={i} onToggle={()=>{}} onEdit={()=>onEdit(i)}/>)}
  </>);
}

/* ============================== ROUTINES ============================== */
function Routines({ state, setEdit, flash }) {
  return (<>
    <div className="header"><div className="kicker">Everyday routine</div><h1 className="h1 serif">Daily habits</h1></div>
    <p className="muted" style={{margin:"0 4px 16px",fontSize:14,lineHeight:1.5}}>These show up on your calendar automatically on the days you choose.</p>
    <button className="btn btn-primary" style={{width:"100%",marginBottom:16}} onClick={()=>setEdit(blankRoutine())}><Plus size={18}/>New routine</button>
    {state.routines.length===0?<div className="card empty">No routines yet.</div>
      :state.routines.map((r)=>{ const C=CATS[r.cat]; const Icon=C.Icon; return (
        <div key={r.id} className="event" style={{marginBottom:8,alignItems:"center"}} onClick={()=>setEdit(r)}>
          <div className="swatch" style={{background:C.color}}/>
          <div style={{width:38,height:38,borderRadius:11,background:C.color+"22",display:"flex",alignItems:"center",justifyContent:"center"}}>
            <Icon size={18} style={{color:C.color}}/>
          </div>
          <div style={{flex:1}}>
            <div className="ev-title" style={{opacity:r.active?1:.5}}>{r.title}</div>
            <div className="ev-time">{fmtTime(r.time)} · {r.days.length===7?"Every day":r.days.map((d)=>WD[d]).join(" ")}</div>
          </div>
          {!r.active && <span className="pill muted" style={{background:"var(--line)"}}>off</span>}
          <Edit3 size={16} className="muted"/>
        </div>);})}
  </>);
}
const blankRoutine = () => ({ id:null, title:"", time:"08:00", cat:"routine", days:[0,1,2,3,4,5,6], reminderEnabled:true, reminderTime:"m15", notes:"", active:true });

function RoutineEditor({ init, onClose, onSave, onDelete }) {
  const [r, setR] = useState(init);
  const up=(k,v)=>setR((s)=>({...s,[k]:v}));
  const toggleDay=(d)=>setR((s)=>({...s,days:s.days.includes(d)?s.days.filter(x=>x!==d):[...s.days,d].sort()}));
  return (<div className="overlay" onClick={onClose}><div className="sheet" onClick={(e)=>e.stopPropagation()}>
    <SheetHead title={init.id?"Edit routine":"New routine"} onClose={onClose}/>
    <div className="field"><label className="label">Name</label>
      <input className="input" value={r.title} placeholder="e.g. Morning routine" onChange={(e)=>up("title",e.target.value)}/></div>
    <div className="row"><div className="field" style={{flex:1}}><label className="label">Time</label>
      <input className="input" type="time" value={r.time} onChange={(e)=>up("time",e.target.value)}/></div></div>
    <CatPicker value={r.cat} onChange={(c)=>up("cat",c)}/>
    <div className="field"><label className="label">Days</label>
      <div style={{display:"flex",gap:6}}>{WD.map((d,i)=><button key={i} className={"chip"+(r.days.includes(i)?" on":"")} style={{flex:1,padding:"9px 0"}} onClick={()=>toggleDay(i)}>{d[0]}</button>)}</div></div>
    <div className="field"><label className="label">Notes</label>
      <textarea className="area" value={r.notes} onChange={(e)=>up("notes",e.target.value)}/></div>
    <ToggleRow label="Reminder" sub="Notify before this routine" on={r.reminderEnabled} set={(v)=>up("reminderEnabled",v)}/>
    {r.reminderEnabled && <ReminderPicker value={r.reminderTime} onChange={(v)=>up("reminderTime",v)}/>}
    <ToggleRow label="Active" sub="Show on calendar" on={r.active} set={(v)=>up("active",v)}/>
    <button className="btn btn-primary" style={{width:"100%",marginTop:18}} disabled={!r.title.trim()} onClick={()=>onSave(r)}>Save routine</button>
    {init.id && <button className="btn btn-line" style={{width:"100%",marginTop:10,color:"#b5524a"}} onClick={()=>onDelete(init.id)}><Trash2 size={16}/>Delete</button>}
  </div></div>);
}

/* ============================== EVENT EDITOR ============================== */
function EventEditor({ init, onClose, onSave, onDelete }) {
  const [e, setE] = useState(init);
  const up=(k,v)=>setE((s)=>({...s,[k]:v}));
  return (<div className="overlay" onClick={onClose}><div className="sheet" onClick={(ev)=>ev.stopPropagation()}>
    <SheetHead title={init.id?"Edit event":"New event"} onClose={onClose}/>
    <div className="field"><label className="label">Title</label>
      <input className="input" autoFocus value={e.title} placeholder="What is it?" onChange={(x)=>up("title",x.target.value)}/></div>
    <div className="field"><label className="label">Date</label>
      <input className="input" type="date" value={e.date} onChange={(x)=>up("date",x.target.value)}/></div>
    <div className="row">
      <div className="field" style={{flex:1}}><label className="label">Start</label>
        <input className="input" type="time" value={e.startTime} onChange={(x)=>up("startTime",x.target.value)}/></div>
      <div className="field" style={{flex:1}}><label className="label">End</label>
        <input className="input" type="time" value={e.endTime} onChange={(x)=>up("endTime",x.target.value)}/></div>
    </div>
    <CatPicker value={e.category} onChange={(c)=>up("category",c)}/>
    <div className="field"><label className="label">Notes</label>
      <textarea className="area" value={e.description} onChange={(x)=>up("description",x.target.value)}/></div>
    <div className="field"><label className="label">Reminder</label>
      <ReminderPicker value={e.reminder} onChange={(v)=>up("reminder",v)} allowNone/></div>
    <button className="btn btn-primary" style={{width:"100%",marginTop:18}} disabled={!e.title.trim()} onClick={()=>onSave({...e,color:CATS[e.category].color})}>Save event</button>
    {init.id && <button className="btn btn-line" style={{width:"100%",marginTop:10,color:"#b5524a"}} onClick={()=>onDelete(init.id)}><Trash2 size={16}/>Delete</button>}
  </div></div>);
}

function CatPicker({ value, onChange }) {
  return (<div className="field"><label className="label">Category</label>
    <div style={{display:"flex",flexWrap:"wrap",gap:7}}>
      {CAT_KEYS.map((k)=>{ const C=CATS[k]; const Icon=C.Icon; const on=value===k;
        return (<button key={k} className="chip" onClick={()=>onChange(k)} style={on?{background:C.color,color:"#fff",borderColor:C.color}:{}}>
          <span style={{display:"inline-flex",alignItems:"center",gap:5}}><Icon size={13}/>{C.label}</span></button>);})}
    </div></div>);
}
function ReminderPicker({ value, onChange, allowNone }) {
  const opts=[["attime","At time"],["m5","5 min"],["m15","15 min"],["m30","30 min"],["h1","1 hour"]];
  if(allowNone) opts.unshift(["none","None"]);
  return (<div style={{display:"flex",flexWrap:"wrap",gap:7}}>
    {opts.map(([k,l])=><button key={k} className={"chip"+(value===k?" on":"")} onClick={()=>onChange(k)}>{l}</button>)}
  </div>);
}
function ToggleRow({label,sub,on,set}){return(<div className="field" style={{display:"flex",alignItems:"center",gap:12}}>
  <div style={{flex:1}}><div style={{fontWeight:600,fontSize:14.5}}>{label}</div><div className="muted" style={{fontSize:13}}>{sub}</div></div>
  <button className={"switch"+(on?" on":"")} onClick={()=>set(!on)}><span className="knob"/></button></div>);}
function SheetHead({title,onClose}){return(<div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:4}}>
  <h2 className="serif" style={{fontSize:22,fontWeight:500,margin:0}}>{title}</h2>
  <button className="btn btn-line" style={{padding:9,borderRadius:11}} onClick={onClose}><X size={18}/></button></div>);}

/* ============================== VOICE SHEET ============================== */
function VoiceSheet({ voice, setVoice, onConfirm, onEdit }) {
  const close=()=>setVoice(null);
  return (<div className="overlay" onClick={close}><div className="sheet" onClick={(e)=>e.stopPropagation()}>
    <SheetHead title="Voice add" onClose={close}/>
    {voice.noSupport && <p className="muted" style={{lineHeight:1.5}}>Voice input isn't supported in this browser. Try Safari on iPhone or Chrome, or add events manually.</p>}
    {voice.error && <p className="muted">Didn't catch that. Tap the mic to try again.</p>}
    {voice.listening && <div style={{textAlign:"center",padding:"30px 0"}}>
      <div className="fab-mic live" style={{margin:"0 auto",pointerEvents:"none"}}><Mic size={26}/></div>
      <p className="muted" style={{marginTop:18}}>Listening… say something like<br/>"Add gym tomorrow at 10 AM"</p>
    </div>}
    {voice.parsed && !voice.listening && <>
      <div className="confirm-heard">
        <div className="muted" style={{fontSize:12.5,marginBottom:6,textTransform:"uppercase",letterSpacing:".04em",fontWeight:600}}>I heard</div>
        <strong>{voice.parsed.title}</strong> on {prettyDate(voice.parsed.date)} at {fmtTime(voice.parsed.startTime)}
        {voice.parsed.recurring && <span className="pill" style={{background:"#fff",marginLeft:6}}>repeats daily</span>}
        <div className="muted" style={{fontSize:13,marginTop:8,fontStyle:"italic"}}>"{voice.heard}"</div>
      </div>
      <p className="muted" style={{fontSize:13.5,margin:"14px 4px"}}>Add this to your calendar?</p>
      <button className="btn btn-primary" style={{width:"100%"}} onClick={()=>onConfirm(voice.parsed)}><Check size={18}/>Add it</button>
      <div className="row" style={{marginTop:10}}>
        <button className="btn btn-line" style={{flex:1}} onClick={()=>onEdit(voice.parsed)}><Edit3 size={16}/>Edit</button>
        <button className="btn btn-line" style={{flex:1}} onClick={close}>Cancel</button>
      </div>
    </>}
  </div></div>);
}

/* ============================== PLAN TOMORROW ============================== */
function PlanTomorrow({ state, patch, flash }) {
  const tmr = addDays(todayStr(), 1);
  const existing = state.tomorrowPlans[tmr] || { text:"", planned:false };
  const [text, setText] = useState(existing.text);
  const planned = existing.planned;
  const save = (mark) => {
    patch((s)=>({ tomorrowPlans:{ ...s.tomorrowPlans, [tmr]:{ text, planned:mark } } }));
    flash(mark?"Tomorrow planned ✓":"Saved");
  };
  return (<>
    <div className="header"><div className="kicker">{WDL[dow(tmr)]} · {MO[fromStr(tmr).getMonth()]} {fromStr(tmr).getDate()}</div>
      <h1 className="h1 serif">Plan tomorrow</h1></div>
    <div className="card" style={{padding:18,display:"flex",gap:12,alignItems:"center",marginBottom:16}}>
      <Moon size={22} style={{color:"var(--accent)"}}/>
      <p style={{margin:0,fontSize:14,lineHeight:1.5,flex:1}}>Write out how you want tomorrow to go. Brain-dump it here, then mark it planned.</p>
    </div>
    <textarea className="area card" style={{minHeight:200,padding:16,fontSize:15,lineHeight:1.6}} value={text}
      placeholder={"6:30 — wake, water\n9:00 — class\n4:00 — gym\n6:00 — study, finish reading\n…"} onChange={(e)=>setText(e.target.value)}/>
    <button className="btn btn-primary" style={{width:"100%",marginTop:14}} onClick={()=>save(true)}>
      {planned?<><CheckCircle2 size={18}/>Planned — update</>:<><Check size={18}/>Mark tomorrow as planned</>}</button>
    <button className="btn btn-line" style={{width:"100%",marginTop:10}} onClick={()=>save(false)}>Save draft</button>
    {planned && <div className="card" style={{padding:14,marginTop:16,display:"flex",gap:10,alignItems:"center",background:"var(--accent-soft)",border:"none"}}>
      <CheckCircle2 size={20} style={{color:"var(--accent)"}}/><span style={{fontWeight:600,fontSize:14}}>You're set for tomorrow.</span></div>}
  </>);
}

/* ============================== SETTINGS ============================== */
function SettingsView({ state, patch, flash }) {
  const s=state.settings;
  const setS=(k,v)=>patch((st)=>({settings:{...st.settings,[k]:v}}));
  const askNotif=()=>{
    if("Notification" in window) Notification.requestPermission().then((p)=>{setS("notifications",p==="granted");flash(p==="granted"?"Notifications on":"Notifications blocked");}).catch(()=>{});
    else flash("Not supported in this browser");
  };
  const isIOS = /iphone|ipad/i.test(navigator.userAgent);
  return (<>
    <div className="header"><div className="kicker">Settings</div><h1 className="h1 serif">Settings</h1></div>

    <div className="section-title"><Moon size={16}/>Nightly planning</div>
    <div className="card" style={{padding:16}}>
      <ToggleRow label="Nightly reminder" sub={'"Plan tomorrow on your real-life calendar."'} on={s.nightlyEnabled} set={(v)=>setS("nightlyEnabled",v)}/>
      {s.nightlyEnabled && <div className="field"><label className="label">Reminder time</label>
        <input className="input" type="time" value={s.nightlyTime} onChange={(e)=>setS("nightlyTime",e.target.value)}/></div>}
    </div>

    <div className="section-title"><Bell size={16}/>Notifications</div>
    <div className="card" style={{padding:16}}>
      <p className="muted" style={{margin:"0 0 12px",fontSize:14,lineHeight:1.5}}>
        Notifications let the app remind you before events and routines, and send your nightly planning nudge. They work while the app is open in your browser.</p>
      <button className="btn btn-primary" style={{width:"100%"}} onClick={askNotif}>
        <Bell size={17}/>{s.notifications?"Notifications enabled":"Enable notifications"}</button>
    </div>

    <div className="section-title"><Share size={16}/>Add to iPhone Home Screen</div>
    <div className="card" style={{padding:16}}>
      <ol style={{margin:0,paddingLeft:18,fontSize:14,lineHeight:1.7}}>
        <li>Open this app in <strong>Safari</strong> on your iPhone.</li>
        <li>Tap the <strong>Share</strong> button <Share size={13} style={{verticalAlign:"-2px"}}/> at the bottom.</li>
        <li>Choose <strong>Add to Home Screen</strong> <PlusSquare size={13} style={{verticalAlign:"-2px"}}/>.</li>
        <li>Tap <strong>Add</strong>. It opens full-screen like a normal app.</li>
      </ol>
      {!isIOS && <p className="muted" style={{fontSize:12.5,marginTop:10,marginBottom:0}}>Open on your iPhone in Safari to do this.</p>}
    </div>

    <div className="section-title"><Trash2 size={16}/>Data</div>
    <div className="card" style={{padding:16}}>
      <p className="muted" style={{margin:"0 0 12px",fontSize:14}}>Your calendar is saved privately to you.</p>
      <button className="btn btn-line" style={{width:"100%",color:"#b5524a"}} onClick={()=>{
        if(confirm("Reset everything? This clears all events and routines.")){
          patch(()=>({...DEFAULT_STATE,onboarded:false}));flash("Reset done");
        }}}><Trash2 size={16}/>Reset all data</button>
    </div>
    <div style={{height:20}}/>
  </>);
}
