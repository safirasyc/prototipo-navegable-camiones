// Variation B — EQUILIBRADA: Cockpit con paneles laterales (todo en una pantalla)
// Inspirado en EasyCargo pero con identidad propia. Layout: header + 3 columnas (input | viewer | side info)

function VarB_Header({ accent = SAFIRA_ORANGE, activeTab = 0 }) {
  const tabs = ["Plan de carga", "Productos", "Camiones", "Historial"];
  return (
    <div style={{ borderBottom: `1.5px dashed ${HATCH}`, padding: "12px 24px", background: PAPER, display: "flex", alignItems: "center", gap: 28 }}>
      <SafiraLogo size={24} accent={accent} />
      <div style={{ display: "flex", gap: 4 }}>
        {tabs.map((t, i) => (
          <div key={t} style={{ padding: "6px 14px", borderBottom: i === activeTab ? `2px solid ${accent}` : "2px solid transparent", cursor: "pointer" }}>
            <Hand size={14} weight={i === activeTab ? 700 : 400} color={i === activeTab ? INK : MUTED}>{t}</Hand>
          </div>
        ))}
      </div>
      <div style={{ flex: 1 }} />
      <Mono>Envío #2841 · borrador</Mono>
      <SketchButton small accent={accent}>Guardar</SketchButton>
      <SketchButton small primary accent={accent}>Calcular ▶</SketchButton>
    </div>
  );
}

// Single cockpit screen — shows EVERYTHING at once
function VarB_Cockpit({ accent = SAFIRA_ORANGE }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100%", background: PAPER }}>
      <VarB_Header accent={accent} />
      <div style={{ flex: 1, display: "grid", gridTemplateColumns: "300px 1fr 280px", gap: 14, padding: 14, overflow: "hidden" }}>

        {/* LEFT: Productos */}
        <div style={{ display: "flex", flexDirection: "column", gap: 10, overflow: "hidden" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <SketchTitle size={16}>Productos</SketchTitle>
            <SketchButton small accent={accent}>+ Agregar</SketchButton>
          </div>
          <WobblyBox color={accent} fill={accent + "0d"} dashed radius={5} style={{ padding: "8px 12px", display: "flex", alignItems: "center", gap: 8 }}>
            <Hex size={18} color={accent} fill={accent + "22"} />
            <Hand size={12}>Importar Excel</Hand>
            <div style={{ flex: 1 }} />
            <Mono size={10}>.xlsx</Mono>
          </WobblyBox>
          <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 8, overflow: "auto" }}>
            {[
              { l: "A", c: SAFIRA_ORANGE, n: "Caja chica", d: "30·20·15", w: "4.2kg", q: 48, ok: true },
              { l: "B", c: SAFIRA_YELLOW, n: "Pallet madera", d: "120·100·14", w: "22kg", q: 12, ok: true },
              { l: "C", c: "#666", n: "Tubo PVC 6m", d: "600·12·12", w: "8kg", q: 30, ok: true },
              { l: "D", c: SAFIRA_RED, n: "Caja mixta", d: "60·40·30", w: "12kg", q: 75, ok: false, partial: "62/75" },
              { l: "E", c: "#5b8a72", n: "Bidón 20L", d: "30·30·40", w: "21kg", q: 24, ok: true },
            ].map(p => (
              <WobblyBox key={p.l} color={INK} fill="#fff" radius={5} style={{ padding: "8px 10px", display: "flex", alignItems: "center", gap: 10 }}>
                <WobblyBox color={INK} fill={p.c + "55"} radius={3} style={{ width: 22, height: 22, flexShrink: 0 }}>
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "center", height: "100%", fontFamily: '"Caveat", cursive', fontSize: 13, fontWeight: 700 }}>{p.l}</div>
                </WobblyBox>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <Hand size={13} weight={600}>{p.n}</Hand>
                  <div><Mono size={9}>{p.d} cm · {p.w}</Mono></div>
                </div>
                <div style={{ textAlign: "right" }}>
                  <Hand size={13} weight={700} color={p.ok ? accent : SAFIRA_RED}>{p.partial || p.q}</Hand>
                  <div><Mono size={9}>{p.ok ? "✓ todo" : "parcial"}</Mono></div>
                </div>
              </WobblyBox>
            ))}
          </div>
          <WobblyBox color={INK} fill="#fff" radius={5} style={{ padding: "8px 10px" }}>
            <div style={{ display: "flex", justifyContent: "space-between" }}><Mono size={10}>TOTAL</Mono><Hand size={13} weight={700}>189 unid · 18.4 t</Hand></div>
          </WobblyBox>
        </div>

        {/* CENTER: Viewer + verdict on top */}
        <div style={{ display: "flex", flexDirection: "column", gap: 12, overflow: "hidden" }}>
          {/* Verdict bar */}
          <WobblyBox color={accent} fill={accent + "0d"} strokeWidth={2} radius={6} style={{ padding: "10px 16px", display: "flex", alignItems: "center", gap: 14 }}>
            <Hex size={28} color={accent} fill={accent + "33"} strokeWidth={2} />
            <div style={{ flex: 1 }}>
              <Hand size={16} weight={700} color={accent}>Casi entra todo · 176/189 unidades</Hand>
              <div><Hand size={11} color={MUTED}>13 cajas mixtas (D) quedan afuera. Probá un semi más grande o dividí en 2 viajes.</Hand></div>
            </div>
            <div style={{ display: "flex", gap: 6 }}>
              <SketchButton small accent={accent}>Cambiar camión</SketchButton>
              <SketchButton small primary accent={accent}>Resolver</SketchButton>
            </div>
          </WobblyBox>

          {/* 3D viewer */}
          <WobblyBox color={INK} fill="#fff" radius={6} style={{ flex: 1, position: "relative", overflow: "hidden", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <IsoTruckCargo width={500} accent={accent} fillRatio={0.85} />
            {/* tools top bar */}
            <div style={{ position: "absolute", top: 12, left: 12, right: 12, display: "flex", justifyContent: "space-between" }}>
              <div style={{ display: "flex", gap: 4 }}>
                {["ISO", "FRENTE", "LATERAL", "PLANTA"].map((v, i) => (
                  <WobblyBox key={v} color={i === 0 ? accent : INK} fill={i === 0 ? accent + "22" : "#fff"} radius={3}>
                    <div style={{ padding: "4px 10px" }}><Mono size={10} color={i === 0 ? accent : INK}>{v}</Mono></div>
                  </WobblyBox>
                ))}
              </div>
              <div style={{ display: "flex", gap: 6 }}>
                <Mono size={10} color={MUTED}>uso vol: 87%</Mono>
                <Mono size={10} color={MUTED}>·</Mono>
                <Mono size={10} color={MUTED}>peso: 77%</Mono>
              </div>
            </div>
            <Annotation style={{ position: "absolute", bottom: 18, left: 30, transform: "rotate(-3deg)" }}>arrastrá para rotar ↻</Annotation>
          </WobblyBox>

          {/* Bottom: optimization toggle */}
          <WobblyBox color={INK} fill="#fff" radius={5} style={{ padding: "10px 14px", display: "flex", alignItems: "center", gap: 14 }}>
            <Hand size={12} weight={600}>Optimizar por:</Hand>
            <div style={{ display: "flex", gap: 4, background: HATCH, padding: 3, borderRadius: 4 }}>
              <div style={{ padding: "5px 14px", background: accent, borderRadius: 3 }}><Hand size={12} weight={700} style={{ color: "#fff" }}>Volumen ★</Hand></div>
              <div style={{ padding: "5px 14px" }}><Hand size={12}>Peso</Hand></div>
            </div>
            <Annotation color={MUTED} style={{ fontSize: 13 }}>Sugerido por Safira</Annotation>
            <div style={{ flex: 1 }} />
            <Hand size={11} color={MUTED}>tiempo estim. carga: <Hand size={12} weight={700}>1h 20m</Hand></Hand>
          </WobblyBox>
        </div>

        {/* RIGHT: Truck + steps */}
        <div style={{ display: "flex", flexDirection: "column", gap: 10, overflow: "hidden" }}>
          <SketchTitle size={16}>Camión</SketchTitle>
          <WobblyBox color={accent} fill={accent + "0d"} strokeWidth={2} radius={5} style={{ padding: "10px 12px" }}>
            <div style={{ display: "flex", justifyContent: "center", marginBottom: 4 }}>
              <TruckSketch kind="semi" width={130} accent={accent} />
            </div>
            <Hand size={13} weight={700}>Semirremolque</Hand>
            <div><Mono size={10}>13.6×2.45×2.7m · 90m³ · 24t</Mono></div>
            <div style={{ marginTop: 6, display: "flex", justifyContent: "space-between" }}>
              <Mono size={10} color={accent}>SELECCIONADO</Mono>
              <Hand size={11} color={MUTED} style={{ textDecoration: "underline" }}>cambiar</Hand>
            </div>
          </WobblyBox>

          <SketchTitle size={16}>Paso a paso</SketchTitle>
          <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 6, overflow: "auto" }}>
            {[
              "Pallets madera (B) al fondo",
              "Tubos PVC (C) sobre pallets",
              "Apilar cajas mixtas (D) izq.",
              "Cajas chicas (A) huecos",
              "Bidones (E) cerca de puerta",
              "Cerrar y trabar",
            ].map((s, i) => (
              <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: 8, padding: "6px 8px", background: i === 0 ? accent + "0d" : "transparent", borderRadius: 4, border: i === 0 ? `1.5px solid ${accent}` : "1.5px solid transparent" }}>
                <WobblyBox color={i === 0 ? accent : INK} fill={i === 0 ? accent : "transparent"} radius={10} style={{ width: 20, height: 20, flexShrink: 0 }}>
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "center", height: "100%", fontFamily: '"Caveat", cursive', fontSize: 12, fontWeight: 700, color: i === 0 ? "#fff" : INK }}>{i + 1}</div>
                </WobblyBox>
                <Hand size={12} weight={i === 0 ? 600 : 400}>{s}</Hand>
              </div>
            ))}
          </div>
          <SketchButton primary accent={accent}>Ver paso a paso completo</SketchButton>
        </div>
      </div>
    </div>
  );
}

Object.assign(window, { VarB_Cockpit });
