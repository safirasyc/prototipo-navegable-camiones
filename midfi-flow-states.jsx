// Mid-fi · Estados alternativos del flujo
// Paso 3 · "No entra todo" + Paso 5 · "Cargando" + Paso 5 · "Completado"

// === Paso 3 · No entra todo ===
function MF_FlowStep3Overflow({ accent = MF.orange, lang = "es", ...nav }) {
  const [picked, setPicked] = React.useState("split");
  const ways = [
    { id: "split",  tag: lang === "es" ? "RECOMENDADO" : "RECOMMENDED", title: lang === "es" ? "Dividir en 2 viajes" : "Split into 2 trips", cost: "+ $48k", delay: "+1 día", fill: "94% / 31%", tone: "ok" },
    { id: "bigger", tag: null, title: lang === "es" ? "Camión más grande" : "Bigger truck", cost: "+ $112k", delay: "—", fill: "78%", tone: "warn" },
    { id: "drop",   tag: null, title: lang === "es" ? "Posponer 16 unid." : "Defer 16 units", cost: "$0", delay: "+1 día", fill: "94%", tone: "ok" },
  ];
  const affected = [
    { l: "B", color: MF.yellow, name: lang === "es" ? "Pallets madera" : "Wood pallets", left: 3 },
    { l: "D", color: MF.red, name: lang === "es" ? "Cajas mixtas" : "Mixed boxes", left: 13 },
  ];
  return (
    <MF_FlowShell {...nav} accent={accent} lang={lang} currentStep={3}
      hint={lang === "es" ? "Elegí cómo resolver. El plan se recalcula automáticamente." : "Pick a path. Plan recalculates automatically."}
      secondaryCta={lang === "es" ? "Volver a productos" : "Back to products"}
      primaryCta={lang === "es" ? "Aplicar y replanificar" : "Apply & replan"}>
      <div style={{ padding: "24px 28px", display: "flex", flexDirection: "column", gap: 16 }}>
        <div>
          <MonoLabel color={MF.warn}>{lang === "es" ? "VEREDICTO · NO ENTRA TODO" : "VERDICT · DOES NOT FIT"}</MonoLabel>
          <Display size={32} weight={400} style={{ display: "block", marginTop: 2 }}>
            {lang === "es" ? "Falta espacio para 16 unidades" : "Out of space for 16 units"}
          </Display>
          <UI size={13} color={MF.muted} style={{ marginTop: 4 }}>
            {lang === "es" ? "Atego 18 pal. acepta 173 de 189 unidades · 8.5% de la carga queda afuera." : "Atego 18 pal. takes 173 of 189 units · 8.5% won't fit."}
          </UI>
        </div>

        {/* Warn card */}
        <Surface padding="0" elevated style={{ overflow: "hidden", border: `1.5px solid ${MF.warn}55` }}>
          <div style={{ background: MF.warn + "12", padding: "14px 18px", borderBottom: `1px solid ${MF.warn}30`, display: "flex", alignItems: "center", gap: 14 }}>
            <div style={{ width: 36, height: 36, borderRadius: 8, background: MF.warn, color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22, fontWeight: 700 }}>!</div>
            <div style={{ flex: 1 }}>
              <UI size={14} weight={700}>{lang === "es" ? "Encaje 91.5% · Faltan 1.8 m³ y 352 kg afuera" : "91.5% fill · 1.8 m³ and 352 kg over"}</UI>
              <MonoLabel size={9}>{lang === "es" ? "BARRA DE OCUPACIÓN · 91.5% LLENO · 8.5% FALTANTE" : "FILL · 91.5% LOADED · 8.5% MISSING"}</MonoLabel>
            </div>
          </div>
          <div style={{ padding: "14px 18px", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 18 }}>
            <div>
              <MonoLabel size={9}>{lang === "es" ? "OCUPACIÓN ACTUAL" : "CURRENT FILL"}</MonoLabel>
              <div style={{ marginTop: 8, height: 12, background: MF.bgAlt, borderRadius: 6, overflow: "hidden", border: `1px solid ${MF.border}`, position: "relative" }}>
                <div style={{ width: "91.5%", height: "100%", background: MF.success }} />
                <div style={{ position: "absolute", top: 0, right: 0, width: "8.5%", height: "100%", background: MF.warn, opacity: 0.5 }} />
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", marginTop: 4 }}>
                <MonoLabel size={9} color={MF.success}>91.5% {lang === "es" ? "ENTRA" : "FITS"}</MonoLabel>
                <MonoLabel size={9} color={MF.warn}>8.5% {lang === "es" ? "FALTA" : "MISSING"}</MonoLabel>
              </div>
            </div>
            <div>
              <MonoLabel size={9}>{lang === "es" ? "PRODUCTOS AFECTADOS" : "AFFECTED"}</MonoLabel>
              <div style={{ marginTop: 6, display: "flex", flexDirection: "column", gap: 4 }}>
                {affected.map(p => (
                  <div key={p.l} style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <div style={{ width: 18, height: 18, borderRadius: 3, background: p.color + "30", border: `1px solid ${p.color}`, display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <UI size={10} weight={700}>{p.l}</UI>
                    </div>
                    <UI size={12} weight={600} style={{ flex: 1 }}>{p.name}</UI>
                    <UI size={11} color={MF.warn} weight={700}>{lang === "es" ? "faltan" : "left"} {p.left}</UI>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Surface>

        {/* 3 ways */}
        <div>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 8 }}>
            <MonoLabel>{lang === "es" ? "3 CAMINOS POSIBLES" : "3 POSSIBLE PATHS"}</MonoLabel>
            <UI size={11} color={MF.muted}>{lang === "es" ? "Comparación lado a lado" : "Side-by-side compare"}</UI>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 10 }}>
            {ways.map(w => {
              const active = picked === w.id;
              return (
                <button key={w.id} onClick={() => setPicked(w.id)} style={{
                  textAlign: "left", background: active ? MF.white : MF.bg,
                  border: `1.5px solid ${active ? accent : MF.border}`,
                  borderRadius: 10, padding: "14px 16px", cursor: "pointer",
                  boxShadow: active ? "0 8px 22px rgba(229,107,57,0.18)" : "none",
                  position: "relative", display: "flex", flexDirection: "column", gap: 10,
                }}>
                  {w.tag && (
                    <div style={{ position: "absolute", top: -10, left: 14, padding: "3px 8px", background: accent, color: "#fff", borderRadius: 4, fontFamily: FONTS.mono, fontSize: 9, fontWeight: 700, letterSpacing: 0.6 }}>{w.tag}</div>
                  )}
                  <Display size={20} weight={400}>{w.title}</Display>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 6 }}>
                    <div style={{ padding: "6px 8px", background: MF.bgAlt, border: `1px solid ${MF.border}`, borderRadius: 5 }}>
                      <MonoLabel size={9}>{lang === "es" ? "COSTO" : "COST"}</MonoLabel>
                      <UI size={12} weight={700} style={{ display: "block" }}>{w.cost}</UI>
                    </div>
                    <div style={{ padding: "6px 8px", background: MF.bgAlt, border: `1px solid ${MF.border}`, borderRadius: 5 }}>
                      <MonoLabel size={9}>{lang === "es" ? "DEMORA" : "DELAY"}</MonoLabel>
                      <UI size={12} weight={700} style={{ display: "block" }}>{w.delay}</UI>
                    </div>
                    <div style={{ padding: "6px 8px", background: MF.bgAlt, border: `1px solid ${MF.border}`, borderRadius: 5 }}>
                      <MonoLabel size={9}>{lang === "es" ? "ENCAJE" : "FILL"}</MonoLabel>
                      <UI size={12} weight={700} style={{ display: "block" }}>{w.fill}</UI>
                    </div>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <div style={{ width: 16, height: 16, borderRadius: 8, border: `1.5px solid ${active ? accent : MF.muted}`, display: "flex", alignItems: "center", justifyContent: "center" }}>
                      {active && <div style={{ width: 8, height: 8, borderRadius: 4, background: accent }} />}
                    </div>
                    <UI size={11} weight={600} color={active ? accent : MF.muted}>
                      {active ? (lang === "es" ? "Seleccionado" : "Selected") : (lang === "es" ? "Elegir esta vía" : "Pick this path")}
                    </UI>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </MF_FlowShell>
  );
}

// === Paso 5 · Cargando en vivo ===
function MF_FlowStep5Loading({ accent = MF.orange, lang = "es", ...nav }) {
  const cur = 3;
  const total = 6;
  const steps = [
    { n: 1, l: "B", color: MF.yellow, t: lang === "es" ? "Pallets al fondo" : "Pallets at back", state: "done", time: "11 min" },
    { n: 2, l: "C", color: "#7a716a", t: lang === "es" ? "Tubos PVC" : "PVC tubes", state: "done", time: "16 min" },
    { n: 3, l: "D", color: MF.red, t: lang === "es" ? "Apilar cajas mixtas" : "Stack mixed boxes", state: "active", time: "12/32 min" },
    { n: 4, l: "A", color: MF.orange, t: lang === "es" ? "Cajas chicas en huecos" : "Small boxes in gaps", state: "pending", time: "14 min" },
    { n: 5, l: "E", color: "#5b8a72", t: lang === "es" ? "Bidones cerca puerta" : "Drums near door", state: "pending", time: "8 min" },
    { n: 6, l: "✓", color: MF.ink, t: lang === "es" ? "Trabar y verificar" : "Lock & verify", state: "pending", time: "4 min" },
  ];
  return (
    <MF_FlowShell {...nav} accent={accent} lang={lang} currentStep={5}
      hint={lang === "es" ? "Estado en vivo del depósito · sincroniza desde la tablet del operario." : "Live warehouse status · syncs from operator's tablet."}
      secondaryCta={lang === "es" ? "Pausar" : "Pause"}
      primaryCta={lang === "es" ? "Ver en tablet" : "See on tablet"}>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 380px", height: "100%" }}>
        <div style={{ padding: "24px 28px", overflow: "auto", display: "flex", flexDirection: "column", gap: 16 }}>
          <div>
            <MonoLabel color={accent}>{lang === "es" ? "PASO 5 · CARGANDO EN VIVO" : "STEP 5 · LOADING LIVE"}</MonoLabel>
            <Display size={32} weight={400} style={{ display: "block", marginTop: 2 }}>
              {lang === "es" ? "Carga en curso" : "Loading in progress"}
            </Display>
            <UI size={13} color={MF.muted} style={{ marginTop: 4 }}>
              {lang === "es" ? "Operario · Juan Méndez · empezó hace 28 minutos" : "Operator · Juan Méndez · started 28 min ago"}
            </UI>
          </div>

          {/* Big progress card */}
          <Surface padding="20px 22px" elevated style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between" }}>
              <div>
                <MonoLabel size={9}>{lang === "es" ? "PROGRESO" : "PROGRESS"}</MonoLabel>
                <Display size={44} weight={400}>{cur} <UI size={18} color={MF.muted}>/ {total} {lang === "es" ? "pasos" : "steps"}</UI></Display>
              </div>
              <div style={{ textAlign: "right" }}>
                <MonoLabel size={9}>{lang === "es" ? "TIEMPO REAL VS PLAN" : "ACTUAL VS PLAN"}</MonoLabel>
                <Display size={28} color={MF.success}>−4 min</Display>
                <UI size={11} color={MF.muted}>{lang === "es" ? "más rápido" : "faster"}</UI>
              </div>
            </div>
            <div style={{ height: 14, background: MF.bgAlt, border: `1px solid ${MF.border}`, borderRadius: 7, overflow: "hidden", display: "flex" }}>
              {steps.map(s => (
                <div key={s.n} style={{ flex: 1, height: "100%", background: s.state === "done" ? accent : s.state === "active" ? accent + "60" : "transparent", borderRight: s.n < total ? `1px solid ${MF.white}` : "none" }} />
              ))}
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr 1fr", gap: 14 }}>
              <div><MonoLabel size={9}>{lang === "es" ? "TRANSCURRIDO" : "ELAPSED"}</MonoLabel><Display size={20}>0:28</Display></div>
              <div><MonoLabel size={9}>{lang === "es" ? "RESTANTE" : "REMAINING"}</MonoLabel><Display size={20}>0:56</Display></div>
              <div><MonoLabel size={9}>{lang === "es" ? "UNID. CARGADAS" : "UNITS LOADED"}</MonoLabel><Display size={20}>62</Display></div>
              <div><MonoLabel size={9}>{lang === "es" ? "INCIDENTES" : "ISSUES"}</MonoLabel><Display size={20} color={MF.success}>0</Display></div>
            </div>
          </Surface>

          {/* Live step list */}
          <div>
            <MonoLabel style={{ marginBottom: 8, display: "block" }}>{lang === "es" ? "PASOS" : "STEPS"}</MonoLabel>
            <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
              {steps.map(s => {
                const active = s.state === "active";
                const done = s.state === "done";
                return (
                  <Surface key={s.n} padding="10px 14px" elevated={active} style={{
                    display: "grid", gridTemplateColumns: "auto auto auto 1fr auto auto", gap: 12, alignItems: "center",
                    border: `1.5px solid ${active ? accent : MF.border}`,
                    opacity: !done && !active ? 0.6 : 1,
                  }}>
                    <div style={{ width: 26, height: 26, borderRadius: 13, background: done ? MF.ink : active ? accent : MF.bgAlt, color: done || active ? "#fff" : MF.muted, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: FONTS.ui, fontWeight: 700, fontSize: 12 }}>
                      {done ? "✓" : s.n}
                    </div>
                    <div style={{ width: 22, height: 22, borderRadius: 4, background: s.color + "30", border: `1.5px solid ${s.color}`, display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <UI size={11} weight={700}>{s.l}</UI>
                    </div>
                    {active ? (
                      <div style={{ width: 12, height: 12, borderRadius: 6, background: accent, boxShadow: `0 0 0 4px ${accent}30` }} />
                    ) : <div />}
                    <UI size={13} weight={active ? 700 : 600}>{s.t}</UI>
                    <MonoLabel size={9} color={active ? accent : MF.muted}>{active ? (lang === "es" ? "EN CURSO" : "IN PROGRESS") : done ? (lang === "es" ? "OK" : "DONE") : (lang === "es" ? "PENDIENTE" : "PENDING")}</MonoLabel>
                    <UI size={12} weight={600} color={MF.muted}>{s.time}</UI>
                  </Surface>
                );
              })}
            </div>
          </div>
        </div>

        {/* Sidebar — live truck */}
        <aside style={{ background: MF.white, borderLeft: `1px solid ${MF.border}`, display: "flex", flexDirection: "column", overflow: "hidden" }}>
          <div style={{ padding: "20px 22px 14px", borderBottom: `1px solid ${MF.border}`, display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{ width: 10, height: 10, borderRadius: 5, background: MF.success, boxShadow: `0 0 0 3px ${MF.success}30` }} />
            <div>
              <MonoLabel color={MF.success}>{lang === "es" ? "EN VIVO" : "LIVE"}</MonoLabel>
              <Display size={18} weight={400} style={{ display: "block" }}>AC-712-XR · {lang === "es" ? "Bahía 3" : "Bay 3"}</Display>
            </div>
          </div>
          <div style={{ padding: "16px 22px", flex: 1, display: "flex", flexDirection: "column", gap: 14, overflow: "auto" }}>
            <Surface padding="14px" style={{ background: MF.bg, display: "flex", justifyContent: "center" }}>
              <IsoTruckMF width={300} accent={accent} fill={0.49} showLabels={false} />
            </Surface>
            <div>
              <MonoLabel size={9}>{lang === "es" ? "OCUPACIÓN ACTUAL" : "CURRENT FILL"}</MonoLabel>
              <div style={{ display: "flex", alignItems: "baseline", gap: 8, marginTop: 2 }}>
                <Display size={38}>49%</Display>
                <UI size={11} color={MF.muted}>/ 91.5% {lang === "es" ? "objetivo" : "target"}</UI>
              </div>
            </div>
            <div>
              <MonoLabel size={9}>{lang === "es" ? "OPERARIO" : "OPERATOR"}</MonoLabel>
              <div style={{ marginTop: 6, padding: "10px 12px", background: MF.bg, border: `1px solid ${MF.border}`, borderRadius: 6, display: "flex", alignItems: "center", gap: 10 }}>
                <div style={{ width: 30, height: 30, borderRadius: 15, background: accent, color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, fontSize: 11 }}>JM</div>
                <div style={{ flex: 1 }}>
                  <UI size={12} weight={700} style={{ display: "block" }}>Juan Méndez</UI>
                  <MonoLabel size={9}>{lang === "es" ? "última actualización 12 s" : "last update 12s"}</MonoLabel>
                </div>
                <UI size={11} color={accent} style={{ textDecoration: "underline" }}>{lang === "es" ? "chat" : "chat"}</UI>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </MF_FlowShell>
  );
}

// === Paso 5 · Completado ===
function MF_FlowStep5Done({ accent = MF.orange, lang = "es", ...nav }) {
  return (
    <MF_FlowShell {...nav} accent={accent} lang={lang} currentStep={5}
      hint={lang === "es" ? "Despacho registrado en historial · disponible para auditoría." : "Dispatch logged · available for audit."}
      secondaryCta={lang === "es" ? "Ver historial" : "See history"}
      primaryCta={lang === "es" ? "Nueva carga" : "New load"}>
      <div style={{ height: "100%", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "32px 28px", gap: 18, background: `linear-gradient(180deg, ${MF.bg} 0%, ${MF.bgAlt} 100%)` }}>
        <div style={{ position: "relative", width: 100, height: 100 }}>
          <HexClean size={100} color={MF.success} fill={MF.success} strokeWidth={2} />
          <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontSize: 44, fontWeight: 600 }}>✓</div>
        </div>
        <div style={{ textAlign: "center", maxWidth: 560 }}>
          <MonoLabel color={MF.success}>{lang === "es" ? "DESPACHO #2841 · COMPLETADO" : "DISPATCH #2841 · COMPLETE"}</MonoLabel>
          <Display size={44} weight={400} style={{ display: "block", marginTop: 6 }}>
            {lang === "es" ? "Camión despachado" : "Truck dispatched"}
          </Display>
          <UI size={14} color={MF.muted} style={{ marginTop: 6 }}>
            {lang === "es" ? "126 unidades en 1h 18min · 10 minutos antes del plan." : "126 units in 1h 18min · 10 minutes ahead of plan."}
          </UI>
        </div>

        <Surface padding="20px 26px" elevated style={{ width: "100%", maxWidth: 720, display: "grid", gridTemplateColumns: "1fr 1fr 1fr 1fr", gap: 18 }}>
          <div><MonoLabel size={9}>{lang === "es" ? "UNIDADES" : "UNITS"}</MonoLabel><Display size={28}>126</Display></div>
          <div><MonoLabel size={9}>{lang === "es" ? "TIEMPO REAL" : "ACTUAL TIME"}</MonoLabel><Display size={28}>1:18</Display></div>
          <div><MonoLabel size={9}>{lang === "es" ? "VS PLAN" : "VS PLAN"}</MonoLabel><Display size={28} color={MF.success}>−10m</Display></div>
          <div><MonoLabel size={9}>{lang === "es" ? "ENCAJE" : "FILL"}</MonoLabel><Display size={28}>91.5%</Display></div>
        </Surface>

        <div style={{ display: "flex", gap: 10, marginTop: 4 }}>
          <MFButton kind="secondary">{lang === "es" ? "Descargar reporte PDF" : "Download PDF report"}</MFButton>
          <MFButton kind="secondary">{lang === "es" ? "Compartir resumen" : "Share summary"}</MFButton>
          <MFButton kind="secondary">{lang === "es" ? "Guardar como plantilla" : "Save as template"}</MFButton>
        </div>
      </div>
    </MF_FlowShell>
  );
}

Object.assign(window, { MF_FlowStep3Overflow, MF_FlowStep5Loading, MF_FlowStep5Done });
