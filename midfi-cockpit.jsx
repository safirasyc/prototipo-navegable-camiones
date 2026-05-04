// Mid-fi Screen 1: Planner Cockpit (B+C mix)
// Layout: dark sidebar + main canvas with header strip + 3D viewer + bottom timeline + right panel

const PRODUCTS = [
  { l: "A", color: MF.orange, name: "Caja chica electrónica", sku: "BX-104", dim: "30·20·15", w: "4.2 kg", q: 48, loaded: 48 },
  { l: "B", color: MF.yellow, name: "Pallet madera estándar", sku: "PL-220", dim: "120·100·14", w: "22 kg", q: 12, loaded: 12 },
  { l: "C", color: "#7a716a", name: "Tubo PVC 6m", sku: "TB-555", dim: "600·12·12", w: "8 kg", q: 30, loaded: 30 },
  { l: "D", color: MF.red, name: "Caja media mixta", sku: "MX-091", dim: "60·40·30", w: "12 kg", q: 75, loaded: 75 },
  { l: "E", color: "#5b8a72", name: "Bidón 20L", sku: "BD-020", dim: "30·30·40", w: "21 kg", q: 24, loaded: 24 },
];

const STEPS = [
  { n: 1, l: "B", color: MF.yellow, t: "Pallets madera al fondo", q: 12, time: "12 min", weight: "264 kg", done: false, active: true },
  { n: 2, l: "C", color: "#7a716a", t: "Tubos PVC sobre pallets", q: 30, time: "18 min", weight: "240 kg", done: false },
  { n: 3, l: "D", color: MF.red, t: "Apilar cajas mixtas", q: 75, time: "32 min", weight: "900 kg", done: false },
  { n: 4, l: "A", color: MF.orange, t: "Cajas chicas en huecos", q: 48, time: "14 min", weight: "201 kg", done: false },
  { n: 5, l: "E", color: "#5b8a72", t: "Bidones cerca de puerta", q: 24, time: "8 min", weight: "504 kg", done: false },
  { n: 6, l: "✓", color: MF.ink, t: "Trabar y verificar", q: null, time: "4 min", weight: "—", done: false },
];

function MF_Cockpit({ accent = MF.orange, t = (k) => k, lang = "es" }) {
  return (
    <div style={{ display: "flex", height: "100%", background: MF.bg, fontFamily: FONTS.ui, color: MF.text }}>
      <SideNav accent={accent} active="plan" t={t} />
      <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}>
        {/* TopBar */}
        <TopBar
          accent={accent}
          breadcrumb={[t("Plan de carga"), "Envío #2841", "Mendoza"]}
          rightSlot={
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <MonoLabel size={10} color="#ffffff60">{lang === "es" ? "AUTOGUARDADO 12s" : "AUTOSAVED 12s"}</MonoLabel>
              <div style={{ width: 1, height: 22, background: "#ffffff20" }} />
              <MFButton kind="ghost" size="sm" style={{ color: "#ffffff90", border: "1px solid #ffffff20" }}>{t("Compartir")}</MFButton>
              <MFButton kind="primary" size="sm">{t("Confirmar carga")} ✓</MFButton>
            </div>
          }
        />

        {/* Hero strip: title + verdict + stats */}
        <div style={{ padding: "20px 24px 16px", borderBottom: `1px solid ${MF.border}`, background: MF.white }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: 14 }}>
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 4 }}>
                <MonoLabel>ENVÍO #2841</MonoLabel>
                <span style={{ width: 3, height: 3, background: MF.muted, borderRadius: 2 }} />
                <MonoLabel color={accent}>{lang === "es" ? "EN PLANIFICACIÓN" : "PLANNING"}</MonoLabel>
              </div>
              <Display size={36} weight={400}>
                {lang === "es" ? "Carga del miércoles" : "Wednesday's load"} <span style={{ color: accent }}>→</span> Mendoza
              </Display>
            </div>
            <div style={{ display: "flex", gap: 8 }}>
              <MFButton kind="secondary" size="md" icon={<span style={{ fontFamily: FONTS.mono, fontSize: 12 }}>↺</span>}>{lang === "es" ? "Recalcular" : "Recalculate"}</MFButton>
              <MFButton kind="secondary" size="md">{t("Exportar")}</MFButton>
            </div>
          </div>

          {/* stats row: dark verdict + 3 stats */}
          <div style={{ display: "grid", gridTemplateColumns: "1.6fr 1fr 1fr 1fr", gap: 12 }}>
            <Surface dark padding="16px 20px" style={{ position: "relative", overflow: "hidden" }}>
              <HexClean size={140} color="#ffffff15" fill="#ffffff10" strokeWidth={1.5} style={{ position: "absolute", right: -30, top: -40 }} />
              <div style={{ position: "relative" }}>
                <MonoLabel color="#ffffff80">{t("Veredicto")}</MonoLabel>
                <div style={{ display: "flex", alignItems: "baseline", gap: 10, marginTop: 4 }}>
                  <Display size={32} color="#fff">{t("Entra todo")}</Display>
                  <UI size={13} color={accent} weight={600}>✓</UI>
                </div>
                <UI size={12} color="#ffffff80" style={{ marginTop: 2 }}>189 {t("Unidades").toLowerCase()} · 5 {lang === "es" ? "tipos" : "types"} · 1 {lang === "es" ? "viaje" : "trip"}</UI>
              </div>
            </Surface>
            <StatCard label={t("Volumen")} value="78" unit="m³" sub="87% / 90 m³" ratio={0.87} accent={accent} highlight />
            <StatCard label={t("Peso")} value="18.4" unit="t" sub="77% / 24 t" ratio={0.77} accent={accent} />
            <StatCard label={t("Tiempo carga")} value="1:28" unit="hs" sub="6 pasos · 32 movim." accent={accent} />
          </div>
        </div>

        {/* main work area */}
        <div style={{ flex: 1, display: "grid", gridTemplateColumns: "300px 1fr 280px", gap: 0, overflow: "hidden" }}>

          {/* LEFT: Productos */}
          <div style={{ borderRight: `1px solid ${MF.border}`, background: MF.bg, display: "flex", flexDirection: "column", overflow: "hidden" }}>
            <div style={{ padding: "14px 18px", borderBottom: `1px solid ${MF.border}`, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <UI size={13} weight={700}>{t("Productos")}</UI>
              <div style={{ display: "flex", gap: 6 }}>
                <MFButton kind="ghost" size="sm" style={{ padding: "4px 8px" }}>{lang === "es" ? "↑ Excel" : "↑ Excel"}</MFButton>
                <MFButton kind="primary" size="sm" style={{ padding: "4px 10px" }}>+</MFButton>
              </div>
            </div>
            <div style={{ flex: 1, overflow: "auto", padding: "8px 12px", display: "flex", flexDirection: "column", gap: 6 }}>
              {PRODUCTS.map(p => (
                <Surface key={p.l} padding="10px 12px" style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <div style={{ width: 28, height: 28, borderRadius: 5, background: p.color + "30", border: `1.5px solid ${p.color}`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                    <UI size={12} weight={700} color={MF.ink}>{p.l}</UI>
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <UI size={12} weight={600} style={{ display: "block", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{p.name}</UI>
                    <MonoLabel size={9}>{p.sku} · {p.dim} · {p.w}</MonoLabel>
                  </div>
                  <div style={{ textAlign: "right" }}>
                    <UI size={14} weight={700} color={MF.success}>{p.loaded}</UI>
                    <MonoLabel size={9}>/ {p.q}</MonoLabel>
                  </div>
                </Surface>
              ))}
            </div>
            <div style={{ padding: "10px 16px", borderTop: `1px solid ${MF.border}`, background: MF.white, display: "flex", justifyContent: "space-between" }}>
              <MonoLabel>{t("Total")}</MonoLabel>
              <UI size={13} weight={700}>189 unid · 18.4 t</UI>
            </div>
          </div>

          {/* CENTER: 3D viewer + opt toggle */}
          <div style={{ display: "flex", flexDirection: "column", overflow: "hidden", background: MF.bgAlt }}>
            <div style={{ flex: 1, position: "relative", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden" }}>
              {/* tools top */}
              <div style={{ position: "absolute", top: 14, left: 14, right: 14, display: "flex", justifyContent: "space-between", zIndex: 2 }}>
                <Surface padding="3px" style={{ display: "flex", gap: 2, borderRadius: 6 }}>
                  {["ISO", "FRT", "LAT", "TOP"].map((v, i) => (
                    <div key={v} style={{ padding: "5px 10px", borderRadius: 4, background: i === 0 ? accent + "18" : "transparent", cursor: "pointer" }}>
                      <MonoLabel size={10} color={i === 0 ? accent : MF.muted}>{v}</MonoLabel>
                    </div>
                  ))}
                </Surface>
                <Surface padding="6px 12px" style={{ display: "flex", gap: 12, alignItems: "center" }}>
                  <MonoLabel size={10}>VOL <span style={{ color: MF.text, fontWeight: 700 }}>87%</span></MonoLabel>
                  <MonoLabel size={10}>PESO <span style={{ color: MF.text, fontWeight: 700 }}>77%</span></MonoLabel>
                  <MonoLabel size={10}>CG <span style={{ color: MF.success, fontWeight: 700 }}>OK</span></MonoLabel>
                </Surface>
              </div>

              <IsoTruckMF width={520} accent={accent} fill={0.85} />

              {/* tools right */}
              <div style={{ position: "absolute", top: 60, right: 14, display: "flex", flexDirection: "column", gap: 4, zIndex: 2 }}>
                {[
                  { icon: "+", label: lang === "es" ? "Acercar" : "Zoom in" },
                  { icon: "−", label: lang === "es" ? "Alejar" : "Zoom out" },
                  { icon: "⟲", label: lang === "es" ? "Reset" : "Reset" },
                  { icon: "⊞", label: lang === "es" ? "Capas" : "Layers" },
                ].map(b => (
                  <Surface key={b.icon} style={{ width: 32, height: 32, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", borderRadius: 6 }}>
                    <UI size={14} weight={600}>{b.icon}</UI>
                  </Surface>
                ))}
              </div>

              {/* legend bottom */}
              <div style={{ position: "absolute", bottom: 14, left: 14, display: "flex", gap: 4 }}>
                {PRODUCTS.map(p => (
                  <Surface key={p.l} padding="4px 8px" style={{ display: "flex", alignItems: "center", gap: 5 }}>
                    <div style={{ width: 10, height: 10, background: p.color, borderRadius: 2 }} />
                    <MonoLabel size={9}>{p.l}·{p.q}</MonoLabel>
                  </Surface>
                ))}
              </div>
            </div>

            {/* optimization toggle */}
            <div style={{ padding: "12px 18px", borderTop: `1px solid ${MF.border}`, background: MF.white, display: "flex", alignItems: "center", gap: 14 }}>
              <UI size={12} weight={700}>{t("Optimizar por")}:</UI>
              <div style={{ display: "flex", background: MF.bgAlt, padding: 3, borderRadius: 6, gap: 2 }}>
                <div style={{ padding: "5px 14px", background: accent, color: "#fff", borderRadius: 4, display: "flex", alignItems: "center", gap: 4 }}>
                  <UI size={12} weight={700} color="#fff">{t("Volumen")}</UI>
                  <span style={{ fontSize: 10, color: "#fff", opacity: 0.8 }}>★</span>
                </div>
                <div style={{ padding: "5px 14px", borderRadius: 4 }}>
                  <UI size={12} color={MF.muted}>{t("Peso")}</UI>
                </div>
              </div>
              <Pill color={accent}>{t("Sugerido")}</Pill>
              <UI size={11} color={MF.muted}>{lang === "es" ? "Tus productos llenan más espacio que peso" : "Your items fill more space than weight"}</UI>
              <div style={{ flex: 1 }} />
              <UI size={11} color={MF.muted}>{lang === "es" ? "tiempo carga" : "load time"}: <span style={{ fontWeight: 700, color: MF.text }}>1:28 hs</span></UI>
            </div>
          </div>

          {/* RIGHT: Truck + steps preview */}
          <div style={{ borderLeft: `1px solid ${MF.border}`, background: MF.white, display: "flex", flexDirection: "column", overflow: "hidden" }}>
            <div style={{ padding: "14px 18px", borderBottom: `1px solid ${MF.border}`, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <UI size={13} weight={700}>{t("Camión")}</UI>
              <UI size={11} color={accent} weight={600} style={{ cursor: "pointer", textDecoration: "underline" }}>{lang === "es" ? "cambiar" : "change"}</UI>
            </div>
            <div style={{ padding: "14px 18px", borderBottom: `1px solid ${MF.border}` }}>
              <div style={{ display: "flex", justifyContent: "center", marginBottom: 8 }}>
                <TruckMF kind="semi" width={180} accent={accent} />
              </div>
              <UI size={14} weight={700}>{lang === "es" ? "Semirremolque" : "Semi-trailer"}</UI>
              <MonoLabel size={10} style={{ display: "block", marginTop: 2 }}>13.6 × 2.45 × 2.7 m</MonoLabel>
              <div style={{ display: "flex", gap: 12, marginTop: 8 }}>
                <div><MonoLabel size={9}>VOL</MonoLabel><div><UI size={13} weight={700}>90 m³</UI></div></div>
                <div><MonoLabel size={9}>{lang === "es" ? "MAX" : "MAX"}</MonoLabel><div><UI size={13} weight={700}>24 t</UI></div></div>
                <div style={{ flex: 1, textAlign: "right" }}><Pill color={accent}>★ {lang === "es" ? "MÁS USADO" : "MOST USED"}</Pill></div>
              </div>
            </div>

            <div style={{ padding: "14px 18px 8px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <UI size={13} weight={700}>{t("Paso a paso")}</UI>
              <MonoLabel size={10}>6 {lang === "es" ? "PASOS" : "STEPS"}</MonoLabel>
            </div>
            <div style={{ flex: 1, overflow: "auto", padding: "0 12px", display: "flex", flexDirection: "column", gap: 4 }}>
              {STEPS.map((s, i) => (
                <div key={s.n} style={{
                  display: "flex", alignItems: "center", gap: 10, padding: "8px 10px", borderRadius: 6,
                  background: s.active ? accent + "10" : "transparent",
                  border: s.active ? `1px solid ${accent}40` : "1px solid transparent",
                }}>
                  <div style={{ width: 22, height: 22, borderRadius: 11, background: s.active ? accent : MF.bgAlt, color: s.active ? "#fff" : MF.muted, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: FONTS.ui, fontSize: 11, fontWeight: 700, flexShrink: 0 }}>{s.n}</div>
                  <div style={{ width: 10, height: 10, borderRadius: 2, background: s.color, flexShrink: 0 }} />
                  <UI size={12} weight={s.active ? 700 : 500} style={{ flex: 1, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{s.t}</UI>
                  <MonoLabel size={9}>{s.time}</MonoLabel>
                </div>
              ))}
            </div>
            <div style={{ padding: 14, borderTop: `1px solid ${MF.border}` }}>
              <MFButton kind="primary" size="md" fullWidth>{lang === "es" ? "Ver carga completa →" : "View full load →"}</MFButton>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

Object.assign(window, { MF_Cockpit });
