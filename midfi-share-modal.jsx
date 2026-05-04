// Mid-fi · Modal Compartir / Exportar
// Tabs: Link · PDF · Email · WhatsApp

function MF_ShareModal({ open, onClose, accent = MF.orange, lang = "es" }) {
  const [tab, setTab] = React.useState("link");
  const [linkScope, setLinkScope] = React.useState("anyone"); // anyone | team | private
  const [linkExpiry, setLinkExpiry] = React.useState("7d");
  const [linkCopied, setLinkCopied] = React.useState(false);
  const [pdfOpts, setPdfOpts] = React.useState({ summary: true, render3d: true, steps: true, items: true, qr: true });
  const [emailTo, setEmailTo] = React.useState("ops@distribuidoracuyo.com.ar");
  const [emailNote, setEmailNote] = React.useState(lang === "es" ? "Hola equipo, adjunto el plan de carga del miércoles." : "Hi team, attaching Wednesday's load plan.");
  const [waPhone, setWaPhone] = React.useState("+54 9 261 555 1010");
  const [sent, setSent] = React.useState(null);

  if (!open) return null;

  const link = "safira.app/d/2841-x9k4q";
  const onCopy = () => { setLinkCopied(true); setTimeout(() => setLinkCopied(false), 1800); };
  const onSend = (channel) => { setSent(channel); setTimeout(() => { setSent(null); onClose(); }, 1500); };

  const tabs = [
    { id: "link",  l: lang==="es"?"Link":"Link",       icon: "🔗" },
    { id: "pdf",   l: "PDF",                            icon: "📄" },
    { id: "email", l: lang==="es"?"Email":"Email",     icon: "✉" },
    { id: "wa",    l: "WhatsApp",                       icon: "💬" },
  ];

  return (
    <div style={{ position: "absolute", inset: 0, zIndex: 90, background: "rgba(20,15,10,0.5)", display: "flex", alignItems: "center", justifyContent: "center", padding: 24 }} onClick={onClose}>
      <div onClick={(e) => e.stopPropagation()} style={{ width: 720, maxWidth: "95%", maxHeight: "92%", background: MF.bg, borderRadius: 12, overflow: "hidden", boxShadow: "0 24px 80px rgba(0,0,0,0.4)", display: "flex", flexDirection: "column", animation: "mfModalIn .2s ease-out" }}>
        <style>{`@keyframes mfModalIn{from{transform:translateY(8px) scale(.98);opacity:0}to{transform:translateY(0) scale(1);opacity:1}}`}</style>

        {/* header */}
        <div style={{ padding: "18px 24px 14px", borderBottom: `1px solid ${MF.border}`, background: MF.white, display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
          <div>
            <MonoLabel size={10}>{lang==="es"?"DESPACHO #2841":"DISPATCH #2841"}</MonoLabel>
            <Display size={26} weight={400} style={{ display: "block", marginTop: 2 }}>{lang==="es"?"Compartir carga":"Share load"}</Display>
            <UI size={12} color={MF.muted} style={{ display: "block", marginTop: 2 }}>{lang==="es"?"Mercedes Atego · 126 unidades · Mendoza":"Mercedes Atego · 126 units · Mendoza"}</UI>
          </div>
          <button onClick={onClose} style={{ background: "transparent", border: "none", fontSize: 22, color: MF.muted, cursor: "pointer", padding: 4 }}>×</button>
        </div>

        {/* tabs */}
        <div style={{ display: "flex", padding: "0 24px", background: MF.white, borderBottom: `1px solid ${MF.border}`, gap: 4 }}>
          {tabs.map(tb => (
            <button key={tb.id} onClick={() => setTab(tb.id)} style={{
              padding: "12px 16px", border: "none", background: "transparent", cursor: "pointer",
              borderBottom: `2.5px solid ${tab === tb.id ? accent : "transparent"}`,
              color: tab === tb.id ? accent : MF.muted,
              fontFamily: FONTS.ui, fontSize: 13, fontWeight: tab === tb.id ? 700 : 500,
              display: "flex", alignItems: "center", gap: 8, marginBottom: -1,
            }}>
              <span style={{ fontSize: 14 }}>{tb.icon}</span>{tb.l}
            </button>
          ))}
        </div>

        {/* body */}
        <div style={{ flex: 1, overflow: "auto", padding: "20px 24px" }}>
          {tab === "link" && (
            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              <div>
                <MonoLabel size={10} style={{ display: "block", marginBottom: 6 }}>{lang==="es"?"LINK PÚBLICO":"PUBLIC LINK"}</MonoLabel>
                <div style={{ display: "flex", gap: 8 }}>
                  <div style={{ flex: 1, padding: "10px 14px", background: MF.white, border: `1px solid ${MF.border}`, borderRadius: 6, fontFamily: FONTS.mono, fontSize: 13, color: MF.text, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                    <span>https://{link}</span>
                    <span style={{ fontFamily: FONTS.mono, fontSize: 10, color: MF.muted }}>{lang==="es"?"vence en 7d":"expires in 7d"}</span>
                  </div>
                  <MFButton kind={linkCopied ? "primary" : "dark"} size="md" onClick={onCopy}>{linkCopied ? (lang==="es"?"✓ Copiado":"✓ Copied") : (lang==="es"?"Copiar":"Copy")}</MFButton>
                </div>
              </div>

              <div>
                <MonoLabel size={10} style={{ display: "block", marginBottom: 6 }}>{lang==="es"?"QUIÉN PUEDE VER":"WHO CAN SEE"}</MonoLabel>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 6 }}>
                  {[
                    { v: "anyone", l: lang==="es"?"Cualquiera con link":"Anyone with link", h: lang==="es"?"solo lectura":"read only" },
                    { v: "team", l: lang==="es"?"Mi equipo":"My team", h: "12 " + (lang==="es"?"personas":"people") },
                    { v: "private", l: lang==="es"?"Privado":"Private", h: lang==="es"?"solo invitados":"invited only" },
                  ].map(o => (
                    <button key={o.v} onClick={() => setLinkScope(o.v)} style={{
                      padding: "11px 12px", border: `1.5px solid ${linkScope === o.v ? accent : MF.border}`, borderRadius: 6,
                      background: linkScope === o.v ? accent + "12" : MF.white,
                      color: linkScope === o.v ? accent : MF.text,
                      cursor: "pointer", textAlign: "left",
                    }}>
                      <UI size={12} weight={700} color="inherit" style={{ display: "block", marginBottom: 1 }}>{o.l}</UI>
                      <MonoLabel size={9} color={MF.muted}>{o.h}</MonoLabel>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <MonoLabel size={10} style={{ display: "block", marginBottom: 6 }}>{lang==="es"?"VENCIMIENTO":"EXPIRATION"}</MonoLabel>
                <div style={{ display: "flex", gap: 6 }}>
                  {[{ v: "24h", l: "24h" }, { v: "7d", l: "7 " + (lang==="es"?"días":"days") }, { v: "30d", l: "30 " + (lang==="es"?"días":"days") }, { v: "never", l: lang==="es"?"Sin vencer":"Never" }].map(o => (
                    <button key={o.v} onClick={() => setLinkExpiry(o.v)} style={{
                      padding: "8px 14px", border: `1.5px solid ${linkExpiry === o.v ? accent : MF.border}`, borderRadius: 6,
                      background: linkExpiry === o.v ? accent + "12" : MF.white,
                      color: linkExpiry === o.v ? accent : MF.text,
                      cursor: "pointer", fontFamily: FONTS.ui, fontSize: 12, fontWeight: 600,
                    }}>{o.l}</button>
                  ))}
                </div>
              </div>

              <div style={{ display: "flex", gap: 12, padding: "12px 14px", background: MF.bgAlt, borderRadius: 8, border: `1px solid ${MF.border}` }}>
                {/* QR placeholder */}
                <div style={{ width: 80, height: 80, background: MF.white, border: `1px solid ${MF.border}`, borderRadius: 6, padding: 6, flexShrink: 0 }}>
                  <div style={{ width: "100%", height: "100%", background: `repeating-conic-gradient(${MF.ink} 0% 25%, transparent 0% 50%) 50% / 12px 12px`, borderRadius: 3 }} />
                </div>
                <div style={{ flex: 1 }}>
                  <UI size={12} weight={700} style={{ display: "block", marginBottom: 4 }}>{lang==="es"?"QR para tablet del depósito":"QR for warehouse tablet"}</UI>
                  <UI size={11} color={MF.muted}>{lang==="es"?"El operario escanea y abre el paso a paso mobile.":"Operator scans to open mobile step-by-step."}</UI>
                </div>
                <MFButton kind="ghost" size="sm">{lang==="es"?"Imprimir":"Print"}</MFButton>
              </div>
            </div>
          )}

          {tab === "pdf" && (
            <div style={{ display: "flex", gap: 18 }}>
              {/* Preview */}
              <div style={{ flex: 1.1, background: MF.white, border: `1px solid ${MF.border}`, borderRadius: 8, padding: 18, aspectRatio: "1 / 1.4", display: "flex", flexDirection: "column", gap: 10 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", paddingBottom: 8, borderBottom: `1px solid ${MF.borderSoft}` }}>
                  <div>
                    <MonoLabel size={8}>{lang==="es"?"PLAN DE CARGA":"LOAD PLAN"}</MonoLabel>
                    <Display size={14} weight={400} style={{ display: "block" }}>Despacho #2841</Display>
                  </div>
                  <SafiraLogoMF size={14} accent={accent} />
                </div>
                {pdfOpts.summary && (
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 6 }}>
                    {[["UNID", "126"], ["VOL", "7.19m³"], ["PESO", "2364kg"]].map(([k, v]) => (
                      <div key={k} style={{ padding: "5px 6px", background: MF.bgAlt, borderRadius: 3 }}>
                        <MonoLabel size={7}>{k}</MonoLabel>
                        <UI size={10} weight={700} style={{ display: "block" }}>{v}</UI>
                      </div>
                    ))}
                  </div>
                )}
                {pdfOpts.render3d && (
                  <div style={{ background: MF.bgAlt, borderRadius: 4, padding: 6, display: "flex", justifyContent: "center" }}>
                    <IsoTruckMF width={160} accent={accent} fill={0.91} showLabels={false} />
                  </div>
                )}
                {pdfOpts.items && (
                  <div style={{ display: "flex", flexDirection: "column", gap: 3 }}>
                    {[["A", "Caja chica", "80"], ["B", "Pallet madera", "12"], ["D", "Caja mixta", "28"], ["E", "Bidón 200L", "6"]].map(([l, n, q]) => (
                      <div key={l} style={{ display: "flex", justifyContent: "space-between", padding: "3px 6px", background: MF.bg, borderRadius: 3 }}>
                        <UI size={9} weight={500}>· {l} {n}</UI>
                        <MonoLabel size={9}>{q}u</MonoLabel>
                      </div>
                    ))}
                  </div>
                )}
                {pdfOpts.steps && (
                  <div style={{ flex: 1, padding: "6px 8px", border: `1px dashed ${MF.border}`, borderRadius: 4 }}>
                    <MonoLabel size={7}>{lang==="es"?"PASO A PASO":"STEP BY STEP"}</MonoLabel>
                    <div style={{ marginTop: 4, display: "flex", flexDirection: "column", gap: 2 }}>
                      {[1,2,3,4,5,6].map(n => <div key={n} style={{ height: 4, background: MF.borderSoft, borderRadius: 2, width: `${100 - n*8}%` }} />)}
                    </div>
                  </div>
                )}
                {pdfOpts.qr && (
                  <div style={{ display: "flex", justifyContent: "flex-end", paddingTop: 4, borderTop: `1px solid ${MF.borderSoft}` }}>
                    <div style={{ width: 38, height: 38, background: `repeating-conic-gradient(${MF.ink} 0% 25%, transparent 0% 50%) 50% / 6px 6px`, borderRadius: 2 }} />
                  </div>
                )}
              </div>

              {/* Options */}
              <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 14 }}>
                <div>
                  <MonoLabel size={10} style={{ display: "block", marginBottom: 8 }}>{lang==="es"?"INCLUIR EN EL PDF":"INCLUDE IN PDF"}</MonoLabel>
                  <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                    {[
                      { k: "summary", l: lang==="es"?"Resumen y totales":"Summary and totals" },
                      { k: "render3d", l: lang==="es"?"Render 3D del camión":"3D truck render" },
                      { k: "items", l: lang==="es"?"Listado de productos":"Items list" },
                      { k: "steps", l: lang==="es"?"Paso a paso de carga":"Loading step-by-step" },
                      { k: "qr", l: lang==="es"?"QR a versión digital":"QR to digital version" },
                    ].map(o => {
                      const on = pdfOpts[o.k];
                      return (
                        <button key={o.k} onClick={() => setPdfOpts(p => ({ ...p, [o.k]: !p[o.k] }))} style={{
                          padding: "9px 12px", border: `1px solid ${MF.border}`, borderRadius: 6, background: MF.white,
                          display: "flex", alignItems: "center", gap: 10, cursor: "pointer", textAlign: "left",
                        }}>
                          <div style={{ width: 18, height: 18, borderRadius: 4, border: `1.5px solid ${on ? accent : MF.border}`, background: on ? accent : MF.white, display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontSize: 11, fontWeight: 700, flexShrink: 0 }}>
                            {on && "✓"}
                          </div>
                          <UI size={12} weight={500}>{o.l}</UI>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <MonoLabel size={10} style={{ display: "block", marginBottom: 6 }}>{lang==="es"?"FORMATO":"FORMAT"}</MonoLabel>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 6 }}>
                    <button style={{ padding: "9px 12px", border: `1.5px solid ${accent}`, background: accent + "12", color: accent, borderRadius: 6, fontFamily: FONTS.ui, fontSize: 12, fontWeight: 600, cursor: "pointer" }}>A4 vertical</button>
                    <button style={{ padding: "9px 12px", border: `1px solid ${MF.border}`, background: MF.white, color: MF.text, borderRadius: 6, fontFamily: FONTS.ui, fontSize: 12, fontWeight: 600, cursor: "pointer" }}>A4 horizontal</button>
                  </div>
                </div>

                <div style={{ display: "flex", flexDirection: "column", gap: 8, marginTop: "auto" }}>
                  <MFButton kind="primary" size="md" fullWidth>↓ {lang==="es"?"Descargar PDF":"Download PDF"}</MFButton>
                  <MFButton kind="secondary" size="md" fullWidth>{lang==="es"?"Vista previa imprimir":"Print preview"}</MFButton>
                </div>
              </div>
            </div>
          )}

          {tab === "email" && (
            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              <div>
                <MonoLabel size={10} style={{ display: "block", marginBottom: 5 }}>{lang==="es"?"PARA":"TO"}</MonoLabel>
                <input value={emailTo} onChange={(e) => setEmailTo(e.target.value)} style={{ width: "100%", padding: "10px 12px", border: `1px solid ${MF.border}`, borderRadius: 6, fontFamily: FONTS.ui, fontSize: 13, background: MF.white, outline: "none", boxSizing: "border-box" }} />
                <div style={{ display: "flex", gap: 6, marginTop: 8, flexWrap: "wrap" }}>
                  {["Distribuidora Cuyo", "Logística interna", "Cliente"].map(t => (
                    <button key={t} style={{ padding: "5px 10px", border: `1px solid ${MF.border}`, borderRadius: 12, background: MF.white, color: MF.muted, fontFamily: FONTS.ui, fontSize: 11, fontWeight: 500, cursor: "pointer" }}>+ {t}</button>
                  ))}
                </div>
              </div>

              <div>
                <MonoLabel size={10} style={{ display: "block", marginBottom: 5 }}>{lang==="es"?"ASUNTO":"SUBJECT"}</MonoLabel>
                <input defaultValue={lang==="es"?"Plan de carga · Despacho #2841 · Mendoza":"Load plan · Dispatch #2841 · Mendoza"} style={{ width: "100%", padding: "10px 12px", border: `1px solid ${MF.border}`, borderRadius: 6, fontFamily: FONTS.ui, fontSize: 13, background: MF.white, outline: "none", boxSizing: "border-box" }} />
              </div>

              <div>
                <MonoLabel size={10} style={{ display: "block", marginBottom: 5 }}>{lang==="es"?"MENSAJE":"MESSAGE"}</MonoLabel>
                <textarea value={emailNote} onChange={(e) => setEmailNote(e.target.value)} style={{ width: "100%", minHeight: 90, padding: "10px 12px", border: `1px solid ${MF.border}`, borderRadius: 6, fontFamily: FONTS.ui, fontSize: 13, background: MF.white, outline: "none", boxSizing: "border-box", resize: "vertical" }} />
              </div>

              <div style={{ padding: "12px 14px", background: MF.white, border: `1px solid ${MF.border}`, borderRadius: 8 }}>
                <MonoLabel size={10} style={{ display: "block", marginBottom: 8 }}>{lang==="es"?"ADJUNTOS":"ATTACHMENTS"}</MonoLabel>
                <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                  {[
                    { l: "plan-2841.pdf", h: "1.2 MB · " + (lang==="es"?"resumen + render + paso a paso":"summary + render + steps"), on: true },
                    { l: "items-2841.xlsx", h: "24 KB · " + (lang==="es"?"5 productos":"5 items"), on: true },
                    { l: lang==="es"?"link a versión web":"link to web version", h: "safira.app/d/2841-x9k4q", on: true },
                  ].map(a => (
                    <div key={a.l} style={{ display: "flex", alignItems: "center", gap: 10 }}>
                      <div style={{ width: 16, height: 16, borderRadius: 3, border: `1.5px solid ${a.on ? accent : MF.border}`, background: a.on ? accent : MF.white, display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontSize: 10, fontWeight: 700, flexShrink: 0 }}>
                        {a.on && "✓"}
                      </div>
                      <UI size={12} weight={600}>{a.l}</UI>
                      <MonoLabel size={9} style={{ marginLeft: "auto" }}>{a.h}</MonoLabel>
                    </div>
                  ))}
                </div>
              </div>

              <MFButton kind="primary" size="lg" fullWidth onClick={() => onSend("email")}>
                {sent === "email" ? (lang==="es"?"✓ Enviado":"✓ Sent") : (lang==="es"?"Enviar email":"Send email")}
              </MFButton>
            </div>
          )}

          {tab === "wa" && (
            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              <div>
                <MonoLabel size={10} style={{ display: "block", marginBottom: 5 }}>{lang==="es"?"NÚMERO":"PHONE"}</MonoLabel>
                <input value={waPhone} onChange={(e) => setWaPhone(e.target.value)} style={{ width: "100%", padding: "10px 12px", border: `1px solid ${MF.border}`, borderRadius: 6, fontFamily: FONTS.mono, fontSize: 13, background: MF.white, outline: "none", boxSizing: "border-box" }} />
              </div>

              <div>
                <MonoLabel size={10} style={{ display: "block", marginBottom: 6 }}>{lang==="es"?"CONTACTOS RECIENTES":"RECENT CONTACTS"}</MonoLabel>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 6 }}>
                  {[
                    { i: "JM", n: "Juan Méndez", r: lang==="es"?"Operario líder":"Lead operator" },
                    { i: "CR", n: "Carla Ruiz", r: lang==="es"?"Operaria":"Operator" },
                    { i: "DC", n: "Distrib. Cuyo", r: lang==="es"?"Cliente":"Customer" },
                    { i: "+", n: lang==="es"?"Otro":"Other", r: lang==="es"?"escribir manual":"manual entry" },
                  ].map(c => (
                    <button key={c.n} style={{ padding: "10px 12px", border: `1px solid ${MF.border}`, borderRadius: 6, background: MF.white, display: "flex", alignItems: "center", gap: 10, cursor: "pointer", textAlign: "left" }}>
                      <div style={{ width: 30, height: 30, borderRadius: 15, background: c.i === "+" ? MF.bgAlt : accent, color: c.i === "+" ? MF.muted : "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, fontSize: 11 }}>{c.i}</div>
                      <div>
                        <UI size={12} weight={700} style={{ display: "block" }}>{c.n}</UI>
                        <MonoLabel size={9}>{c.r}</MonoLabel>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <MonoLabel size={10} style={{ display: "block", marginBottom: 6 }}>{lang==="es"?"MENSAJE":"MESSAGE"}</MonoLabel>
                <div style={{ background: "#dcf8c6", padding: "10px 12px", borderRadius: 8, border: `1px solid ${MF.border}` }}>
                  <UI size={12} style={{ display: "block", whiteSpace: "pre-line", lineHeight: 1.5 }}>
{lang==="es" ? `Hola Juan 👋
Plan de carga listo para mañana 14:00.
Camión Atego AC-712-XR · Bahía 3.

📦 126 unidades · 5 productos
⏱ 1h 28min estimado
✅ 91.5% de encaje

Abrí el paso a paso 👉 safira.app/d/2841-x9k4q` :
`Hi Juan 👋
Load plan ready for tomorrow 2pm.
Atego AC-712-XR · Bay 3.

📦 126 units · 5 items
⏱ 1h 28min estimated
✅ 91.5% fill

Open step-by-step 👉 safira.app/d/2841-x9k4q`}
                  </UI>
                </div>
              </div>

              <MFButton kind="primary" size="lg" fullWidth onClick={() => onSend("wa")}>
                {sent === "wa" ? (lang==="es"?"✓ Enviado":"✓ Sent") : (lang==="es"?"Enviar por WhatsApp":"Send via WhatsApp")}
              </MFButton>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

Object.assign(window, { MF_ShareModal });
