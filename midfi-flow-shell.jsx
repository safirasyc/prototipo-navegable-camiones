// Mid-fi · Flujo desktop paso a paso (5 pasos)
// Stepper compartido + cada paso es una pantalla full

const FLOW_STEPS = [
  { id: "productos", n: 1, es: "Productos", en: "Products", subEs: "Qué cargar", subEn: "What to load" },
  { id: "camion",    n: 2, es: "Camión",    en: "Truck",    subEs: "Dónde cargar", subEn: "Where" },
  { id: "resultado", n: 3, es: "Resultado", en: "Result",   subEs: "Veredicto", subEn: "Verdict" },
  { id: "render",    n: 4, es: "Render",    en: "Render",   subEs: "Visualización 3D", subEn: "3D view" },
  { id: "carga",     n: 5, es: "Carga",     en: "Load",     subEs: "Despacho", subEn: "Dispatch" },
];

function MF_FlowShell({ accent = MF.orange, lang = "es", currentStep = 1, children, primaryCta, primaryDisabled, secondaryCta, onPrimary, onSecondary, onBack, onStepClick, hint }) {
  const t = makeT(lang);
  return (
    <div style={{ height: "100%", background: MF.bg, fontFamily: FONTS.ui, color: MF.text, display: "flex", flexDirection: "column", overflow: "hidden" }}>
      {/* top bar */}
      <div style={{ background: MF.ink, color: "#fff", padding: "12px 28px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
          <SafiraLogoMF size={20} color="#fff" accent={accent} />
          <div style={{ display: "flex", gap: 4, alignItems: "center", color: "#ffffff80" }}>
            <UI size={11} weight={500}>Carga</UI>
            <UI size={11}>›</UI>
            <UI size={11} weight={600} color="#fff">{lang === "es" ? "Nueva carga" : "New load"}</UI>
            <UI size={11}>›</UI>
            <UI size={11} weight={600} color="#fff">#2841</UI>
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <MonoLabel size={9} color="#ffffff80">{lang === "es" ? "BORRADOR · GUARDA AUTOMÁTICA" : "DRAFT · AUTOSAVE"}</MonoLabel>
          <div style={{ width: 28, height: 28, borderRadius: 14, background: "#ffffff20", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <UI size={11} weight={600} color="#fff">JM</UI>
          </div>
        </div>
      </div>

      {/* stepper */}
      <div style={{ background: MF.white, borderBottom: `1px solid ${MF.border}`, padding: "18px 28px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 0, position: "relative" }}>
          {FLOW_STEPS.map((s, i) => {
            const done = s.n < currentStep;
            const active = s.n === currentStep;
            const label = lang === "es" ? s.es : s.en;
            const sub = lang === "es" ? s.subEs : s.subEn;
            const dotBg = done ? MF.ink : active ? accent : MF.bgAlt;
            const dotBorder = done ? MF.ink : active ? accent : MF.border;
            const dotColor = done || active ? "#fff" : MF.muted;
            return (
              <div key={s.id} onClick={() => onStepClick && onStepClick(s.n)} style={{ display: "flex", alignItems: "flex-start", gap: 12, position: "relative", paddingRight: 12, cursor: onStepClick ? "pointer" : "default" }}>
                {/* connector to next */}
                {i < FLOW_STEPS.length - 1 && (
                  <div style={{ position: "absolute", top: 17, left: 35, right: 0, height: 1.5, background: done ? MF.ink : MF.border }} />
                )}
                <div style={{
                  width: 34, height: 34, borderRadius: 17, background: dotBg, border: `1.5px solid ${dotBorder}`,
                  display: "flex", alignItems: "center", justifyContent: "center", color: dotColor,
                  fontFamily: FONTS.ui, fontSize: 13, fontWeight: 700, flexShrink: 0, position: "relative", zIndex: 1,
                }}>
                  {done ? "✓" : s.n}
                </div>
                <div style={{ minWidth: 0 }}>
                  <UI size={13} weight={active || done ? 700 : 600} color={active ? MF.ink : done ? MF.ink : MF.muted} style={{ display: "block" }}>{label}</UI>
                  <MonoLabel size={9} color={active ? accent : MF.muted}>{sub}</MonoLabel>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* body */}
      <div style={{ flex: 1, overflow: "auto" }}>
        {children}
      </div>

      {/* footer */}
      <div style={{ background: MF.white, borderTop: `1px solid ${MF.border}`, padding: "14px 28px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <UI size={11} color={MF.muted}>{hint || ""}</UI>
        <div style={{ display: "flex", gap: 8 }}>
          {currentStep > 1 && <MFButton kind="ghost" onClick={onBack}>← {lang === "es" ? "Atrás" : "Back"}</MFButton>}
          {secondaryCta && <MFButton kind="secondary" onClick={onSecondary}>{secondaryCta}</MFButton>}
          {primaryCta && (
            <MFButton kind="primary" onClick={primaryDisabled ? undefined : onPrimary} style={primaryDisabled ? { opacity: 0.4, cursor: "not-allowed" } : {}}>
              {primaryCta} →
            </MFButton>
          )}
        </div>
      </div>
    </div>
  );
}

Object.assign(window, { MF_FlowShell, FLOW_STEPS });
