// Mid-fi · ABM Productos — list + drawer for create/edit
// Drawer covers right side of the screen

function MF_ProductsList({ accent = MF.orange, lang = "es" }) {
  const t = makeT(lang);
  const products = [
    { l: "A", color: MF.orange, sku: "CJ-PEQ-01", name: lang === "es" ? "Caja chica reforzada" : "Small reinforced box", dim: "30×20×15", w: "4.2 kg", stack: 8, frag: false, count: 124 },
    { l: "B", color: MF.yellow, sku: "PL-MAD-STD", name: lang === "es" ? "Pallet madera estándar" : "Wood pallet std", dim: "120×100×15", w: "22 kg", stack: 3, frag: false, count: 48 },
    { l: "C", color: "#7a716a", sku: "TUB-PVC-3M", name: lang === "es" ? "Tubo PVC 3m" : "PVC tube 3m", dim: "300×11×11", w: "5.8 kg", stack: 12, frag: false, count: 320 },
    { l: "D", color: MF.red, sku: "CJ-MIX-LG", name: lang === "es" ? "Caja mixta grande" : "Large mixed box", dim: "60×40×40", w: "18 kg", stack: 4, frag: true, count: 67 },
    { l: "E", color: "#5b8a72", sku: "BID-200L", name: lang === "es" ? "Bidón 200L" : "200L drum", dim: "Ø60×95", w: "210 kg", stack: 1, frag: false, count: 12 },
    { l: "F", color: "#3a6b8a", sku: "SAC-50KG", name: lang === "es" ? "Saco 50kg" : "50kg sack", dim: "80×50×15", w: "50 kg", stack: 6, frag: false, count: 240 },
  ];

  return (
    <div style={{ height: "100%", background: MF.bg, fontFamily: FONTS.ui, color: MF.text, display: "flex", flexDirection: "column", overflow: "hidden" }}>
      {/* Header */}
      <div style={{ background: MF.ink, color: "#fff", padding: "16px 28px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
          <SafiraLogoMF size={22} color="#fff" accent={accent} />
          <div style={{ display: "flex", gap: 4, alignItems: "center", color: "#ffffff80" }}>
            <UI size={11} weight={500}>Carga</UI>
            <UI size={11}>›</UI>
            <UI size={11} weight={600} color="#fff">{lang === "es" ? "Catálogo" : "Catalog"}</UI>
            <UI size={11}>›</UI>
            <UI size={11} weight={600} color="#fff">{lang === "es" ? "Productos" : "Products"}</UI>
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <MonoLabel size={9} color="#ffffff80">v 0.4 · {lang === "es" ? "MID-FI" : "MID-FI"}</MonoLabel>
          <div style={{ width: 32, height: 32, borderRadius: 16, background: "#ffffff20", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <UI size={12} weight={600} color="#fff">JM</UI>
          </div>
        </div>
      </div>

      {/* page header */}
      <div style={{ padding: "22px 28px 16px", display: "flex", justifyContent: "space-between", alignItems: "flex-end", borderBottom: `1px solid ${MF.border}`, background: MF.white }}>
        <div>
          <MonoLabel>{lang === "es" ? "CATÁLOGO" : "CATALOG"}</MonoLabel>
          <Display size={32} weight={400} style={{ display: "block", marginTop: 2 }}>{lang === "es" ? "Productos" : "Products"}</Display>
          <UI size={12} color={MF.muted} style={{ marginTop: 4 }}>
            {lang === "es" ? "6 tipos definidos · usados en 12 cargas este mes" : "6 types defined · used in 12 loads this month"}
          </UI>
        </div>
        <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
          <div style={{ position: "relative" }}>
            <div style={{ padding: "8px 12px 8px 32px", background: MF.bgAlt, border: `1px solid ${MF.border}`, borderRadius: 6, fontFamily: FONTS.ui, fontSize: 12, color: MF.muted, width: 240 }}>
              {lang === "es" ? "Buscar por SKU o nombre…" : "Search by SKU or name…"}
            </div>
            <div style={{ position: "absolute", left: 11, top: "50%", transform: "translateY(-50%)", color: MF.muted, fontSize: 12 }}>⌕</div>
          </div>
          <MFButton kind="secondary">{lang === "es" ? "Importar CSV" : "Import CSV"}</MFButton>
          <MFButton kind="primary">+ {lang === "es" ? "Nuevo producto" : "New product"}</MFButton>
        </div>
      </div>

      {/* table */}
      <div style={{ flex: 1, padding: "16px 28px 28px", overflow: "auto" }}>
        <Surface padding="0" style={{ overflow: "hidden" }}>
          <div style={{ display: "grid", gridTemplateColumns: "44px 120px 1fr 140px 90px 90px 100px 60px", padding: "10px 16px", borderBottom: `1px solid ${MF.border}`, background: MF.bgAlt }}>
            <MonoLabel size={9}></MonoLabel>
            <MonoLabel size={9}>SKU</MonoLabel>
            <MonoLabel size={9}>{lang === "es" ? "NOMBRE" : "NAME"}</MonoLabel>
            <MonoLabel size={9}>{lang === "es" ? "DIMENSIONES (cm)" : "DIMENSIONS (cm)"}</MonoLabel>
            <MonoLabel size={9}>{lang === "es" ? "PESO" : "WEIGHT"}</MonoLabel>
            <MonoLabel size={9}>{lang === "es" ? "APILABLE" : "STACK"}</MonoLabel>
            <MonoLabel size={9}>{lang === "es" ? "EN STOCK" : "IN STOCK"}</MonoLabel>
            <MonoLabel size={9}></MonoLabel>
          </div>
          {products.map((p, i) => (
            <div key={p.sku} style={{ display: "grid", gridTemplateColumns: "44px 120px 1fr 140px 90px 90px 100px 60px", padding: "12px 16px", alignItems: "center", borderBottom: i < products.length - 1 ? `1px solid ${MF.border}` : "none", background: MF.white, cursor: "pointer" }}>
              <div style={{ width: 26, height: 26, borderRadius: 4, background: p.color + "30", border: `1.5px solid ${p.color}`, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <UI size={11} weight={700}>{p.l}</UI>
              </div>
              <MonoLabel size={10} color={MF.ink}>{p.sku}</MonoLabel>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <UI size={13} weight={600}>{p.name}</UI>
                {p.frag && <span style={{ padding: "2px 6px", background: MF.warn + "25", color: MF.warn, borderRadius: 3, fontFamily: FONTS.mono, fontSize: 8, fontWeight: 700, letterSpacing: 0.4 }}>FRÁGIL</span>}
              </div>
              <UI size={12} color={MF.muted}>{p.dim}</UI>
              <UI size={12} weight={600}>{p.w}</UI>
              <UI size={12}>×{p.stack}</UI>
              <UI size={12} weight={600}>{p.count}</UI>
              <UI size={14} color={MF.muted} style={{ textAlign: "right" }}>›</UI>
            </div>
          ))}
        </Surface>

        <div style={{ display: "flex", justifyContent: "space-between", marginTop: 12 }}>
          <UI size={11} color={MF.muted}>{lang === "es" ? "Mostrando 6 de 6" : "Showing 6 of 6"}</UI>
          <UI size={11} color={MF.muted}>{lang === "es" ? "Última edición · hace 2 horas" : "Last edit · 2h ago"}</UI>
        </div>
      </div>
    </div>
  );
}


function MF_ProductDrawer({ accent = MF.orange, lang = "es" }) {
  const t = makeT(lang);
  const [stack, setStack] = React.useState(true);
  const [frag, setFrag] = React.useState(false);
  const [orient, setOrient] = React.useState("any");

  const Field = ({ label, children, hint, w }) => (
    <div style={{ width: w || "100%", display: "flex", flexDirection: "column", gap: 6 }}>
      <MonoLabel size={9}>{label}</MonoLabel>
      {children}
      {hint && <UI size={11} color={MF.muted}>{hint}</UI>}
    </div>
  );
  const Input = ({ value, suffix }) => (
    <div style={{ display: "flex", alignItems: "stretch", border: `1px solid ${MF.border}`, borderRadius: 6, background: MF.white, overflow: "hidden" }}>
      <input defaultValue={value} style={{ flex: 1, padding: "9px 10px", border: "none", outline: "none", fontFamily: FONTS.ui, fontSize: 13, color: MF.text, background: "transparent" }} />
      {suffix && <div style={{ padding: "9px 12px", background: MF.bgAlt, borderLeft: `1px solid ${MF.border}`, fontFamily: FONTS.mono, fontSize: 10, color: MF.muted, display: "flex", alignItems: "center" }}>{suffix}</div>}
    </div>
  );

  return (
    <div style={{ height: "100%", background: "#161412aa", fontFamily: FONTS.ui, color: MF.text, display: "flex", justifyContent: "flex-end", overflow: "hidden", position: "relative" }}>
      {/* Hint of list behind */}
      <div style={{ position: "absolute", inset: 0, padding: 28, opacity: 0.35 }}>
        <Display size={32} weight={400} color="#fff">{lang === "es" ? "Productos" : "Products"}</Display>
      </div>

      <div style={{ width: 560, height: "100%", background: MF.white, borderLeft: `1px solid ${MF.border}`, display: "flex", flexDirection: "column", boxShadow: "-30px 0 60px rgba(0,0,0,0.3)", position: "relative" }}>
        {/* drawer header */}
        <div style={{ padding: "20px 26px", borderBottom: `1px solid ${MF.border}`, display: "flex", justifyContent: "space-between", alignItems: "flex-start", background: MF.bgAlt }}>
          <div>
            <MonoLabel>{lang === "es" ? "EDITANDO PRODUCTO" : "EDITING PRODUCT"}</MonoLabel>
            <Display size={24} weight={400} style={{ display: "block", marginTop: 2 }}>{lang === "es" ? "Caja mixta grande" : "Large mixed box"}</Display>
            <UI size={11} color={MF.muted} style={{ display: "block", marginTop: 2 }}>SKU · CJ-MIX-LG</UI>
          </div>
          <button style={{ background: "transparent", border: "none", fontSize: 20, color: MF.muted, cursor: "pointer" }}>×</button>
        </div>

        {/* body */}
        <div style={{ flex: 1, overflow: "auto", padding: "20px 26px 24px", display: "flex", flexDirection: "column", gap: 22 }}>
          {/* identity */}
          <section style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            <UI size={12} weight={700} style={{ textTransform: "uppercase", letterSpacing: 0.4, color: MF.ink }}>{lang === "es" ? "Identidad" : "Identity"}</UI>
            <Field label="SKU"><Input value="CJ-MIX-LG" /></Field>
            <Field label={lang === "es" ? "NOMBRE" : "NAME"}><Input value={lang === "es" ? "Caja mixta grande" : "Large mixed box"} /></Field>
            <Field label={lang === "es" ? "COLOR DE ETIQUETA" : "TAG COLOR"}>
              <div style={{ display: "flex", gap: 6 }}>
                {[MF.orange, MF.yellow, "#7a716a", MF.red, "#5b8a72", "#3a6b8a", MF.ink].map(c => (
                  <div key={c} style={{ width: 28, height: 28, borderRadius: 4, background: c, cursor: "pointer", border: c === MF.red ? `2px solid ${MF.ink}` : "1px solid transparent" }} />
                ))}
              </div>
            </Field>
          </section>

          <div style={{ height: 1, background: MF.border }} />

          {/* dimensions */}
          <section style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            <UI size={12} weight={700} style={{ textTransform: "uppercase", letterSpacing: 0.4, color: MF.ink }}>{lang === "es" ? "Dimensiones y peso" : "Dimensions & weight"}</UI>
            <div style={{ display: "flex", gap: 10 }}>
              <Field label={lang === "es" ? "LARGO" : "LENGTH"}><Input value="60" suffix="cm" /></Field>
              <Field label={lang === "es" ? "ANCHO" : "WIDTH"}><Input value="40" suffix="cm" /></Field>
              <Field label={lang === "es" ? "ALTO" : "HEIGHT"}><Input value="40" suffix="cm" /></Field>
            </div>
            <div style={{ display: "flex", gap: 10 }}>
              <Field label={lang === "es" ? "PESO UNITARIO" : "UNIT WEIGHT"}><Input value="18" suffix="kg" /></Field>
              <Field label={lang === "es" ? "VOLUMEN (auto)" : "VOLUME (auto)"}><Input value="0.096" suffix="m³" /></Field>
            </div>
          </section>

          <div style={{ height: 1, background: MF.border }} />

          {/* manipulation */}
          <section style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            <UI size={12} weight={700} style={{ textTransform: "uppercase", letterSpacing: 0.4, color: MF.ink }}>{lang === "es" ? "Manejo en carga" : "Loading constraints"}</UI>

            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              <Field label={lang === "es" ? "ORIENTACIÓN PERMITIDA" : "ALLOWED ORIENTATION"}>
                <div style={{ display: "flex", gap: 6 }}>
                  {[
                    { id: "any", l: lang === "es" ? "Cualquier lado" : "Any side" },
                    { id: "up", l: lang === "es" ? "Solo arriba ↑" : "Up only ↑" },
                    { id: "fixed", l: lang === "es" ? "Lado fijo" : "Fixed side" },
                  ].map(o => (
                    <button key={o.id} onClick={() => setOrient(o.id)} style={{
                      flex: 1, padding: "8px 10px", borderRadius: 6, border: `1px solid ${orient === o.id ? accent : MF.border}`,
                      background: orient === o.id ? accent + "18" : MF.white, color: orient === o.id ? accent : MF.text,
                      fontFamily: FONTS.ui, fontSize: 11, fontWeight: 600, cursor: "pointer"
                    }}>{o.l}</button>
                  ))}
                </div>
              </Field>
            </div>

            <div style={{ display: "flex", gap: 10 }}>
              <Field label={lang === "es" ? "APILABLE HASTA" : "STACK UP TO"}><Input value="4" suffix={lang === "es" ? "unidades" : "units"} /></Field>
              <Field label={lang === "es" ? "PESO MÁX. ENCIMA" : "MAX WEIGHT ON TOP"}><Input value="80" suffix="kg" /></Field>
            </div>

            {/* toggles */}
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              <ToggleRow label={lang === "es" ? "Apilable con otros productos" : "Stackable with other products"} value={stack} onChange={setStack} accent={accent} />
              <ToggleRow label={lang === "es" ? "Frágil — manipular con cuidado" : "Fragile — handle with care"} value={frag} onChange={setFrag} accent={accent} hint={lang === "es" ? "No se apilará nada encima en el plan." : "Nothing will be stacked on top in the plan."} />
            </div>
          </section>

          <div style={{ height: 1, background: MF.border }} />

          {/* preview */}
          <section style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            <UI size={12} weight={700} style={{ textTransform: "uppercase", letterSpacing: 0.4, color: MF.ink }}>{lang === "es" ? "Previsualización" : "Preview"}</UI>
            <Surface padding="14px" style={{ display: "flex", alignItems: "center", gap: 16, background: MF.bg }}>
              <div style={{ width: 100, height: 80, background: MF.red + "20", border: `1.5px solid ${MF.red}`, borderRadius: 4, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                <UI size={20} weight={700}>D</UI>
              </div>
              <div style={{ flex: 1, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
                <div><MonoLabel size={9}>VOL.</MonoLabel><Display size={18}>0.096 m³</Display></div>
                <div><MonoLabel size={9}>{lang === "es" ? "PESO" : "WEIGHT"}</MonoLabel><Display size={18}>18 kg</Display></div>
                <div><MonoLabel size={9}>{lang === "es" ? "DENSIDAD" : "DENSITY"}</MonoLabel><Display size={18}>187 kg/m³</Display></div>
                <div><MonoLabel size={9}>{lang === "es" ? "APILA" : "STACK"}</MonoLabel><Display size={18}>×4</Display></div>
              </div>
            </Surface>
          </section>
        </div>

        {/* drawer footer */}
        <div style={{ padding: "14px 26px", borderTop: `1px solid ${MF.border}`, background: MF.bgAlt, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <button style={{ background: "transparent", border: "none", color: MF.red, fontFamily: FONTS.ui, fontSize: 12, fontWeight: 600, cursor: "pointer", textDecoration: "underline" }}>
            {lang === "es" ? "Eliminar producto" : "Delete product"}
          </button>
          <div style={{ display: "flex", gap: 8 }}>
            <MFButton kind="ghost">{lang === "es" ? "Cancelar" : "Cancel"}</MFButton>
            <MFButton kind="primary">{lang === "es" ? "Guardar cambios" : "Save changes"}</MFButton>
          </div>
        </div>
      </div>
    </div>
  );
}

// Tiny toggle row
function ToggleRow({ label, value, onChange, accent, hint }) {
  return (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "10px 12px", border: `1px solid ${MF.border}`, borderRadius: 6, background: MF.white }}>
      <div style={{ flex: 1 }}>
        <UI size={12} weight={600}>{label}</UI>
        {hint && <UI size={11} color={MF.muted} style={{ display: "block", marginTop: 2 }}>{hint}</UI>}
      </div>
      <button onClick={() => onChange(!value)} style={{ width: 36, height: 20, borderRadius: 10, background: value ? accent : MF.border, border: "none", cursor: "pointer", position: "relative", padding: 0 }}>
        <div style={{ position: "absolute", top: 2, left: value ? 18 : 2, width: 16, height: 16, borderRadius: 8, background: "#fff", transition: "left 120ms" }} />
      </button>
    </div>
  );
}

Object.assign(window, { MF_ProductsList, MF_ProductDrawer });
