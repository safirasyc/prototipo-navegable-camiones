// Mid-fi · "No entra todo" — estado de overflow con 3 vías de resolución
// Diseñado como un MODAL/DRAWER que aparece sobre el cockpit cuando el plan no cierra.

function MF_Overflow({ accent = MF.orange, lang = "es" }) {
  const t = makeT(lang);
  const [picked, setPicked] = React.useState("split");

  const summary = {
    fits: 173,
    leftOver: 16,
    leftWeight: "352 kg",
    leftVol: "1.8 m³",
  };

  const products = [
    { l: "B", color: MF.yellow, name: lang === "es" ? "Pallet madera estándar" : "Wood pallet std", req: 12, fits: 9, left: 3 },
    { l: "D", color: MF.red, name: lang === "es" ? "Cajas mixtas grandes" : "Large mixed boxes", req: 28, fits: 15, left: 13 },
  ];

  const ways = [
    {
      id: "split",
      tag: lang === "es" ? "RECOMENDADO" : "RECOMMENDED",
      title: lang === "es" ? "Dividir en 2 viajes" : "Split into 2 trips",
      sub: lang === "es" ? "Mismo camión, dos turnos" : "Same truck, two shifts",
      kpis: [
        { k: lang === "es" ? "Costo extra" : "Extra cost", v: "+ $48k", tone: "warn" },
        { k: lang === "es" ? "Demora" : "Delay", v: "+1 día", tone: "warn" },
        { k: lang === "es" ? "Ocupación" : "Fill", v: "94% / 31%", tone: "ok" },
      ],
      detail: lang === "es"
        ? "Viaje 1: 173 unidades hoy a las 14:00. Viaje 2: 16 unidades mañana 9:00."
        : "Trip 1: 173 units today 2pm. Trip 2: 16 units tomorrow 9am.",
    },
    {
      id: "bigger",
      tag: null,
      title: lang === "es" ? "Usar camión más grande" : "Use bigger truck",
      sub: lang === "es" ? "Pasar a Iveco Tector 24 pal." : "Switch to Iveco Tector 24 pal.",
      kpis: [
        { k: lang === "es" ? "Costo extra" : "Extra cost", v: "+ $112k", tone: "bad" },
        { k: lang === "es" ? "Demora" : "Delay", v: "—", tone: "ok" },
        { k: lang === "es" ? "Ocupación" : "Fill", v: "78%", tone: "warn" },
      ],
      detail: lang === "es"
        ? "Reasigna a un Iveco Tector. Disponible desde las 13:30. Todo en 1 viaje."
        : "Reassign to Iveco Tector. Available 1:30pm. All in one trip.",
    },
    {
      id: "drop",
      tag: null,
      title: lang === "es" ? "Posponer productos" : "Defer products",
      sub: lang === "es" ? "Dejar 16 unidades para mañana" : "Hold 16 units for tomorrow",
      kpis: [
        { k: lang === "es" ? "Costo extra" : "Extra cost", v: "$0", tone: "ok" },
        { k: lang === "es" ? "Demora" : "Delay", v: "+1 día", tone: "warn" },
        { k: lang === "es" ? "Ocupación" : "Fill", v: "94%", tone: "ok" },
      ],
      detail: lang === "es"
        ? "Despacha 173 hoy. 16 quedan en stock para próximo planning."
        : "Ship 173 today. 16 stay in stock for next planning.",
    },
  ];

  const toneColor = (tone) => tone === "ok" ? MF.success : tone === "warn" ? MF.warn : tone === "bad" ? MF.red : MF.muted;

  return (
    <div style={{ height: "100%", background: "#161412dd", fontFamily: FONTS.ui, color: MF.text, display: "flex", alignItems: "stretch", justifyContent: "center", padding: 36, overflow: "hidden" }}>
      {/* dimmed cockpit hint behind */}
      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, #161412 0%, #2a1f17 100%)", opacity: 0.96 }} />

      <div style={{ position: "relative", width: "100%", maxWidth: 1280, background: MF.white, borderRadius: 12, border: `1px solid ${MF.border}`, boxShadow: "0 30px 80px rgba(0,0,0,0.4)", display: "flex", flexDirection: "column", overflow: "hidden" }}>
        {/* header */}
        <div style={{ padding: "20px 28px 18px", borderBottom: `1px solid ${MF.border}`, background: MF.bgAlt, display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 18 }}>
          <div style={{ display: "flex", alignItems: "flex-start", gap: 14 }}>
            <div style={{ width: 42, height: 42, borderRadius: 8, background: MF.warn + "25", border: `1.5px solid ${MF.warn}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22, color: MF.warn, fontWeight: 700, flexShrink: 0 }}>!</div>
            <div>
              <MonoLabel color={MF.warn}>{lang === "es" ? "VEREDICTO · NO ENTRA TODO" : "VERDICT · DOES NOT FIT"}</MonoLabel>
              <Display size={28} weight={400} style={{ display: "block", marginTop: 4 }}>
                {lang === "es" ? "Falta espacio para 16 unidades" : "Out of space for 16 units"}
              </Display>
              <UI size={13} color={MF.muted} style={{ marginTop: 4 }}>
                {lang === "es"
                  ? "Tu Mercedes-Benz Atego 18 pal. acepta 173 de 189 unidades planificadas."
                  : "Your Mercedes-Benz Atego 18 pal. takes 173 of 189 planned units."}
              </UI>
            </div>
          </div>
          <button style={{ background: "transparent", border: "none", fontSize: 22, color: MF.muted, cursor: "pointer", padding: 4 }}>×</button>
        </div>

        {/* body */}
        <div style={{ flex: 1, display: "grid", gridTemplateColumns: "320px 1fr", overflow: "hidden" }}>
          {/* LEFT — what is left out */}
          <div style={{ padding: "22px 22px", background: MF.bg, borderRight: `1px solid ${MF.border}`, display: "flex", flexDirection: "column", gap: 14, overflow: "auto" }}>
            <div>
              <MonoLabel>{lang === "es" ? "QUEDARÁ AFUERA" : "LEFT OUT"}</MonoLabel>
              <div style={{ display: "flex", alignItems: "baseline", gap: 8, marginTop: 2 }}>
                <Display size={44} weight={400}>{summary.leftOver}</Display>
                <UI size={13} color={MF.muted}>{lang === "es" ? "unid." : "units"}</UI>
              </div>
              <UI size={12} color={MF.muted} style={{ display: "block" }}>{summary.leftVol} · {summary.leftWeight}</UI>
            </div>

            <div style={{ height: 1, background: MF.border, margin: "2px 0" }} />

            <div>
              <MonoLabel>{lang === "es" ? "ENTRARÁN" : "WILL FIT"}</MonoLabel>
              <Display size={22} weight={400} style={{ display: "block", marginTop: 2 }}>{summary.fits} <UI size={13} color={MF.muted}>{lang === "es" ? "de 189" : "of 189"}</UI></Display>
              {/* fill bar */}
              <div style={{ marginTop: 8, height: 8, background: MF.bgAlt, borderRadius: 4, overflow: "hidden", position: "relative", border: `1px solid ${MF.border}` }}>
                <div style={{ width: "91.5%", height: "100%", background: MF.success }} />
                <div style={{ position: "absolute", top: 0, right: 0, width: "8.5%", height: "100%", background: MF.warn, opacity: 0.4 }} />
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", marginTop: 4 }}>
                <MonoLabel size={9} color={MF.success}>91.5% {lang === "es" ? "OCUPADO" : "FILLED"}</MonoLabel>
                <MonoLabel size={9} color={MF.warn}>8.5% {lang === "es" ? "FALTANTE" : "MISSING"}</MonoLabel>
              </div>
            </div>

            <div style={{ height: 1, background: MF.border, margin: "2px 0" }} />

            <div>
              <MonoLabel>{lang === "es" ? "PRODUCTOS AFECTADOS" : "AFFECTED PRODUCTS"}</MonoLabel>
              <div style={{ display: "flex", flexDirection: "column", gap: 8, marginTop: 8 }}>
                {products.map(p => (
                  <Surface key={p.l} padding="10px 12px" style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    <div style={{ width: 22, height: 22, borderRadius: 4, background: p.color + "30", border: `1px solid ${p.color}`, display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <UI size={11} weight={700}>{p.l}</UI>
                    </div>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <UI size={12} weight={600} style={{ display: "block", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{p.name}</UI>
                      <MonoLabel size={9}>{p.fits}/{p.req} · {lang === "es" ? "faltan" : "left"} {p.left}</MonoLabel>
                    </div>
                  </Surface>
                ))}
              </div>
            </div>
          </div>

          {/* RIGHT — three resolution paths */}
          <div style={{ padding: "22px 28px", display: "flex", flexDirection: "column", gap: 14, overflow: "auto" }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <div>
                <MonoLabel>{lang === "es" ? "ELEGÍ CÓMO RESOLVER" : "PICK A RESOLUTION"}</MonoLabel>
                <Display size={20} weight={400} style={{ display: "block", marginTop: 2 }}>{lang === "es" ? "3 caminos posibles" : "3 possible paths"}</Display>
              </div>
              <UI size={11} color={MF.muted}>{lang === "es" ? "Comparación lado a lado" : "Side-by-side compare"}</UI>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12, flex: 1 }}>
              {ways.map(w => {
                const active = picked === w.id;
                return (
                  <button
                    key={w.id}
                    onClick={() => setPicked(w.id)}
                    style={{
                      textAlign: "left",
                      background: active ? MF.white : MF.bg,
                      border: `1.5px solid ${active ? accent : MF.border}`,
                      borderRadius: 10,
                      padding: "16px 16px 14px",
                      cursor: "pointer",
                      boxShadow: active ? "0 8px 22px rgba(229,107,57,0.18)" : "none",
                      display: "flex",
                      flexDirection: "column",
                      gap: 12,
                      position: "relative",
                      transition: "all 120ms",
                    }}
                  >
                    {w.tag && (
                      <div style={{ position: "absolute", top: -10, left: 14, padding: "3px 8px", background: accent, color: "#fff", borderRadius: 4, fontFamily: FONTS.mono, fontSize: 9, fontWeight: 700, letterSpacing: 0.6 }}>
                        {w.tag}
                      </div>
                    )}
                    <div>
                      <Display size={18} weight={400} style={{ display: "block", lineHeight: 1.15 }}>{w.title}</Display>
                      <UI size={12} color={MF.muted} style={{ display: "block", marginTop: 4 }}>{w.sub}</UI>
                    </div>

                    <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                      {w.kpis.map(k => (
                        <div key={k.k} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "6px 8px", background: active ? MF.bgAlt : MF.white, borderRadius: 5, border: `1px solid ${MF.border}` }}>
                          <MonoLabel size={9}>{k.k}</MonoLabel>
                          <UI size={12} weight={700} color={toneColor(k.tone)}>{k.v}</UI>
                        </div>
                      ))}
                    </div>

                    <UI size={11} color={MF.muted} style={{ lineHeight: 1.4 }}>{w.detail}</UI>

                    <div style={{ marginTop: "auto", display: "flex", alignItems: "center", gap: 8 }}>
                      <div style={{ width: 16, height: 16, borderRadius: 8, border: `1.5px solid ${active ? accent : MF.muted}`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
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

        {/* footer */}
        <div style={{ padding: "14px 28px", borderTop: `1px solid ${MF.border}`, background: MF.bgAlt, display: "flex", alignItems: "center", justifyContent: "space-between", gap: 14 }}>
          <UI size={12} color={MF.muted}>
            {lang === "es"
              ? "El plan se va a recalcular automáticamente con la opción elegida."
              : "Plan will recalculate automatically with the selected path."}
          </UI>
          <div style={{ display: "flex", gap: 8 }}>
            <MFButton kind="ghost">{lang === "es" ? "Cancelar" : "Cancel"}</MFButton>
            <MFButton kind="secondary">{lang === "es" ? "Editar manualmente" : "Edit manually"}</MFButton>
            <MFButton kind="primary">{lang === "es" ? "Aplicar y replanificar →" : "Apply & replan →"}</MFButton>
          </div>
        </div>
      </div>
    </div>
  );
}

Object.assign(window, { MF_Overflow });
