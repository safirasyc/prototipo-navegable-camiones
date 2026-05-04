// Mid-fi primitives — Safira brand applied
// Baumans (display) + Montserrat (UI) + JetBrains Mono (data labels)
// Brand palette from Manual de Marca

const MF = {
  // brand
  orange: "#E3632C",
  red: "#AF1D16",
  yellow: "#F79320",
  // neutrals (warm-tinted)
  ink: "#161412",        // near-black with warm tint
  inkSoft: "#3a3530",
  text: "#2a2520",
  muted: "#7a716a",
  border: "#e2dcd2",
  borderSoft: "#efeae0",
  bg: "#fafaf6",
  bgAlt: "#f4f0e8",
  white: "#ffffff",
  // semantic
  success: "#2f7a3e",
  warn: "#c97a16",
  danger: "#AF1D16",
};

const FONTS = {
  display: '"Baumans", "Caveat", cursive',
  ui: '"Montserrat", system-ui, sans-serif',
  mono: '"JetBrains Mono", ui-monospace, monospace',
};

// === Typography ===
function Display({ children, size = 32, weight = 400, color = MF.ink, style = {} }) {
  return <span style={{ fontFamily: FONTS.display, fontSize: size, fontWeight: weight, color, lineHeight: 1.05, letterSpacing: -0.5, ...style }}>{children}</span>;
}
function UI({ children, size = 14, weight = 500, color = MF.text, style = {} }) {
  return <span style={{ fontFamily: FONTS.ui, fontSize: size, fontWeight: weight, color, lineHeight: 1.4, ...style }}>{children}</span>;
}
function MonoLabel({ children, size = 11, color = MF.muted, weight = 500, style = {} }) {
  return <span style={{ fontFamily: FONTS.mono, fontSize: size, fontWeight: weight, color, letterSpacing: 0.6, textTransform: "uppercase", ...style }}>{children}</span>;
}

// === Buttons ===
function MFButton({ children, kind = "secondary", size = "md", icon = null, style = {}, onClick, fullWidth = false }) {
  const sizes = {
    sm: { padding: "6px 12px", fontSize: 12, height: 30, gap: 6 },
    md: { padding: "8px 16px", fontSize: 13, height: 36, gap: 8 },
    lg: { padding: "12px 22px", fontSize: 15, height: 46, gap: 10 },
  };
  const s = sizes[size];
  const variants = {
    primary: { background: MF.orange, color: "#fff", border: `1px solid ${MF.orange}`, shadow: "0 1px 0 rgba(0,0,0,0.04)" },
    secondary: { background: MF.white, color: MF.text, border: `1px solid ${MF.border}`, shadow: "0 1px 0 rgba(0,0,0,0.02)" },
    ghost: { background: "transparent", color: MF.text, border: "1px solid transparent" },
    danger: { background: MF.white, color: MF.red, border: `1px solid ${MF.red}40` },
    dark: { background: MF.ink, color: "#fff", border: `1px solid ${MF.ink}` },
  };
  const v = variants[kind];
  return (
    <button
      onClick={onClick}
      style={{
        ...s, ...v,
        fontFamily: FONTS.ui,
        fontWeight: 600,
        borderRadius: 6,
        cursor: "pointer",
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        gap: s.gap,
        boxShadow: v.shadow,
        whiteSpace: "nowrap",
        width: fullWidth ? "100%" : "auto",
        letterSpacing: 0.1,
        ...style,
      }}
    >
      {icon}{children}
    </button>
  );
}

// === Card / Surface ===
function Surface({ children, padding = 0, style = {}, elevated = false, dark = false }) {
  return (
    <div style={{
      background: dark ? MF.ink : MF.white,
      border: dark ? `1px solid ${MF.ink}` : `1px solid ${MF.border}`,
      borderRadius: 8,
      boxShadow: elevated ? "0 4px 20px rgba(20,15,10,0.08)" : "0 1px 0 rgba(0,0,0,0.02)",
      padding,
      ...style,
    }}>
      {children}
    </div>
  );
}

// === Input ===
function Input({ value, placeholder, label, suffix, prefix, style = {}, type = "text" }) {
  return (
    <label style={{ display: "flex", flexDirection: "column", gap: 4, ...style }}>
      {label && <span style={{ fontFamily: FONTS.mono, fontSize: 10, color: MF.muted, letterSpacing: 0.6, textTransform: "uppercase", fontWeight: 600 }}>{label}</span>}
      <div style={{ display: "flex", alignItems: "center", gap: 6, background: MF.white, border: `1px solid ${MF.border}`, borderRadius: 6, padding: "0 12px", height: 36 }}>
        {prefix && <span style={{ fontFamily: FONTS.mono, fontSize: 11, color: MF.muted }}>{prefix}</span>}
        <span style={{ fontFamily: FONTS.ui, fontSize: 13, color: value ? MF.text : MF.muted, flex: 1, fontWeight: value ? 500 : 400 }}>{value || placeholder}</span>
        {suffix && <span style={{ fontFamily: FONTS.mono, fontSize: 11, color: MF.muted }}>{suffix}</span>}
      </div>
    </label>
  );
}

// === Pill / Badge ===
function Pill({ children, color = MF.muted, fill = null, style = {} }) {
  return (
    <span style={{
      display: "inline-flex",
      alignItems: "center",
      gap: 4,
      padding: "3px 8px",
      borderRadius: 4,
      background: fill || color + "18",
      color: color,
      fontFamily: FONTS.mono,
      fontSize: 10,
      fontWeight: 600,
      letterSpacing: 0.5,
      textTransform: "uppercase",
      lineHeight: 1.4,
      ...style,
    }}>{children}</span>
  );
}

// === Hex (clean version) ===
function HexClean({ size = 24, color = MF.orange, fill = "transparent", strokeWidth = 1.5, style = {} }) {
  const r = size / 2 - strokeWidth;
  const cx = size / 2, cy = size / 2;
  const points = [];
  for (let i = 0; i < 6; i++) {
    const angle = (Math.PI / 3) * i - Math.PI / 2;
    points.push([cx + r * Math.cos(angle), cy + r * Math.sin(angle)]);
  }
  const d = "M " + points.map(p => p.map(n => n.toFixed(2)).join(" ")).join(" L ") + " Z";
  return (
    <svg width={size} height={size} style={style}>
      <path d={d} fill={fill} stroke={color} strokeWidth={strokeWidth} strokeLinejoin="round" />
    </svg>
  );
}

// === Safira logo (clean mid-fi) ===
function SafiraLogoMF({ size = 24, color = MF.ink, accent = MF.orange }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
      <div style={{ position: "relative", width: size, height: size }}>
        <HexClean size={size} color={accent} fill={accent} strokeWidth={1.5} />
        <span style={{
          position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center",
          fontFamily: FONTS.display, fontSize: size * 0.55, color: "#fff", fontWeight: 400, lineHeight: 1, paddingBottom: 1,
        }}>S</span>
      </div>
      <span style={{ fontFamily: FONTS.display, fontSize: size * 0.85, color, fontWeight: 400, lineHeight: 1, letterSpacing: -0.3 }}>safira</span>
    </div>
  );
}

// === Top app bar (dark) ===
function TopBar({ accent = MF.orange, breadcrumb = [], rightSlot = null, t = (k) => k }) {
  return (
    <div style={{ background: MF.ink, color: "#fff", padding: "10px 20px", display: "flex", alignItems: "center", gap: 18, borderBottom: `1px solid ${MF.ink}` }}>
      <SafiraLogoMF size={22} color="#fff" accent={accent} />
      <div style={{ width: 1, height: 22, background: "#ffffff20" }} />
      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
        {breadcrumb.map((b, i) => (
          <React.Fragment key={i}>
            {i > 0 && <span style={{ fontFamily: FONTS.mono, fontSize: 11, color: "#ffffff40" }}>/</span>}
            <span style={{ fontFamily: FONTS.ui, fontSize: 13, color: i === breadcrumb.length - 1 ? "#fff" : "#ffffff80", fontWeight: i === breadcrumb.length - 1 ? 600 : 500 }}>{b}</span>
          </React.Fragment>
        ))}
      </div>
      <div style={{ flex: 1 }} />
      {rightSlot}
    </div>
  );
}

// === Side nav (dark, vertical icon rail) ===
function SideNav({ accent = MF.orange, active = "plan", t = (k) => k }) {
  const items = [
    { id: "plan", icon: "▣", label: t("Plan") },
    { id: "products", icon: "□", label: t("Productos") },
    { id: "trucks", icon: "⊟", label: t("Flota") },
    { id: "history", icon: "◷", label: t("Historial") },
    { id: "team", icon: "◯", label: t("Equipo") },
  ];
  return (
    <div style={{ width: 72, background: MF.ink, padding: "16px 0", display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
      {items.map(it => {
        const on = it.id === active;
        return (
          <div key={it.id} style={{ position: "relative", width: "100%", display: "flex", flexDirection: "column", alignItems: "center", padding: "10px 0", cursor: "pointer" }}>
            {on && <div style={{ position: "absolute", left: 0, top: 8, bottom: 8, width: 3, background: accent, borderRadius: "0 2px 2px 0" }} />}
            <div style={{
              width: 36, height: 36, borderRadius: 7,
              background: on ? accent + "22" : "transparent",
              display: "flex", alignItems: "center", justifyContent: "center",
              color: on ? accent : "#ffffff70",
              fontSize: 18, fontFamily: FONTS.ui, fontWeight: 700,
            }}>{it.icon}</div>
            <span style={{ fontFamily: FONTS.mono, fontSize: 9, color: on ? accent : "#ffffff60", marginTop: 4, letterSpacing: 0.4, textTransform: "uppercase", fontWeight: 600 }}>{it.label}</span>
          </div>
        );
      })}
      <div style={{ flex: 1 }} />
      <div style={{ width: 36, height: 36, borderRadius: 18, background: "#ffffff15", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontFamily: FONTS.ui, fontSize: 12, fontWeight: 600, marginBottom: 8 }}>JM</div>
    </div>
  );
}

// === Stat card ===
function StatCard({ label, value, unit, sub, ratio = null, accent = MF.orange, highlight = false, dark = false }) {
  return (
    <Surface dark={dark} padding="14px 16px" style={{ position: "relative", overflow: "hidden" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
        <MonoLabel size={10} color={dark ? "#ffffff80" : MF.muted}>{label}</MonoLabel>
        {highlight && <Pill color={accent}>★ Optim.</Pill>}
      </div>
      <div style={{ display: "flex", alignItems: "baseline", gap: 4, marginTop: 6 }}>
        <Display size={32} weight={400} color={dark ? "#fff" : MF.ink}>{value}</Display>
        {unit && <UI size={13} color={dark ? "#ffffff70" : MF.muted}>{unit}</UI>}
      </div>
      {sub && <UI size={12} color={dark ? "#ffffff70" : MF.muted}>{sub}</UI>}
      {ratio !== null && (
        <div style={{ marginTop: 10, height: 4, background: dark ? "#ffffff20" : MF.borderSoft, borderRadius: 2, overflow: "hidden" }}>
          <div style={{ width: `${ratio * 100}%`, height: "100%", background: highlight ? accent : (dark ? "#fff" : MF.ink), borderRadius: 2 }} />
        </div>
      )}
    </Surface>
  );
}

// === Truck SVG (clean mid-fi) ===
function TruckMF({ kind = "semi", width = 200, accent = MF.orange, color = MF.ink }) {
  const variants = {
    semi: (
      <svg viewBox="0 0 220 110" width={width} height={width * 0.5} fill="none" stroke={color} strokeWidth="1.4" strokeLinejoin="round">
        <rect x="6" y="28" width="138" height="58" fill={MF.bg} />
        <path d="M146 50 L172 50 L188 64 L210 64 L210 86 L146 86 Z" fill={MF.bg} />
        <path d="M172 52 L186 64 L172 64 Z" fill={accent + "30"} />
        <circle cx="32" cy="93" r="9" fill={MF.ink} stroke="none" />
        <circle cx="62" cy="93" r="9" fill={MF.ink} stroke="none" />
        <circle cx="170" cy="93" r="9" fill={MF.ink} stroke="none" />
        <circle cx="200" cy="93" r="9" fill={MF.ink} stroke="none" />
        <circle cx="32" cy="93" r="3.5" fill={MF.bg} stroke="none" />
        <circle cx="62" cy="93" r="3.5" fill={MF.bg} stroke="none" />
        <circle cx="170" cy="93" r="3.5" fill={MF.bg} stroke="none" />
        <circle cx="200" cy="93" r="3.5" fill={MF.bg} stroke="none" />
      </svg>
    ),
    container: (
      <svg viewBox="0 0 220 110" width={width} height={width * 0.5} fill="none" stroke={color} strokeWidth="1.4" strokeLinejoin="round">
        <rect x="10" y="22" width="200" height="68" fill={MF.bg} />
        <path d="M40 22 L40 90 M70 22 L70 90 M100 22 L100 90 M130 22 L130 90 M160 22 L160 90 M190 22 L190 90" stroke={MF.border} />
      </svg>
    ),
    chasis: (
      <svg viewBox="0 0 220 110" width={width} height={width * 0.5} fill="none" stroke={color} strokeWidth="1.4" strokeLinejoin="round">
        <rect x="6" y="34" width="128" height="50" fill={MF.bg} />
        <path d="M136 56 L160 56 L176 68 L196 68 L196 84 L136 84 Z" fill={MF.bg} />
        <path d="M160 58 L174 68 L160 68 Z" fill={accent + "30"} />
        <circle cx="32" cy="90" r="8" fill={MF.ink} stroke="none" />
        <circle cx="100" cy="90" r="8" fill={MF.ink} stroke="none" />
        <circle cx="180" cy="90" r="8" fill={MF.ink} stroke="none" />
      </svg>
    ),
    util: (
      <svg viewBox="0 0 220 110" width={width} height={width * 0.5} fill="none" stroke={color} strokeWidth="1.4" strokeLinejoin="round">
        <rect x="14" y="48" width="100" height="38" fill={MF.bg} />
        <path d="M116 60 L142 60 L156 72 L176 72 L176 86 L116 86 Z" fill={MF.bg} />
        <path d="M142 62 L154 72 L142 72 Z" fill={accent + "30"} />
        <circle cx="38" cy="92" r="7" fill={MF.ink} stroke="none" />
        <circle cx="92" cy="92" r="7" fill={MF.ink} stroke="none" />
        <circle cx="160" cy="92" r="7" fill={MF.ink} stroke="none" />
      </svg>
    ),
  };
  return variants[kind] || variants.semi;
}

// === Iso truck cargo (mid-fi clean) ===
function IsoTruckMF({ width = 500, accent = MF.orange, fill = 0.85, showLabels = true }) {
  return (
    <svg width={width} height={width * 0.7} viewBox="0 0 500 350" fill="none">
      {/* shadow */}
      <ellipse cx="250" cy="320" rx="200" ry="14" fill={MF.ink} opacity="0.08" />

      {/* trailer outline */}
      <path d="M50 100 L50 240 L260 290 L260 150 Z" fill={MF.white} stroke={MF.ink} strokeWidth="1.5" />
      <path d="M50 100 L260 150 L450 100 L240 50 Z" fill={MF.bgAlt} stroke={MF.ink} strokeWidth="1.5" />
      <path d="M260 150 L260 290 L450 240 L450 100 Z" fill="#f0ece2" stroke={MF.ink} strokeWidth="1.5" />

      {/* boxes — bottom layer */}
      <g>
        {/* B - yellow pallets */}
        <path d="M65 215 L65 250 L130 268 L130 233 Z" fill={MF.yellow + "60"} stroke={MF.ink} strokeWidth="1" />
        <path d="M65 215 L130 233 L175 215 L110 198 Z" fill={MF.yellow + "80"} stroke={MF.ink} strokeWidth="1" />
        <path d="M130 233 L130 268 L175 250 L175 215 Z" fill={MF.yellow + "50"} stroke={MF.ink} strokeWidth="1" />

        {/* C - gray tubes */}
        <path d="M140 220 L140 255 L210 273 L210 238 Z" fill="#a8a39c" stroke={MF.ink} strokeWidth="1" />
        <path d="M140 220 L210 238 L255 220 L185 205 Z" fill="#bfbab2" stroke={MF.ink} strokeWidth="1" />
        <path d="M210 238 L210 273 L255 255 L255 220 Z" fill="#928c84" stroke={MF.ink} strokeWidth="1" />
      </g>

      {/* boxes — middle layer (D - red) */}
      <g>
        <path d="M75 165 L75 200 L140 218 L140 183 Z" fill={MF.red + "55"} stroke={MF.ink} strokeWidth="1" />
        <path d="M75 165 L140 183 L185 165 L120 148 Z" fill={MF.red + "75"} stroke={MF.ink} strokeWidth="1" />
        <path d="M140 183 L140 218 L185 200 L185 165 Z" fill={MF.red + "45"} stroke={MF.ink} strokeWidth="1" />
      </g>

      {/* boxes — top layer (A - orange) */}
      {fill > 0.5 && (
        <g>
          <path d="M150 175 L150 205 L205 220 L205 190 Z" fill={MF.orange + "60"} stroke={MF.ink} strokeWidth="1" />
          <path d="M150 175 L205 190 L245 175 L190 160 Z" fill={MF.orange + "80"} stroke={MF.ink} strokeWidth="1" />
          <path d="M205 190 L205 220 L245 205 L245 175 Z" fill={MF.orange + "48"} stroke={MF.ink} strokeWidth="1" />
        </g>
      )}

      {/* cab */}
      <path d="M340 155 L340 250 L450 240 L450 100 L410 100 L390 125 L340 125 Z" fill={MF.white} stroke={MF.ink} strokeWidth="1.5" />
      <path d="M410 100 L390 125 L450 100 Z" fill={accent + "30"} stroke={MF.ink} strokeWidth="1" />

      {/* wheels */}
      <ellipse cx="370" cy="265" rx="14" ry="8" fill={MF.ink} />
      <ellipse cx="430" cy="252" rx="14" ry="8" fill={MF.ink} />
      <ellipse cx="115" cy="263" rx="13" ry="8" fill={MF.ink} />
      <ellipse cx="225" cy="288" rx="13" ry="8" fill={MF.ink} />

      {/* outline of open top */}
      <path d="M50 100 L260 150 L450 100" stroke={MF.ink} strokeWidth="1" strokeDasharray="4 3" opacity="0.5" />

      {showLabels && (
        <>
          <g>
            <line x1="50" y1="290" x2="50" y2="305" stroke={MF.muted} strokeWidth="1" />
            <line x1="260" y1="305" x2="260" y2="320" stroke={MF.muted} strokeWidth="1" />
            <line x1="50" y1="305" x2="260" y2="305" stroke={MF.muted} strokeWidth="1" />
            <text x="155" y="318" fontFamily="JetBrains Mono" fontSize="10" fill={MF.muted} textAnchor="middle">13.6 m</text>
          </g>
        </>
      )}
    </svg>
  );
}

// === Modal shell ===
function Modal({ children, width = 600, title = "", subtitle = "", onClose = () => {}, accent = MF.orange }) {
  return (
    <div style={{ position: "absolute", inset: 0, background: "rgba(20,15,10,0.45)", display: "flex", alignItems: "center", justifyContent: "center", padding: 20, zIndex: 100 }}>
      <Surface elevated style={{ width, maxWidth: "95%", maxHeight: "95%", display: "flex", flexDirection: "column", overflow: "hidden" }}>
        {(title || subtitle) && (
          <div style={{ padding: "18px 24px", borderBottom: `1px solid ${MF.borderSoft}`, display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
            <div>
              {title && <div style={{ marginBottom: 2 }}><Display size={22} weight={400}>{title}</Display></div>}
              {subtitle && <UI size={13} color={MF.muted}>{subtitle}</UI>}
            </div>
            <div onClick={onClose} style={{ cursor: "pointer", width: 28, height: 28, borderRadius: 6, display: "flex", alignItems: "center", justifyContent: "center", color: MF.muted }}>×</div>
          </div>
        )}
        <div style={{ flex: 1, overflow: "auto" }}>{children}</div>
      </Surface>
    </div>
  );
}

// Translation helper
const I18N = {
  es: {},  // baseline
  en: {
    "Plan de carga": "Load plan",
    "Productos": "Items",
    "Producto": "Item",
    "Flota": "Fleet",
    "Camión": "Truck",
    "Camiones": "Trucks",
    "Historial": "History",
    "Equipo": "Team",
    "Plan": "Plan",
    "Calcular": "Calculate",
    "Guardar": "Save",
    "Compartir": "Share",
    "Exportar": "Export",
    "Confirmar carga": "Confirm load",
    "Volumen": "Volume",
    "Peso": "Weight",
    "Tiempo carga": "Load time",
    "Veredicto": "Verdict",
    "Entra todo": "Fits all",
    "No entra todo": "Doesn't all fit",
    "Optimizar por": "Optimize by",
    "Sugerido": "Suggested",
    "Unidades": "Units",
    "Cargar": "Load",
    "Render 3D": "3D render",
    "Paso a paso": "Step by step",
    "Importar Excel": "Import Excel",
    "Agregar": "Add",
    "Cambiar camión": "Change truck",
    "Resolver": "Resolve",
    "Dividir en viajes": "Split into trips",
    "Quitar items": "Remove items",
    "Cancelar": "Cancel",
    "Aplicar": "Apply",
    "Buscar": "Search",
    "Editar": "Edit",
    "Duplicar": "Duplicate",
    "Eliminar": "Delete",
    "Dimensiones": "Dimensions",
    "Restricciones": "Constraints",
    "Apilable": "Stackable",
    "Rotable": "Rotatable",
    "Inclinable": "Tiltable",
    "Frágil": "Fragile",
    "Nuevo producto": "New item",
    "Nuevo camión": "New truck",
    "Nombre": "Name",
    "SKU": "SKU",
    "Categoría": "Category",
    "Tipo": "Type",
    "Marca": "Brand",
    "Capacidad": "Capacity",
    "Volumen interior": "Interior volume",
    "Carga máxima": "Max payload",
    "Foto": "Photo",
    "Cancelar": "Cancel",
    "Crear": "Create",
    "Atrás": "Back",
    "Siguiente": "Next",
    "Marcar completo": "Mark complete",
    "Progreso": "Progress",
    "Paso": "Step",
    "Anterior": "Previous",
    "Total": "Total",
    "Selecciona": "Select",
    "Sugerencia": "Suggestion",
  },
};
function makeT(lang) {
  return (k) => (I18N[lang] && I18N[lang][k]) || k;
}

Object.assign(window, {
  MF, FONTS, Display, UI, MonoLabel,
  MFButton, Surface, Input, Pill, HexClean, SafiraLogoMF,
  TopBar, SideNav, StatCard, TruckMF, IsoTruckMF, Modal,
  I18N, makeT,
});
