import { useState, useEffect } from "react"
import { HashRouter, Routes, Route, Navigate, NavLink } from "react-router-dom"

// ─── Types ────────────────────────────────────────────────────────────────────

type Lang = "ja" | "en"

type T = { ja: string; en: string }

type LinkItem = {
  category: string
  icon: string
  title: string
  desc: T
  url: string
}

type StartItem = {
  label: T
  title: T
  desc: T
  tags: string[]
  anchor: string
  accent: string
}

// ─── Data ─────────────────────────────────────────────────────────────────────

const LINKS: LinkItem[] = [
  {
    category: "GitHub", icon: "🐙", title: "cube_petit",
    desc: { ja: "紹介ページ（GitHub Pages）", en: "Introduction page (GitHub Pages)" },
    url: "https://github.com/sbgisen/cube_petit",
  },
  {
    category: "GitHub", icon: "🐙", title: "cube_petit_ros",
    desc: { ja: "基本機能（ROS 1 / ROS 2 対応）", en: "Core features (ROS 1 / ROS 2)" },
    url: "https://github.com/sbgisen/cube_petit_ros",
  },
  {
    category: "GitHub", icon: "🐙", title: "cube_petit_interaction",
    desc: { ja: "インタラクション（会話・音声）", en: "Interaction (conversation / voice)" },
    url: "https://github.com/sbgisen/cube_petit_interaction",
  },
  {
    category: "GitHub", icon: "🐙", title: "cube_petit_scenario",
    desc: { ja: "デモ用アプリ・シナリオ", en: "Demo app / scenarios" },
    url: "https://github.com/sbgisen/cube_petit_scenario",
  },
  {
    category: "GitHub", icon: "🐙", title: "cube_petit_cad",
    desc: { ja: "ハードウェア CAD データ", en: "Hardware CAD data" },
    url: "https://github.com/sbgisen/cube_petit_cad",
  },
  {
    category: "GitHub", icon: "📄", title: "cube_petit_diy",
    desc: { ja: "部品リスト・組み立て手順・配線ガイド", en: "Parts list, assembly guide & wiring" },
    url: "https://sbgisen.github.io/cube_petit_diy/",
  },
  {
    category: "YouTube", icon: "▶", title: "Demo playlist",
    desc: { ja: "ROS-SIer SoftBank によるデモ・紹介動画", en: "Demo & introduction videos by ROS-SIer SoftBank" },
    url: "https://www.youtube.com/watch?v=0tyVF5ujO_o&list=PL509ZQjTHPYecUfyNaroISz6ZV1QCh2k4",
  },
  {
    category: "SNS", icon: "𝕏", title: "Cube_petit_2022",
    desc: { ja: "最新情報・活動報告", en: "Latest news & activity updates" },
    url: "https://x.com/Cube_petit_2022",
  },
  {
    category: "Web", icon: "🌐", title: "Cube Petit 紹介ページ",
    desc: { ja: "ROS-SIer.com によるプロダクト紹介", en: "Product introduction by ROS-SIer.com" },
    url: "https://www.ros-sier.com/case/hardware/cubepetit",
  },
  {
    category: "Web", icon: "✉", title: "Contact / お問い合わせ",
    desc: { ja: "購入相談・共同検討・研究開発のご相談", en: "Purchase inquiry / joint development / research" },
    url: "https://www.ros-sier.com/contact",
  },
]

const CATEGORIES = ["GitHub", "YouTube", "SNS", "Web"] as const

const START_ITEMS: StartItem[] = [
  {
    label: { ja: "はじめての方へ", en: "New to CubePetit?" },
    title: { ja: "CubePetit ってなに？", en: "What is CubePetit?" },
    desc: { ja: "概要・できること・デモ動画・展示実績を確認する", en: "Overview, features, demo videos & exhibitions" },
    tags: ["YouTube", "Web"], anchor: "#youtube", accent: "#c8d8f8",
  },
  {
    label: { ja: "作ってみたい方へ", en: "Want to build one?" },
    title: { ja: "自分で組み立てたい", en: "Build your own" },
    desc: { ja: "部品リスト・組み立て手順・CADデータを入手する", en: "Parts list, assembly guide & CAD data" },
    tags: ["GitHub"], anchor: "#github", accent: "#c8c8f0",
  },
  {
    label: { ja: "動かしてみたい方へ", en: "Want to run ROS 2?" },
    title: { ja: "ROS 2 で開発したい", en: "Develop with ROS 2" },
    desc: { ja: "ROS 2 パッケージ・Gazebo・音声認識・表情制御のコードを見る", en: "ROS 2 packages, Gazebo, voice & expression control" },
    tags: ["GitHub"], anchor: "#github", accent: "#d8c8f4",
  },
  {
    label: { ja: "展示・研究・共同開発", en: "Research & Collaboration" },
    title: { ja: "一緒に使いたい・話したい", en: "Let's work together" },
    desc: { ja: "利用相談・展示情報・問い合わせはこちらから", en: "Usage consultation, exhibitions & contact" },
    tags: ["Web"], anchor: "#web", accent: "#f0c8d8",
  },
]

// ─── Theme ────────────────────────────────────────────────────────────────────

type Theme = {
  dark: boolean
  pageBg: string
  card: string
  cardBorder: string
  heroBg: string
  headerBg: string
  headerBorder: string
  text: string
  textSub: string
  textMuted: string
  stripeColors: string[]
}

const LIGHT: Theme = {
  dark: false,
  pageBg: "#f8f8fc",
  card: "#fff",
  cardBorder: "#ebebf4",
  heroBg: "#fff",
  headerBg: "#fff",
  headerBorder: "#e8e8f4",
  text: "#3a3a6a",
  textSub: "#6868a8",
  textMuted: "#9090b8",
  stripeColors: ["#c8e0f8", "#f0c8e0", "#d4c8f4", "#c8f0e8"],
}

const DARK: Theme = {
  dark: true,
  pageBg: "#0e0e1c",
  card: "#16162a",
  cardBorder: "#2a2a48",
  heroBg: "#12121f",
  headerBg: "#0e0e1c",
  headerBorder: "#222238",
  text: "#e4e4f8",
  textSub: "#c0c0e8",
  textMuted: "#9898c0",
  stripeColors: ["#1a3a70", "#6a1a40", "#3a1a70", "#0a5050"],
}

const CATEGORY_COLORS: Record<string, { light: { bg: string; text: string }; dark: { bg: string; text: string } }> = {
  GitHub: { light: { bg: "#e8e8f4", text: "#3a3a7a" }, dark: { bg: "#1e1e38", text: "#a0a0d0" } },
  YouTube: { light: { bg: "#fde8ee", text: "#c0305a" }, dark: { bg: "#2a1020", text: "#e06080" } },
  SNS: { light: { bg: "#ede8f4", text: "#6040a0" }, dark: { bg: "#1e1030", text: "#a080e0" } },
  Web: { light: { bg: "#e8f0fd", text: "#2050a0" }, dark: { bg: "#101828", text: "#6090d0" } },
}

const CATEGORY_ACCENT: Record<string, string> = {
  GitHub: "#b0b0e0", YouTube: "#f0a0b8", SNS: "#c0a0e0", Web: "#90b8f0",
}

// ─── Components ───────────────────────────────────────────────────────────────

function GeomAccents({ corner, colors }: { corner: "tl" | "br"; colors: string[] }) {
  const isTL = corner === "tl"
  const stripes = [
    { w: 120, h: 20, offset: 0 },
    { w: 90, h: 18, offset: 28 },
    { w: 70, h: 16, offset: 52 },
    { w: 50, h: 14, offset: 74 },
  ]
  return (
    <div style={{ position: "absolute", [isTL ? "top" : "bottom"]: 0, [isTL ? "left" : "right"]: 0, width: 200, height: 200, overflow: "hidden", pointerEvents: "none" }}>
      {stripes.map((s, i) => (
        <div key={i} style={{
          position: "absolute", width: s.w, height: s.h,
          background: colors[i], borderRadius: 4, transform: "rotate(-38deg)", opacity: 0.9,
          ...(isTL ? { top: s.offset * 1.2 - 30, left: -30 + i * 8 } : { bottom: s.offset * 1.2 - 30, right: -30 + i * 8 }),
        }} />
      ))}
    </div>
  )
}

function StartCard({ item, lang, theme }: { item: StartItem; lang: Lang; theme: Theme }) {
  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault()
    document.querySelector(item.anchor)?.scrollIntoView({ behavior: "smooth", block: "start" })
  }
  return (
    <a
      href={item.anchor}
      onClick={handleClick}
      style={{
        display: "flex", flexDirection: "column", textDecoration: "none",
        background: theme.card, border: `1.5px solid ${item.accent}`, borderTop: `4px solid ${item.accent}`,
        borderRadius: 14, padding: "18px 20px", color: theme.text,
        transition: "box-shadow 0.18s, transform 0.18s", cursor: "pointer",
        boxShadow: theme.dark ? "0 2px 12px rgba(0,0,0,0.3)" : "0 2px 12px rgba(90,80,160,0.07)",
      }}
      onMouseEnter={(e) => { const el = e.currentTarget as HTMLAnchorElement; el.style.boxShadow = theme.dark ? "0 6px 20px rgba(0,0,0,0.5)" : "0 6px 20px rgba(90,80,160,0.15)"; el.style.transform = "translateY(-2px)" }}
      onMouseLeave={(e) => { const el = e.currentTarget as HTMLAnchorElement; el.style.boxShadow = theme.dark ? "0 2px 12px rgba(0,0,0,0.3)" : "0 2px 12px rgba(90,80,160,0.07)"; el.style.transform = "translateY(0)" }}
    >
      <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: 0.5, color: theme.textMuted, marginBottom: 6 }}>{item.label[lang]}</div>
      <div style={{ fontSize: 15, fontWeight: 800, marginBottom: 6, color: theme.textSub }}>{item.title[lang]}</div>
      <div style={{ fontSize: 13, color: theme.textMuted, lineHeight: 1.6, flex: 1 }}>{item.desc[lang]}</div>
      <div style={{ marginTop: 12, display: "flex", gap: 6, flexWrap: "wrap", alignItems: "center" }}>
        {item.tags.map((tag) => {
          const c = CATEGORY_COLORS[tag]?.[theme.dark ? "dark" : "light"] ?? { bg: "#eee", text: "#333" }
          return <span key={tag} style={{ fontSize: 11, background: c.bg, color: c.text, borderRadius: 999, padding: "3px 9px", fontWeight: 600 }}>{tag}</span>
        })}
        <span style={{ marginLeft: "auto", fontSize: 13, color: theme.textMuted }}>↓</span>
      </div>
    </a>
  )
}

function LinkCard({ item, lang, theme }: { item: LinkItem; lang: Lang; theme: Theme }) {
  const c = CATEGORY_COLORS[item.category]?.[theme.dark ? "dark" : "light"] ?? { bg: "#eee", text: "#333" }
  const accent = CATEGORY_ACCENT[item.category] ?? "#ccc"
  return (
    <a
      href={item.url} target="_blank" rel="noreferrer"
      style={{
        display: "flex", flexDirection: "column", textDecoration: "none",
        color: theme.text, background: theme.card, borderRadius: 14, padding: "16px 20px",
        boxShadow: theme.dark ? "0 2px 12px rgba(0,0,0,0.3)" : "0 2px 12px rgba(90,80,160,0.07)",
        border: `1.5px solid ${theme.cardBorder}`, borderLeft: `4px solid ${accent}`,
        transition: "box-shadow 0.2s, transform 0.2s", cursor: "pointer",
      }}
      onMouseEnter={(e) => { const el = e.currentTarget as HTMLAnchorElement; el.style.boxShadow = theme.dark ? "0 6px 20px rgba(0,0,0,0.5)" : "0 6px 20px rgba(90,80,160,0.14)"; el.style.transform = "translateY(-2px)" }}
      onMouseLeave={(e) => { const el = e.currentTarget as HTMLAnchorElement; el.style.boxShadow = theme.dark ? "0 2px 12px rgba(0,0,0,0.3)" : "0 2px 12px rgba(90,80,160,0.07)"; el.style.transform = "translateY(0)" }}
    >
      <div style={{ marginBottom: 8 }}>
        <span style={{ fontSize: 11, fontWeight: 700, color: c.text, background: c.bg, padding: "3px 9px", borderRadius: 999 }}>{item.icon} {item.category}</span>
      </div>
      <div style={{ fontSize: 15, fontWeight: 700, color: theme.text, marginBottom: 4 }}>{item.title}</div>
      <div style={{ fontSize: 13, color: theme.textMuted, lineHeight: 1.6, flex: 1 }}>{item.desc[lang]}</div>
      <div style={{ marginTop: 10, fontSize: 12, color: CATEGORY_ACCENT[item.category] ?? "#8888bb", wordBreak: "break-all" }}>{item.url}</div>
    </a>
  )
}

function CategorySection({ category, items, lang, theme }: { category: string; items: LinkItem[]; lang: Lang; theme: Theme }) {
  const accent = CATEGORY_ACCENT[category] ?? "#ccc"
  return (
    <section id={category.toLowerCase()} style={{ marginBottom: 40, scrollMarginTop: 80 }}>
      <h2 style={{ margin: "0 0 14px", fontSize: 18, fontWeight: 800, color: theme.textSub, display: "flex", alignItems: "center", gap: 10 }}>
        <span style={{ display: "inline-block", width: 4, height: 20, background: accent, borderRadius: 2 }} />
        {category}
      </h2>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: 12 }}>
        {items.map((item) => <LinkCard key={item.url} item={item} lang={lang} theme={theme} />)}
      </div>
    </section>
  )
}

// ─── Page ─────────────────────────────────────────────────────────────────────

function PortalPage({ lang, theme, onToggleDark }: { lang: Lang; theme: Theme; onToggleDark: () => void }) {
  const otherLang = lang === "ja" ? "en" : "ja"

  const text = {
    sub: { ja: "ROS 2 小型自律走行ロボットキット", en: "Compact ROS 2 Autonomous Robot Kit" }[lang],
    official: { ja: "公式サイト →", en: "Official Site →" }[lang],
    title: { ja: "Cube Petit（キューブプチ）", en: "Cube petit" }[lang],
    subtitle: { ja: "日常に入り込む、自律型パートナーロボット", en: "Your everyday autonomous partner robot" }[lang],
    tagline: { ja: "小さな体で、走って、聞いて、話して、表情を出す。", en: "Small body — move, listen, talk, and express." }[lang],
    start: { ja: "START HERE — あなたはどれ？", en: "START HERE — Who are you?" }[lang],
    ctaTitle: { ja: "研究開発・共同検討も歓迎です", en: "Open to Research & Collaboration" }[lang],
    ctaDesc: { ja: "Cube Petit を利用した研究開発や購入相談もお待ちしています。", en: "We welcome research partnerships, joint projects, and purchasing inquiries." }[lang],
    ctaBtn: { ja: "お問い合わせ →", en: "Contact Us →" }[lang],
  }

  return (
    <div style={{ minHeight: "100vh", background: theme.pageBg, fontFamily: "system-ui, sans-serif" }}>
      {/* Header */}
      <header style={{ background: theme.headerBg, borderBottom: `1.5px solid ${theme.headerBorder}`, padding: "16px 24px", position: "sticky", top: 0, zIndex: 10, boxShadow: theme.dark ? "0 2px 12px rgba(0,0,0,0.4)" : "0 2px 12px rgba(90,80,160,0.06)" }}>
        <div style={{ maxWidth: 960, margin: "0 auto", display: "flex", alignItems: "center", gap: 12 }}>
          <div>
            <div style={{ fontSize: 18, fontWeight: 900, color: theme.textSub, letterSpacing: 0.3 }}>Cube Petit Portal</div>
            <div style={{ fontSize: 11, color: theme.textMuted, marginTop: 1 }}>{text.sub}</div>
          </div>
          <div style={{ flex: 1 }} />
          {/* Dark mode toggle */}
          <button
            onClick={onToggleDark}
            title={theme.dark ? "Light mode" : "Dark mode"}
            style={{ background: "none", border: `1.5px solid ${theme.headerBorder}`, borderRadius: 999, padding: "6px 10px", cursor: "pointer", fontSize: 16, color: theme.textMuted, lineHeight: 1 }}
          >
            {theme.dark ? "☀️" : "🌙"}
          </button>
          {/* Language toggle */}
          <NavLink
            to={`/${otherLang}`}
            style={{ color: theme.textSub, textDecoration: "none", border: `1.5px solid ${theme.headerBorder}`, padding: "7px 14px", borderRadius: 999, fontSize: 13, fontWeight: 700 }}
          >
            {otherLang.toUpperCase()}
          </NavLink>
          <a href="https://www.ros-sier.com/case/hardware/cubepetit" target="_blank" rel="noreferrer"
            style={{ color: theme.textSub, textDecoration: "none", border: `1.5px solid ${theme.headerBorder}`, padding: "7px 14px", borderRadius: 999, fontSize: 13, fontWeight: 600, whiteSpace: "nowrap" }}>
            {text.official}
          </a>
        </div>
      </header>

      {/* Hero */}
      <div style={{ position: "relative", background: theme.heroBg, borderBottom: `1.5px solid ${theme.headerBorder}`, padding: "52px 24px 48px", overflow: "hidden" }}>
        <GeomAccents corner="tl" colors={theme.stripeColors} />
        <GeomAccents corner="br" colors={theme.stripeColors} />
        <div style={{ maxWidth: 960, margin: "0 auto", position: "relative", zIndex: 1 }}>
          <h1 style={{ margin: "0 0 8px", fontSize: 36, fontWeight: 900, color: theme.textSub, letterSpacing: 0.3 }}>{text.title}</h1>
          <p style={{ margin: "0 0 6px", fontSize: 18, fontWeight: 700, color: theme.textSub }}>{text.subtitle}</p>
          <p style={{ margin: "0 0 36px", fontSize: 13, color: theme.textMuted, fontStyle: "italic" }}>{text.tagline}</p>
          <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: 1.5, color: theme.textMuted, marginBottom: 12 }}>{text.start}</div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: 12 }}>
            {START_ITEMS.map((item) => <StartCard key={item.anchor + item.label.ja} item={item} lang={lang} theme={theme} />)}
          </div>
        </div>
      </div>

      {/* Links */}
      <main style={{ maxWidth: 960, margin: "0 auto", padding: "40px 24px" }}>
        {CATEGORIES.map((category) => {
          const items = LINKS.filter((l) => l.category === category)
          return items.length ? <CategorySection key={category} category={category} items={items} lang={lang} theme={theme} /> : null
        })}

        {/* CTA */}
        <div style={{ marginTop: 8, background: theme.card, border: `1.5px solid ${theme.dark ? "#2a2a4a" : "#e0d8f0"}`, borderRadius: 20, padding: "28px 24px", position: "relative", overflow: "hidden" }}>
          <div style={{ position: "absolute", inset: 0, background: theme.dark ? "linear-gradient(135deg, #1a1030 0%, #200e1a 100%)" : "linear-gradient(135deg, #f0ecfc 0%, #fce8f0 100%)", opacity: 0.6 }} />
          <div style={{ position: "relative", zIndex: 1 }}>
            <div style={{ fontSize: 18, fontWeight: 800, color: theme.textSub }}>{text.ctaTitle}</div>
            <p style={{ margin: "10px 0 0", color: theme.textMuted, lineHeight: 1.8, fontSize: 14 }}>{text.ctaDesc}</p>
            <div style={{ marginTop: 16 }}>
              <a href="https://www.ros-sier.com/contact" target="_blank" rel="noreferrer"
                style={{ display: "inline-block", textDecoration: "none", background: "#5a5a9a", color: "#fff", padding: "10px 22px", borderRadius: 999, fontSize: 14, fontWeight: 700 }}>
                {text.ctaBtn}
              </a>
            </div>
          </div>
        </div>

        <footer style={{ textAlign: "center", padding: "32px 0 0", color: theme.textMuted, fontSize: 13 }}>© Cube Petit</footer>
      </main>
    </div>
  )
}

// ─── App (root) ───────────────────────────────────────────────────────────────

export default function App() {
  const [dark, setDark] = useState(() => {
    try { return localStorage.getItem("theme") === "dark" } catch { return false }
  })

  const toggleDark = () => {
    setDark((d) => {
      const next = !d
      try { localStorage.setItem("theme", next ? "dark" : "light") } catch { /* */ }
      return next
    })
  }

  useEffect(() => {
    document.body.style.background = dark ? DARK.pageBg : LIGHT.pageBg
  }, [dark])

  const theme = dark ? DARK : LIGHT

  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/ja" replace />} />
        <Route path="/ja" element={<PortalPage lang="ja" theme={theme} onToggleDark={toggleDark} />} />
        <Route path="/en" element={<PortalPage lang="en" theme={theme} onToggleDark={toggleDark} />} />
        <Route path="*" element={<Navigate to="/ja" replace />} />
      </Routes>
    </HashRouter>
  )
}
