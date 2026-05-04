// Mid-fi · Paso 4 · Render 3D
// Visualización 3D del camión cargado con controles, capas y vista detallada

function MF_FlowStep4({ accent = MF.orange, lang = "es", ...nav }) {
  const [view, setView] = React.useState("ISO");
  const [layer, setLayer] = React.useState(2);
  const [showLabels, setShowLabels] = React.useState(true);
  const [showGhost, setShowGhost] = React.useState(false);

  const layers = [
    { n: 1, l: lang === "es" ? "Capa base" : "Base layer", items: lang === "es" ? "Pallets B (12)" : "Pallets B (12)" },
    { n: 2, l: lang === "es" ? "Capa media" : "Mid layer", items: lang === "es" ? "Tubos C, Cajas D" : "Tubes C, Boxes D" },
    { n: 3, l: lang === "es" ? "Capa superior" : "Top layer", items: lang === "es" ? "Cajas A, Bidones E" : "Boxes A, Drums E" },
  ];

  const legend = [
    { l: "B", color: MF.yellow, name: lang === "es" ? "Pallets madera" : "Wood pallets", q: 12 },
    { l: "C", color: "#7a716a", name: lang === "es" ? "Tubos PVC" : "PVC tubes", q: "—" },
    { l: "D", color: MF.red, name: lang === "es" ? "Cajas mixtas" : "Mixed boxes", q: 28, frag: true },
    { l: "A", color: MF.orange, name: lang === "es" ? "Cajas chicas" : "Small boxes", q: 80 },
    { l: "E", color: "#5b8a72", name: lang === "es" ? "Bidones 200L" : "200L drums", q: 6 },
  ];

  return (
    <MF_FlowShell
      {...nav}
      accent={accent}
      lang={lang}
      currentStep={4}
      hint={lang === "es" ? "Tip · usá las capas para entender el orden de carga, o gira el camión." : "Tip · use layers to understand load order, or rotate the truck."}
      secondaryCta={lang === "es" ? "Compartir / exportar" : "Share / export"}
      primaryCta={lang === "es" ? "Iniciar carga" : "Start loading"}
    >
      <div style={{ display: "grid", gridTemplateColumns: "1fr 360px", height: "100%" }}>
        {/* MAIN — 3D viewport */}
        <div style={{ padding: "20px 24px", display: "flex", flexDirection: "column", gap: 12, overflow: "hidden" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
            <div>
              <MonoLabel>{lang === "es" ? "PASO 4 DE 5 · RENDER 3D" : "STEP 4 OF 5 · 3D RENDER"}</MonoLabel>
              <Display size={28} weight={400} style={{ display: "block", marginTop: 2 }}>
                {lang === "es" ? "Así va a quedar la carga" : "This is how the load will sit"}
              </Display>
            </div>
            <UI size={11} color={MF.muted}>
              {lang === "es" ? "Rotá con click + arrastrar · zoom con rueda" : "Click+drag to rotate · scroll to zoom"}
            </UI>
          </div>

          {/* viewport */}
          <Surface padding="0" style={{ flex: 1, position: "relative", overflow: "hidden", background: "linear-gradient(180deg, #f4f0e8 0%, #e8e2d3 100%)" }}>
            {/* grid bg */}
            <div style={{
              position: "absolute", inset: 0,
              backgroundImage: `linear-gradient(${MF.border}80 1px, transparent 1px), linear-gradient(90deg, ${MF.border}80 1px, transparent 1px)`,
              backgroundSize: "40px 40px",
              maskImage: "radial-gradient(ellipse at center, #000 40%, transparent 75%)",
            }} />

            {/* iso truck */}
            <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <div style={{ transform: view === "TOP" ? "rotateX(85deg) scale(1.1)" : view === "FRT" ? "scaleX(0.4) scale(1.2)" : view === "LAT" ? "scaleX(1.4)" : "none", transition: "transform 300ms" }}>
                <IsoTruckMF width={620} accent={accent} fill={0.91} showLabels={showLabels} />
              </div>
            </div>

            {/* axis indicator */}
            <div style={{ position: "absolute", bottom: 14, left: 14, padding: "6px 8px", background: MF.white + "ee", border: `1px solid ${MF.border}`, borderRadius: 5, display: "flex", gap: 8 }}>
              <MonoLabel size={9}>X</MonoLabel>
              <MonoLabel size={9} color={accent}>Y</MonoLabel>
              <MonoLabel size={9}>Z</MonoLabel>
            </div>

            {/* view toggle */}
            <div style={{ position: "absolute", top: 14, left: 14, display: "flex", gap: 4, padding: 4, background: MF.white + "ee", border: `1px solid ${MF.border}`, borderRadius: 6 }}>
              {["ISO", "FRT", "LAT", "TOP"].map(v => (
                <button key={v} onClick={() => setView(v)} style={{
                  padding: "5px 10px", borderRadius: 4, border: "none",
                  background: view === v ? MF.ink : "transparent",
                  color: view === v ? "#fff" : MF.text,
                  fontFamily: FONTS.mono, fontSize: 10, fontWeight: 700, letterSpacing: 0.5, cursor: "pointer"
                }}>{v}</button>
              ))}
            </div>

            {/* zoom */}
            <div style={{ position: "absolute", top: 14, right: 14, display: "flex", flexDirection: "column", gap: 4, padding: 4, background: MF.white + "ee", border: `1px solid ${MF.border}`, borderRadius: 6 }}>
              {["+", "−", "⟳"].map(z => (
                <button key={z} style={{ width: 28, height: 28, border: "none", background: "transparent", color: MF.text, fontSize: 14, fontWeight: 600, cursor: "pointer", borderRadius: 4 }}>{z}</button>
              ))}
            </div>

            {/* metrics overlay */}
            <div style={{ position: "absolute", bottom: 14, right: 14, padding: "10px 14px", background: MF.ink + "ee", color: "#fff", borderRadius: 6, display: "flex", gap: 18 }}>
              <div><MonoLabel size={9} color="#ffffff80">VOL.</MonoLabel><div><Display size={20} color="#fff">91.5%</Display></div></div>
              <div><MonoLabel size={9} color="#ffffff80">PESO</MonoLabel><div><Display size={20} color="#fff">2364</Display> <UI size={11} color="#ffffff80">kg</UI></div></div>
              <div><MonoLabel size={9} color="#ffffff80">CG</MonoLabel><div><Display size={20} color="#fff">52/48</Display></div></div>
            </div>
          </Surface>

          {/* layer scrubber */}
          <Surface padding="12px 16px" style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <MonoLabel size={9}>{lang === "es" ? "CAPA" : "LAYER"}</MonoLabel>
            <div style={{ flex: 1, position: "relative", height: 28 }}>
              <div style={{ position: "absolute", top: 13, left: 0, right: 0, height: 2, background: MF.bgAlt, borderRadius: 1 }} />
              <div style={{ position: "absolute", top: 13, left: 0, width: `${(layer / 3) * 100}%`, height: 2, background: accent, borderRadius: 1 }} />
              {layers.map(l => (
                <button key={l.n} onClick={() => setLayer(l.n)} style={{
                  position: "absolute", top: 4, left: `${((l.n - 1) / 2) * 100}%`, transform: "translateX(-50%)",
                  width: 22, height: 22, borderRadius: 11,
                  background: l.n <= layer ? accent : MF.white,
                  border: `1.5px solid ${l.n <= layer ? accent : MF.border}`,
                  color: l.n <= layer ? "#fff" : MF.muted,
                  fontFamily: FONTS.ui, fontSize: 10, fontWeight: 700, cursor: "pointer", padding: 0,
                }}>{l.n}</button>
              ))}
            </div>
            <UI size={12} weight={700} style={{ minWidth: 130 }}>{layers[layer - 1]?.l}</UI>
            <UI size={11} color={MF.muted}>{layers[layer - 1]?.items}</UI>
            <button onClick={() => setShowLabels(!showLabels)} style={{ padding: "5px 10px", border: `1px solid ${showLabels ? accent : MF.border}`, borderRadius: 4, background: showLabels ? accent + "15" : MF.white, color: showLabels ? accent : MF.muted, fontFamily: FONTS.mono, fontSize: 10, fontWeight: 700, letterSpacing: 0.4, cursor: "pointer" }}>
              {lang === "es" ? "ETIQUETAS" : "LABELS"}
            </button>
            <button onClick={() => setShowGhost(!showGhost)} style={{ padding: "5px 10px", border: `1px solid ${showGhost ? accent : MF.border}`, borderRadius: 4, background: showGhost ? accent + "15" : MF.white, color: showGhost ? accent : MF.muted, fontFamily: FONTS.mono, fontSize: 10, fontWeight: 700, letterSpacing: 0.4, cursor: "pointer" }}>
              {lang === "es" ? "FANTASMA" : "GHOST"}
            </button>
          </Surface>
        </div>

        {/* SIDEBAR */}
        <aside style={{ background: MF.white, borderLeft: `1px solid ${MF.border}`, display: "flex", flexDirection: "column", overflow: "hidden" }}>
          <div style={{ padding: "20px 22px 12px", borderBottom: `1px solid ${MF.border}` }}>
            <MonoLabel>{lang === "es" ? "LEYENDA" : "LEGEND"}</MonoLabel>
            <Display size={20} weight={400} style={{ display: "block", marginTop: 2 }}>
              {lang === "es" ? "5 productos" : "5 products"}
            </Display>
          </div>

          <div style={{ flex: 1, overflow: "auto", padding: "12px 16px" }}>
            {legend.map(p => (
              <div key={p.l} style={{ padding: "10px 6px", borderBottom: `1px solid ${MF.borderSoft}`, display: "flex", alignItems: "center", gap: 10, cursor: "pointer" }}>
                <div style={{ width: 22, height: 22, borderRadius: 4, background: p.color + "30", border: `1.5px solid ${p.color}`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                  <UI size={10} weight={700}>{p.l}</UI>
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <UI size={12} weight={600} style={{ display: "block" }}>{p.name}</UI>
                  <MonoLabel size={9}>{p.q} {p.q !== "—" ? "unid" : ""}</MonoLabel>
                </div>
                {p.frag && <span style={{ padding: "2px 5px", background: MF.warn + "25", color: MF.warn, borderRadius: 3, fontFamily: FONTS.mono, fontSize: 8, fontWeight: 700, letterSpacing: 0.4 }}>FRÁGIL</span>}
                <UI size={11} color={MF.muted}>👁</UI>
              </div>
            ))}
          </div>

          <div style={{ padding: "16px 22px", borderTop: `1px solid ${MF.border}`, background: MF.bg }}>
            <MonoLabel size={9}>{lang === "es" ? "EXPORTAR ESTA VISTA" : "EXPORT THIS VIEW"}</MonoLabel>
            <div style={{ display: "flex", gap: 6, marginTop: 8 }}>
              <MFButton kind="secondary" size="sm" style={{ flex: 1 }}>PNG</MFButton>
              <MFButton kind="secondary" size="sm" style={{ flex: 1 }}>PDF</MFButton>
              <MFButton kind="secondary" size="sm" style={{ flex: 1 }}>{lang === "es" ? "Link" : "Link"}</MFButton>
            </div>
          </div>
        </aside>
      </div>
    </MF_FlowShell>
  );
}

Object.assign(window, { MF_FlowStep4 });
