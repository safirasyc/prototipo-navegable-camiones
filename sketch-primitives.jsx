// Sketchy primitives — handwritten/wireframe style
// All components share scope via window assignment at the end.

const SAFIRA_ORANGE = "#E3632C";
const SAFIRA_RED = "#AF1D16";
const SAFIRA_YELLOW = "#F79320";
const INK = "#1a1a1a";
const PAPER = "#fafaf7";
const MUTED = "#8a8a85";
const HATCH = "#d8d6d0";

// Wobbly rectangle border via SVG path
function WobblyBox({ children, style = {}, color = INK, fill = "transparent", strokeWidth = 1.6, radius = 6, dashed = false, className = "" }) {
  const ref = React.useRef(null);
  const [size, setSize] = React.useState({ w: 0, h: 0 });
  React.useEffect(() => {
    if (!ref.current) return;
    const ro = new ResizeObserver(entries => {
      const cr = entries[0].contentRect;
      setSize({ w: cr.width, h: cr.height });
    });
    ro.observe(ref.current);
    return () => ro.disconnect();
  }, []);

  // generate slightly wobbly rounded rect
  const path = React.useMemo(() => {
    const { w, h } = size;
    if (!w || !h) return "";
    const r = radius;
    const j = (n) => n + (Math.random() - 0.5) * 1.2; // jitter
    return `
      M ${j(r)} ${j(0.5)}
      L ${j(w - r)} ${j(0.5)}
      Q ${j(w - 0.5)} ${j(0.5)} ${j(w - 0.5)} ${j(r)}
      L ${j(w - 0.5)} ${j(h - r)}
      Q ${j(w - 0.5)} ${j(h - 0.5)} ${j(w - r)} ${j(h - 0.5)}
      L ${j(r)} ${j(h - 0.5)}
      Q ${j(0.5)} ${j(h - 0.5)} ${j(0.5)} ${j(h - r)}
      L ${j(0.5)} ${j(r)}
      Q ${j(0.5)} ${j(0.5)} ${j(r)} ${j(0.5)}
      Z
    `;
  }, [size.w, size.h, radius]);

  return (
    <div ref={ref} className={className} style={{ position: "relative", ...style }}>
      <svg
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: "none", overflow: "visible" }}
        preserveAspectRatio="none"
      >
        <path
          d={path}
          fill={fill}
          stroke={color}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeDasharray={dashed ? "5 4" : "none"}
        />
      </svg>
      <div style={{ position: "relative", zIndex: 1, width: "100%", height: "100%" }}>{children}</div>
    </div>
  );
}

// Wobbly underline
function Squiggle({ width = 60, color = INK, strokeWidth = 1.6 }) {
  const path = React.useMemo(() => {
    const segs = Math.max(3, Math.floor(width / 8));
    let d = `M 1 4`;
    for (let i = 1; i <= segs; i++) {
      const x = (i / segs) * width;
      const y = 4 + (Math.random() - 0.5) * 2.5;
      d += ` L ${x} ${y}`;
    }
    return d;
  }, [width]);
  return (
    <svg width={width} height={8} style={{ display: "block" }}>
      <path d={path} fill="none" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" />
    </svg>
  );
}

// Sketchy button
function SketchButton({ children, primary = false, small = false, accent = SAFIRA_ORANGE, style = {}, onClick }) {
  const padding = small ? "6px 12px" : "10px 18px";
  const fontSize = small ? 13 : 15;
  return (
    <WobblyBox
      color={primary ? accent : INK}
      fill={primary ? accent : "transparent"}
      strokeWidth={primary ? 2 : 1.6}
      radius={4}
      style={{ display: "inline-block", cursor: "pointer", ...style }}
    >
      <div
        onClick={onClick}
        style={{
          padding,
          fontFamily: '"Architects Daughter", "Caveat", cursive',
          fontSize,
          fontWeight: 600,
          color: primary ? "#fff" : INK,
          letterSpacing: 0.3,
          whiteSpace: "nowrap",
          userSelect: "none",
        }}
      >
        {children}
      </div>
    </WobblyBox>
  );
}

// Placeholder text line (sketchy gray bar)
function TextLine({ width = "80%", height = 8, color = HATCH, style = {} }) {
  return (
    <div
      style={{
        width,
        height,
        background: color,
        borderRadius: height / 2,
        ...style,
      }}
    />
  );
}

// Hatched fill area (for placeholders / "image goes here")
function Hatched({ children, style = {}, label = "", color = MUTED }) {
  const id = React.useId();
  return (
    <div style={{ position: "relative", overflow: "hidden", ...style }}>
      <svg style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
        <defs>
          <pattern id={`hatch-${id}`} patternUnits="userSpaceOnUse" width="8" height="8" patternTransform="rotate(45)">
            <line x1="0" y1="0" x2="0" y2="8" stroke={HATCH} strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#hatch-${id})`} />
      </svg>
      {label && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontFamily: '"JetBrains Mono", monospace',
            fontSize: 11,
            color,
            letterSpacing: 0.5,
            textAlign: "center",
            padding: 8,
          }}
        >
          {label}
        </div>
      )}
      {children}
    </div>
  );
}

// Sketchy hexagon (Safira motif)
function Hex({ size = 24, color = INK, fill = "transparent", strokeWidth = 1.6, style = {} }) {
  const r = size / 2;
  const cx = r, cy = r;
  const points = [];
  for (let i = 0; i < 6; i++) {
    const angle = (Math.PI / 3) * i - Math.PI / 2;
    const jx = (Math.random() - 0.5) * 0.8;
    const jy = (Math.random() - 0.5) * 0.8;
    points.push([cx + r * Math.cos(angle) + jx, cy + r * Math.sin(angle) + jy]);
  }
  const d = "M " + points.map(p => p.join(" ")).join(" L ") + " Z";
  return (
    <svg width={size} height={size} style={style}>
      <path d={d} fill={fill} stroke={color} strokeWidth={strokeWidth} strokeLinejoin="round" />
    </svg>
  );
}

// Safira logo wireframe-style (just hex + "safira" text)
function SafiraLogo({ size = 28, accent = SAFIRA_ORANGE }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
      <Hex size={size} color={accent} fill={accent + "22"} strokeWidth={2} />
      <span
        style={{
          fontFamily: '"Caveat", cursive',
          fontSize: size * 0.95,
          fontWeight: 700,
          color: INK,
          lineHeight: 1,
        }}
      >
        safira
      </span>
    </div>
  );
}

// Annotation arrow + note
function Annotation({ children, style = {}, color = SAFIRA_ORANGE }) {
  return (
    <div
      style={{
        fontFamily: '"Caveat", cursive',
        fontSize: 18,
        color,
        fontWeight: 600,
        lineHeight: 1.1,
        ...style,
      }}
    >
      {children}
    </div>
  );
}

// Curvy arrow SVG
function Arrow({ from = [0, 0], to = [50, 50], color = SAFIRA_ORANGE, strokeWidth = 1.8, style = {} }) {
  const [x1, y1] = from;
  const [x2, y2] = to;
  const mx = (x1 + x2) / 2 + (y2 - y1) * 0.15;
  const my = (y1 + y2) / 2 - (x2 - x1) * 0.15;
  const w = Math.max(Math.abs(x2 - x1), 60) + 30;
  const h = Math.max(Math.abs(y2 - y1), 60) + 30;
  return (
    <svg width={w} height={h} style={{ overflow: "visible", ...style }}>
      <path
        d={`M ${x1} ${y1} Q ${mx} ${my} ${x2} ${y2}`}
        fill="none"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
      {(() => {
        const angle = Math.atan2(y2 - my, x2 - mx);
        const ah = 8;
        const ax = x2 - ah * Math.cos(angle - Math.PI / 6);
        const ay = y2 - ah * Math.sin(angle - Math.PI / 6);
        const bx = x2 - ah * Math.cos(angle + Math.PI / 6);
        const by = y2 - ah * Math.sin(angle + Math.PI / 6);
        return (
          <path d={`M ${ax} ${ay} L ${x2} ${y2} L ${bx} ${by}`} fill="none" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" />
        );
      })()}
    </svg>
  );
}

// Section title (sketch heading)
function SketchTitle({ children, size = 22, color = INK, underline = true, accent = SAFIRA_ORANGE }) {
  return (
    <div style={{ display: "inline-flex", flexDirection: "column", alignItems: "flex-start", gap: 2 }}>
      <h3
        style={{
          fontFamily: '"Caveat", cursive',
          fontSize: size,
          fontWeight: 700,
          color,
          margin: 0,
          lineHeight: 1.1,
          letterSpacing: 0.3,
        }}
      >
        {children}
      </h3>
      {underline && <Squiggle width={Math.min(180, String(children).length * size * 0.4)} color={accent} strokeWidth={2} />}
    </div>
  );
}

// Body text (handwritten)
function Hand({ children, size = 14, color = INK, weight = 400, style = {} }) {
  return (
    <span
      style={{
        fontFamily: '"Architects Daughter", "Caveat", cursive',
        fontSize: size,
        color,
        fontWeight: weight,
        lineHeight: 1.35,
        ...style,
      }}
    >
      {children}
    </span>
  );
}

// Mono label (for placeholder explainer text)
function Mono({ children, size = 11, color = MUTED, style = {} }) {
  return (
    <span
      style={{
        fontFamily: '"JetBrains Mono", ui-monospace, monospace',
        fontSize: size,
        color,
        letterSpacing: 0.3,
        ...style,
      }}
    >
      {children}
    </span>
  );
}

// Truck illustration (sketchy isometric / side view)
function TruckSketch({ kind = "semi", width = 180, color = INK, accent = SAFIRA_ORANGE }) {
  // Rough outlined trucks
  const variants = {
    semi: (
      <svg width={width} height={width * 0.55} viewBox="0 0 200 110" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        {/* trailer */}
        <path d="M5 30 L130 30 L130 85 L5 85 Z" />
        {/* cab */}
        <path d="M132 50 L160 50 L175 65 L195 65 L195 85 L132 85 Z" />
        {/* windshield */}
        <path d="M160 52 L173 65 L160 65 Z" fill={accent + "22"} />
        {/* wheels */}
        <circle cx="30" cy="92" r="9" fill={PAPER} />
        <circle cx="60" cy="92" r="9" fill={PAPER} />
        <circle cx="155" cy="92" r="9" fill={PAPER} />
        <circle cx="185" cy="92" r="9" fill={PAPER} />
        {/* trailer interior hint */}
        <path d="M15 40 L120 40 M15 50 L120 50" strokeDasharray="3 3" opacity="0.4" />
      </svg>
    ),
    chasis: (
      <svg width={width} height={width * 0.55} viewBox="0 0 200 110" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M5 35 L120 35 L120 80 L5 80 Z" />
        <path d="M122 55 L150 55 L165 68 L185 68 L185 80 L122 80 Z" />
        <path d="M150 57 L163 68 L150 68 Z" fill={accent + "22"} />
        <circle cx="30" cy="87" r="8" fill={PAPER} />
        <circle cx="90" cy="87" r="8" fill={PAPER} />
        <circle cx="170" cy="87" r="8" fill={PAPER} />
      </svg>
    ),
    util: (
      <svg width={width} height={width * 0.55} viewBox="0 0 200 110" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M10 50 L100 50 L100 85 L10 85 Z" />
        <path d="M102 60 L130 60 L142 72 L160 72 L160 85 L102 85 Z" />
        <path d="M130 62 L140 72 L130 72 Z" fill={accent + "22"} />
        <circle cx="35" cy="92" r="7" fill={PAPER} />
        <circle cx="80" cy="92" r="7" fill={PAPER} />
        <circle cx="148" cy="92" r="7" fill={PAPER} />
      </svg>
    ),
    container: (
      <svg width={width} height={width * 0.55} viewBox="0 0 200 110" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M10 25 L190 25 L190 90 L10 90 Z" />
        <path d="M30 25 L30 90 M60 25 L60 90 M90 25 L90 90 M120 25 L120 90 M150 25 L150 90 M170 25 L170 90" opacity="0.3" />
        <text x="100" y="62" fontFamily="JetBrains Mono" fontSize="10" fill={color} textAnchor="middle">40' HC</text>
      </svg>
    ),
  };
  return variants[kind] || variants.semi;
}

// Isometric truck with cargo (the "3D render" placeholder)
function IsoTruckCargo({ width = 380, accent = SAFIRA_ORANGE, fillRatio = 0.7 }) {
  return (
    <svg width={width} height={width * 0.7} viewBox="0 0 400 280" fill="none" stroke={INK} strokeWidth="1.6" strokeLinejoin="round" strokeLinecap="round">
      {/* ground shadow */}
      <ellipse cx="200" cy="255" rx="170" ry="14" fill={HATCH} opacity="0.5" stroke="none" />

      {/* trailer back face */}
      <path d="M50 80 L50 200 L230 240 L230 120 Z" fill="#fff" />
      {/* trailer top face */}
      <path d="M50 80 L230 120 L370 80 L190 40 Z" fill="#f4f2ec" />
      {/* trailer right (front) face */}
      <path d="M230 120 L230 240 L370 200 L370 80 Z" fill="#eeece6" />

      {/* boxes inside (stacked) */}
      {/* row 1 */}
      <g>
        <path d="M65 175 L65 200 L120 215 L120 190 Z" fill={accent + "44"} />
        <path d="M65 175 L120 190 L155 175 L100 160 Z" fill={accent + "66"} />
        <path d="M120 190 L120 215 L155 200 L155 175 Z" fill={accent + "33"} />

        <path d="M125 185 L125 210 L180 225 L180 200 Z" fill={SAFIRA_YELLOW + "55"} />
        <path d="M125 185 L180 200 L215 185 L160 170 Z" fill={SAFIRA_YELLOW + "77"} />
        <path d="M180 200 L180 225 L215 210 L215 185 Z" fill={SAFIRA_YELLOW + "44"} />
      </g>
      {/* row 2 stacked */}
      <g>
        <path d="M75 140 L75 165 L130 180 L130 155 Z" fill="#cfd5e0" />
        <path d="M75 140 L130 155 L165 140 L110 125 Z" fill="#dce1eb" />
        <path d="M130 155 L130 180 L165 165 L165 140 Z" fill="#bfc6d2" />
      </g>

      {fillRatio > 0.5 && (
        <g>
          <path d="M170 158 L170 183 L220 195 L220 170 Z" fill={SAFIRA_RED + "33"} />
          <path d="M170 158 L220 170 L255 155 L205 143 Z" fill={SAFIRA_RED + "55"} />
          <path d="M220 170 L220 195 L255 180 L255 155 Z" fill={SAFIRA_RED + "22"} />
        </g>
      )}

      {/* cab */}
      <path d="M280 130 L280 215 L370 200 L370 80 L335 80 L320 100 L280 100 Z" fill="#fff" />
      <path d="M335 80 L320 100 L370 80 Z" fill={accent + "22"} />
      <circle cx="305" cy="225" r="13" fill="#222" />
      <circle cx="355" cy="215" r="13" fill="#222" />
      <circle cx="100" cy="218" r="13" fill="#222" />
      <circle cx="200" cy="240" r="13" fill="#222" />

      {/* dashed open-top hint */}
      <path d="M50 80 L230 120 L370 80" stroke={INK} strokeDasharray="4 3" opacity="0.4" />
    </svg>
  );
}

Object.assign(window, {
  SAFIRA_ORANGE, SAFIRA_RED, SAFIRA_YELLOW, INK, PAPER, MUTED, HATCH,
  WobblyBox, Squiggle, SketchButton, TextLine, Hatched, Hex, SafiraLogo,
  Annotation, Arrow, SketchTitle, Hand, Mono, TruckSketch, IsoTruckCargo,
});
