// Mid-fi · Paso 5 · Carga / Despacho
// Confirmar y enviar al equipo + estado de carga en vivo

function MF_FlowStep5({ accent = MF.orange, lang = "es", ...nav }) {
  const [phase, setPhase] = React.useState("ready"); // "ready" | "loading" | "done"
  const [shareOpen, setShareOpen] = React.useState(false);

  const team = [
    { id: 1, name: "Juan Méndez", role: lang === "es" ? "Operario líder" : "Lead operator", init: "JM", on: true },
    { id: 2, name: "Carla Ruiz", role: lang === "es" ? "Operaria" : "Operator", init: "CR", on: true },
    { id: 3, name: "Diego Sosa", role: lang === "es" ? "Apoyo" : "Support", init: "DS", on: false },
  ];

  const channels = [
    { id: "wa",   l: lang === "es" ? "WhatsApp al equipo" : "WhatsApp to team", on: true,  hint: "+54 9 ..." },
    { id: "mail", l: lang === "es" ? "Email a logística" : "Email to logistics", on: true,  hint: "ops@safira.app" },
    { id: "pdf",  l: lang === "es" ? "PDF imprimible" : "Printable PDF",      on: false, hint: lang === "es" ? "para portapapeles del depósito" : "for clipboard at warehouse" },
    { id: "qr",   l: lang === "es" ? "QR para tablet del depósito" : "QR for warehouse tablet", on: true, hint: lang === "es" ? "abre paso a paso mobile" : "opens mobile step-by-step" },
  ];

  const summary = [
    { k: lang === "es" ? "Camión" : "Truck", v: "Mercedes-Benz Atego · AC-712-XR" },
    { k: lang === "es" ? "Productos" : "Products", v: "5 tipos · 126 unidades" },
    { k: lang === "es" ? "Tiempo estimado" : "Est. time", v: "1:28 hs" },
    { k: lang === "es" ? "Inicio programado" : "Scheduled start", v: lang === "es" ? "Hoy 14:00" : "Today 2:00pm" },
    { k: lang === "es" ? "Destino" : "Destination", v: "Mendoza · Distribuidora Cuyo" },
  ];

  return (
    <MF_FlowShell
      {...nav}
      accent={accent}
      lang={lang}
      currentStep={5}
      hint={lang === "es" ? "Al confirmar se notifica al equipo y queda registro en el historial." : "Confirming notifies the team and logs the dispatch."}
      secondaryCta={lang === "es" ? "Compartir / Exportar" : "Share / Export"}
      onSecondary={() => setShareOpen(true)}
      primaryCta={lang === "es" ? "Confirmar y despachar" : "Confirm & dispatch"}
    >
      <div style={{ display: "grid", gridTemplateColumns: "1fr 380px", height: "100%" }}>
        {/* MAIN */}
        <div style={{ padding: "24px 28px", overflow: "auto", display: "flex", flexDirection: "column", gap: 18 }}>
          <div>
            <MonoLabel>{lang === "es" ? "PASO 5 DE 5" : "STEP 5 OF 5"}</MonoLabel>
            <Display size={32} weight={400} style={{ display: "block", marginTop: 2 }}>
              {lang === "es" ? "Listos para cargar" : "Ready to load"}
            </Display>
            <UI size={13} color={MF.muted} style={{ marginTop: 4 }}>
              {lang === "es" ? "Revisá el resumen y despachá al equipo del depósito." : "Review the summary and dispatch to the warehouse team."}
            </UI>
          </div>

          {/* Hero card with truck + summary */}
          <Surface padding="0" elevated style={{ overflow: "hidden", border: `1.5px solid ${accent}40` }}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1.2fr", minHeight: 240 }}>
              <div style={{ background: "linear-gradient(135deg, #f4f0e8 0%, #e8e2d3 100%)", display: "flex", alignItems: "center", justifyContent: "center", padding: 18 }}>
                <IsoTruckMF width={320} accent={accent} fill={0.91} showLabels={false} />
              </div>
              <div style={{ padding: "20px 22px", display: "flex", flexDirection: "column", gap: 10, background: MF.white }}>
                <MonoLabel color={accent}>{lang === "es" ? "DESPACHO #2841" : "DISPATCH #2841"}</MonoLabel>
                <Display size={26} weight={400}>{lang === "es" ? "Carga del miércoles" : "Wednesday's load"}</Display>
                {summary.map(s => (
                  <div key={s.k} style={{ display: "flex", justifyContent: "space-between", padding: "6px 0", borderBottom: `1px solid ${MF.borderSoft}` }}>
                    <UI size={12} color={MF.muted}>{s.k}</UI>
                    <UI size={12} weight={600} style={{ textAlign: "right" }}>{s.v}</UI>
                  </div>
                ))}
              </div>
            </div>
          </Surface>

          {/* Team assignment */}
          <section>
            <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", marginBottom: 8 }}>
              <MonoLabel>{lang === "es" ? "EQUIPO ASIGNADO" : "ASSIGNED TEAM"}</MonoLabel>
              <UI size={11} color={accent} style={{ textDecoration: "underline", cursor: "pointer" }}>+ {lang === "es" ? "agregar persona" : "add person"}</UI>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 8 }}>
              {team.map(p => (
                <Surface key={p.id} padding="12px 14px" style={{ display: "flex", alignItems: "center", gap: 10, opacity: p.on ? 1 : 0.5, border: `1.5px solid ${p.on ? accent + "55" : MF.border}` }}>
                  <div style={{ width: 36, height: 36, borderRadius: 18, background: p.on ? accent : MF.bgAlt, color: p.on ? "#fff" : MF.muted, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: FONTS.ui, fontWeight: 700, fontSize: 12 }}>{p.init}</div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <UI size={12} weight={700} style={{ display: "block" }}>{p.name}</UI>
                    <MonoLabel size={9}>{p.role}</MonoLabel>
                  </div>
                  <UI size={11} color={p.on ? MF.success : MF.muted}>{p.on ? "✓" : "○"}</UI>
                </Surface>
              ))}
            </div>
          </section>

          {/* Notification channels */}
          <section>
            <MonoLabel style={{ marginBottom: 8, display: "block" }}>{lang === "es" ? "AVISAR POR" : "NOTIFY VIA"}</MonoLabel>
            <Surface padding="0" style={{ overflow: "hidden" }}>
              {channels.map((c, i) => (
                <div key={c.id} style={{ padding: "12px 16px", display: "flex", alignItems: "center", gap: 12, borderBottom: i < channels.length - 1 ? `1px solid ${MF.borderSoft}` : "none" }}>
                  <div style={{ width: 18, height: 18, borderRadius: 4, border: `1.5px solid ${c.on ? accent : MF.border}`, background: c.on ? accent : MF.white, display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontSize: 11, fontWeight: 700 }}>
                    {c.on && "✓"}
                  </div>
                  <div style={{ flex: 1 }}>
                    <UI size={12} weight={600} style={{ display: "block" }}>{c.l}</UI>
                    <MonoLabel size={9}>{c.hint}</MonoLabel>
                  </div>
                  <UI size={11} color={MF.muted} style={{ textDecoration: "underline" }}>{lang === "es" ? "configurar" : "configure"}</UI>
                </div>
              ))}
            </Surface>
          </section>
        </div>

        {/* SIDEBAR — final checklist */}
        <aside style={{ background: MF.white, borderLeft: `1px solid ${MF.border}`, display: "flex", flexDirection: "column", overflow: "hidden" }}>
          <div style={{ padding: "20px 22px 14px", borderBottom: `1px solid ${MF.border}` }}>
            <MonoLabel>{lang === "es" ? "CHECKLIST FINAL" : "FINAL CHECKLIST"}</MonoLabel>
            <Display size={22} weight={400} style={{ display: "block", marginTop: 2 }}>
              {lang === "es" ? "Todo en orden" : "All set"}
            </Display>
          </div>

          <div style={{ flex: 1, overflow: "auto", padding: "16px 20px", display: "flex", flexDirection: "column", gap: 10 }}>
            {[
              { ok: true, t: lang === "es" ? "Plan calculado y validado" : "Plan calculated & validated" },
              { ok: true, t: lang === "es" ? "Encaje 91.5% · margen 0.42 m³" : "91.5% fill · 0.42 m³ margin" },
              { ok: true, t: lang === "es" ? "Frágiles protegidos" : "Fragiles protected" },
              { ok: true, t: lang === "es" ? "Centro de gravedad equilibrado" : "Balanced center of gravity" },
              { ok: true, t: lang === "es" ? "Camión disponible 14:00" : "Truck ready 2pm" },
              { ok: false, t: lang === "es" ? "Confirmar trabado de bidones" : "Confirm drum strapping" },
            ].map((c, i) => (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <div style={{ width: 18, height: 18, borderRadius: 9, background: c.ok ? MF.success : MF.warn + "30", border: c.ok ? "none" : `1.5px solid ${MF.warn}`, color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, fontWeight: 700, flexShrink: 0 }}>
                  {c.ok ? "✓" : ""}
                </div>
                <UI size={12} weight={c.ok ? 500 : 600} color={c.ok ? MF.text : MF.warn}>{c.t}</UI>
              </div>
            ))}
          </div>

          <div style={{ padding: "16px 20px", borderTop: `1px solid ${MF.border}`, background: MF.bg, display: "flex", flexDirection: "column", gap: 8 }}>
            <MonoLabel size={9}>{lang === "es" ? "TIEMPO ESTIMADO" : "EST. TIME"}</MonoLabel>
            <Display size={28}>1:28 hs</Display>
            <UI size={11} color={MF.muted}>{lang === "es" ? "salida prevista 15:30" : "departure ~3:30pm"}</UI>
          </div>
        </aside>
      </div>
      <MF_ShareModal open={shareOpen} onClose={() => setShareOpen(false)} accent={accent} lang={lang} />
    </MF_FlowShell>
  );
}

Object.assign(window, { MF_FlowStep5 });
