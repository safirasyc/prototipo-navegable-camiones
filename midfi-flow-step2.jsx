// Mid-fi · Paso 2 · Camión
// Selección desde flota + datos del camión + resumen carga lateral

function MF_FlowStep2({ accent = MF.orange, lang = "es", ...nav }) {
  const t = makeT(lang);

  const fleet = [
    { id: "t1", plate: "AC-712-XR", model: "Mercedes-Benz Atego", pal: 18, dim: "6.20 × 2.45 × 2.50 m", vol: "37.9 m³", maxW: "8.5 t", state: "ready", selected: true, note: lang === "es" ? "Disponible 14:00" : "Available 2pm" },
    { id: "t2", plate: "BD-318-LM", model: "Iveco Tector",       pal: 24, dim: "7.40 × 2.45 × 2.65 m", vol: "48.1 m³", maxW: "11.0 t", state: "ready", note: lang === "es" ? "Disponible 13:30" : "Available 1:30pm" },
    { id: "t3", plate: "AB-902-NT", model: "Volkswagen Worker",  pal: 14, dim: "5.10 × 2.40 × 2.40 m", vol: "29.4 m³", maxW: "6.5 t", state: "busy", note: lang === "es" ? "En ruta · vuelve 18:30" : "En route · back 6:30pm" },
    { id: "t4", plate: "FA-447-KP", model: "Scania P310",        pal: 32, dim: "8.40 × 2.50 × 2.70 m", vol: "56.7 m³", maxW: "14.0 t", state: "ready", note: lang === "es" ? "Disponible mañana 8:00" : "Available tomorrow 8am" },
  ];

  const selected = fleet.find(f => f.selected);

  const loadSummary = { units: 126, vol: "7.19 m³", weight: "2364 kg" };
  const truckCap   = { vol: 37.9, weight: 8500 };
  const fillVol    = (7.19 / truckCap.vol) * 100;
  const fillW      = (2364 / truckCap.weight) * 100;

  return (
    <MF_FlowShell
      {...nav}
      accent={accent}
      lang={lang}
      currentStep={2}
      hint={lang === "es" ? "Tip · Safira sugiere el camión más eficiente según volumen y peso." : "Tip · Safira suggests the most efficient truck for your load."}
      primaryCta={lang === "es" ? "Calcular plan" : "Calculate plan"}
    >
      <div style={{ display: "grid", gridTemplateColumns: "1fr 380px", height: "100%" }}>
        {/* MAIN */}
        <div style={{ padding: "24px 28px", overflow: "auto" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: 16 }}>
            <div>
              <MonoLabel>{lang === "es" ? "PASO 2 DE 5" : "STEP 2 OF 5"}</MonoLabel>
              <Display size={32} weight={400} style={{ display: "block", marginTop: 2 }}>
                {lang === "es" ? "¿En qué camión va?" : "Which truck?"}
              </Display>
              <UI size={13} color={MF.muted} style={{ marginTop: 4 }}>
                {lang === "es" ? "Elegí de tu flota o agregá uno nuevo." : "Pick from your fleet or add a new one."}
              </UI>
            </div>
            <div style={{ display: "flex", gap: 8 }}>
              <MFButton kind="secondary">{lang === "es" ? "Filtrar flota" : "Filter fleet"}</MFButton>
              <MFButton kind="secondary">+ {lang === "es" ? "Nuevo camión" : "New truck"}</MFButton>
            </div>
          </div>

          {/* Suggestion banner */}
          <Surface padding="12px 16px" style={{ marginBottom: 14, background: accent + "10", border: `1px solid ${accent}55`, display: "flex", alignItems: "center", gap: 12 }}>
            <div style={{ width: 28, height: 28, borderRadius: 14, background: accent, color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: FONTS.ui, fontWeight: 700, fontSize: 14 }}>★</div>
            <div style={{ flex: 1 }}>
              <UI size={12} weight={700} style={{ display: "block" }}>
                {lang === "es" ? "Sugerido: Mercedes-Benz Atego · 18 pal." : "Suggested: Mercedes-Benz Atego · 18 pal."}
              </UI>
              <UI size={11} color={MF.muted}>
                {lang === "es" ? "Mejor encaje volumen/peso para esta carga · 19% margen libre" : "Best volume/weight fit · 19% free margin"}
              </UI>
            </div>
            <UI size={11} weight={600} color={accent} style={{ textDecoration: "underline", cursor: "pointer" }}>{lang === "es" ? "ver criterio" : "see logic"}</UI>
          </Surface>

          {/* Fleet list */}
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {fleet.map(f => {
              const isSel = f.selected;
              const busy = f.state === "busy";
              return (
                <Surface key={f.id} padding="0" elevated={isSel} style={{ overflow: "hidden", border: `1.5px solid ${isSel ? accent : MF.border}`, opacity: busy ? 0.6 : 1 }}>
                  <div style={{ display: "grid", gridTemplateColumns: "auto 200px 1fr 140px 100px 110px", padding: "14px 16px", alignItems: "center", gap: 14 }}>
                    {/* radio */}
                    <div style={{ width: 18, height: 18, borderRadius: 9, border: `1.5px solid ${isSel ? accent : MF.border}`, display: "flex", alignItems: "center", justifyContent: "center" }}>
                      {isSel && <div style={{ width: 9, height: 9, borderRadius: 5, background: accent }} />}
                    </div>
                    {/* plate + model */}
                    <div>
                      <MonoLabel size={10} color={MF.ink}>{f.plate}</MonoLabel>
                      <UI size={13} weight={700} style={{ display: "block" }}>{f.model}</UI>
                    </div>
                    {/* iso */}
                    <div style={{ display: "flex", justifyContent: "center", alignItems: "center" }}>
                      <IsoTruckMF width={170} accent={isSel ? accent : MF.muted} fill={0} showLabels={false} />
                    </div>
                    {/* dims */}
                    <div>
                      <MonoLabel size={9}>{lang === "es" ? "INTERIOR" : "INTERIOR"}</MonoLabel>
                      <UI size={11} style={{ display: "block" }}>{f.dim}</UI>
                      <UI size={11} color={MF.muted}>{f.vol} · {f.maxW}</UI>
                    </div>
                    {/* pallets */}
                    <div>
                      <MonoLabel size={9}>{lang === "es" ? "CAPACIDAD" : "CAPACITY"}</MonoLabel>
                      <Display size={22} weight={400}>{f.pal} <UI size={11} color={MF.muted}>pal.</UI></Display>
                    </div>
                    {/* state */}
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 4 }}>
                      <span style={{ padding: "3px 7px", borderRadius: 3, fontFamily: FONTS.mono, fontSize: 9, fontWeight: 700, letterSpacing: 0.5,
                        background: busy ? MF.warn + "25" : MF.success + "25",
                        color: busy ? MF.warn : MF.success }}>
                        {busy ? (lang === "es" ? "OCUPADO" : "BUSY") : (lang === "es" ? "DISPONIBLE" : "READY")}
                      </span>
                      <UI size={10} color={MF.muted}>{f.note}</UI>
                    </div>
                  </div>
                </Surface>
              );
            })}
          </div>
        </div>

        {/* SIDEBAR — fit forecast */}
        <aside style={{ background: MF.white, borderLeft: `1px solid ${MF.border}`, display: "flex", flexDirection: "column", overflow: "hidden" }}>
          <div style={{ padding: "20px 22px 14px", borderBottom: `1px solid ${MF.border}` }}>
            <MonoLabel>{lang === "es" ? "PRONÓSTICO DE ENCAJE" : "FIT FORECAST"}</MonoLabel>
            <Display size={22} weight={400} style={{ display: "block", marginTop: 2 }}>
              {selected ? selected.model : "—"}
            </Display>
            <MonoLabel size={9}>{selected?.plate}</MonoLabel>
          </div>

          <div style={{ padding: "16px 22px", display: "flex", flexDirection: "column", gap: 18, flex: 1, overflow: "auto" }}>
            {/* fill bars */}
            <div>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
                <MonoLabel size={9}>{lang === "es" ? "VOLUMEN" : "VOLUME"}</MonoLabel>
                <UI size={11} weight={700}>{loadSummary.vol} / {truckCap.vol} m³</UI>
              </div>
              <div style={{ height: 10, background: MF.bgAlt, border: `1px solid ${MF.border}`, borderRadius: 5, overflow: "hidden" }}>
                <div style={{ width: `${fillVol}%`, height: "100%", background: MF.success }} />
              </div>
              <MonoLabel size={9} color={MF.success} style={{ display: "block", marginTop: 4 }}>{fillVol.toFixed(0)}% · {lang === "es" ? "BUEN MARGEN" : "GOOD MARGIN"}</MonoLabel>
            </div>

            <div>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
                <MonoLabel size={9}>{lang === "es" ? "PESO" : "WEIGHT"}</MonoLabel>
                <UI size={11} weight={700}>{loadSummary.weight} / {truckCap.weight} kg</UI>
              </div>
              <div style={{ height: 10, background: MF.bgAlt, border: `1px solid ${MF.border}`, borderRadius: 5, overflow: "hidden" }}>
                <div style={{ width: `${fillW}%`, height: "100%", background: MF.success }} />
              </div>
              <MonoLabel size={9} color={MF.success} style={{ display: "block", marginTop: 4 }}>{fillW.toFixed(0)}% · {lang === "es" ? "BUEN MARGEN" : "GOOD MARGIN"}</MonoLabel>
            </div>

            <div style={{ height: 1, background: MF.border }} />

            {/* truck preview */}
            <div>
              <MonoLabel size={9}>{lang === "es" ? "DIMENSIONES INTERIORES" : "INTERIOR"}</MonoLabel>
              <Surface padding="14px" style={{ marginTop: 8, background: MF.bg, display: "flex", justifyContent: "center" }}>
                <IsoTruckMF width={300} accent={accent} fill={fillVol / 100} showLabels={true} />
              </Surface>
            </div>

            <div>
              <MonoLabel size={9}>{lang === "es" ? "RESUMEN CARGA" : "LOAD SUMMARY"}</MonoLabel>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, marginTop: 6 }}>
                <Surface padding="10px 12px"><MonoLabel size={9}>UNID.</MonoLabel><Display size={20}>{loadSummary.units}</Display></Surface>
                <Surface padding="10px 12px"><MonoLabel size={9}>{lang === "es" ? "PRODUCTOS" : "PRODUCTS"}</MonoLabel><Display size={20}>4</Display></Surface>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </MF_FlowShell>
  );
}

Object.assign(window, { MF_FlowStep2 });
