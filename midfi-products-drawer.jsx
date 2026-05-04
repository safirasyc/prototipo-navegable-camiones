// Mid-fi · ABM Productos · Drawer lateral
// Listado + búsqueda + edición inline + import CSV

function MF_ProductsDrawer({ open, onClose, accent = MF.orange, lang = "es" }) {
  const t = makeT(lang);
  const [view, setView] = React.useState("list"); // list | edit | create | import
  const [editing, setEditing] = React.useState(null);
  const [query, setQuery] = React.useState("");
  const [toast, setToast] = React.useState(null);

  // Catálogo simulado (50-300 productos típico, mostramos ~24)
  const allProducts = React.useMemo(() => ([
    { id: 1, sku: "CJ-PEQ-01", name: lang==="es"?"Caja chica reforzada":"Small reinforced box", cat: lang==="es"?"Cajas":"Boxes", l: 30, w: 20, h: 15, kg: 4.2, stack: true, stackMax: 8, fragile: false, rot: "any", color: MF.orange, notes: "" },
    { id: 2, sku: "PL-MAD-STD", name: lang==="es"?"Pallet madera estándar":"Wood pallet std", cat: lang==="es"?"Pallets":"Pallets", l: 120, w: 100, h: 15, kg: 22, stack: true, stackMax: 4, fragile: false, rot: "flat", color: MF.yellow, notes: "" },
    { id: 3, sku: "TUB-PVC-3M", name: lang==="es"?"Tubo PVC 3m":"PVC tube 3m", cat: lang==="es"?"Tubos":"Tubes", l: 300, w: 11, h: 11, kg: 5.8, stack: true, stackMax: 20, fragile: false, rot: "any", color: "#7a716a", notes: "" },
    { id: 4, sku: "CJ-MIX-LG", name: lang==="es"?"Caja mixta grande":"Large mixed box", cat: lang==="es"?"Cajas":"Boxes", l: 60, w: 40, h: 40, kg: 18, stack: true, stackMax: 3, fragile: true, rot: "upright", color: MF.red, notes: lang==="es"?"Manipular con cuidado":"Handle with care" },
    { id: 5, sku: "BID-200L", name: lang==="es"?"Bidón 200L":"200L drum", cat: lang==="es"?"Líquidos":"Liquids", l: 60, w: 60, h: 95, kg: 210, stack: false, stackMax: 1, fragile: false, rot: "upright", color: "#5b8a72", notes: "" },
    { id: 6, sku: "SAC-50KG", name: lang==="es"?"Saco 50kg":"50kg sack", cat: lang==="es"?"Sacos":"Sacks", l: 80, w: 50, h: 15, kg: 50, stack: true, stackMax: 12, fragile: false, rot: "flat", color: "#3a6b8a", notes: "" },
    { id: 7, sku: "CJ-MED-02", name: lang==="es"?"Caja media":"Medium box", cat: lang==="es"?"Cajas":"Boxes", l: 45, w: 30, h: 25, kg: 9.5, stack: true, stackMax: 6, fragile: false, rot: "any", color: MF.orange, notes: "" },
    { id: 8, sku: "PL-PLA-EUR", name: lang==="es"?"Pallet plástico EUR":"Plastic EUR pallet", cat: lang==="es"?"Pallets":"Pallets", l: 120, w: 80, h: 15, kg: 15, stack: true, stackMax: 5, fragile: false, rot: "flat", color: MF.yellow, notes: "" },
    { id: 9, sku: "BOL-CEM-25", name: lang==="es"?"Bolsa cemento 25kg":"Cement bag 25kg", cat: lang==="es"?"Sacos":"Sacks", l: 70, w: 40, h: 12, kg: 25, stack: true, stackMax: 15, fragile: false, rot: "flat", color: "#7a716a", notes: "" },
    { id: 10, sku: "CJ-FRA-SM", name: lang==="es"?"Caja frágil chica":"Small fragile box", cat: lang==="es"?"Frágil":"Fragile", l: 35, w: 25, h: 20, kg: 3.0, stack: false, stackMax: 1, fragile: true, rot: "upright", color: MF.red, notes: lang==="es"?"No apilar":"Do not stack" },
    { id: 11, sku: "CIL-GAS-15", name: lang==="es"?"Cilindro gas 15kg":"Gas cylinder 15kg", cat: lang==="es"?"Líquidos":"Liquids", l: 30, w: 30, h: 60, kg: 27, stack: false, stackMax: 1, fragile: false, rot: "upright", color: "#5b8a72", notes: "" },
    { id: 12, sku: "ROL-ALA-50", name: lang==="es"?"Rollo alambre 50m":"Wire roll 50m", cat: lang==="es"?"Rollos":"Rolls", l: 50, w: 50, h: 25, kg: 32, stack: true, stackMax: 4, fragile: false, rot: "flat", color: "#7a716a", notes: "" },
  ]), [lang]);

  const filtered = allProducts.filter(p =>
    !query || p.name.toLowerCase().includes(query.toLowerCase()) || p.sku.toLowerCase().includes(query.toLowerCase()) || p.cat.toLowerCase().includes(query.toLowerCase())
  );

  const startEdit = (p) => { setEditing(p); setView("edit"); };
  const startCreate = () => { setEditing(null); setView("create"); };
  const startImport = () => setView("import");
  const backToList = () => { setEditing(null); setView("list"); };
  const onCreated = (name) => {
    setToast(lang === "es" ? `Producto “${name}” creado` : `Product “${name}” created`);
    setView("list");
    setTimeout(() => setToast(null), 3200);
  };

  if (!open) return null;

  return (
    <div style={{ position: "absolute", inset: 0, zIndex: 80, display: "flex", justifyContent: "flex-end", pointerEvents: "auto" }}>
      {/* scrim */}
      <div onClick={onClose} style={{ position: "absolute", inset: 0, background: "rgba(20,15,10,0.45)" }} />
      {/* drawer */}
      <div style={{
        position: "relative", width: 720, maxWidth: "92%", height: "100%",
        background: MF.bg, boxShadow: "-20px 0 60px rgba(20,15,10,0.25)",
        display: "flex", flexDirection: "column", overflow: "hidden",
        animation: "mfDrawerIn .25s ease-out",
      }}>
        <style>{`@keyframes mfDrawerIn{from{transform:translateX(40px);opacity:0}to{transform:translateX(0);opacity:1}}`}</style>

        {/* header */}
        <div style={{ padding: "18px 24px 14px", borderBottom: `1px solid ${MF.border}`, background: MF.white, display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 16 }}>
          <div>
            <MonoLabel size={10}>{view === "list" ? (lang==="es"?"CATÁLOGO DE PRODUCTOS":"PRODUCTS CATALOG") : view === "edit" ? (lang==="es"?"EDITAR PRODUCTO":"EDIT PRODUCT") : view === "create" ? (lang==="es"?"NUEVO PRODUCTO":"NEW PRODUCT") : (lang==="es"?"IMPORTAR DESDE EXCEL":"IMPORT FROM EXCEL")}</MonoLabel>
            <Display size={26} weight={400} style={{ display: "block", marginTop: 2 }}>
              {view === "list" ? (lang==="es"?"Productos":"Products") : view === "edit" ? (editing?.name || (lang==="es"?"Producto":"Product")) : view === "create" ? (lang==="es"?"Crear producto":"Create product") : (lang==="es"?"Importar":"Import")}
            </Display>
            {view === "list" && <UI size={12} color={MF.muted} style={{ display: "block", marginTop: 4 }}>{filtered.length} {lang==="es"?"de":"of"} {allProducts.length} {lang==="es"?"productos":"products"}</UI>}
          </div>
          <button onClick={onClose} style={{ background: "transparent", border: "none", fontSize: 22, color: MF.muted, cursor: "pointer", padding: 4, marginTop: -4 }}>×</button>
        </div>

        {/* body */}
        <div style={{ flex: 1, overflow: "auto" }}>
          {view === "list" && (
            <ProductsList products={filtered} query={query} setQuery={setQuery} onEdit={startEdit} onCreate={startCreate} onImport={startImport} accent={accent} lang={lang} />
          )}
          {view === "edit" && editing && (
            <ProductForm product={editing} onBack={backToList} accent={accent} lang={lang} mode="edit" />
          )}
          {view === "create" && (
            <ProductForm product={null} onBack={backToList} onCreated={onCreated} accent={accent} lang={lang} mode="create" />
          )}
          {view === "import" && (
            <ImportCSV onBack={backToList} accent={accent} lang={lang} />
          )}
        </div>

        {toast && (
          <div style={{ position: "absolute", bottom: 22, left: "50%", transform: "translateX(-50%)", background: MF.ink, color: "#fff", padding: "10px 18px", borderRadius: 8, fontFamily: FONTS.ui, fontSize: 13, fontWeight: 500, boxShadow: "0 8px 24px rgba(0,0,0,0.3)", display: "flex", alignItems: "center", gap: 10, animation: "mfToastIn .25s ease-out" }}>
            <span style={{ width: 18, height: 18, borderRadius: 9, background: MF.success, display: "inline-flex", alignItems: "center", justifyContent: "center", color: "#fff", fontSize: 11, fontWeight: 700 }}>✓</span>
            {toast}
          </div>
        )}
        <style>{`@keyframes mfToastIn{from{transform:translate(-50%,12px);opacity:0}to{transform:translate(-50%,0);opacity:1}}`}</style>
      </div>
    </div>
  );
}

function ProductsList({ products, query, setQuery, onEdit, onCreate, onImport, accent, lang }) {
  return (
    <>
      {/* toolbar */}
      <div style={{ padding: "14px 24px", display: "flex", gap: 10, alignItems: "center", borderBottom: `1px solid ${MF.borderSoft}`, background: MF.white }}>
        <div style={{ flex: 1, position: "relative" }}>
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={lang==="es"?"Buscar por SKU, nombre, categoría…":"Search by SKU, name, category…"}
            style={{ width: "100%", padding: "9px 12px 9px 34px", border: `1px solid ${MF.border}`, borderRadius: 6, fontFamily: FONTS.ui, fontSize: 13, background: MF.bg, outline: "none" }}
          />
          <div style={{ position: "absolute", left: 11, top: "50%", transform: "translateY(-50%)", color: MF.muted, fontSize: 14 }}>⌕</div>
        </div>
        <MFButton kind="secondary" size="md" onClick={onImport}>↑ {lang==="es"?"Importar Excel":"Import Excel"}</MFButton>
        <MFButton kind="primary" size="md" onClick={onCreate}>+ {lang==="es"?"Nuevo":"New"}</MFButton>
      </div>

      {/* list */}
      <div>
        {products.map((p, i) => (
          <div key={p.id}
               onClick={() => onEdit(p)}
               style={{
                 display: "grid",
                 gridTemplateColumns: "auto 1fr auto auto auto",
                 gap: 14, alignItems: "center",
                 padding: "12px 24px",
                 borderBottom: `1px solid ${MF.borderSoft}`,
                 background: MF.white,
                 cursor: "pointer",
               }}
               onMouseEnter={(e) => e.currentTarget.style.background = MF.bgAlt}
               onMouseLeave={(e) => e.currentTarget.style.background = MF.white}
          >
            <div style={{ width: 36, height: 36, borderRadius: 6, background: p.color + "30", border: `1.5px solid ${p.color}`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
              <UI size={11} weight={700} color={MF.ink}>{p.sku.slice(0, 2)}</UI>
            </div>
            <div style={{ minWidth: 0 }}>
              <UI size={13} weight={600} style={{ display: "block", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{p.name}</UI>
              <div style={{ display: "flex", gap: 8, marginTop: 2, alignItems: "center" }}>
                <MonoLabel size={9}>{p.sku}</MonoLabel>
                <span style={{ color: MF.border }}>·</span>
                <UI size={11} color={MF.muted}>{p.cat}</UI>
              </div>
            </div>
            <MonoLabel size={10}>{p.l}×{p.w}×{p.h}</MonoLabel>
            <MonoLabel size={10}>{p.kg} kg</MonoLabel>
            <div style={{ display: "flex", gap: 4 }}>
              {p.fragile && <Pill color={MF.warn}>{lang==="es"?"FRÁGIL":"FRAGILE"}</Pill>}
              {!p.stack && <Pill color={MF.muted}>{lang==="es"?"NO APILAR":"NO STACK"}</Pill>}
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

function ProductForm({ product, onBack, onCreated, accent, lang, mode = "edit" }) {
  const blank = {
    id: Date.now(), sku: "", name: "", cat: "",
    l: 0, w: 0, h: 0, kg: 0,
    stack: true, stackMax: 5, fragile: false, rot: "any",
    color: MF.orange, notes: "",
  };
  const [data, setData] = React.useState(product || blank);
  const update = (k, v) => setData(d => ({ ...d, [k]: v }));
  const isCreate = mode === "create";
  const requiredOk = data.name.trim() && data.sku.trim() && data.l > 0 && data.w > 0 && data.h > 0 && data.kg > 0;

  const FieldLabel = ({ children }) => (
    <span style={{ fontFamily: FONTS.mono, fontSize: 9, color: MF.muted, letterSpacing: 0.6, textTransform: "uppercase", fontWeight: 600, display: "block", marginBottom: 5 }}>{children}</span>
  );
  const fieldInputStyle = { width: "100%", padding: "8px 11px", border: `1px solid ${MF.border}`, borderRadius: 6, fontFamily: FONTS.ui, fontSize: 13, color: MF.text, background: MF.white, outline: "none", boxSizing: "border-box" };

  return (
    <div style={{ padding: "20px 24px 24px" }}>
      {/* back */}
      <button onClick={onBack} style={{ background: "transparent", border: "none", padding: 0, marginBottom: 14, cursor: "pointer", display: "flex", alignItems: "center", gap: 6, color: MF.muted, fontFamily: FONTS.ui, fontSize: 12, fontWeight: 600 }}>
        ← {lang==="es"?"Volver al listado":"Back to list"}
      </button>

      {isCreate && (
        <div style={{ marginBottom: 16, padding: "12px 14px", background: accent + "10", border: `1px solid ${accent}40`, borderRadius: 8, display: "flex", gap: 12, alignItems: "flex-start" }}>
          <div style={{ width: 22, height: 22, borderRadius: 11, background: accent, color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: FONTS.ui, fontSize: 12, fontWeight: 700, flexShrink: 0 }}>+</div>
          <div>
            <UI size={12} weight={700} style={{ display: "block", marginBottom: 2 }}>
              {lang==="es"?"Nuevo producto":"New product"}
            </UI>
            <UI size={11} color={MF.muted}>
              {lang==="es"?"Cargá los datos básicos. Después podés agregarlo a la carga actual desde el catálogo.":"Fill in the basics. Then add it to the current load from the catalog."}
            </UI>
          </div>
        </div>
      )}

      {/* identidad */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, marginBottom: 18 }}>
        <div>
          <FieldLabel>{lang==="es"?"NOMBRE *":"NAME *"}</FieldLabel>
          <input value={data.name} onChange={(e) => update("name", e.target.value)} placeholder={isCreate ? (lang==="es"?"ej. Caja chica reforzada":"e.g. Small reinforced box") : ""} style={fieldInputStyle} />
        </div>
        <div>
          <FieldLabel>SKU *</FieldLabel>
          <input value={data.sku} onChange={(e) => update("sku", e.target.value)} placeholder={isCreate ? "CJ-PEQ-01" : ""} style={{ ...fieldInputStyle, fontFamily: FONTS.mono }} />
        </div>
        <div>
          <FieldLabel>{lang==="es"?"CATEGORÍA":"CATEGORY"}</FieldLabel>
          <input value={data.cat} onChange={(e) => update("cat", e.target.value)} style={fieldInputStyle} />
        </div>
        <div>
          <FieldLabel>{lang==="es"?"COLOR DE IDENTIFICACIÓN (3D)":"ID COLOR (3D)"}</FieldLabel>
          <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
            {[MF.orange, MF.yellow, MF.red, "#5b8a72", "#3a6b8a", "#7a716a", "#a06ec1", "#d4a437"].map(c => (
              <button key={c} onClick={() => update("color", c)} style={{
                width: 28, height: 28, borderRadius: 6, background: c,
                border: data.color === c ? `2px solid ${MF.ink}` : `1px solid ${MF.border}`,
                cursor: "pointer",
              }} />
            ))}
          </div>
        </div>
      </div>

      {/* dimensiones */}
      <div style={{ marginBottom: 18 }}>
        <MonoLabel size={10} style={{ display: "block", marginBottom: 8 }}>{lang==="es"?"DIMENSIONES Y PESO":"DIMENSIONS & WEIGHT"}</MonoLabel>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr 1fr", gap: 10 }}>
          <div>
            <FieldLabel>{lang==="es"?"LARGO (cm)":"LENGTH (cm)"}</FieldLabel>
            <input type="number" value={data.l} onChange={(e) => update("l", +e.target.value)} style={{ ...fieldInputStyle, fontFamily: FONTS.mono }} />
          </div>
          <div>
            <FieldLabel>{lang==="es"?"ANCHO (cm)":"WIDTH (cm)"}</FieldLabel>
            <input type="number" value={data.w} onChange={(e) => update("w", +e.target.value)} style={{ ...fieldInputStyle, fontFamily: FONTS.mono }} />
          </div>
          <div>
            <FieldLabel>{lang==="es"?"ALTO (cm)":"HEIGHT (cm)"}</FieldLabel>
            <input type="number" value={data.h} onChange={(e) => update("h", +e.target.value)} style={{ ...fieldInputStyle, fontFamily: FONTS.mono }} />
          </div>
          <div>
            <FieldLabel>{lang==="es"?"PESO (kg)":"WEIGHT (kg)"}</FieldLabel>
            <input type="number" value={data.kg} step="0.1" onChange={(e) => update("kg", +e.target.value)} style={{ ...fieldInputStyle, fontFamily: FONTS.mono }} />
          </div>
        </div>
        <UI size={11} color={MF.muted} style={{ display: "block", marginTop: 8 }}>
          {lang==="es"?"Volumen calculado":"Calculated volume"}: <MonoLabel size={11} color={MF.text}>{((data.l * data.w * data.h) / 1e6).toFixed(3)} m³</MonoLabel>
        </UI>
      </div>

      {/* restricciones */}
      <div style={{ marginBottom: 18 }}>
        <MonoLabel size={10} style={{ display: "block", marginBottom: 8 }}>{lang==="es"?"RESTRICCIONES DE MANIPULACIÓN":"HANDLING CONSTRAINTS"}</MonoLabel>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
          <ToggleField label={lang==="es"?"Apilable":"Stackable"} value={data.stack} onChange={(v) => update("stack", v)} accent={accent} />
          <ToggleField label={lang==="es"?"Frágil":"Fragile"} value={data.fragile} onChange={(v) => update("fragile", v)} accent={accent} />
        </div>
        {data.stack && (
          <div style={{ marginTop: 10 }}>
            <FieldLabel>{lang==="es"?"MÁXIMO DE PISOS APILADOS":"MAX STACK FLOORS"}</FieldLabel>
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <input type="range" min="1" max="20" value={data.stackMax} onChange={(e) => update("stackMax", +e.target.value)} style={{ flex: 1, accentColor: accent }} />
              <MonoLabel size={13} color={MF.text} weight={600}>{data.stackMax}</MonoLabel>
            </div>
          </div>
        )}
        <div style={{ marginTop: 10 }}>
          <FieldLabel>{lang==="es"?"ROTACIÓN PERMITIDA":"ALLOWED ROTATION"}</FieldLabel>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 6 }}>
            {[
              { v: "any", l: lang==="es"?"Cualquiera":"Any" },
              { v: "upright", l: lang==="es"?"Solo parado":"Upright only" },
              { v: "flat", l: lang==="es"?"Acostado":"Flat" },
            ].map(o => (
              <button key={o.v} onClick={() => update("rot", o.v)} style={{
                padding: "9px 10px", border: `1.5px solid ${data.rot === o.v ? accent : MF.border}`, borderRadius: 6,
                background: data.rot === o.v ? accent + "15" : MF.white,
                color: data.rot === o.v ? accent : MF.text,
                fontFamily: FONTS.ui, fontSize: 12, fontWeight: 600, cursor: "pointer",
              }}>{o.l}</button>
            ))}
          </div>
        </div>
      </div>

      {/* notas */}
      <div style={{ marginBottom: 18 }}>
        <FieldLabel>{lang==="es"?"NOTAS":"NOTES"}</FieldLabel>
        <textarea value={data.notes} onChange={(e) => update("notes", e.target.value)}
                  placeholder={lang==="es"?"Instrucciones especiales, observaciones…":"Special instructions, notes…"}
                  style={{ ...fieldInputStyle, minHeight: 70, resize: "vertical", fontFamily: FONTS.ui }} />
      </div>

      {/* footer */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", paddingTop: 14, borderTop: `1px solid ${MF.borderSoft}` }}>
        {isCreate ? (
          <UI size={11} color={requiredOk ? MF.success : MF.muted}>
            {requiredOk
              ? (lang==="es"?"✓ Listo para crear":"✓ Ready to create")
              : (lang==="es"?"Completa nombre, SKU, dimensiones y peso":"Fill name, SKU, dimensions and weight")}
          </UI>
        ) : (
          <MFButton kind="danger" size="md">{lang==="es"?"Eliminar":"Delete"}</MFButton>
        )}
        <div style={{ display: "flex", gap: 8 }}>
          <MFButton kind="ghost" size="md" onClick={onBack}>{lang==="es"?"Cancelar":"Cancel"}</MFButton>
          {isCreate ? (
            <MFButton kind="primary" size="md" onClick={() => requiredOk && onCreated && onCreated(data.name)} style={{ opacity: requiredOk ? 1 : 0.45, pointerEvents: requiredOk ? "auto" : "none" }}>
              {lang==="es"?"Crear producto":"Create product"}
            </MFButton>
          ) : (
            <MFButton kind="primary" size="md" onClick={onBack}>{lang==="es"?"Guardar cambios":"Save changes"}</MFButton>
          )}
        </div>
      </div>
    </div>
  );
}

function ToggleField({ label, value, onChange, accent }) {
  return (
    <button onClick={() => onChange(!value)} style={{
      display: "flex", alignItems: "center", justifyContent: "space-between",
      padding: "10px 12px", border: `1px solid ${MF.border}`, borderRadius: 6,
      background: MF.white, cursor: "pointer", textAlign: "left",
    }}>
      <UI size={13} weight={500}>{label}</UI>
      <div style={{
        width: 36, height: 20, borderRadius: 10,
        background: value ? accent : MF.border, position: "relative",
        transition: "background .15s",
      }}>
        <div style={{
          position: "absolute", top: 2, left: value ? 18 : 2,
          width: 16, height: 16, borderRadius: 8, background: "#fff",
          boxShadow: "0 1px 2px rgba(0,0,0,0.2)", transition: "left .15s",
        }} />
      </div>
    </button>
  );
}

function ImportCSV({ onBack, accent, lang }) {
  const [step, setStep] = React.useState("upload"); // upload | mapping | preview

  return (
    <div style={{ padding: "20px 24px 24px" }}>
      <button onClick={onBack} style={{ background: "transparent", border: "none", padding: 0, marginBottom: 14, cursor: "pointer", display: "flex", alignItems: "center", gap: 6, color: MF.muted, fontFamily: FONTS.ui, fontSize: 12, fontWeight: 600 }}>
        ← {lang==="es"?"Volver al listado":"Back to list"}
      </button>

      {/* steps mini */}
      <div style={{ display: "flex", gap: 6, marginBottom: 18 }}>
        {[
          { k: "upload", l: lang==="es"?"1. Subir":"1. Upload" },
          { k: "mapping", l: lang==="es"?"2. Mapear columnas":"2. Map columns" },
          { k: "preview", l: lang==="es"?"3. Revisar e importar":"3. Review & import" },
        ].map((s, i, arr) => {
          const idx = arr.findIndex(x => x.k === step);
          const cur = i === idx, done = i < idx;
          return (
            <div key={s.k} style={{ flex: 1, padding: "8px 12px", borderRadius: 6, border: `1.5px solid ${cur ? accent : MF.border}`, background: cur ? accent + "12" : (done ? MF.bgAlt : MF.white), display: "flex", alignItems: "center", gap: 8 }}>
              <div style={{ width: 18, height: 18, borderRadius: 9, background: cur ? accent : (done ? MF.success : "transparent"), border: cur || done ? "none" : `1.5px solid ${MF.border}`, display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontFamily: FONTS.mono, fontSize: 10, fontWeight: 700 }}>
                {done ? "✓" : i + 1}
              </div>
              <UI size={11} weight={cur ? 700 : 500} color={cur ? accent : MF.text}>{s.l.replace(/^\d+\.\s/, "")}</UI>
            </div>
          );
        })}
      </div>

      {step === "upload" && (
        <div>
          <div style={{
            border: `2px dashed ${MF.border}`, borderRadius: 10, padding: "40px 20px",
            background: MF.white, textAlign: "center", marginBottom: 14,
          }}>
            <div style={{ fontSize: 36, marginBottom: 8 }}>📄</div>
            <Display size={20} weight={400} style={{ display: "block", marginBottom: 4 }}>{lang==="es"?"Arrastrá tu archivo acá":"Drop your file here"}</Display>
            <UI size={12} color={MF.muted} style={{ display: "block", marginBottom: 14 }}>{lang==="es"?"O hacé click para seleccionar — .xlsx, .csv (hasta 5MB)":"Or click to select — .xlsx, .csv (up to 5MB)"}</UI>
            <MFButton kind="primary" size="md" onClick={() => setStep("mapping")}>{lang==="es"?"Seleccionar archivo":"Select file"}</MFButton>
          </div>
          <div style={{ background: MF.bgAlt, padding: "12px 14px", borderRadius: 6, display: "flex", gap: 10, alignItems: "flex-start" }}>
            <MonoLabel size={11} color={accent} weight={700}>?</MonoLabel>
            <div>
              <UI size={12} weight={600} style={{ display: "block", marginBottom: 2 }}>{lang==="es"?"¿Necesitás una plantilla?":"Need a template?"}</UI>
              <UI size={11} color={MF.muted}>{lang==="es"?"Bajate el ":"Download the "}
                <a href="#" style={{ color: accent, fontWeight: 600 }}>{lang==="es"?"Excel ejemplo":"sample Excel"}</a>
                {lang==="es"?" con todas las columnas requeridas.":" with all required columns."}
              </UI>
            </div>
          </div>
        </div>
      )}

      {step === "mapping" && (
        <div>
          <UI size={12} color={MF.muted} style={{ display: "block", marginBottom: 12 }}>
            {lang==="es"?"Decinos qué columna del Excel corresponde a cada campo. Detectamos automáticamente las que coinciden por nombre.":"Tell us which Excel column matches each field. We auto-matched the ones with matching names."}
          </UI>
          <div style={{ background: MF.white, border: `1px solid ${MF.border}`, borderRadius: 8, overflow: "hidden" }}>
            {[
              { f: lang==="es"?"Nombre":"Name", c: "Producto", auto: true },
              { f: "SKU", c: "Codigo", auto: true },
              { f: lang==="es"?"Categoría":"Category", c: "Familia", auto: true },
              { f: lang==="es"?"Largo / Ancho / Alto":"Length / Width / Height", c: "L_cm / A_cm / H_cm", auto: true },
              { f: lang==="es"?"Peso":"Weight", c: "kg", auto: true },
              { f: lang==="es"?"Apilable":"Stackable", c: "—", auto: false },
              { f: lang==="es"?"Frágil":"Fragile", c: "—", auto: false },
              { f: lang==="es"?"Notas":"Notes", c: "Observaciones", auto: true },
            ].map((r, i, a) => (
              <div key={i} style={{ display: "grid", gridTemplateColumns: "1fr auto 1fr auto", gap: 10, alignItems: "center", padding: "10px 14px", borderBottom: i < a.length - 1 ? `1px solid ${MF.borderSoft}` : "none" }}>
                <UI size={12} weight={600}>{r.f}</UI>
                <span style={{ color: MF.muted, fontFamily: FONTS.mono, fontSize: 11 }}>←</span>
                <div style={{ padding: "6px 10px", border: `1px solid ${MF.border}`, borderRadius: 5, background: MF.bg, fontFamily: FONTS.mono, fontSize: 11, color: r.c === "—" ? MF.muted : MF.text }}>
                  {r.c}
                </div>
                {r.auto ? <Pill color={MF.success}>AUTO</Pill> : <Pill color={MF.warn}>{lang==="es"?"ELEGIR":"PICK"}</Pill>}
              </div>
            ))}
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", marginTop: 14 }}>
            <MFButton kind="ghost" size="md" onClick={() => setStep("upload")}>← {lang==="es"?"Atrás":"Back"}</MFButton>
            <MFButton kind="primary" size="md" onClick={() => setStep("preview")}>{lang==="es"?"Continuar":"Continue"}</MFButton>
          </div>
        </div>
      )}

      {step === "preview" && (
        <div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 10, marginBottom: 14 }}>
            <Surface padding="12px 14px"><MonoLabel size={9}>{lang==="es"?"DETECTADOS":"DETECTED"}</MonoLabel><Display size={26} weight={400} style={{ display: "block" }}>148</Display></Surface>
            <Surface padding="12px 14px" style={{ borderColor: MF.success + "60" }}><MonoLabel size={9} color={MF.success}>{lang==="es"?"VÁLIDOS":"VALID"}</MonoLabel><Display size={26} weight={400} color={MF.success} style={{ display: "block" }}>142</Display></Surface>
            <Surface padding="12px 14px" style={{ borderColor: MF.warn + "60" }}><MonoLabel size={9} color={MF.warn}>{lang==="es"?"REVISAR":"REVIEW"}</MonoLabel><Display size={26} weight={400} color={MF.warn} style={{ display: "block" }}>6</Display></Surface>
          </div>
          <div style={{ background: MF.warn + "10", border: `1px solid ${MF.warn}40`, padding: "10px 14px", borderRadius: 6, marginBottom: 14, display: "flex", gap: 10 }}>
            <MonoLabel size={11} color={MF.warn} weight={700}>!</MonoLabel>
            <UI size={12} color={MF.text}>
              {lang==="es"?"6 filas tienen dimensiones en cero o pesos vacíos. Podés importar el resto y revisar después.":"6 rows have zero dimensions or empty weights. You can import the rest and review later."}
            </UI>
          </div>
          <div style={{ background: MF.white, border: `1px solid ${MF.border}`, borderRadius: 8, overflow: "hidden", marginBottom: 14 }}>
            <div style={{ padding: "8px 14px", background: MF.bgAlt, borderBottom: `1px solid ${MF.border}`, display: "grid", gridTemplateColumns: "auto 1fr 80px 70px 50px", gap: 10 }}>
              <MonoLabel size={9}>#</MonoLabel>
              <MonoLabel size={9}>{lang==="es"?"NOMBRE":"NAME"}</MonoLabel>
              <MonoLabel size={9}>SKU</MonoLabel>
              <MonoLabel size={9}>{lang==="es"?"DIM":"DIM"}</MonoLabel>
              <MonoLabel size={9}>OK</MonoLabel>
            </div>
            {[
              { n: 1, name: "Caja chica reforzada", sku: "CJ-PEQ-01", dim: "30×20×15", ok: true },
              { n: 2, name: "Pallet madera estándar", sku: "PL-MAD-STD", dim: "120×100×15", ok: true },
              { n: 3, name: "Tubo PVC 3m", sku: "TUB-PVC-3M", dim: "300×11×11", ok: true },
              { n: 4, name: "Caja sin medidas", sku: "CJ-???", dim: "0×0×0", ok: false },
              { n: 5, name: "Bidón 200L", sku: "BID-200L", dim: "60×60×95", ok: true },
            ].map(r => (
              <div key={r.n} style={{ padding: "9px 14px", display: "grid", gridTemplateColumns: "auto 1fr 80px 70px 50px", gap: 10, borderBottom: `1px solid ${MF.borderSoft}`, alignItems: "center", background: !r.ok ? MF.warn + "08" : "transparent" }}>
                <MonoLabel size={11}>{r.n}</MonoLabel>
                <UI size={12} weight={500}>{r.name}</UI>
                <MonoLabel size={10}>{r.sku}</MonoLabel>
                <MonoLabel size={10} color={r.ok ? MF.text : MF.warn}>{r.dim}</MonoLabel>
                {r.ok ? <Pill color={MF.success}>✓</Pill> : <Pill color={MF.warn}>!</Pill>}
              </div>
            ))}
          </div>
          <div style={{ display: "flex", justifyContent: "space-between" }}>
            <MFButton kind="ghost" size="md" onClick={() => setStep("mapping")}>← {lang==="es"?"Atrás":"Back"}</MFButton>
            <MFButton kind="primary" size="md" onClick={onBack}>{lang==="es"?"Importar 142 productos":"Import 142 products"}</MFButton>
          </div>
        </div>
      )}
    </div>
  );
}

Object.assign(window, { MF_ProductsDrawer });
