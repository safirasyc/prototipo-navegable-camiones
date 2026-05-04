// Variation C — AUDAZ: Dashboard tipo "command center"
// Layout: sidebar oscuro + canvas amplio + módulos reorganizables + timeline horizontal grande
// Más uso de hexágonos, tipografía expresiva, color vivo en momentos clave

function VarC_Sidebar({ accent = SAFIRA_ORANGE, active = "plan" }) {
  const items = [
    { id: "plan", label: "Plan", n: 1 },
    { id: "prod", label: "Productos", n: 2 },
    { id: "truck", label: "Flota", n: 3 },
    { id: "hist", label: "Historial", n: 4 },
    { id: "team", label: "Equipo", n: 5 },
  ];
  return (
    <div style={{ width: 80, background: INK, padding: "20px 0", display: "flex", flexDirection: "column", alignItems: "center", gap: 14 }}>
      <Hex size={36} color={accent} fill={accent} strokeWidth={2} />
      <div style={{ width: 30, height: 1, background: "#444", marginBottom: 6 }} />
      {items.map(it => {
        const on = it.id === active;
        return (
          <div key={it.id} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 4, position: "relative" }}>
            {on && <div style={{ position: "absolute", left: -16, top: 4, bottom: 4, width: 3, background: accent, borderRadius: 2 }} />}
            <WobblyBox color={on ? accent : "#666"} fill={on ? accent + "33" : "transparent"} radius={6} style={{ width: 40, height: 40 }}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "center", height: "100%", fontFamily: '"Caveat", cursive', fontSize: 18, fontWeight: 700, color: on ? accent : "#999" }}>{it.n}</div>
            </WobblyBox>
            <Mono size={9} color={on ? accent : "#777"}>{it.label.toUpperCase()}</Mono>
          </div>
        );
      })}
      <div style={{ flex: 1 }} />
      <WobblyBox color="#666" radius={20} style={{ width: 36, height: 36 }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", height: "100%", fontFamily: '"Caveat", cursive', fontSize: 14, color: "#fff" }}>JM</div>
      </WobblyBox>
    </div>
  );
}

function VarC_Dashboard({ accent = SAFIRA_ORANGE }) {
  return (
    <div style={{ display: "flex", height: "100%", background: "#f0eee8" }}>
      <VarC_Sidebar accent={accent} />
      <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}>
        {/* top bar */}
        <div style={{ padding: "18px 28px", display: "flex", alignItems: "center", gap: 20, borderBottom: `1.5px dashed ${HATCH}` }}>
          <div style={{ flex: 1 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <Mono color={MUTED}>ENVÍO #2841</Mono>
              <div style={{ width: 4, height: 4, background: MUTED, borderRadius: 2 }} />
              <Mono color={accent}>EN PLANIFICACIÓN</Mono>
            </div>
            <div style={{ marginTop: 2 }}>
              <span style={{ fontFamily: '"Caveat", cursive', fontSize: 36, fontWeight: 700, lineHeight: 1 }}>Carga del miércoles</span>
              <span style={{ fontFamily: '"Caveat", cursive', fontSize: 36, color: accent, fontWeight: 700 }}> →</span>
              <span style={{ fontFamily: '"Caveat", cursive', fontSize: 36, fontWeight: 400 }}> Mendoza</span>
            </div>
          </div>
          <SketchButton small>Compartir</SketchButton>
          <SketchButton small>Exportar</SketchButton>
          <SketchButton primary accent={accent}>Confirmar carga ✓</SketchButton>
        </div>

        {/* hero strip: BIG verdict + key numbers */}
        <div style={{ padding: "18px 28px", display: "grid", gridTemplateColumns: "1.4fr 1fr 1fr 1fr", gap: 14 }}>
          <WobblyBox color={accent} fill={accent} strokeWidth={2.5} radius={8} style={{ padding: "20px 22px", color: "#fff", position: "relative", overflow: "hidden" }}>
            <Hex size={120} color="#fff" fill="#fff" strokeWidth={2} style={{ position: "absolute", right: -30, top: -30, opacity: 0.12 }} />
            <Mono size={10} color="#fff" style={{ opacity: 0.8 }}>VEREDICTO</Mono>
            <div style={{ marginTop: 4, fontFamily: '"Caveat", cursive', fontSize: 40, fontWeight: 700, lineHeight: 1, color: "#fff" }}>Entra todo</div>
            <div style={{ marginTop: 6 }}><Hand size={13} style={{ color: "#fff", opacity: 0.95 }}>189 unidades · 5 productos · 1 viaje</Hand></div>
          </WobblyBox>
          {[
            { l: "VOLUMEN", v: "78", u: "m³", sub: "87% de 90", r: 0.87, hl: true },
            { l: "PESO", v: "18.4", u: "t", sub: "77% de 24t", r: 0.77 },
            { l: "TIEMPO CARGA", v: "1:20", u: "h", sub: "32 movim.", r: null },
          ].map((m, i) => (
            <WobblyBox key={i} color={INK} fill="#fff" radius={6} style={{ padding: "16px 18px", position: "relative" }}>
              <Mono size={10}>{m.l}</Mono>
              <div style={{ marginTop: 4, display: "flex", alignItems: "baseline", gap: 4 }}>
                <span style={{ fontFamily: '"Caveat", cursive', fontSize: 36, fontWeight: 700, lineHeight: 1 }}>{m.v}</span>
                <Mono size={14} color={MUTED}>{m.u}</Mono>
              </div>
              <Hand size={11} color={MUTED}>{m.sub}</Hand>
              {m.r !== null && (
                <div style={{ marginTop: 8, height: 5, background: HATCH, borderRadius: 3, overflow: "hidden" }}>
                  <div style={{ width: `${m.r * 100}%`, height: "100%", background: m.hl ? accent : INK }} />
                </div>
              )}
              {m.hl && <Mono size={9} color={accent} style={{ position: "absolute", top: 14, right: 14 }}>★ OPTIMIZAR</Mono>}
            </WobblyBox>
          ))}
        </div>

        {/* main grid */}
        <div style={{ flex: 1, padding: "0 28px 18px", display: "grid", gridTemplateColumns: "1.7fr 1fr", gap: 14, overflow: "hidden" }}>
          {/* Big 3D module */}
          <WobblyBox color={INK} fill="#fff" radius={8} style={{ position: "relative", overflow: "hidden", display: "flex", flexDirection: "column" }}>
            <div style={{ padding: "12px 18px", borderBottom: `1.5px dashed ${HATCH}`, display: "flex", alignItems: "center", gap: 12 }}>
              <SketchTitle size={18}>Render 3D</SketchTitle>
              <div style={{ flex: 1 }} />
              <div style={{ display: "flex", gap: 4 }}>
                {["ISO", "FRT", "LAT", "TOP"].map((v, i) => (
                  <WobblyBox key={v} color={i === 0 ? accent : INK} fill={i === 0 ? accent + "22" : "#fff"} radius={3}>
                    <div style={{ padding: "3px 9px" }}><Mono size={9}>{v}</Mono></div>
                  </WobblyBox>
                ))}
              </div>
            </div>
            <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", position: "relative" }}>
              <IsoTruckCargo width={520} accent={accent} fillRatio={0.85} />
              <Annotation style={{ position: "absolute", top: 30, right: 40, transform: "rotate(-3deg)" }}>tocá una caja para info ↓</Annotation>
              <div style={{ position: "absolute", bottom: 14, left: 18, display: "flex", gap: 8 }}>
                {[
                  { l: "A", c: SAFIRA_ORANGE, n: 48 },
                  { l: "B", c: SAFIRA_YELLOW, n: 12 },
                  { l: "C", c: "#666", n: 30 },
                  { l: "D", c: SAFIRA_RED, n: 75 },
                  { l: "E", c: "#5b8a72", n: 24 },
                ].map(p => (
                  <div key={p.l} style={{ display: "flex", alignItems: "center", gap: 6, padding: "4px 8px", background: "#fff", border: `1px solid ${HATCH}`, borderRadius: 4 }}>
                    <div style={{ width: 12, height: 12, background: p.c, borderRadius: 2 }} />
                    <Mono size={10}>{p.l}·{p.n}</Mono>
                  </div>
                ))}
              </div>
            </div>
          </WobblyBox>

          {/* Right column: truck + products */}
          <div style={{ display: "flex", flexDirection: "column", gap: 14, overflow: "hidden" }}>
            <WobblyBox color={INK} fill="#fff" radius={8} style={{ padding: "14px 18px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
                <SketchTitle size={16}>Unidad asignada</SketchTitle>
                <Hand size={11} color={MUTED} style={{ textDecoration: "underline" }}>cambiar</Hand>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                <TruckSketch kind="semi" width={140} accent={accent} />
                <div>
                  <Hand size={15} weight={700}>Semirremolque</Hand>
                  <div style={{ marginTop: 4 }}><Mono size={10}>13.6 × 2.45 × 2.7 m</Mono></div>
                  <div><Mono size={10}>90 m³ · 24 t</Mono></div>
                  <div style={{ marginTop: 6 }}><Mono size={10} color={accent}>★ MÁS USADO</Mono></div>
                </div>
              </div>
            </WobblyBox>

            <WobblyBox color={INK} fill="#fff" radius={8} style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}>
              <div style={{ padding: "12px 18px", borderBottom: `1.5px dashed ${HATCH}`, display: "flex", alignItems: "center" }}>
                <SketchTitle size={16}>Productos</SketchTitle>
                <div style={{ flex: 1 }} />
                <Mono size={10} color={MUTED}>5 tipos · 189u</Mono>
              </div>
              <div style={{ flex: 1, padding: "10px 14px", display: "flex", flexDirection: "column", gap: 6, overflow: "auto" }}>
                {[
                  { l: "A", c: SAFIRA_ORANGE, n: "Caja chica", q: 48 },
                  { l: "B", c: SAFIRA_YELLOW, n: "Pallet madera", q: 12 },
                  { l: "C", c: "#666", n: "Tubo PVC", q: 30 },
                  { l: "D", c: SAFIRA_RED, n: "Caja mixta", q: 75 },
                  { l: "E", c: "#5b8a72", n: "Bidón 20L", q: 24 },
                ].map(p => (
                  <div key={p.l} style={{ display: "flex", alignItems: "center", gap: 10, padding: "6px 0", borderBottom: `1px dashed ${HATCH}` }}>
                    <WobblyBox color={INK} fill={p.c + "55"} radius={3} style={{ width: 22, height: 22, flexShrink: 0 }}>
                      <div style={{ display: "flex", alignItems: "center", justifyContent: "center", height: "100%", fontFamily: '"Caveat", cursive', fontSize: 13, fontWeight: 700 }}>{p.l}</div>
                    </WobblyBox>
                    <Hand size={13} weight={600} style={{ flex: 1 }}>{p.n}</Hand>
                    <Hand size={13} weight={700}>{p.q}</Hand>
                  </div>
                ))}
              </div>
            </WobblyBox>
          </div>
        </div>

        {/* TIMELINE horizontal de carga (audaz) */}
        <div style={{ padding: "16px 28px", borderTop: `1.5px dashed ${HATCH}`, background: "#fff" }}>
          <div style={{ display: "flex", alignItems: "center", marginBottom: 12 }}>
            <SketchTitle size={18}>Plan de carga · paso a paso</SketchTitle>
            <div style={{ flex: 1 }} />
            <Mono size={10} color={MUTED}>arrastrá horizontal para ver más →</Mono>
          </div>
          <div style={{ display: "flex", gap: 10, alignItems: "stretch", overflow: "auto", paddingBottom: 4 }}>
            {[
              { n: 1, t: "Pallets B al fondo", c: SAFIRA_YELLOW, active: true },
              { n: 2, t: "Tubos C sobre pallets", c: "#666" },
              { n: 3, t: "Apilar D izquierda", c: SAFIRA_RED },
              { n: 4, t: "Cajas A en huecos", c: SAFIRA_ORANGE },
              { n: 5, t: "Bidones E cerca puerta", c: "#5b8a72" },
              { n: 6, t: "Trabar y despachar", c: INK },
            ].map((p, i, arr) => (
              <React.Fragment key={p.n}>
                <WobblyBox
                  color={p.active ? accent : INK}
                  fill={p.active ? accent + "0d" : "#fff"}
                  strokeWidth={p.active ? 2.2 : 1.6}
                  radius={6}
                  style={{ width: 200, padding: "10px 14px", flexShrink: 0 }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6 }}>
                    <WobblyBox color={p.active ? accent : INK} fill={p.active ? accent : "transparent"} radius={12} style={{ width: 24, height: 24 }}>
                      <div style={{ display: "flex", alignItems: "center", justifyContent: "center", height: "100%", fontFamily: '"Caveat", cursive', fontSize: 13, fontWeight: 700, color: p.active ? "#fff" : INK }}>{p.n}</div>
                    </WobblyBox>
                    <div style={{ width: 10, height: 10, background: p.c, borderRadius: 2 }} />
                    {p.active && <Mono size={9} color={accent}>EN CURSO</Mono>}
                  </div>
                  <Hatched style={{ width: "100%", height: 50, borderRadius: 3, marginBottom: 6 }} label="" />
                  <Hand size={12} weight={p.active ? 700 : 500}>{p.t}</Hand>
                </WobblyBox>
                {i < arr.length - 1 && (
                  <div style={{ display: "flex", alignItems: "center", flexShrink: 0 }}>
                    <Mono size={14} color={MUTED}>→</Mono>
                  </div>
                )}
              </React.Fragment>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// Mobile companion view (operario tablet/phone)
function VarC_Mobile({ accent = SAFIRA_ORANGE }) {
  return (
    <div style={{ height: "100%", background: PAPER, display: "flex", flexDirection: "column", overflow: "hidden" }}>
      {/* status bar */}
      <div style={{ padding: "8px 18px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <Mono size={10} weight={700}>9:41</Mono>
        <Mono size={10}>•••• 4G</Mono>
      </div>
      {/* header */}
      <div style={{ padding: "10px 18px 14px", borderBottom: `1.5px dashed ${HATCH}` }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <SafiraLogo size={20} accent={accent} />
          <Hex size={20} color={INK} fill="transparent" />
        </div>
        <div style={{ marginTop: 10 }}>
          <Mono size={9}>ENVÍO #2841</Mono>
          <SketchTitle size={20} accent={accent}>Carga miércoles</SketchTitle>
        </div>
      </div>
      {/* progress */}
      <div style={{ padding: "12px 18px", borderBottom: `1.5px dashed ${HATCH}` }}>
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
          <Hand size={12} weight={600}>Progreso</Hand>
          <Hand size={12} weight={700}>1 / 6</Hand>
        </div>
        <div style={{ height: 6, background: HATCH, borderRadius: 3, overflow: "hidden" }}>
          <div style={{ width: "16%", height: "100%", background: accent }} />
        </div>
      </div>
      {/* current step BIG */}
      <div style={{ flex: 1, padding: "16px 18px", display: "flex", flexDirection: "column", gap: 12, overflow: "auto" }}>
        <Mono size={9}>PASO 1 DE 6 · ACTUAL</Mono>
        <WobblyBox color={accent} fill={accent + "0d"} strokeWidth={2.2} radius={6} style={{ padding: "16px 18px" }}>
          <div style={{ display: "flex", gap: 10, alignItems: "center", marginBottom: 10 }}>
            <WobblyBox color={accent} fill={accent} radius={20} style={{ width: 36, height: 36 }}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "center", height: "100%", fontFamily: '"Caveat", cursive', fontSize: 18, fontWeight: 700, color: "#fff" }}>1</div>
            </WobblyBox>
            <WobblyBox color={INK} fill={SAFIRA_YELLOW + "55"} radius={3} style={{ width: 28, height: 28 }}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "center", height: "100%", fontFamily: '"Caveat", cursive', fontSize: 14, fontWeight: 700 }}>B</div>
            </WobblyBox>
            <Hand size={13} weight={700}>12 unidades</Hand>
          </div>
          <Hand size={16} weight={700}>Cargar pallets de madera al fondo del camión, contra la pared frontal.</Hand>
          <Hatched style={{ marginTop: 12, width: "100%", height: 110, borderRadius: 4 }} label="MINIATURA 3D" />
        </WobblyBox>
        <SketchButton primary accent={accent} style={{ width: "100%" }}>
          <span style={{ display: "block", textAlign: "center", padding: "4px 0" }}>✓ Marcar completo</span>
        </SketchButton>
        <Mono size={10} color={MUTED} style={{ textAlign: "center" }}>siguiente: tubos PVC sobre pallets</Mono>
      </div>
    </div>
  );
}

Object.assign(window, { VarC_Dashboard, VarC_Mobile });
