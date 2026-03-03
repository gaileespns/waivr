import { useState, useEffect } from "react";

const ACCENT = "#00f5a0";
const BG = "#080b10";
const SURFACE = "#0e1219";
const SURFACE2 = "#141921";
const MUTED = "#5a6580";
const TEXT = "#e8edf5";
const ORANGE = "#ff6b35";
const BLUE = "#00c8ff";

function StatusBar() {
  const [time, setTime] = useState("9:41");
  useEffect(() => {
    const update = () => {
      const d = new Date();
      setTime(d.toLocaleTimeString("en-PH", { hour: "2-digit", minute: "2-digit" }));
    };
    update();
    const i = setInterval(update, 1000);
    return () => clearInterval(i);
  }, []);
  return (
    <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", padding:"14px 24px 8px", fontSize:13, fontWeight:600, color:TEXT, position:"relative", flexShrink:0 }}>
      <span>{time}</span>
      <div style={{ width:110, height:28, background:BG, borderRadius:20, position:"absolute", left:"50%", transform:"translateX(-50%)", top:8, border:"1px solid rgba(255,255,255,0.1)" }} />
      <div style={{ display:"flex", gap:5, alignItems:"center", fontSize:12 }}>
        <span>▲▲▲</span><span>●</span><span>🔋</span>
      </div>
    </div>
  );
}

function HomeScreen({ onNavigate }) {
  const txns = [
    { name:"Maria Santos", type:"InstaPay", amount:"-₱500", fee:"₱0", sponsored:true, time:"2m ago", av:"MS", c:ACCENT },
    { name:"Carlo Reyes",  type:"PESONet",  amount:"-₱1,200", fee:"₱25", sponsored:false, time:"1h ago", av:"CR", c:BLUE },
    { name:"Juana DC",     type:"InstaPay", amount:"-₱250", fee:"₱0", sponsored:true, time:"3h ago", av:"JD", c:ORANGE },
  ];
  return (
    <div style={{ flex:1, overflowY:"auto", paddingBottom:100, color:TEXT }}>
      <div style={{ padding:"8px 24px 0", display:"flex", justifyContent:"space-between", alignItems:"center" }}>
        <div>
          <div style={{ fontSize:11, color:MUTED, fontFamily:"'DM Mono',monospace", letterSpacing:1, textTransform:"uppercase" }}>Good morning</div>
          <div style={{ fontSize:22, fontWeight:800, fontFamily:"'Syne',sans-serif", letterSpacing:-0.5 }}>Juan dela Cruz</div>
        </div>
        <div style={{ width:42, height:42, borderRadius:"50%", background:`linear-gradient(135deg,${ACCENT},${BLUE})`, display:"flex", alignItems:"center", justifyContent:"center", fontWeight:800, fontSize:14, color:"#000" }}>JD</div>
      </div>
      <div style={{ margin:"20px 24px 0", background:"linear-gradient(135deg,#0e1f18,#0a1628)", border:"1px solid rgba(0,245,160,0.15)", borderRadius:24, padding:"24px 24px 20px", position:"relative", overflow:"hidden" }}>
        <div style={{ position:"absolute", top:-40, right:-40, width:140, height:140, borderRadius:"50%", background:"rgba(0,245,160,0.06)", filter:"blur(30px)", pointerEvents:"none" }} />
        <div style={{ fontSize:11, color:MUTED, fontFamily:"'DM Mono',monospace", letterSpacing:1, textTransform:"uppercase", marginBottom:6 }}>Available Balance</div>
        <div style={{ fontSize:38, fontWeight:800, fontFamily:"'Syne',sans-serif", letterSpacing:-2, marginBottom:2 }}>₱4,280.00</div>
        <div style={{ fontSize:12, color:MUTED, marginBottom:20 }}>•••• •••• •••• 8821</div>
        <div style={{ display:"flex", gap:10 }}>
          <button onClick={() => onNavigate("transfer")} style={{ flex:1, background:ACCENT, color:"#000", border:"none", borderRadius:14, padding:"13px", fontFamily:"'Syne',sans-serif", fontWeight:800, fontSize:14, cursor:"pointer" }}>Send Money</button>
          <button style={{ flex:1, background:"rgba(255,255,255,0.06)", color:TEXT, border:"1px solid rgba(255,255,255,0.08)", borderRadius:14, padding:"13px", fontFamily:"'Syne',sans-serif", fontWeight:700, fontSize:14, cursor:"pointer" }}>Top Up</button>
        </div>
      </div>
      <div onClick={() => onNavigate("transfer")} style={{ margin:"14px 24px 0", background:"rgba(255,107,53,0.08)", border:"1px solid rgba(255,107,53,0.2)", borderRadius:16, padding:"14px 16px", display:"flex", alignItems:"center", gap:12, cursor:"pointer" }}>
        <div style={{ width:40, height:40, borderRadius:12, background:ORANGE, display:"flex", alignItems:"center", justifyContent:"center", fontSize:18, flexShrink:0 }}>📺</div>
        <div style={{ flex:1 }}>
          <div style={{ fontSize:13, fontWeight:700, color:ORANGE, fontFamily:"'Syne',sans-serif" }}>Waivr Sponsored Transfer</div>
          <div style={{ fontSize:11, color:MUTED, marginTop:2 }}>Watch a 15s ad · pay ₱0 in fees</div>
        </div>
        <div style={{ fontSize:18, color:ORANGE }}>›</div>
      </div>
      <div style={{ margin:"24px 24px 0" }}>
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:14 }}>
          <div style={{ fontFamily:"'Syne',sans-serif", fontWeight:700, fontSize:16 }}>Recent</div>
          <div style={{ fontSize:12, color:ACCENT, fontFamily:"'DM Mono',monospace" }}>See all</div>
        </div>
        {txns.map((t, i) => (
          <div key={i} style={{ background:SURFACE, border:"1px solid rgba(255,255,255,0.05)", borderRadius:16, padding:"14px 16px", display:"flex", alignItems:"center", gap:12, marginBottom:10 }}>
            <div style={{ width:40, height:40, borderRadius:"50%", background:`${t.c}20`, border:`1px solid ${t.c}40`, display:"flex", alignItems:"center", justifyContent:"center", fontWeight:700, fontSize:12, color:t.c, flexShrink:0 }}>{t.av}</div>
            <div style={{ flex:1 }}>
              <div style={{ fontWeight:600, fontSize:13, marginBottom:2 }}>{t.name}</div>
              <div style={{ fontSize:11, color:MUTED, display:"flex", alignItems:"center", gap:6 }}>
                <span>{t.type}</span><span>·</span><span>{t.time}</span>
                {t.sponsored && <span style={{ background:"rgba(0,245,160,0.1)", color:ACCENT, padding:"1px 6px", borderRadius:4, fontFamily:"'DM Mono',monospace", fontSize:9 }}>FREE</span>}
              </div>
            </div>
            <div style={{ textAlign:"right" }}>
              <div style={{ fontFamily:"'Syne',sans-serif", fontWeight:700, fontSize:14 }}>{t.amount}</div>
              <div style={{ fontSize:11, color:t.sponsored?ACCENT:MUTED }}>Fee: {t.fee}</div>
            </div>
          </div>
        ))}
      </div>
      <div style={{ margin:"0 24px", background:"rgba(0,245,160,0.04)", border:"1px solid rgba(0,245,160,0.12)", borderRadius:16, padding:"16px", display:"flex", justifyContent:"space-between", alignItems:"center" }}>
        <div>
          <div style={{ fontSize:11, color:MUTED, fontFamily:"'DM Mono',monospace", letterSpacing:0.5 }}>Saved this month via Waivr</div>
          <div style={{ fontFamily:"'Syne',sans-serif", fontSize:24, fontWeight:800, color:ACCENT, letterSpacing:-1, marginTop:2 }}>₱175.00</div>
        </div>
        <div style={{ fontSize:32 }}>🎉</div>
      </div>
    </div>
  );
}

function TransferScreen({ onNavigate, onBack }) {
  const [mode, setMode] = useState("sponsored");
  const [route, setRoute] = useState("instapay");
  return (
    <div style={{ flex:1, overflowY:"auto", paddingBottom:120, color:TEXT }}>
      <div style={{ padding:"8px 24px 16px", display:"flex", alignItems:"center", gap:12 }}>
        <button onClick={onBack} style={{ width:36, height:36, borderRadius:12, background:SURFACE2, border:"1px solid rgba(255,255,255,0.08)", color:TEXT, fontSize:20, cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center" }}>‹</button>
        <div style={{ fontFamily:"'Syne',sans-serif", fontWeight:800, fontSize:20, letterSpacing:-0.5 }}>Send Money</div>
      </div>
      <div style={{ padding:"0 24px" }}>
        <div style={{ marginBottom:16 }}>
          <div style={{ fontSize:11, color:MUTED, fontFamily:"'DM Mono',monospace", letterSpacing:1, textTransform:"uppercase", marginBottom:8 }}>Recipient</div>
          <div style={{ background:SURFACE2, border:"1px solid rgba(255,255,255,0.07)", borderRadius:14, padding:"14px 16px", display:"flex", alignItems:"center", gap:12 }}>
            <div style={{ width:36, height:36, borderRadius:"50%", background:`linear-gradient(135deg,${ACCENT},${BLUE})`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:12, fontWeight:700, color:"#000", flexShrink:0 }}>MS</div>
            <div>
              <div style={{ fontWeight:600, fontSize:14 }}>Maria Santos</div>
              <div style={{ fontSize:12, color:MUTED, fontFamily:"'DM Mono',monospace" }}>09171234567</div>
            </div>
            <div style={{ marginLeft:"auto", fontSize:12, color:ACCENT }}>Change</div>
          </div>
        </div>
        <div style={{ marginBottom:16 }}>
          <div style={{ fontSize:11, color:MUTED, fontFamily:"'DM Mono',monospace", letterSpacing:1, textTransform:"uppercase", marginBottom:8 }}>Amount</div>
          <div style={{ background:SURFACE2, border:"1px solid rgba(255,255,255,0.07)", borderRadius:14, padding:"16px 20px", display:"flex", alignItems:"center" }}>
            <span style={{ fontSize:22, color:MUTED, marginRight:8 }}>₱</span>
            <span style={{ fontFamily:"'Syne',sans-serif", fontSize:30, fontWeight:800, letterSpacing:-1 }}>500.00</span>
          </div>
        </div>
        <div style={{ marginBottom:20 }}>
          <div style={{ fontSize:11, color:MUTED, fontFamily:"'DM Mono',monospace", letterSpacing:1, textTransform:"uppercase", marginBottom:8 }}>Transfer Route</div>
          <div style={{ display:"flex", gap:10 }}>
            {[{id:"instapay",label:"InstaPay",sub:"Real-time"},{id:"pesonet",label:"PESONet",sub:"Same day"}].map(r => (
              <button key={r.id} onClick={() => setRoute(r.id)} style={{ flex:1, background:route===r.id?"rgba(0,245,160,0.08)":SURFACE2, border:`2px solid ${route===r.id?ACCENT:"rgba(255,255,255,0.07)"}`, borderRadius:14, padding:"13px", cursor:"pointer", textAlign:"left" }}>
                <div style={{ fontFamily:"'Syne',sans-serif", fontWeight:700, fontSize:13, color:route===r.id?ACCENT:TEXT, marginBottom:2 }}>{r.label}</div>
                <div style={{ fontSize:11, color:MUTED }}>{r.sub}</div>
              </button>
            ))}
          </div>
        </div>
        <div style={{ marginBottom:20 }}>
          <div style={{ fontSize:11, color:MUTED, fontFamily:"'DM Mono',monospace", letterSpacing:1, textTransform:"uppercase", marginBottom:8 }}>Payment Mode</div>
          <button onClick={() => setMode("sponsored")} style={{ width:"100%", background:mode==="sponsored"?"rgba(0,245,160,0.06)":SURFACE2, border:`2px solid ${mode==="sponsored"?ACCENT:"rgba(255,255,255,0.07)"}`, borderRadius:16, padding:"16px", cursor:"pointer", textAlign:"left", marginBottom:10, position:"relative" }}>
            {mode==="sponsored" && <div style={{ position:"absolute", top:-8, right:12, background:ACCENT, color:"#000", fontFamily:"'DM Mono',monospace", fontSize:9, fontWeight:700, letterSpacing:0.5, padding:"2px 8px", borderRadius:5, textTransform:"uppercase" }}>FREE</div>}
            <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", marginBottom:4 }}>
              <div style={{ display:"flex", alignItems:"center", gap:10 }}>
                <span style={{ fontSize:20 }}>📺</span>
                <span style={{ fontFamily:"'Syne',sans-serif", fontWeight:700, fontSize:15 }}>Sponsored Transfer</span>
              </div>
              <div style={{ width:18, height:18, borderRadius:"50%", border:`2px solid ${mode==="sponsored"?ACCENT:MUTED}`, background:mode==="sponsored"?ACCENT:"transparent", flexShrink:0 }} />
            </div>
            <div style={{ fontSize:12, color:MUTED, paddingLeft:30 }}>Watch a 15s ad · Pay ₱0 in fees</div>
          </button>
          <button onClick={() => setMode("standard")} style={{ width:"100%", background:mode==="standard"?"rgba(255,255,255,0.03)":SURFACE2, border:`2px solid ${mode==="standard"?"rgba(255,255,255,0.2)":"rgba(255,255,255,0.07)"}`, borderRadius:16, padding:"16px", cursor:"pointer", textAlign:"left" }}>
            <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", marginBottom:4 }}>
              <div style={{ display:"flex", alignItems:"center", gap:10 }}>
                <span style={{ fontSize:20 }}>💳</span>
                <span style={{ fontFamily:"'Syne',sans-serif", fontWeight:700, fontSize:15, color:mode==="standard"?TEXT:MUTED }}>Standard</span>
              </div>
              <div style={{ width:18, height:18, borderRadius:"50%", border:`2px solid ${mode==="standard"?TEXT:MUTED}`, background:mode==="standard"?TEXT:"transparent", flexShrink:0 }} />
            </div>
            <div style={{ fontSize:12, color:MUTED, paddingLeft:30 }}>Regular InstaPay fee · ₱25.00</div>
          </button>
        </div>
        <div style={{ background:SURFACE, border:"1px solid rgba(255,255,255,0.06)", borderRadius:16, padding:"16px", marginBottom:20 }}>
          <div style={{ display:"flex", justifyContent:"space-between", paddingBottom:10, marginBottom:10, borderBottom:"1px solid rgba(255,255,255,0.05)" }}>
            <span style={{ fontSize:13, color:MUTED }}>Transfer Amount</span>
            <span style={{ fontFamily:"'DM Mono',monospace", fontSize:13 }}>₱500.00</span>
          </div>
          <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", paddingBottom:10, marginBottom:10, borderBottom:"1px solid rgba(255,255,255,0.05)" }}>
            <span style={{ fontSize:13, color:MUTED }}>Transfer Fee</span>
            {mode==="sponsored"
              ? <div style={{ display:"flex", gap:8 }}><span style={{ fontFamily:"'DM Mono',monospace", fontSize:12, textDecoration:"line-through", color:MUTED }}>₱25.00</span><span style={{ fontFamily:"'DM Mono',monospace", fontSize:13, color:ACCENT, fontWeight:600 }}>₱0.00</span></div>
              : <span style={{ fontFamily:"'DM Mono',monospace", fontSize:13 }}>₱25.00</span>}
          </div>
          <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center" }}>
            <span style={{ fontWeight:700, fontSize:14 }}>Total</span>
            <span style={{ fontFamily:"'Syne',sans-serif", fontWeight:800, fontSize:18, color:mode==="sponsored"?ACCENT:TEXT }}>{mode==="sponsored"?"₱500.00":"₱525.00"}</span>
          </div>
        </div>
        <button onClick={() => onNavigate(mode==="sponsored"?"adwatch":"success")} style={{ width:"100%", background:ACCENT, color:"#000", border:"none", borderRadius:16, padding:"17px", fontFamily:"'Syne',sans-serif", fontWeight:800, fontSize:16, cursor:"pointer" }}>
          {mode==="sponsored"?"Watch Ad & Send Free →":"Send ₱525.00"}
        </button>
      </div>
    </div>
  );
}

function AdWatchScreen({ onNavigate }) {
  const [progress, setProgress] = useState(0);
  const [timeLeft, setTimeLeft] = useState(15);
  const [done, setDone] = useState(false);
  const [started, setStarted] = useState(false);
  useEffect(() => { const t = setTimeout(() => setStarted(true), 800); return () => clearTimeout(t); }, []);
  useEffect(() => {
    if (!started || done) return;
    const interval = setInterval(() => {
      setTimeLeft(t => { if (t <= 1) { clearInterval(interval); setDone(true); return 0; } return t - 1; });
      setProgress(p => Math.min(100, p + 100 / 15));
    }, 1000);
    return () => clearInterval(interval);
  }, [started, done]);

  return (
    <div style={{ flex:1, display:"flex", flexDirection:"column", color:TEXT }}>
      <div style={{ padding:"8px 24px 12px", display:"flex", alignItems:"center", justifyContent:"space-between", flexShrink:0 }}>
        <div style={{ fontFamily:"'DM Mono',monospace", fontSize:11, color:MUTED, letterSpacing:1, textTransform:"uppercase" }}>Sponsored Ad</div>
        <div style={{ display:"flex", alignItems:"center", gap:6, background:"rgba(255,68,102,0.1)", border:"1px solid rgba(255,68,102,0.2)", borderRadius:8, padding:"4px 10px" }}>
          <div style={{ width:6, height:6, borderRadius:"50%", background:"#ff4466", animation:"blink 1.5s infinite" }} />
          <span style={{ fontFamily:"'DM Mono',monospace", fontSize:10, color:"#ff4466", letterSpacing:1 }}>LIVE</span>
        </div>
      </div>
      <div style={{ margin:"0 20px", borderRadius:24, overflow:"hidden", background:"#000", position:"relative", flexShrink:0, height:220 }}>
        <div style={{ position:"absolute", inset:0, background:"linear-gradient(135deg,#1a0a2e,#0a1628,#0d2818)" }} />
        <div style={{ position:"absolute", inset:0, display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", zIndex:1 }}>
          <div style={{ fontSize:44, marginBottom:8, opacity:started?1:0, transform:started?"scale(1)":"scale(0.8)", transition:"all 0.6s ease" }}>🏦</div>
          <div style={{ fontFamily:"'Syne',sans-serif", fontSize:26, fontWeight:800, color:"#fff", letterSpacing:-1, opacity:started?1:0, transition:"opacity 0.5s ease 0.2s" }}>GoTyme</div>
          <div style={{ fontSize:11, color:"rgba(255,255,255,0.5)", letterSpacing:3, textTransform:"uppercase", marginTop:4, opacity:started?1:0, transition:"opacity 0.5s ease 0.4s" }}>Banking for everyone</div>
        </div>
        <div style={{ position:"absolute", top:10, left:10, background:"rgba(0,0,0,0.6)", borderRadius:6, padding:"3px 8px", fontSize:9, color:"rgba(255,255,255,0.5)", fontFamily:"'DM Mono',monospace", zIndex:2, letterSpacing:1 }}>AD</div>
        <div style={{ position:"absolute", bottom:10, right:10, background:"rgba(0,0,0,0.6)", borderRadius:8, padding:"4px 10px", fontSize:10, color:"rgba(255,255,255,0.5)", fontFamily:"'DM Mono',monospace", zIndex:2 }}>{done?"✓ Done":`${timeLeft}s left`}</div>
        <div style={{ position:"absolute", bottom:0, left:0, right:0, height:4, background:"rgba(255,255,255,0.1)", zIndex:3 }}>
          <div style={{ height:"100%", background:done?ACCENT:ORANGE, width:`${progress}%`, transition:"width 0.9s linear", borderRadius:2 }} />
        </div>
      </div>
      <div style={{ padding:"14px 24px 8px", display:"flex", alignItems:"center", gap:14, flexShrink:0 }}>
        <div>
          <div style={{ fontFamily:"'Syne',sans-serif", fontSize:32, fontWeight:800, letterSpacing:-2, color:done?ACCENT:TEXT, lineHeight:1 }}>{done?"✓":`0:${String(timeLeft).padStart(2,"0")}`}</div>
          <div style={{ fontSize:10, color:MUTED, fontFamily:"'DM Mono',monospace", letterSpacing:0.5 }}>{done?"verified":"remaining"}</div>
        </div>
        <div style={{ flex:1, height:6, background:SURFACE2, borderRadius:6, overflow:"hidden" }}>
          <div style={{ height:"100%", background:done?ACCENT:ORANGE, width:`${progress}%`, transition:"width 0.9s linear", borderRadius:6 }} />
        </div>
        <div style={{ textAlign:"right" }}>
          <div style={{ fontFamily:"'Syne',sans-serif", fontWeight:800, fontSize:20, color:ACCENT }}>₱25</div>
          <div style={{ fontSize:10, color:MUTED, fontFamily:"'DM Mono',monospace" }}>waived</div>
        </div>
      </div>
      <div style={{ margin:"0 24px 12px", background:SURFACE, border:"1px solid rgba(255,255,255,0.06)", borderRadius:16, padding:"12px 14px", flexShrink:0 }}>
        <div style={{ fontSize:10, color:MUTED, fontFamily:"'DM Mono',monospace", letterSpacing:1, textTransform:"uppercase", marginBottom:10 }}>AI Verification Signals</div>
        <div style={{ display:"flex", gap:8 }}>
          {[{l:"Foreground",v:"Active"},{l:"Watch Time",v:`${15-timeLeft}s`},{l:"Risk Score",v:"Low"},{l:"Bot Check",v:"Clear"}].map((s,i) => (
            <div key={i} style={{ flex:1, background:SURFACE2, borderRadius:10, padding:"8px 6px", textAlign:"center" }}>
              <div style={{ fontSize:9, color:MUTED, fontFamily:"'DM Mono',monospace", letterSpacing:0.3, marginBottom:4 }}>{s.l}</div>
              <div style={{ fontSize:11, fontWeight:600, color:ACCENT }}>{s.v}</div>
            </div>
          ))}
        </div>
      </div>
      {done && (
        <div style={{ margin:"0 24px 12px", background:"rgba(0,245,160,0.08)", border:"1px solid rgba(0,245,160,0.2)", borderRadius:14, padding:"12px 16px", display:"flex", alignItems:"center", gap:10, flexShrink:0 }}>
          <span style={{ fontSize:20 }}>✅</span>
          <div>
            <div style={{ fontSize:13, fontWeight:700, color:ACCENT, fontFamily:"'Syne',sans-serif" }}>Ad Verified!</div>
            <div style={{ fontSize:11, color:MUTED, marginTop:1 }}>Fee waiver approved · Transfer ready</div>
          </div>
        </div>
      )}
      <div style={{ padding:"4px 24px 16px", marginTop:"auto", flexShrink:0 }}>
        {done
          ? <button onClick={() => onNavigate("success")} style={{ width:"100%", background:ACCENT, color:"#000", border:"none", borderRadius:16, padding:"17px", fontFamily:"'Syne',sans-serif", fontWeight:800, fontSize:16, cursor:"pointer" }}>Complete Transfer →</button>
          : <div style={{ width:"100%", background:SURFACE2, border:"1px solid rgba(255,255,255,0.06)", borderRadius:16, padding:"17px", textAlign:"center", fontFamily:"'DM Mono',monospace", fontSize:12, color:MUTED }}>Verifying ad engagement…</div>
        }
      </div>
    </div>
  );
}

function SuccessScreen({ onNavigate }) {
  const [show, setShow] = useState(false);
  useEffect(() => { const t = setTimeout(() => setShow(true), 100); return () => clearTimeout(t); }, []);
  return (
    <div style={{ flex:1, overflowY:"auto", display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", padding:"32px 24px", textAlign:"center", color:TEXT }}>
      <div style={{ width:88, height:88, borderRadius:"50%", background:"rgba(0,245,160,0.12)", border:`2px solid ${ACCENT}`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:36, marginBottom:20, transform:show?"scale(1)":"scale(0.5)", opacity:show?1:0, transition:"all 0.5s cubic-bezier(0.34,1.56,0.64,1)" }}>✓</div>
      <div style={{ fontFamily:"'Syne',sans-serif", fontSize:28, fontWeight:800, letterSpacing:-1, marginBottom:8, opacity:show?1:0, transform:show?"translateY(0)":"translateY(10px)", transition:"all 0.4s ease 0.2s" }}>Transfer Sent!</div>
      <div style={{ fontSize:14, color:MUTED, marginBottom:28, lineHeight:1.7, opacity:show?1:0, transition:"opacity 0.4s ease 0.3s" }}>₱500.00 to Maria Santos<br/>Fee fully waived via Waivr</div>
      <div style={{ width:"100%", background:SURFACE, border:"1px solid rgba(255,255,255,0.07)", borderRadius:20, padding:"20px", marginBottom:16, opacity:show?1:0, transition:"opacity 0.4s ease 0.4s" }}>
        <div style={{ fontSize:11, color:MUTED, fontFamily:"'DM Mono',monospace", letterSpacing:1, textTransform:"uppercase", marginBottom:14 }}>Receipt</div>
        {[{l:"Recipient",v:"Maria Santos"},{l:"Amount",v:"₱500.00"},{l:"Route",v:"InstaPay"},{l:"Transfer Fee",v:"₱0.00",c:ACCENT},{l:"Fee Status",v:"Fully Sponsored",c:ACCENT},{l:"Reference #",v:"WVR-8821-0304"}].map((r,i) => (
          <div key={i} style={{ display:"flex", justifyContent:"space-between", paddingBottom:i<5?10:0, marginBottom:i<5?10:0, borderBottom:i<5?"1px solid rgba(255,255,255,0.05)":"none" }}>
            <span style={{ fontSize:13, color:MUTED }}>{r.l}</span>
            <span style={{ fontSize:13, fontWeight:600, fontFamily:"'DM Mono',monospace", color:r.c||TEXT }}>{r.v}</span>
          </div>
        ))}
      </div>
      <div style={{ width:"100%", background:"rgba(0,245,160,0.05)", border:"1px solid rgba(0,245,160,0.15)", borderRadius:14, padding:"14px 18px", marginBottom:24, display:"flex", justifyContent:"space-between", alignItems:"center", opacity:show?1:0, transition:"opacity 0.4s ease 0.5s" }}>
        <div>
          <div style={{ fontSize:11, color:MUTED, fontFamily:"'DM Mono',monospace", letterSpacing:0.5 }}>Saved this month</div>
          <div style={{ fontFamily:"'Syne',sans-serif", fontSize:24, fontWeight:800, color:ACCENT, letterSpacing:-1, marginTop:2 }}>₱175.00</div>
        </div>
        <div style={{ fontSize:32 }}>🎉</div>
      </div>
      <button onClick={() => onNavigate("home")} style={{ width:"100%", background:ACCENT, color:"#000", border:"none", borderRadius:16, padding:"17px", fontFamily:"'Syne',sans-serif", fontWeight:800, fontSize:16, cursor:"pointer" }}>Back to Home</button>
    </div>
  );
}

function TabBar({ active, onNavigate }) {
  const tabs = [{id:"home",icon:"🏠",label:"Home"},{id:"transfer",icon:"💸",label:"Send"},{id:"",icon:"📊",label:"History"},{id:"",icon:"⚙️",label:"Settings"}];
  return (
    <div style={{ position:"absolute", bottom:0, left:0, right:0, background:"rgba(8,11,16,0.97)", backdropFilter:"blur(20px)", borderTop:"1px solid rgba(255,255,255,0.07)", display:"flex", paddingBottom:24, paddingTop:12 }}>
      {tabs.map(t => (
        <button key={t.label} onClick={() => t.id && onNavigate(t.id)} style={{ flex:1, display:"flex", flexDirection:"column", alignItems:"center", gap:4, background:"none", border:"none", cursor:t.id?"pointer":"default", padding:"4px 0" }}>
          <span style={{ fontSize:22 }}>{t.icon}</span>
          <span style={{ fontSize:10, fontFamily:"'DM Mono',monospace", letterSpacing:0.5, color:(active==="home"&&t.id==="home")||(active==="transfer"&&t.id==="transfer")?ACCENT:MUTED }}>{t.label}</span>
        </button>
      ))}
    </div>
  );
}

export default function WaivrApp() {
  const [screen, setScreen] = useState("home");
  const [history, setHistory] = useState(["home"]);
  const navigate = s => { setHistory(h => [...h, s]); setScreen(s); };
  const goBack = () => setHistory(h => { const n = h.slice(0,-1); setScreen(n[n.length-1]); return n; });
  const showTabs = screen === "home" || screen === "transfer";
  return (
    <div style={{ minHeight:"100vh", background:"#020508", display:"flex", alignItems:"center", justifyContent:"center" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap');
        * { box-sizing: border-box; font-family: 'Inter', sans-serif !important; } ::-webkit-scrollbar { width: 0; }
        @keyframes blink { 0%,100%{opacity:1} 50%{opacity:0.2} }
        button { font-family: inherit; }
      `}</style>
      <div style={{ width:390, height:844, background:BG, borderRadius:48, border:"1px solid rgba(255,255,255,0.1)", boxShadow:"0 40px 120px rgba(0,0,0,0.8), inset 0 1px 0 rgba(255,255,255,0.08)", overflow:"hidden", position:"relative", display:"flex", flexDirection:"column" }}>
        <StatusBar />
        {screen==="home"     && <HomeScreen     onNavigate={navigate} />}
        {screen==="transfer" && <TransferScreen onNavigate={navigate} onBack={goBack} />}
        {screen==="adwatch"  && <AdWatchScreen  onNavigate={navigate} />}
        {screen==="success"  && <SuccessScreen  onNavigate={navigate} />}
        {showTabs && <TabBar active={screen} onNavigate={navigate} />}
      </div>
    </div>
  );
}

