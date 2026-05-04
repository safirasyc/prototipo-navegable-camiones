// Mid-fi mobile operator view — paso a paso completo
// Single-task focus, big touch targets, sequential

function MF_Mobile({ accent = MF.orange, lang = "es", state = "active" }) {
  const t = makeT(lang);
  const step = { n: 1, total: 6, l: "B", color: MF.yellow, name: "Pallet madera estándar", q: 12, weight: "264 kg", action: lang === "es" ? "Cargar al fondo del camión, contra la pared frontal" : "Load at the back of the truck, against the front wall", placement: lang === "es" ? "Fondo · centrado" : "Back · centered" };
  return (
    <div style={{ height: "100%", background: MF.bg, fontFamily: FONTS.ui, color: MF.text, display: "flex", flexDirection: "column", overflow: "hidden" }}>
      {/* status bar */}
      <div style={{ padding: "8px 18px", display: "flex", justifyContent: "space-between", alignItems: "center", background: MF.bg }}>
        <MonoLabel size={10} weight={700} color={MF.ink}>9:41</MonoLabel>
        <MonoLabel size={10}>•••• 4G</MonoLabel>
      </div>
      {/* dark header */}
      <div style={{ background: MF.ink, color: "#fff", padding: "12px 18px 14px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
          <SafiraLogoMF size={20} color="#fff" accent={accent} />
          <div style={{ display: "flex", gap: 6, alignItems: "center" }}>
            <MonoLabel size={9} color="#ffffff60">#2841</MonoLabel>
            <div style={{ width: 28, height: 28, borderRadius: 14, background: "#ffffff20", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <UI size={11} weight={600} color="#fff">JM</UI>
            </div>
          </div>
        </div>
        <MonoLabel size={9} color="#ffffff70">{lang === "es" ? "EN CARGA · MENDOZA" : "LOADING · MENDOZA"}</MonoLabel>
        <Display size={22} color="#fff" style={{ marginTop: 2 }}>{lang === "es" ? "Carga miércoles" : "Wednesday's load"}</Display>
        {/* progress */}
        <div style={{ marginTop: 12 }}>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
            <UI size={11} weight={600} color="#ffffff90">{t("Progreso")}</UI>
            <UI size={11} weight={700} color="#fff">{step.n} / {step.total}</UI>
          </div>
          <div style={{ height: 5, background: "#ffffff20", borderRadius: 3, overflow: "hidden" }}>
            <div style={{ width: `${(step.n / step.total) * 100}%`, height: "100%", background: accent, borderRadius: 3 }} />
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", marginTop: 5 }}>
            <MonoLabel size={9} color="#ffffff60">{lang === "es" ? "TRANSCURRIDO" : "ELAPSED"} 0:08</MonoLabel>
            <MonoLabel size={9} color="#ffffff60">{lang === "es" ? "RESTA" : "LEFT"} ~1:20</MonoLabel>
          </div>
        </div>
      </div>

      {/* current step body */}
      <div style={{ flex: 1, padding: "16px 18px", display: "flex", flexDirection: "column", gap: 12, overflow: "auto" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <MonoLabel color={accent}>{t("Paso")} {step.n} {lang === "es" ? "DE" : "OF"} {step.total} · {lang === "es" ? "ACTUAL" : "CURRENT"}</MonoLabel>
          <UI size={11} weight={600} color={MF.muted} style={{ textDecoration: "underline" }}>{lang === "es" ? "ver todos" : "see all"}</UI>
        </div>

        <Surface elevated padding="0" style={{ overflow: "hidden" }}>
          {/* miniature 3D placeholder */}
          <div style={{ height: 180, background: MF.bgAlt, position: "relative", display: "flex", alignItems: "center", justifyContent: "center", borderBottom: `1px solid ${MF.border}` }}>
            <IsoTruckMF width={300} accent={accent} fill={0.2} showLabels={false} />
            <div style={{ position: "absolute", top: 10, left: 10, padding: "4px 8px", background: "#fff", borderRadius: 4, border: `1px solid ${MF.border}`, display: "flex", alignItems: "center", gap: 5 }}>
              <div style={{ width: 8, height: 8, background: step.color, borderRadius: 1 }} />
              <MonoLabel size={9}>{lang === "es" ? "POSICIÓN" : "POSITION"}</MonoLabel>
            </div>
            <div style={{ position: "absolute", bottom: 10, right: 10, padding: "4px 8px", background: "#fff", borderRadius: 4, border: `1px solid ${MF.border}` }}>
              <MonoLabel size={9}>↑ {lang === "es" ? "AMPLIAR" : "EXPAND"}</MonoLabel>
            </div>
          </div>
          <div style={{ padding: "16px 18px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 10 }}>
              <div style={{ width: 36, height: 36, borderRadius: 6, background: step.color + "30", border: `1.5px solid ${step.color}`, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <UI size={15} weight={700}>{step.l}</UI>
              </div>
              <div style={{ flex: 1 }}>
                <UI size={14} weight={700}>{step.name}</UI>
                <MonoLabel size={9} style={{ display: "block", marginTop: 2 }}>{step.q} {t("Unidades").toLowerCase()} · {step.weight}</MonoLabel>
              </div>
            </div>
            <Display size={18} weight={400} style={{ display: "block", lineHeight: 1.25 }}>{step.action}</Display>
            <div style={{ marginTop: 10, padding: "8px 10px", background: MF.bgAlt, borderRadius: 6, display: "flex", alignItems: "center", gap: 8 }}>
              <MonoLabel size={9}>{lang === "es" ? "UBICACIÓN" : "LOCATION"}</MonoLabel>
              <UI size={12} weight={600}>{step.placement}</UI>
            </div>
          </div>
        </Surface>

        <div style={{ display: "flex", gap: 8 }}>
          <MFButton kind="secondary" size="md" style={{ flex: 1 }}>{lang === "es" ? "Reportar problema" : "Report issue"}</MFButton>
          <MFButton kind="secondary" size="md" style={{ flex: 1 }}>{lang === "es" ? "Saltar" : "Skip"}</MFButton>
        </div>
      </div>

      {/* sticky CTA */}
      <div style={{ padding: "12px 18px 18px", background: MF.white, borderTop: `1px solid ${MF.border}` }}>
        <MFButton kind="primary" size="lg" fullWidth>✓ {t("Marcar completo")}</MFButton>
        <UI size={11} color={MF.muted} style={{ display: "block", textAlign: "center", marginTop: 8 }}>
          {lang === "es" ? "Siguiente: Tubos PVC sobre pallets" : "Next: PVC tubes over pallets"}
        </UI>
      </div>
    </div>
  );
}

// Mobile — list view of all steps
function MF_MobileList({ accent = MF.orange, lang = "es" }) {
  const t = makeT(lang);
  const steps = [
    { n: 1, l: "B", color: MF.yellow, t: lang === "es" ? "Pallets madera al fondo" : "Wood pallets at back", time: "12 min", state: "active" },
    { n: 2, l: "C", color: "#7a716a", t: lang === "es" ? "Tubos PVC sobre pallets" : "PVC tubes over pallets", time: "18 min", state: "pending" },
    { n: 3, l: "D", color: MF.red, t: lang === "es" ? "Apilar cajas mixtas" : "Stack mixed boxes", time: "32 min", state: "pending" },
    { n: 4, l: "A", color: MF.orange, t: lang === "es" ? "Cajas chicas en huecos" : "Small boxes in gaps", time: "14 min", state: "pending" },
    { n: 5, l: "E", color: "#5b8a72", t: lang === "es" ? "Bidones cerca de puerta" : "Drums near door", time: "8 min", state: "pending" },
    { n: 6, l: "✓", color: MF.ink, t: lang === "es" ? "Trabar y verificar" : "Lock and verify", time: "4 min", state: "pending" },
  ];
  return (
    <div style={{ height: "100%", background: MF.bg, fontFamily: FONTS.ui, color: MF.text, display: "flex", flexDirection: "column", overflow: "hidden" }}>
      <div style={{ padding: "8px 18px", display: "flex", justifyContent: "space-between" }}>
        <MonoLabel size={10} weight={700} color={MF.ink}>9:41</MonoLabel>
        <MonoLabel size={10}>•••• 4G</MonoLabel>
      </div>
      <div style={{ background: MF.ink, color: "#fff", padding: "12px 18px 16px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 4 }}>
          <UI size={11} weight={600} color="#ffffff70">←</UI>
          <UI size={12} weight={600} color="#ffffff90">{lang === "es" ? "Volver" : "Back"}</UI>
        </div>
        <Display size={22} color="#fff" style={{ marginTop: 6 }}>{t("Paso a paso")}</Display>
        <UI size={12} color="#ffffff80" style={{ marginTop: 2 }}>{lang === "es" ? "Carga miércoles · 6 pasos · 1:28 hs" : "Wed load · 6 steps · 1:28 hs"}</UI>
      </div>
      <div style={{ flex: 1, padding: "14px 14px", display: "flex", flexDirection: "column", gap: 8, overflow: "auto" }}>
        {steps.map(s => {
          const active = s.state === "active";
          return (
            <Surface key={s.n} padding="12px 14px" elevated={active} style={{ display: "flex", alignItems: "center", gap: 12, borderColor: active ? accent : MF.border, borderWidth: active ? 1.5 : 1 }}>
              <div style={{ width: 32, height: 32, borderRadius: 16, background: active ? accent : MF.bgAlt, color: active ? "#fff" : MF.muted, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: FONTS.ui, fontSize: 13, fontWeight: 700, flexShrink: 0 }}>{s.n}</div>
              <div style={{ width: 14, height: 14, borderRadius: 3, background: s.color, flexShrink: 0 }} />
              <div style={{ flex: 1, minWidth: 0 }}>
                <UI size={13} weight={active ? 700 : 600} style={{ display: "block" }}>{s.t}</UI>
                <MonoLabel size={9}>{s.time}{active ? ` · ${lang === "es" ? "EN CURSO" : "IN PROGRESS"}` : ""}</MonoLabel>
              </div>
              <UI size={14} color={MF.muted}>›</UI>
            </Surface>
          );
        })}
      </div>
      <div style={{ padding: "12px 18px 18px", background: MF.white, borderTop: `1px solid ${MF.border}` }}>
        <MFButton kind="primary" size="lg" fullWidth>{lang === "es" ? "Continuar paso 1 →" : "Continue step 1 →"}</MFButton>
      </div>
    </div>
  );
}

// Mobile — finished state
function MF_MobileDone({ accent = MF.orange, lang = "es" }) {
  return (
    <div style={{ height: "100%", background: MF.bg, fontFamily: FONTS.ui, color: MF.text, display: "flex", flexDirection: "column", overflow: "hidden" }}>
      <div style={{ padding: "8px 18px", display: "flex", justifyContent: "space-between" }}>
        <MonoLabel size={10} weight={700} color={MF.ink}>9:41</MonoLabel>
        <MonoLabel size={10}>•••• 4G</MonoLabel>
      </div>
      <div style={{ flex: 1, padding: "32px 22px", display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", textAlign: "center", gap: 14 }}>
        <div style={{ position: "relative", width: 90, height: 90 }}>
          <HexClean size={90} color={accent} fill={accent} strokeWidth={2} />
          <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontSize: 40, fontWeight: 600 }}>✓</div>
        </div>
        <Display size={32} weight={400}>{lang === "es" ? "Carga completa" : "Load complete"}</Display>
        <UI size={14} color={MF.muted} style={{ maxWidth: 280 }}>{lang === "es" ? "189 unidades cargadas en 1h 18min. ¡Listo para despachar!" : "189 units loaded in 1h 18min. Ready to dispatch!"}</UI>
        <Surface padding="14px 18px" style={{ width: "100%", marginTop: 6, display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 8, textAlign: "left" }}>
          <div><MonoLabel size={9}>UNID.</MonoLabel><div><Display size={20}>189</Display></div></div>
          <div><MonoLabel size={9}>{lang === "es" ? "TIEMPO" : "TIME"}</MonoLabel><div><Display size={20}>1:18</Display></div></div>
          <div><MonoLabel size={9}>{lang === "es" ? "VS PLAN" : "VS PLAN"}</MonoLabel><div><Display size={20} color={MF.success}>−10m</Display></div></div>
        </Surface>
      </div>
      <div style={{ padding: "12px 18px 18px", display: "flex", flexDirection: "column", gap: 8 }}>
        <MFButton kind="primary" size="lg" fullWidth>{lang === "es" ? "Despachar camión" : "Dispatch truck"}</MFButton>
        <MFButton kind="ghost" size="md" fullWidth>{lang === "es" ? "Reportar al supervisor" : "Report to supervisor"}</MFButton>
      </div>
    </div>
  );
}

Object.assign(window, { MF_Mobile, MF_MobileList, MF_MobileDone });
