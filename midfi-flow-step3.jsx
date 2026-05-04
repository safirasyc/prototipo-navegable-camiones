// Mid-fi · Paso 3 · Resultado del cálculo
// Veredicto del plan + métricas + lista paso a paso

function MF_FlowStep3({ accent = MF.orange, lang = "es", ...nav }) {
  const t = makeT(lang);

  const verdict = "ok"; // "ok" | "tight" | "overflow"
  const metrics = {
    fill: 91.5,
    fillW: 27.8,
    units: "126 / 126",
    time: "1:28 hs",
    steps: 6,
    margin: lang === "es" ? "0.42 m³ libre" : "0.42 m³ free",
  };
  const issues = [
    { tone: "ok",   t: lang === "es" ? "Frágiles correctamente protegidos (sin peso encima)." : "Fragile items protected (no weight on top)." },
    { tone: "ok",   t: lang === "es" ? "Centro de gravedad equilibrado · 52 / 48." : "Balanced center of gravity · 52 / 48." },
    { tone: "warn", t: lang === "es" ? "Bidones cerca de la puerta — verificar trabado." : "Drums near door — double-check strapping." },
  ];

  const steps = [
    { n: 1, l: "B", color: MF.yellow, t: lang === "es" ? "Pallets madera al fondo" : "Wood pallets at back", time: "12 min", q: "12 unid." },
    { n: 2, l: "C", color: "#7a716a", t: lang === "es" ? "Tubos PVC sobre pallets" : "PVC tubes over pallets", time: "18 min", q: "—" },
    { n: 3, l: "D", color: MF.red, t: lang === "es" ? "Apilar cajas mixtas" : "Stack mixed boxes", time: "32 min", q: "28 unid." },
    { n: 4, l: "A", color: MF.orange, t: lang === "es" ? "Cajas chicas en huecos" : "Small boxes in gaps", time: "14 min", q: "80 unid." },
    { n: 5, l: "E", color: "#5b8a72", t: lang === "es" ? "Bidones cerca de puerta" : "Drums near door", time: "8 min", q: "6 unid." },
    { n: 6, l: "✓", color: MF.ink, t: lang === "es" ? "Trabar y verificar" : "Lock and verify", time: "4 min", q: "—" },
  ];

  const toneColor = (tone) => tone === "ok" ? MF.success : tone === "warn" ? MF.warn : MF.red;

  return (
    <MF_FlowShell
      {...nav}
      accent={accent}
      lang={lang}
      currentStep={3}
      hint={lang === "es" ? "El plan ya está optimizado. Podés ajustarlo manualmente o avanzar al render 3D." : "Plan is optimized. Tweak manually or move on to 3D render."}
      secondaryCta={lang === "es" ? "Editar manualmente" : "Edit manually"}
      primaryCta={lang === "es" ? "Ver render 3D" : "View 3D render"}
    >
      <div style={{ display: "grid", gridTemplateColumns: "1fr 380px", height: "100%" }}>
        {/* MAIN */}
        <div style={{ padding: "24px 28px", overflow: "auto" }}>
          <MonoLabel>{lang === "es" ? "PASO 3 DE 5" : "STEP 3 OF 5"}</MonoLabel>
          <Display size={32} weight={400} style={{ display: "block", marginTop: 2 }}>
            {lang === "es" ? "Sí, entra todo." : "Yes, it all fits."}
          </Display>
          <UI size={13} color={MF.muted} style={{ marginTop: 4 }}>
            {lang === "es"
              ? "Mercedes-Benz Atego · 18 pal. · 126 unidades en 6 pasos."
              : "Mercedes-Benz Atego · 18 pal. · 126 units in 6 steps."}
          </UI>

          {/* Verdict card */}
          <Surface padding="0" elevated style={{ marginTop: 14, overflow: "hidden", border: `1.5px solid ${MF.success}55` }}>
            <div style={{ background: MF.success + "10", padding: "14px 18px", borderBottom: `1px solid ${MF.success}30`, display: "flex", alignItems: "center", gap: 12 }}>
              <div style={{ width: 36, height: 36, borderRadius: 18, background: MF.success, color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20, fontWeight: 700 }}>✓</div>
              <div style={{ flex: 1 }}>
                <MonoLabel color={MF.success}>{lang === "es" ? "VEREDICTO · PLAN VÁLIDO" : "VERDICT · PLAN VALID"}</MonoLabel>
                <UI size={14} weight={700} style={{ display: "block" }}>
                  {lang === "es" ? "Encaje 91.5% del volumen disponible · margen libre 0.42 m³" : "91.5% volume fill · 0.42 m³ free margin"}
                </UI>
              </div>
              <UI size={11} color={MF.muted}>{lang === "es" ? "calculado en 1.4 s" : "calc 1.4 s"}</UI>
            </div>

            {/* metric grid */}
            <div style={{ padding: "16px 18px", display: "grid", gridTemplateColumns: "1fr 1fr 1fr 1fr", gap: 14 }}>
              <div>
                <MonoLabel size={9}>{lang === "es" ? "ENCAJE VOL." : "VOL. FILL"}</MonoLabel>
                <Display size={28}>{metrics.fill}%</Display>
                <UI size={11} color={MF.muted}>{lang === "es" ? "del interior" : "of interior"}</UI>
              </div>
              <div>
                <MonoLabel size={9}>{lang === "es" ? "PESO TOTAL" : "TOTAL WEIGHT"}</MonoLabel>
                <Display size={28}>{metrics.fillW}%</Display>
                <UI size={11} color={MF.muted}>{lang === "es" ? "del máx." : "of max"}</UI>
              </div>
              <div>
                <MonoLabel size={9}>{lang === "es" ? "TIEMPO EST." : "EST. TIME"}</MonoLabel>
                <Display size={28}>{metrics.time}</Display>
                <UI size={11} color={MF.muted}>{metrics.steps} {lang === "es" ? "pasos" : "steps"}</UI>
              </div>
              <div>
                <MonoLabel size={9}>{lang === "es" ? "UNIDADES" : "UNITS"}</MonoLabel>
                <Display size={28}>{metrics.units}</Display>
                <UI size={11} color={MF.success}>{lang === "es" ? "todo entra" : "all fit"}</UI>
              </div>
            </div>

            {/* checks */}
            <div style={{ padding: "14px 18px 16px", borderTop: `1px solid ${MF.borderSoft}`, display: "flex", flexDirection: "column", gap: 8, background: MF.bg }}>
              <MonoLabel size={9}>{lang === "es" ? "VERIFICACIONES" : "CHECKS"}</MonoLabel>
              {issues.map((it, i) => (
                <div key={i} style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <div style={{ width: 16, height: 16, borderRadius: 8, background: toneColor(it.tone), color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 10, fontWeight: 700, flexShrink: 0 }}>
                    {it.tone === "ok" ? "✓" : "!"}
                  </div>
                  <UI size={12}>{it.t}</UI>
                </div>
              ))}
            </div>
          </Surface>

          {/* Step list */}
          <div style={{ marginTop: 22 }}>
            <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between" }}>
              <MonoLabel>{lang === "es" ? "PASO A PASO PROPUESTO" : "PROPOSED SEQUENCE"}</MonoLabel>
              <UI size={11} color={MF.muted}>{lang === "es" ? "Arrastrá para reordenar" : "Drag to reorder"}</UI>
            </div>

            <div style={{ marginTop: 10, display: "flex", flexDirection: "column", gap: 6 }}>
              {steps.map(s => (
                <Surface key={s.n} padding="10px 14px" style={{ display: "grid", gridTemplateColumns: "auto auto auto 1fr auto auto", gap: 12, alignItems: "center" }}>
                  <UI size={11} color={MF.muted} style={{ cursor: "grab" }}>≡</UI>
                  <div style={{ width: 26, height: 26, borderRadius: 13, background: MF.bgAlt, color: MF.muted, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: FONTS.ui, fontWeight: 700, fontSize: 12 }}>{s.n}</div>
                  <div style={{ width: 22, height: 22, borderRadius: 4, background: s.color + "30", border: `1.5px solid ${s.color}`, display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <UI size={11} weight={700}>{s.l}</UI>
                  </div>
                  <UI size={13} weight={600}>{s.t}</UI>
                  <MonoLabel size={9}>{s.q}</MonoLabel>
                  <UI size={12} weight={600} color={MF.muted}>{s.time}</UI>
                </Surface>
              ))}
            </div>
          </div>
        </div>

        {/* SIDEBAR — what changed */}
        <aside style={{ background: MF.white, borderLeft: `1px solid ${MF.border}`, display: "flex", flexDirection: "column", overflow: "hidden" }}>
          <div style={{ padding: "20px 22px 14px", borderBottom: `1px solid ${MF.border}` }}>
            <MonoLabel>{lang === "es" ? "PREVIEW DEL CAMIÓN" : "TRUCK PREVIEW"}</MonoLabel>
            <Display size={20} weight={400} style={{ display: "block", marginTop: 2 }}>Atego · 18 pal.</Display>
            <MonoLabel size={9}>AC-712-XR</MonoLabel>
          </div>

          <div style={{ padding: "16px 22px", flex: 1, display: "flex", flexDirection: "column", gap: 14, overflow: "auto" }}>
            <Surface padding="14px" style={{ background: MF.bg, display: "flex", justifyContent: "center" }}>
              <IsoTruckMF width={300} accent={accent} fill={0.91} showLabels={false} />
            </Surface>

            <div>
              <MonoLabel size={9}>{lang === "es" ? "DISTRIBUCIÓN POR PRODUCTO" : "BY PRODUCT"}</MonoLabel>
              <div style={{ marginTop: 8, display: "flex", flexDirection: "column", gap: 6 }}>
                {[
                  { l: "B", color: MF.yellow, pct: 30 },
                  { l: "C", color: "#7a716a", pct: 14 },
                  { l: "D", color: MF.red, pct: 28 },
                  { l: "A", color: MF.orange, pct: 12 },
                  { l: "E", color: "#5b8a72", pct: 16 },
                ].map(p => (
                  <div key={p.l} style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <div style={{ width: 18, height: 18, borderRadius: 3, background: p.color + "30", border: `1px solid ${p.color}`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                      <UI size={10} weight={700}>{p.l}</UI>
                    </div>
                    <div style={{ flex: 1, height: 8, background: MF.bgAlt, borderRadius: 4, overflow: "hidden" }}>
                      <div style={{ width: `${p.pct}%`, height: "100%", background: p.color }} />
                    </div>
                    <UI size={11} weight={700} style={{ minWidth: 36, textAlign: "right" }}>{p.pct}%</UI>
                  </div>
                ))}
              </div>
            </div>

            <div style={{ height: 1, background: MF.border }} />

            <div>
              <MonoLabel size={9}>{lang === "es" ? "CENTRO DE GRAVEDAD" : "CENTER OF GRAVITY"}</MonoLabel>
              <div style={{ marginTop: 8, padding: "12px 14px", background: MF.bg, border: `1px solid ${MF.border}`, borderRadius: 6, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div>
                  <Display size={18}>52 / 48</Display>
                  <UI size={11} color={MF.muted}>{lang === "es" ? "delante / atrás" : "front / back"}</UI>
                </div>
                <span style={{ padding: "4px 8px", background: MF.success + "20", color: MF.success, borderRadius: 3, fontFamily: FONTS.mono, fontSize: 9, fontWeight: 700, letterSpacing: 0.4 }}>
                  {lang === "es" ? "EQUILIBRADO" : "BALANCED"}
                </span>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </MF_FlowShell>
  );
}

Object.assign(window, { MF_FlowStep3 });
