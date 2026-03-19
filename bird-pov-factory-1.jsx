import { useState, useEffect, useCallback } from "react";

// ─── DATA ────────────────────────────────────────────────────────────────────

const BIRDS = [
  { id: "kingfisher", name: "Kingfisher", emoji: "🐦", color: "#1a8fc1", accent: "#e87c2b", desc: "Vibrant blue-orange, sparkling eyes, playful near sunlight", tags: ["iridescent", "riverbank", "berry"] },
  { id: "hummingbird", name: "Hummingbird", emoji: "🦜", color: "#7b2fc9", accent: "#4ef5c8", desc: "Iridescent shimmer, tiny wings, hovering, extremely curious", tags: ["nectar", "flower", "shimmer"] },
  { id: "lovebird", name: "Lovebird", emoji: "💚", color: "#2eab5e", accent: "#ff5e85", desc: "Bright colors, social, expressive eyes, highly photogenic", tags: ["seed", "playful", "curious"] },
  { id: "gouldian", name: "Gouldian Finch", emoji: "🌈", color: "#d44bd4", accent: "#f7e02b", desc: "Rainbow plumage, tiny, adorable and photogenic", tags: ["millet", "rainbow", "tiny"] },
  { id: "sunbird", name: "Sunbird", emoji: "✨", color: "#c98c10", accent: "#2ee8d4", desc: "Jewel-like metallic colors, elegant movements, curved beak", tags: ["nectar", "metallic", "elegant"] },
  { id: "goldfinch", name: "European Goldfinch", emoji: "🌻", color: "#e8a010", accent: "#cc2222", desc: "Red face, golden wings, delicate and cheerful", tags: ["thistle", "cheerful", "golden"] },
  { id: "parrotlet", name: "Parrotlet", emoji: "🦜", color: "#26b583", accent: "#ff8c42", desc: "Miniature parrot, expressive eyes, very friendly", tags: ["sunflower seed", "mini", "friendly"] },
  { id: "waxwing", name: "Waxwing", emoji: "🩶", color: "#a08cbf", accent: "#cc3355", desc: "Pastel silky feathers, charming tuft, calm demeanor", tags: ["berry", "calm", "silky"] },
];

const CAPTIONS = [
  "He trusted me… I wasn't ready 🥺",
  "This tiny moment made me melt 🐦",
  "She chose me and I chose chaos 🌿",
  "I held my breath the entire time 😮",
  "Nature said: here, have a miracle ✨",
  "They said it wouldn't land. They lied 🤫",
  "One second. Changed everything 💚",
  "Wild things know who to trust 🌸",
  "The audacity of this tiny bird 😭",
  "Rewatching this for the 47th time 🔁",
  "Three grams of pure serotonin 🐣",
  "I didn't know I needed this today 💫",
];

const HOOKS = [
  "Wait until the end 👀",
  "Blink and you'll miss it 🐦",
  "You won't believe what happens next",
  "Watch the eyes. Trust me 👁️",
  "The ending will loop in your head",
  "This one hit different 🥺",
];

const HASHTAG_POOL = [
  "#bird","#wildlife","#nature","#cuteanimals","#fyp","#foryou",
  "#viralvideo","#tinybird","#wholesome","#animalsoftiktok",
  "#birdlover","#birdpov","#cottagecore","#softlife","#birdsoftiktok",
  "#reels","#shorts","#trending","#cute","#satisfying",
];

const BG_ENVS = [
  "dappled forest light, golden bokeh",
  "misty morning garden, soft greens",
  "sunlit meadow, wildflower bokeh",
  "mossy log, fern background",
  "autumn leaves, warm amber light",
  "rain-kissed garden, silver drops",
];

const SEEDS = ["millet", "sunflower seed", "blueberry", "raspberry", "thistle", "nectar droplet"];

// ─── UTILS ───────────────────────────────────────────────────────────────────

function seededRand(seed) {
  let s = seed;
  return () => { s = (s * 16807 + 0) % 2147483647; return (s - 1) / 2147483646; };
}

function pick(arr, rng) { return arr[Math.floor(rng() * arr.length)]; }

function shuffleN(arr, n, rng) {
  const a = [...arr].sort(() => rng() - 0.5);
  return a.slice(0, n);
}

function generateVideo(index, dayIndex) {
  const rng = seededRand(dayIndex * 1000 + index * 37 + 7);
  const bird = BIRDS[Math.floor(rng() * BIRDS.length)];
  const env = pick(BG_ENVS, rng);
  const food = pick(SEEDS, rng);
  const caption = pick(CAPTIONS, rng);
  const hook = pick(HOOKS, rng);
  const hashtags = shuffleN(HASHTAG_POOL, 8, rng);
  const lightingVar = ["soft golden hour", "overcast diffuse", "dappled shade", "bright midday"][Math.floor(rng() * 4)];
  const handPos = ["center frame", "lower-left entry", "right-side approach", "bottom-up lift"][Math.floor(rng() * 4)];
  const birdAngle = ["head-on tilt", "3/4 profile", "side glance", "upward look"][Math.floor(rng() * 4)];

  const prompt = `Hyper-realistic 8s bird POV video — ${bird.name} (${bird.desc}). ` +
    `0–0.8s: ${env}, shadow flicker, leaves sway. ` +
    `0.8–2s: Hand enters ${handPos}, gentle knock, anticipation. ` +
    `2–4.5s: Bird emerges with ${birdAngle}, blinks, lands on finger. ` +
    `4.5–6.5s: Pecks at ${food}, feather micro-detail in ${lightingVar}. ` +
    `6.5–8s: Bird lifts off → loopable match-frame return. ` +
    `Handheld micro-shake, focus breathing, dust motes, wind in leaves. ` +
    `Negative: no extra fingers, no distorted anatomy, no CGI look.`;

  return { index, bird, env, food, caption, hook, hashtags, prompt, lightingVar, handPos, birdAngle };
}

// ─── COMPONENTS ──────────────────────────────────────────────────────────────

function BirdChip({ bird, active, onClick }) {
  return (
    <button
      onClick={onClick}
      style={{
        background: active ? bird.color : "rgba(255,255,255,0.05)",
        border: `1px solid ${active ? bird.color : "rgba(255,255,255,0.12)"}`,
        color: active ? "#fff" : "rgba(255,255,255,0.6)",
        borderRadius: 999,
        padding: "5px 14px",
        fontSize: 12,
        fontFamily: "'DM Mono', monospace",
        cursor: "pointer",
        transition: "all 0.2s",
        whiteSpace: "nowrap",
      }}
    >
      {bird.emoji} {bird.name}
    </button>
  );
}

function VideoCard({ video, isSelected, onClick, copied, onCopy }) {
  return (
    <div
      onClick={onClick}
      style={{
        background: isSelected
          ? `linear-gradient(135deg, ${video.bird.color}22, ${video.bird.accent}11)`
          : "rgba(255,255,255,0.03)",
        border: `1px solid ${isSelected ? video.bird.color : "rgba(255,255,255,0.07)"}`,
        borderRadius: 14,
        padding: "14px 16px",
        cursor: "pointer",
        transition: "all 0.18s",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* accent line */}
      <div style={{ position: "absolute", top: 0, left: 0, width: 3, height: "100%", background: video.bird.color, borderRadius: "4px 0 0 4px" }} />

      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 8 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <span style={{
            background: video.bird.color,
            color: "#fff",
            borderRadius: 6,
            padding: "2px 8px",
            fontSize: 11,
            fontFamily: "'DM Mono', monospace",
            fontWeight: 600,
          }}>#{String(video.index + 1).padStart(2, "0")}</span>
          <span style={{ fontSize: 13, color: "rgba(255,255,255,0.85)", fontWeight: 600 }}>{video.bird.name}</span>
          <span style={{ fontSize: 11, color: "rgba(255,255,255,0.35)" }}>{video.bird.emoji}</span>
        </div>
        <button
          onClick={e => { e.stopPropagation(); onCopy(video); }}
          style={{
            background: copied ? "#2eab5e" : "rgba(255,255,255,0.07)",
            border: "none",
            color: "#fff",
            borderRadius: 6,
            padding: "3px 10px",
            fontSize: 10,
            fontFamily: "'DM Mono', monospace",
            cursor: "pointer",
          }}
        >
          {copied ? "✓ COPIED" : "COPY"}
        </button>
      </div>

      <p style={{ margin: 0, fontSize: 12, color: "rgba(255,255,255,0.5)", fontStyle: "italic", lineHeight: 1.5 }}>
        "{video.caption}"
      </p>

      <div style={{ display: "flex", gap: 6, marginTop: 8, flexWrap: "wrap" }}>
        {[video.lightingVar, video.food, video.birdAngle].map(tag => (
          <span key={tag} style={{
            background: "rgba(255,255,255,0.06)",
            color: "rgba(255,255,255,0.4)",
            borderRadius: 4,
            padding: "2px 7px",
            fontSize: 10,
            fontFamily: "'DM Mono', monospace",
          }}>{tag}</span>
        ))}
      </div>
    </div>
  );
}

function DetailPanel({ video, onClose, onCopy, copied }) {
  if (!video) return (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", height: "100%", color: "rgba(255,255,255,0.2)", fontFamily: "'DM Mono', monospace", fontSize: 13 }}>
      ← SELECT A VIDEO TO PREVIEW
    </div>
  );

  const sections = [
    { label: "AI VIDEO PROMPT", content: video.prompt, mono: true },
    { label: "CAPTION", content: video.caption, mono: false },
    { label: "HOOK (FIRST COMMENT)", content: video.hook, mono: false },
    { label: "HASHTAGS", content: video.hashtags.join(" "), mono: true },
  ];

  return (
    <div style={{ height: "100%", overflowY: "auto", padding: "0 2px" }}>
      {/* Header */}
      <div style={{
        background: `linear-gradient(135deg, ${video.bird.color}, ${video.bird.accent})`,
        borderRadius: 14,
        padding: "20px 22px",
        marginBottom: 16,
        position: "relative",
      }}>
        <div style={{ fontSize: 40, marginBottom: 8 }}>{video.bird.emoji}</div>
        <div style={{ fontSize: 22, fontWeight: 800, color: "#fff", fontFamily: "'Playfair Display', serif" }}>
          {video.bird.name}
        </div>
        <div style={{ fontSize: 12, color: "rgba(255,255,255,0.75)", marginTop: 4, fontFamily: "'DM Mono', monospace" }}>
          VIDEO #{String(video.index + 1).padStart(2, "0")} · 8s · LOOPABLE
        </div>
        <div style={{ marginTop: 10, fontSize: 11, color: "rgba(255,255,255,0.6)", fontFamily: "'DM Mono', monospace", lineHeight: 1.7 }}>
          {video.bird.desc}
        </div>
      </div>

      {/* Timeline */}
      <div style={{ background: "rgba(255,255,255,0.04)", borderRadius: 12, padding: "14px 16px", marginBottom: 14 }}>
        <div style={{ fontSize: 10, fontFamily: "'DM Mono', monospace", color: video.bird.color, marginBottom: 10, letterSpacing: 1 }}>8-SECOND TIMELINE</div>
        {[
          ["0–0.8s", "Nest shift · shadow flicker · leaves sway"],
          ["0.8–2.0s", `Hand enters ${video.handPos} · anticipation`],
          ["2–4.5s", `Bird emerges · ${video.birdAngle} · lands`],
          ["4.5–6.5s", `Feeds on ${video.food} · ${video.lightingVar}`],
          ["6.5–8s", "Lifts off → loopable match-frame"],
        ].map(([t, d]) => (
          <div key={t} style={{ display: "flex", gap: 12, marginBottom: 6 }}>
            <span style={{ fontFamily: "'DM Mono', monospace", fontSize: 10, color: video.bird.accent, minWidth: 58 }}>{t}</span>
            <span style={{ fontSize: 12, color: "rgba(255,255,255,0.6)" }}>{d}</span>
          </div>
        ))}
      </div>

      {sections.map(({ label, content, mono }) => (
        <div key={label} style={{ background: "rgba(255,255,255,0.04)", borderRadius: 12, padding: "14px 16px", marginBottom: 10 }}>
          <div style={{ fontSize: 10, fontFamily: "'DM Mono', monospace", color: video.bird.color, marginBottom: 8, letterSpacing: 1 }}>{label}</div>
          <p style={{
            margin: 0,
            fontSize: 13,
            color: "rgba(255,255,255,0.8)",
            fontFamily: mono ? "'DM Mono', monospace" : "'DM Sans', sans-serif",
            lineHeight: 1.7,
            wordBreak: "break-word",
          }}>{content}</p>
        </div>
      ))}

      <button
        onClick={() => onCopy(video)}
        style={{
          width: "100%",
          padding: "14px",
          background: copied ? "#2eab5e" : `linear-gradient(135deg, ${video.bird.color}, ${video.bird.accent})`,
          border: "none",
          borderRadius: 12,
          color: "#fff",
          fontFamily: "'DM Mono', monospace",
          fontWeight: 700,
          fontSize: 13,
          cursor: "pointer",
          letterSpacing: 1,
          transition: "all 0.2s",
          marginBottom: 24,
        }}
      >
        {copied ? "✓ COPIED TO CLIPBOARD" : "⬇ COPY FULL PROMPT PACK"}
      </button>
    </div>
  );
}

// ─── MAIN APP ─────────────────────────────────────────────────────────────────

export default function BirdPOVFactory() {
  const [dayIndex, setDayIndex] = useState(0);
  const [videos, setVideos] = useState([]);
  const [selected, setSelected] = useState(null);
  const [filterBird, setFilterBird] = useState(null);
  const [copiedId, setCopiedId] = useState(null);
  const [search, setSearch] = useState("");
  const [statsVisible, setStatsVisible] = useState(true);

  useEffect(() => {
    const generated = Array.from({ length: 30 }, (_, i) => generateVideo(i, dayIndex));
    setVideos(generated);
    setSelected(null);
  }, [dayIndex]);

  const filtered = videos.filter(v => {
    if (filterBird && v.bird.id !== filterBird) return false;
    if (search) {
      const q = search.toLowerCase();
      return v.bird.name.toLowerCase().includes(q) || v.caption.toLowerCase().includes(q) || v.env.toLowerCase().includes(q);
    }
    return true;
  });

  const handleCopy = useCallback((video) => {
    const text = `VIDEO #${video.index + 1} — ${video.bird.name}\n\nvideo prompt: ${video.prompt}\n\ncaption: ${video.caption}\n\nhook: ${video.hook}\n\nhashtags: ${video.hashtags.join(" ")}`;
    navigator.clipboard.writeText(text).catch(() => {});
    setCopiedId(video.index);
    setTimeout(() => setCopiedId(null), 2000);
  }, []);

  const birdCounts = BIRDS.map(b => ({
    ...b,
    count: videos.filter(v => v.bird.id === b.id).length,
  }));

  return (
    <div style={{
      minHeight: "100vh",
      background: "#0a0a0f",
      fontFamily: "'DM Sans', sans-serif",
      color: "#fff",
      display: "flex",
      flexDirection: "column",
    }}>
      {/* Google Fonts */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;800&family=DM+Sans:wght@400;500;600&family=DM+Mono:wght@400;500&display=swap');
        ::-webkit-scrollbar { width: 4px; } ::-webkit-scrollbar-track { background: transparent; } ::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.1); border-radius: 99px; }
        * { box-sizing: border-box; }
      `}</style>

      {/* Top Bar */}
      <div style={{
        borderBottom: "1px solid rgba(255,255,255,0.07)",
        padding: "16px 24px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        background: "rgba(0,0,0,0.4)",
        backdropFilter: "blur(20px)",
        position: "sticky",
        top: 0,
        zIndex: 100,
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <div style={{
            background: "linear-gradient(135deg, #1a8fc1, #7b2fc9)",
            borderRadius: 10,
            padding: "7px 10px",
            fontSize: 18,
          }}>🐦</div>
          <div>
            <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 17, fontWeight: 800 }}>
              BIRD POV FACTORY
            </div>
            <div style={{ fontFamily: "'DM Mono', monospace", fontSize: 10, color: "rgba(255,255,255,0.35)", letterSpacing: 1 }}>
              V4 · 30 VIDEOS/DAY · TIKTOK · REELS · SHORTS
            </div>
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <button onClick={() => setDayIndex(d => Math.max(0, d - 1))} style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)", color: "#fff", borderRadius: 8, padding: "6px 12px", cursor: "pointer", fontSize: 13 }}>←</button>
          <div style={{ fontFamily: "'DM Mono', monospace", fontSize: 12, color: "rgba(255,255,255,0.6)", padding: "6px 14px", background: "rgba(255,255,255,0.04)", borderRadius: 8, border: "1px solid rgba(255,255,255,0.07)" }}>
            DAY {dayIndex + 1}
          </div>
          <button onClick={() => setDayIndex(d => d + 1)} style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)", color: "#fff", borderRadius: 8, padding: "6px 12px", cursor: "pointer", fontSize: 13 }}>→</button>
        </div>
      </div>

      {/* Stats Row */}
      {statsVisible && (
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          gap: 1,
          borderBottom: "1px solid rgba(255,255,255,0.07)",
          background: "rgba(255,255,255,0.02)",
        }}>
          {[
            { label: "VIDEOS TODAY", value: "30", color: "#1a8fc1" },
            { label: "BIRD SPECIES", value: "8", color: "#7b2fc9" },
            { label: "RETENTION TARGET", value: "95–100%", color: "#2eab5e" },
            { label: "VIDEO LENGTH", value: "8s", color: "#e87c2b" },
          ].map(({ label, value, color }) => (
            <div key={label} style={{ padding: "14px 20px", borderRight: "1px solid rgba(255,255,255,0.05)" }}>
              <div style={{ fontFamily: "'DM Mono', monospace", fontSize: 10, color: "rgba(255,255,255,0.35)", letterSpacing: 1, marginBottom: 4 }}>{label}</div>
              <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 22, fontWeight: 700, color }}>{value}</div>
            </div>
          ))}
        </div>
      )}

      {/* Filter Bar */}
      <div style={{
        padding: "12px 20px",
        borderBottom: "1px solid rgba(255,255,255,0.06)",
        display: "flex",
        gap: 8,
        alignItems: "center",
        flexWrap: "wrap",
        background: "rgba(0,0,0,0.2)",
      }}>
        <input
          value={search}
          onChange={e => setSearch(e.target.value)}
          placeholder="Search birds, captions…"
          style={{
            background: "rgba(255,255,255,0.05)",
            border: "1px solid rgba(255,255,255,0.1)",
            color: "#fff",
            borderRadius: 8,
            padding: "6px 12px",
            fontSize: 12,
            fontFamily: "'DM Mono', monospace",
            outline: "none",
            width: 180,
          }}
        />
        <button
          onClick={() => setFilterBird(null)}
          style={{
            background: filterBird === null ? "rgba(255,255,255,0.15)" : "rgba(255,255,255,0.04)",
            border: `1px solid ${filterBird === null ? "rgba(255,255,255,0.3)" : "rgba(255,255,255,0.08)"}`,
            color: "#fff",
            borderRadius: 999,
            padding: "5px 14px",
            fontSize: 12,
            fontFamily: "'DM Mono', monospace",
            cursor: "pointer",
          }}
        >ALL 30</button>
        {birdCounts.map(b => (
          <BirdChip key={b.id} bird={b} active={filterBird === b.id} onClick={() => setFilterBird(filterBird === b.id ? null : b.id)} />
        ))}
      </div>

      {/* Main Body */}
      <div style={{ flex: 1, display: "grid", gridTemplateColumns: "1fr 380px", minHeight: 0 }}>
        {/* Video Grid */}
        <div style={{ overflowY: "auto", padding: "16px 20px", display: "flex", flexDirection: "column", gap: 8 }}>
          <div style={{ fontFamily: "'DM Mono', monospace", fontSize: 10, color: "rgba(255,255,255,0.25)", letterSpacing: 1, marginBottom: 4 }}>
            {filtered.length} VIDEOS — CLICK TO EXPAND PROMPT
          </div>
          {filtered.map(v => (
            <VideoCard
              key={v.index}
              video={v}
              isSelected={selected?.index === v.index}
              onClick={() => setSelected(v)}
              copied={copiedId === v.index}
              onCopy={handleCopy}
            />
          ))}
        </div>

        {/* Detail Panel */}
        <div style={{
          borderLeft: "1px solid rgba(255,255,255,0.07)",
          padding: "16px 20px",
          overflowY: "auto",
          background: "rgba(0,0,0,0.2)",
        }}>
          <DetailPanel
            video={selected}
            onClose={() => setSelected(null)}
            onCopy={handleCopy}
            copied={selected && copiedId === selected?.index}
          />
        </div>
      </div>
    </div>
  );
}
