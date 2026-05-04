// Mid-fi · Paso 1 · Productos a cargar
// Selección desde catálogo + cantidades + resumen

function MF_FlowStep1({ accent = MF.orange, lang = "es", ...nav }) {
  const t = makeT(lang);
  const [drawerOpen, setDrawerOpen] = React.useState(false);

  const catalog = [
    { l: "A", color: MF.orange, sku: "CJ-PEQ-01", name: lang === "es" ? "Caja chica reforzada" : "Small reinforced box", dim: "30×20×15", w: "4.2 kg", stock: 124 },
    { l: "B", color: MF.yellow, sku: "PL-MAD-STD", name: lang === "es" ? "Pallet madera estándar" : "Wood pallet std", dim: "120×100×15", w: "22 kg", stock: 48 },
    { l: "C", color: "#7a716a", sku: "TUB-PVC-3M", name: lang === "es" ? "Tubo PVC 3m" : "PVC tube 3m", dim: "300×11×11", w: "5.8 kg", stock: 320 },
    { l: "D", color: MF.red, sku: "CJ-MIX-LG", name: lang === "es" ? "Caja mixta grande" : "Large mixed box", dim: "60×40×40", w: "18 kg", stock: 67, frag: true },
    { l: "E", color: "#5b8a72", sku: "BID-200L", name: lang === "es" ? "Bidón 200L" : "200L drum", dim: "Ø60×95", w: "210 kg", stock: 12 },
    { l: "F", color: "#3a6b8a", sku: "SAC-50KG", name: lang === "es" ? "Saco 50kg" : "50kg sack", dim: "80×50×15", w: "50 kg", stock: 240 },
  ];

  const selected = [
    { l: "A", color: MF.orange, name: lang === "es" ? "Caja chica reforzada" : "Small reinforced box", q: 80, w: "336 kg", v: "0.72 m³" },
    { l: "B", color: MF.yellow, name: lang === "es" ? "Pallet madera estándar" : "Wood pallet std", q: 12, w: "264 kg", v: "2.16 m³" },
    { l: "D", color: MF.red, name: lang === "es" ? "Caja mixta grande" : "Large mixed box", q: 28, w: "504 kg", v: "2.69 m³" },
    { l: "E", color: "#5b8a72", name: lang === "es" ? "Bidón 200L" : "200L drum", q: 6, w: "1260 kg", v: "1.62 m³" },
  ];

  const totals = { units: 126, vol: "7.19 m³", weight: "2364 kg" };

  return (
    <MF_FlowShell
      {...nav}
      accent={accent}
      lang={lang}
      currentStep={1}
      hint={lang === "es" ? "Tip · podés importar desde un Excel o pedido del ERP." : "Tip · you can import from Excel or an ERP order."}
      primaryCta={lang === "es" ? "Continuar a camión" : "Continue to truck"}
    >
      <div style={{ display: "grid", gridTemplateColumns: "1fr 380px", height: "100%" }}>
        {/* MAIN — catalog */}
        <div style={{ padding: "24px 28px", overflow: "auto" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: 16 }}>
            <div>
              <MonoLabel>{lang === "es" ? "PASO 1 DE 5" : "STEP 1 OF 5"}</MonoLabel>
              <Display size={32} weight={400} style={{ display: "block", marginTop: 2 }}>
                {lang === "es" ? "¿Qué vamos a cargar?" : "What are we loading?"}
              </Display>
              <UI size={13} color={MF.muted} style={{ marginTop: 4 }}>
                {lang === "es" ? "Elegí productos del catálogo o creá uno nuevo." : "Pick products from catalog or add a new one."}
              </UI>
            </div>
            <div style={{ display: "flex", gap: 8 }}>
              <MFButton kind="secondary" onClick={() => setDrawerOpen(true)}>{lang === "es" ? "Gestionar productos" : "Manage products"}</MFButton>
              <MFButton kind="secondary" onClick={() => setDrawerOpen(true)}>+ {lang === "es" ? "Nuevo producto" : "New product"}</MFButton>
            </div>
          </div>

          {/* search */}
          <div style={{ display: "flex", gap: 8, marginBottom: 14 }}>
            <div style={{ flex: 1, position: "relative" }}>
              <input placeholder={lang === "es" ? "Buscar por SKU, nombre…" : "Search by SKU, name…"}
                style={{ width: "100%", padding: "10px 12px 10px 36px", border: `1px solid ${MF.border}`, borderRadius: 6, fontFamily: FONTS.ui, fontSize: 13, color: MF.text, background: MF.white, outline: "none" }} />
              <div style={{ position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)", color: MF.muted, fontSize: 14 }}>⌕</div>
            </div>
            <MFButton kind="secondary" size="md">{lang === "es" ? "Filtrar" : "Filter"}</MFButton>
          </div>

          {/* catalog grid */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 10 }}>
            {catalog.map(p => {
              const inSelected = selected.find(s => s.l === p.l);
              return (
                <Surface key={p.sku} padding="0" elevated={!!inSelected} style={{ overflow: "hidden", border: `1.5px solid ${inSelected ? accent : MF.border}` }}>
                  <div style={{ padding: "12px 14px", display: "flex", flexDirection: "column", gap: 8 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                      <div style={{ width: 30, height: 30, borderRadius: 5, background: p.color + "30", border: `1.5px solid ${p.color}`, display: "flex", alignItems: "center", justifyContent: "center" }}>
                        <UI size={12} weight={700}>{p.l}</UI>
                      </div>
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <UI size={12} weight={700} style={{ display: "block", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{p.name}</UI>
                        <MonoLabel size={9}>{p.sku}</MonoLabel>
                      </div>
                      {p.frag && <span style={{ padding: "2px 5px", background: MF.warn + "25", color: MF.warn, borderRadius: 3, fontFamily: FONTS.mono, fontSize: 8, fontWeight: 700, letterSpacing: 0.4 }}>FRÁGIL</span>}
                    </div>
                    <div style={{ display: "flex", justifyContent: "space-between" }}>
                      <UI size={11} color={MF.muted}>{p.dim} · {p.w}</UI>
                      <MonoLabel size={9}>STOCK {p.stock}</MonoLabel>
                    </div>
                  </div>
                  <div style={{ borderTop: `1px solid ${MF.border}`, background: inSelected ? accent + "10" : MF.bgAlt, padding: "8px 10px", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8 }}>
                    {inSelected ? (
                      <>
                        <div style={{ display: "flex", alignItems: "center", gap: 4, border: `1px solid ${MF.border}`, borderRadius: 5, background: MF.white }}>
                          <button style={{ width: 24, height: 26, border: "none", background: "transparent", cursor: "pointer", color: MF.muted, fontSize: 14 }}>−</button>
                          <UI size={12} weight={700} style={{ minWidth: 28, textAlign: "center" }}>{inSelected.q}</UI>
                          <button style={{ width: 24, height: 26, border: "none", background: "transparent", cursor: "pointer", color: MF.muted, fontSize: 14 }}>+</button>
                        </div>
                        <UI size={11} weight={600} color={accent}>{lang === "es" ? "agregado" : "added"}</UI>
                      </>
                    ) : (
                      <button style={{ flex: 1, padding: "5px 8px", border: `1px dashed ${MF.border}`, borderRadius: 5, background: "transparent", cursor: "pointer", fontFamily: FONTS.ui, fontSize: 11, fontWeight: 600, color: MF.muted }}>
                        + {lang === "es" ? "Agregar" : "Add"}
                      </button>
                    )}
                  </div>
                </Surface>
              );
            })}
          </div>
        </div>

        {/* SIDEBAR — selected list + totals */}
        <aside style={{ background: MF.white, borderLeft: `1px solid ${MF.border}`, display: "flex", flexDirection: "column", overflow: "hidden" }}>
          <div style={{ padding: "20px 22px 12px", borderBottom: `1px solid ${MF.border}` }}>
            <MonoLabel>{lang === "es" ? "EN ESTA CARGA" : "IN THIS LOAD"}</MonoLabel>
            <Display size={22} weight={400} style={{ display: "block", marginTop: 2 }}>
              {selected.length} {lang === "es" ? "productos" : "products"}
            </Display>
            <UI size={11} color={MF.muted} style={{ display: "block", marginTop: 2 }}>{totals.units} {lang === "es" ? "unidades en total" : "total units"}</UI>
          </div>

          <div style={{ flex: 1, overflow: "auto", padding: "10px 14px" }}>
            {selected.map(s => (
              <div key={s.l} style={{ padding: "10px 8px", borderBottom: `1px solid ${MF.borderSoft}`, display: "flex", alignItems: "center", gap: 10 }}>
                <div style={{ width: 22, height: 22, borderRadius: 4, background: s.color + "30", border: `1.5px solid ${s.color}`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                  <UI size={10} weight={700}>{s.l}</UI>
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <UI size={12} weight={600} style={{ display: "block", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{s.name}</UI>
                  <MonoLabel size={9}>{s.q} unid · {s.w} · {s.v}</MonoLabel>
                </div>
                <button style={{ background: "transparent", border: "none", color: MF.muted, fontSize: 16, cursor: "pointer", padding: 2 }}>×</button>
              </div>
            ))}
          </div>

          <div style={{ padding: "16px 22px 18px", borderTop: `1px solid ${MF.border}`, background: MF.bg }}>
            <MonoLabel size={9}>{lang === "es" ? "TOTALES" : "TOTALS"}</MonoLabel>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 8, marginTop: 6 }}>
              <div>
                <Display size={20}>{totals.units}</Display>
                <MonoLabel size={9} style={{ display: "block" }}>UNID.</MonoLabel>
              </div>
              <div>
                <Display size={20}>{totals.vol}</Display>
                <MonoLabel size={9} style={{ display: "block" }}>VOL.</MonoLabel>
              </div>
              <div>
                <Display size={20}>{totals.weight}</Display>
                <MonoLabel size={9} style={{ display: "block" }}>{lang === "es" ? "PESO" : "WEIGHT"}</MonoLabel>
              </div>
            </div>
          </div>
        </aside>
      </div>
      <MF_ProductsDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} accent={accent} lang={lang} />
    </MF_FlowShell>
  );
}

Object.assign(window, { MF_FlowStep1 });
