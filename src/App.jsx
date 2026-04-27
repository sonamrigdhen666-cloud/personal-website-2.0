import { useState, useEffect, useRef } from "react";
import "./App.css";

const HOBBIES = [
  { label: "🏀 ⚽️ Ball is life", title: "🏀 ⚽️ Basketball", body: "Basketball isn't just a sport to me it's a lifestyle. I love the competition, the teamwork, and the grind. Whether it's a casual pickup game or watching the pros break ankles on TV, ball is always life. It keeps me active, sharpens my focus, and honestly teaches me a lot about discipline and reading situations fast." },
  { label: "🎮 Grind Dota", title: "🎮 Dota 2 Grind", body: "14 years deep into Dota 2 and still learning. Dota isn't just a game it's a mental sport. Every match is a puzzle, every loss is a lesson, and every win is earned. The grind taught me patience, strategy under pressure, and how to stay calm when everything is going wrong. Carry diff. 💪" },
  { label: "🎧 Vibe Tracks", title: "🎧 Music Vibes", body: "Music is my reset button. Whether I'm grinding ranked, chilling after a long day, or just walking around Paro, there's always a track playing. I'm into anything that hits right from mellow lo-fi beats to hard-hitting bangers. Good music = good energy, and good energy changes everything." },
  { label: "🎬 Movies", title: "🎬 Movie Time", body: "Nothing beats a great movie after a long day. I enjoy films that make you think thrillers, action, drama, you name it. Movies give me perspective, spark new ideas, and honestly sometimes hit deeper than any conversation. If you've got a recommendation, I'm all ears. Always looking for the next great watch. 🍿" },
];

const CARDS = [
  { id: "gaming", emoji: "🕹️", title: "Gaming Life", desc: "Dota 2 & CS:GO. 👑", btn: "Check Stats", modal: { title: "🎮 Gaming", body: "Competitive mindset with a love for grinding and improving. I've been playing Dota 2 for 14 years, building consistency, strategy, and a never give up attitude. Every patch, every hero, every team fight — it all adds up. 🏆" } },
  { id: "skills", emoji: "🌊", title: "Adaptability", desc: "Being consistent, calm under pressure. ⚡", btn: "My Strengths 💪🏻", modal: { title: "💪 Strengths", body: "Quick learner who adjusts to new challenges with ease. I stay calm under pressure and keep moving forward no matter the situation. I've learned that adaptability is the most valuable skill you can have — in games and in life. 🤝" } },
  { id: "vibes", emoji: "🥃", title: "Good Vibes", desc: "Peace, love and positive energy. ✨", btn: "Philosophy", modal: { title: "🥂 Good Vibes", body: "I enjoy positive energy, good conversations, and meaningful moments. Life is too short to be around negativity. I'd rather share a drink, share a laugh, and make memories. Easy to get along with, always bringing a relaxed and real vibe wherever I go. 🌈" } },
];

const PROJECTS = [
  {
    id: "feedback", emoji: "🏙️", title: "Citizen Feedback System", tagline: "People report city issues easily.", color: "#3b82f6",
    modal: { title: "🏙️ Simple Citizen Feedback System", body: `People report city issues easily — broken lights, waste, and more.\n\n🔧 Core Features:\n• App or SMS-based reporting system\n• Quick response tracking\n• GPS + photo upload feature\n• Simple admin dashboard\n• SMS option for non-smartphone users\n• Mobile-friendly web app (low-cost first)\n\n🤝 Operations:\n• Partner with local municipal team\n• Setup a small response team (3–5 people)\n• Improves governance transparency\n\n📅 Rollout Plan:\n• Phase 1 (1 month): Pilot in 1 area of Gelephu\n• Phase 2: Expand city-wide\n• Phase 3: Add AI to auto-categorize issues\n\n✅ Goal: Citizen feedback improves city services.` },
  },
  {
    id: "cleanup", emoji: "♻️", title: "Community Clean-Up Rewards", tagline: "Earn points for keeping the city clean.", color: "#22c55e",
    modal: { title: "♻️ Community Clean-Up Reward System", body: `People earn points for keeping the city clean and reporting issues.\n\n📲 How It Works:\n• Report litter via app\n• Participate in clean-up drives\n• Earn rewards: discounts, free transport credits, recognition\n\n🎯 Why It Matters:\n• Encourages behaviour change (very important!)\n• Builds community pride and responsibility\n• Gamifies civic participation\n\n🏆 Reward System:\n• Points leaderboard per neighbourhood\n• Monthly recognition for top contributors\n• Partner with local businesses for discounts\n\n✅ Goal: Turn cleanliness into a community culture, not just a rule.` },
  },
  {
    id: "mindful", emoji: "🧘", title: "Mindful City App", tagline: "One app for everything — mind, city & community.", color: "#a855f7",
    modal: { title: "🧘 Mindful City — Mobile / Web App", body: `One app for everything: transport, events, wellness & city services.\n\n🌟 Core Features:\n• Daily reminders (breathe, walk, rest)\n• 5-minute guided meditation audio\n• Mood check-in system (1–5 scale)\n• Mood tracking + recommendations (walk, rest, socialize)\n• Community connection tools\n• City services (water, waste, complaints)\n• Transport & local events info\n• Offline functionality\n• Audio-based content (low data usage)\n• Clean UX (very important!)\n\n🤝 Collaborations:\n• Local monks & wellness experts for content\n• Municipal teams for city services integration\n\n📅 Rollout Plan:\n• Phase 1: Basic app (meditation + reminders)\n• Phase 2: Mood tracking + suggestions\n• Phase 3: AI personalization\n\n✅ Goal: Improve mental wellbeing — high impact, relatively low cost.` },
  },
];

/* ── Typewriter hook ─────────────────────────────────────────────────────── */
function useTypewriter(lines, speed = 38) {
  const [output, setOutput] = useState([]);
  const [done, setDone] = useState(false);
  const state = useRef({ lineIdx: 0, charIdx: 0, lines });

  useEffect(() => {
    const tick = () => {
      const { lineIdx, charIdx, lines } = state.current;
      if (lineIdx >= lines.length) { setDone(true); return; }
      if (charIdx < lines[lineIdx].length) {
        setOutput(prev => {
          const next = [...prev];
          if (!next[lineIdx]) next[lineIdx] = "";
          next[lineIdx] = lines[lineIdx].slice(0, charIdx + 1);
          return next;
        });
        state.current.charIdx += 1;
        setTimeout(tick, speed);
      } else {
        state.current.lineIdx += 1;
        state.current.charIdx = 0;
        setTimeout(tick, 350);
      }
    };
    const t = setTimeout(tick, 900);
    return () => clearTimeout(t);
  }, [speed]);

  return { output, done };
}

/* ── Reveal hook ─────────────────────────────────────────────────────────── */
function useReveal() {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(true); }, { threshold: 0.1 });
    obs.observe(el); return () => obs.disconnect();
  }, []);
  return [ref, visible];
}

function Reveal({ children, delay = 0 }) {
  const [ref, visible] = useReveal();
  return (
    <div ref={ref} className={`reveal${visible ? " visible" : ""}`}
      style={{ height: "100%", transitionDelay: visible ? `${delay}ms` : "0ms" }}>
      {children}
    </div>
  );
}

/* ── Animated counter ────────────────────────────────────────────────────── */
function Counter({ to, suffix = "" }) {
  const [val, setVal] = useState(0);
  const [ref, visible] = useReveal();
  const started = useRef(false);
  useEffect(() => {
    if (!visible || started.current) return;
    started.current = true;
    const steps = 40;
    const step = Math.ceil(to / steps);
    let cur = 0;
    const iv = setInterval(() => {
      cur = Math.min(cur + step, to);
      setVal(cur);
      if (cur >= to) clearInterval(iv);
    }, 1200 / steps);
  }, [visible, to]);
  return <span ref={ref}>{val}{suffix}</span>;
}

/* ── Modal ───────────────────────────────────────────────────────────────── */
function Modal({ data, onClose }) {
  if (!data) return null;
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-box" style={data.image ? { maxWidth: "800px" } : {}} onClick={e => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>&times;</button>
        <h2>{data.title}</h2>
        {data.image
          ? <img src={data.image} alt={data.title} style={{ width: "100%", borderRadius: "16px", marginTop: "10px", display: "block" }} />
          : <div className="modal-text-content">{data.body.split("\n").map((line, i) => <p key={i} style={{ marginBottom: "8px" }}>{line}</p>)}</div>
        }
      </div>
    </div>
  );
}

/* ── App ─────────────────────────────────────────────────────────────────── */
export default function App() {
  const [modal, setModal] = useState(null);
  const [scroll, setScroll] = useState(0);
  const [heroIn, setHeroIn] = useState(false);
  const { output, done } = useTypewriter([
    "🌱 Exploring life, growth, and everything in between ✨ 🇧🇹",
    "Turning weaknesses into strengths, one day at a time. 🚀",
  ]);

  useEffect(() => {
    document.body.classList.add("dark");
    const t = setTimeout(() => setHeroIn(true), 80);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    const fn = () => {
      const el = document.documentElement;
      setScroll(((el.scrollTop || document.body.scrollTop) / (el.scrollHeight - el.clientHeight)) * 100);
    };
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  const scrollTo = id => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <>
      <div className="progress-bar" style={{ width: `${scroll}%` }} />

      {/* Ambient orbs */}
      <div className="orbs" aria-hidden="true">
        <div className="orb orb-1" /><div className="orb orb-2" />
        <div className="orb orb-3" /><div className="orb orb-4" />
      </div>
      {/* Film grain */}
      <div className="grain" aria-hidden="true" />

      <div className="wrapper">

        {/* ── Nav ── */}
        <nav className="nav">
          <div className="nav-logo" style={{ cursor: "pointer" }}
            onClick={() => setModal({ title: "User Profile 👤", body: "Name: Sonam Rigdhen Thinley\nCID: 11501002581\nBlood Group: O+" })}>
            SRT<span>⚡</span>
          </div>
          <div className="nav-links">
            {[["hero","🏠","Home"],["about","📖","Bio"],["projects","🚀","Projects"],["connect","🍹","Connect"]].map(([id,icon,label]) => (
              <button key={id} className="nav-btn" onClick={() => scrollTo(id)}>{icon} {label}</button>
            ))}
          </div>
        </nav>

        {/* ══════════════ HERO ══════════════ */}
        <section id="hero" className="hero">

          {/* Badge */}
          <div className={`hi hi-badge${heroIn ? " hi-in" : ""}`} style={{ "--d": "0.1s" }}>
            <div className="badge badge-live" style={{ cursor: "pointer" }}
              onClick={() => setModal({ title: "GMC Bhutan 🇧🇹", image: "/GMC.jpg" })}>
              <span className="live-dot" />🇧🇹 GMC Bhutan
            </div>
          </div>

          {/* Giant title */}
          <div className={`hi hi-title${heroIn ? " hi-in" : ""}`} style={{ "--d": "0.28s" }}>
            <h1 className="hero-h1">
              <span className="h1-srt">SRT</span><span className="h1-hub"> HUB</span>
            </h1>
            <div className="h1-line" />
          </div>

          {/* Typewriter */}
          <div className={`hi hi-type${heroIn ? " hi-in" : ""}`} style={{ "--d": "0.52s" }}>
            <div className="typed-block">
              {output.map((line, i) => (
                <p key={i} className="typed-line">
                  {line}
                  {i === output.length - 1 && !done && <span className="blink-cursor">|</span>}
                </p>
              ))}
              {output.length === 0 && <span className="blink-cursor">|</span>}
            </div>
          </div>

          {/* Stats */}
          <div className={`hi hero-stats${heroIn ? " hi-in" : ""}`} style={{ "--d": "0.85s" }}>
            <div className="stat-pill">
              <span className="stat-num"><Counter to={14} suffix="+" /></span>
              <span className="stat-label">Years Gaming</span>
            </div>
            <div className="stat-sep" />
            <div className="stat-pill">
              <span className="stat-num"><Counter to={3} /></span>
              <span className="stat-label">Projects</span>
            </div>
            <div className="stat-sep" />
            <div className="stat-pill">
              <span className="stat-num"><Counter to={24} /></span>
              <span className="stat-label">Years Young</span>
            </div>
          </div>

          {/* Scroll cue */}
          <div className={`hi scroll-cue${heroIn ? " hi-in" : ""}`} style={{ "--d": "1.2s" }}>
            <span className="sc-label">scroll</span>
            <div className="sc-track"><div className="sc-thumb" /></div>
          </div>

        </section>

        {/* ── About ── */}
        <section id="about" className="about">
          <Reveal>
            <div className="surface">
              <h2>Who is SRT? 📝</h2>
              <ul style={{ textAlign: "left", listStyle: "none", padding: 0 }}>
                <li style={{ marginBottom: "15px" }}><strong>The Basics:</strong> 24-year-old based in Paro 📍 with a background in Physical Education & Sports Coaching.</li>
                <li style={{ marginBottom: "15px" }}><strong>The Mindset:</strong> Naturally competitive and driven by growth. I believe in making the most of every opportunity. 🎯</li>
                <li style={{ marginBottom: "15px" }}><strong>What I Value:</strong> Honesty, loyalty, and genuine people. I prefer keeping things simple but meaningful. 🤝</li>
                <li style={{ marginBottom: "15px" }}><strong>Interests:</strong> A balanced mix of focus and fun—Basketball, Gaming, Music, and Movies. 🏀🎮</li>
                <li style={{ marginBottom: "15px" }}><strong>Growth Journey:</strong> I'm real about my weaknesses, like overthinking. I'm actively working on consistency and discipline to grow every day. 🚀</li>
              </ul>
              <div className="tags">
                {HOBBIES.map(h => (
                  <span key={h.label} className="tag" onClick={() => setModal({ title: h.title, body: h.body })}>{h.label}</span>
                ))}
              </div>
            </div>
          </Reveal>
        </section>

        {/* ── Grid Cards ── */}
        <div className="grid">
          {CARDS.map((c, i) => (
            <Reveal key={c.id} delay={i * 100}>
              <div className="card" onClick={() => setModal(c.modal)}>
                <span className="card-emoji">{c.emoji}</span>
                <h3>{c.title}</h3>
                <p>{c.desc}</p>
                <div className="card-btn">{c.btn}</div>
              </div>
            </Reveal>
          ))}
        </div>

        {/* ── Projects ── */}
        <section id="projects" className="projects">
          <Reveal>
            <h2 className="section-title">🚀 Projects</h2>
            <p className="section-sub">Ideas I'm building to make a real difference. 🇧🇹</p>
          </Reveal>
          <div className="projects-grid">
            {PROJECTS.map((p, i) => (
              <Reveal key={p.id} delay={i * 120}>
                <div className="project-card" onClick={() => setModal(p.modal)} style={{ "--accent": p.color }}>
                  <div className="project-glow" style={{ background: p.color }} />
                  <span className="project-emoji">{p.emoji}</span>
                  <h3 className="project-title">{p.title}</h3>
                  <p className="project-tagline">{p.tagline}</p>
                  <div className="project-btn" style={{ borderColor: p.color, color: p.color }}>View Details →</div>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* ── Connect ── */}
        <section id="connect" className="connect">
          <Reveal>
            <div className="connect-card">
              <h2>Let's Connect! 👋🏻</h2>
              <p className="vibe-text">Always down for drinks and good vibes. 🍹✨</p>
              <p className="connect-sub">Let's connect and have a great time! 🙌🏻</p>
              <div className="connect-btns">
                <a href="mailto:sonamrigdhen666@gmail.com" className="action-btn email-btn">📧 Send me an Email</a>
                <a href="https://www.linkedin.com/in/sonam-rigdhen-thinley-7b7264406/" className="action-btn linkedin-btn">🔗 LinkedIn</a>
              </div>
            </div>
          </Reveal>
        </section>

        <footer>
          <p>Less Stress, More Smiles ❤️</p>
          <button className="top-btn" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>🚀 Back to Top</button>
        </footer>

      </div>

      <Modal data={modal} onClose={() => setModal(null)} />
    </>
  );
}
