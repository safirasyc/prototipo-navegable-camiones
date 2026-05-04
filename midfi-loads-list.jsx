// Mid-fi · Pantalla 0 · Lista de cargas (Home)
// Punto de entrada antes del wizard

function MF_LoadsList({ accent = MF.orange, lang = "es", onNew, onOpen }) {
  const [tab, setTab] = React.useState("active");
  const [query, setQuery] = React.useState("");

  const loads = [
    { id: "2841", name: lang==="es"?"Carga del miércoles":"Wednesday's load", customer: "Distribuidora Cuyo · Mendoza", state: "ready",    when: lang==="es"?"Hoy 14:00":"Today 2pm",    units: 126, fill: 91.5, items: 5, truck: "Atego AC-712-XR", op: "JM", updated: lang==="es"?"hace 12 min":"12 min ago" },
    { id: "2840", name: lang==="es"?"Pedido López — refuerzo":"López — reinforcement", customer: "Ferretería López · Córdoba", state: "draft",   when: lang==="es"?"Mañana 10:00":"Tomorrow 10am", units: 84,  fill: 76.0, items: 3, truck: "—",                 op: "CR", updated: lang==="es"?"hace 1 h":"1h ago" },
    { id: "2839", name: lang==="es"?"Reposición San Juan":"San Juan restock", customer: "Coop. San Juan · San Juan", state: "loading", when: lang==="es"?"En curso":"In progress", units: 198, fill: 88.2, items: 7, truck: "Sprinter SP-441",  op: "DS", updated: lang==="es"?"hace 4 min":"4 min ago" },
    { id: "2838", name: lang==="es"?"Despacho urgente Salta":"Urgent Salta dispatch", customer: "Mayorista Salta", state: "draft",   when: lang==="es"?"Sin programar":"Unscheduled", units: 32,  fill: 0,    items: 2, truck: "—",                 op: "JM", updated: lang==="es"?"hace 3 h":"3h ago" },
    { id: "2837", name: lang==="es"?"Carga semanal Mendoza":"Weekly Mendoza load", customer: "Distribuidora Cuyo · Mendoza", state: "done", when: lang==="es"?"Ayer 16:30":"Yesterday 4:30pm", units: 142, fill: 93.1, items: 6, truck: "Atego AC-712-XR", op: "JM", updated: lang==="es"?"ayer":"yesterday" },
    { id: "2836", name: lang==="es"?"Pedido Cooperativa":"Co-op order", customer: "Coop. San Juan", state: "done", when: "—", units: 76, fill: 81.5, items: 4, truck: "Sprinter SP-441", op: "CR", updated: lang==="es"?"hace 2 días":"2 days ago" },
  ];

  const tabs = [
    { id: "all",    l: lang==="es"?"Todas":"All",          n: loads.length },
    { id: "active", l: lang==="es"?"Activas":"Active",     n: loads.filter(l => l.state !== "done").length },
    { id: "draft",  l: lang==="es"?"Borradores":"Drafts",  n: loads.filter(l => l.state === "draft").length },
    { id: "done",   l: lang==="es"?"Completadas":"Completed", n: loads.filter(l => l.state === "done").length },
  ];

  const stateMap = {
    ready:   { l: lang==="es"?"Lista":"Ready",       c: accent,        bg: accent + "15" },
    draft:   { l: lang==="es"?"Borrador":"Draft",    c: MF.muted,      bg: MF.bgAlt },
    loading: { l: lang==="es"?"Cargando":"Loading",  c: MF.warn,       bg: MF.warn + "15" },
    done:    { l: lang==="es"?"Completada":"Done",   c: MF.success,    bg: MF.success + "15" },
  };

  const filtered = loads.filter(l => {
    if (tab === "active" && l.state === "done") return false;
    if (tab === "draft" && l.state !== "draft") return false;
    if (tab === "done" && l.state !== "done") return false;
    if (query && !(l.name + l.customer + l.id).toLowerCase().includes(query.toLowerCase())) return false;
    return true;
  });

  return (
    <div style={{ height: "100%", background: MF.bg, display: "flex", flexDirection: "column" }}>
      {/* topbar */}
      <TopBar accent={accent} breadcrumb={[lang==="es"?"Plan de carga":"Load plan", lang==="es"?"Mis cargas":"My loads"]}
        rightSlot={<div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <span style={{ fontFamily: FONTS.mono, fontSize: 11, color: "#ffffff80" }}>{lang==="es"?"Safira Logística":"Safira Logistics"}</span>
          <div style={{ width: 30, height: 30, borderRadius: 15, background: accent, color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: FONTS.ui, fontWeight: 700, fontSize: 11 }}>JM</div>
        </div>} />

      <div style={{ display: "flex", flex: 1, minHeight: 0 }}>
        <SideNav accent={accent} active="plan" t={makeT(lang)} />

        <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}>
          {/* header */}
          <div style={{ padding: "26px 32px 14px", display: "flex", justifyContent: "space-between", alignItems: "flex-end", gap: 18, borderBottom: `1px solid ${MF.border}`, background: MF.white }}>
            <div>
              <MonoLabel>{lang==="es"?"PANEL DE CARGAS":"LOADS PANEL"}</MonoLabel>
              <Display size={36} weight={400} style={{ display: "block", marginTop: 2 }}>
                {lang==="es"?"Mis cargas":"My loads"}
              </Display>
              <UI size={13} color={MF.muted} style={{ marginTop: 4 }}>
                {lang==="es"?`${loads.length} cargas en total · ${loads.filter(l => l.state !== "done").length} activas`
                            : `${loads.length} loads total · ${loads.filter(l => l.state !== "done").length} active`}
              </UI>
            </div>
            <MFButton kind="primary" size="lg" onClick={onNew}>+ {lang==="es"?"Nueva carga":"New load"}</MFButton>
          </div>

          {/* stats strip */}
          <div style={{ padding: "16px 32px", display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 12, borderBottom: `1px solid ${MF.border}`, background: MF.white }}>
            <StatCard label={lang==="es"?"EN CURSO":"IN PROGRESS"} value="1" sub={lang==="es"?"Sprinter · Bahía 1":"Sprinter · Bay 1"} accent={accent} />
            <StatCard label={lang==="es"?"PROGRAMADAS HOY":"SCHEDULED TODAY"} value="3" sub={lang==="es"?"próx. 14:00":"next 2pm"} accent={accent} highlight />
            <StatCard label={lang==="es"?"BORRADORES":"DRAFTS"} value="2" sub={lang==="es"?"sin asignar camión":"no truck assigned"} accent={accent} />
            <StatCard label={lang==="es"?"OCUP. PROMEDIO":"AVG FILL"} value="86%" sub={lang==="es"?"últimos 30 días":"last 30 days"} accent={accent} />
          </div>

          {/* tabs + search */}
          <div style={{ padding: "12px 32px", display: "flex", alignItems: "center", gap: 16, borderBottom: `1px solid ${MF.border}`, background: MF.white }}>
            <div style={{ display: "flex", gap: 4 }}>
              {tabs.map(tb => (
                <button key={tb.id} onClick={() => setTab(tb.id)} style={{
                  padding: "8px 14px", border: "none", background: tab === tb.id ? accent + "15" : "transparent",
                  borderRadius: 6, color: tab === tb.id ? accent : MF.text,
                  fontFamily: FONTS.ui, fontSize: 12, fontWeight: tab === tb.id ? 700 : 500,
                  cursor: "pointer", display: "flex", alignItems: "center", gap: 6,
                }}>
                  {tb.l}
                  <span style={{ fontFamily: FONTS.mono, fontSize: 10, color: tab === tb.id ? accent : MF.muted, padding: "1px 6px", background: tab === tb.id ? "#fff" : MF.bgAlt, borderRadius: 8 }}>{tb.n}</span>
                </button>
              ))}
            </div>
            <div style={{ flex: 1, position: "relative", maxWidth: 420 }}>
              <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder={lang==="es"?"Buscar carga, cliente, número…":"Search load, customer, number…"}
                style={{ width: "100%", padding: "8px 12px 8px 32px", border: `1px solid ${MF.border}`, borderRadius: 6, fontFamily: FONTS.ui, fontSize: 12, background: MF.bg, outline: "none" }} />
              <div style={{ position: "absolute", left: 10, top: "50%", transform: "translateY(-50%)", color: MF.muted, fontSize: 13 }}>⌕</div>
            </div>
          </div>

          {/* list */}
          <div style={{ flex: 1, overflow: "auto", padding: "16px 32px 28px" }}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
              {filtered.map(l => {
                const st = stateMap[l.state];
                return (
                  <Surface key={l.id} elevated padding="0" style={{ overflow: "hidden", cursor: "pointer", transition: "transform .15s, box-shadow .15s" }}>
                    <div onClick={() => onOpen && onOpen(l)} style={{ padding: "16px 18px" }}>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 10 }}>
                        <div style={{ flex: 1, minWidth: 0 }}>
                          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 2 }}>
                            <MonoLabel size={9}>#{l.id}</MonoLabel>
                            <span style={{ display: "inline-flex", padding: "2px 8px", background: st.bg, color: st.c, borderRadius: 3, fontFamily: FONTS.mono, fontSize: 9, fontWeight: 700, letterSpacing: 0.5, textTransform: "uppercase" }}>{st.l}</span>
                          </div>
                          <Display size={20} weight={400} style={{ display: "block" }}>{l.name}</Display>
                          <UI size={12} color={MF.muted} style={{ display: "block", marginTop: 2 }}>{l.customer}</UI>
                        </div>
                      </div>

                      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 10, padding: "10px 0", borderTop: `1px solid ${MF.borderSoft}`, borderBottom: `1px solid ${MF.borderSoft}` }}>
                        <div>
                          <MonoLabel size={9}>{lang==="es"?"CUÁNDO":"WHEN"}</MonoLabel>
                          <UI size={12} weight={600} style={{ display: "block" }}>{l.when}</UI>
                        </div>
                        <div>
                          <MonoLabel size={9}>{lang==="es"?"CARGA":"LOAD"}</MonoLabel>
                          <UI size={12} weight={600} style={{ display: "block" }}>{l.units} u · {l.items} {lang==="es"?"prod.":"items"}</UI>
                        </div>
                        <div>
                          <MonoLabel size={9}>{lang==="es"?"ENCAJE":"FILL"}</MonoLabel>
                          <UI size={12} weight={600} style={{ display: "block" }} color={l.fill === 0 ? MF.muted : l.fill > 90 ? MF.success : MF.text}>
                            {l.fill === 0 ? "—" : l.fill.toFixed(1) + "%"}
                          </UI>
                        </div>
                      </div>

                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 10 }}>
                        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                          <div style={{ width: 24, height: 24, borderRadius: 12, background: accent, color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: FONTS.ui, fontWeight: 700, fontSize: 10 }}>{l.op}</div>
                          <UI size={11} color={MF.muted}>{l.truck} · {l.updated}</UI>
                        </div>
                        <div style={{ display: "flex", gap: 4 }}>
                          <button onClick={(e) => { e.stopPropagation(); onOpen && onOpen(l); }} style={{ padding: "5px 10px", border: `1px solid ${MF.border}`, borderRadius: 5, background: MF.white, color: MF.text, fontFamily: FONTS.ui, fontSize: 11, fontWeight: 600, cursor: "pointer" }}>
                            {l.state === "done" ? (lang==="es"?"Ver":"View") : (lang==="es"?"Editar":"Edit")}
                          </button>
                          <button onClick={(e) => e.stopPropagation()} style={{ padding: "5px 8px", border: `1px solid ${MF.border}`, borderRadius: 5, background: MF.white, color: MF.muted, fontFamily: FONTS.ui, fontSize: 13, cursor: "pointer" }}>⋯</button>
                        </div>
                      </div>
                    </div>
                  </Surface>
                );
              })}
            </div>

            {filtered.length === 0 && (
              <div style={{ padding: "60px 20px", textAlign: "center" }}>
                <Display size={20} weight={400} color={MF.muted} style={{ display: "block", marginBottom: 8 }}>{lang==="es"?"Nada por acá":"Nothing here"}</Display>
                <UI size={12} color={MF.muted}>{lang==="es"?"Probá con otro filtro o creá una nueva carga.":"Try another filter or create a new load."}</UI>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

Object.assign(window, { MF_LoadsList });
