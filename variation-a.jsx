// Variation A — CONSERVADORA: Wizard paso-a-paso clásico
// Layout: header + breadcrumb de pasos + contenido amplio + botones nav abajo

function VarA_Header({ step = 1, accent = SAFIRA_ORANGE }) {
  const steps = ["Productos", "Camión", "Resultado", "Render 3D", "Carga"];
  return (
    <div style={{ borderBottom: `1.5px dashed ${HATCH}`, padding: "16px 28px", background: PAPER }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 16 }}>
        <SafiraLogo size={26} accent={accent} />
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <Mono>operario · depósito sur</Mono>
          <WobblyBox color={INK} radius={20} style={{ width: 32, height: 32 }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "center", height: "100%", fontFamily: '"Caveat", cursive', fontSize: 16 }}>JM</div>
          </WobblyBox>
        </div>
      </div>
      {/* stepper */}
      <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
        {steps.map((s, i) => {
          const num = i + 1;
          const active = num === step;
          const done = num < step;
          return (
            <React.Fragment key={s}>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <WobblyBox
                  color={active || done ? accent : MUTED}
                  fill={active ? accent : done ? accent + "22" : "transparent"}
                  radius={14}
                  style={{ width: 26, height: 26 }}
                >
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "center", height: "100%", fontFamily: '"Caveat", cursive', fontSize: 14, fontWeight: 700, color: active ? "#fff" : done ? accent : MUTED }}>
                    {done ? "✓" : num}
                  </div>
                </WobblyBox>
                <Hand size={14} color={active ? INK : MUTED} weight={active ? 600 : 400}>{s}</Hand>
              </div>
              {i < steps.length - 1 && <div style={{ flex: 1, height: 1, borderTop: `1.5px dashed ${HATCH}`, minWidth: 20 }} />}
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
}

function VarA_Footer({ back = "Atrás", next = "Siguiente", accent = SAFIRA_ORANGE, lastStep = false }) {
  return (
    <div style={{ borderTop: `1.5px dashed ${HATCH}`, padding: "14px 28px", display: "flex", justifyContent: "space-between", alignItems: "center", background: PAPER }}>
      <SketchButton accent={accent}>← {back}</SketchButton>
      <Mono>autoguardado hace 12s</Mono>
      <SketchButton primary accent={accent}>{next} →</SketchButton>
    </div>
  );
}

// SCREEN 1 — Productos (importar Excel + manual)
function VarA_Productos({ accent = SAFIRA_ORANGE }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100%", background: PAPER }}>
      <VarA_Header step={1} accent={accent} />
      <div style={{ flex: 1, padding: "24px 28px", display: "flex", flexDirection: "column", gap: 18, overflow: "hidden" }}>
        <div>
          <SketchTitle size={26} accent={accent}>¿Qué vamos a cargar?</SketchTitle>
          <div style={{ marginTop: 6 }}><Hand size={13} color={MUTED}>Importá desde Excel o agregá productos manualmente</Hand></div>
        </div>

        {/* import + search row */}
        <div style={{ display: "flex", gap: 12, alignItems: "stretch" }}>
          <WobblyBox color={accent} fill={accent + "0d"} dashed radius={6} style={{ flex: 1, padding: "14px 16px", display: "flex", alignItems: "center", gap: 12 }}>
            <Hex size={28} color={accent} fill={accent + "22"} strokeWidth={2} />
            <div style={{ flex: 1 }}>
              <Hand size={14} weight={600}>Arrastrá tu Excel acá</Hand>
              <div><Mono>.xlsx · cols: SKU, nombre, x, y, z, peso, apila, rota</Mono></div>
            </div>
            <SketchButton small accent={accent}>Examinar</SketchButton>
          </WobblyBox>
          <SketchButton primary accent={accent} style={{ alignSelf: "stretch" }}>+ Agregar manual</SketchButton>
        </div>

        {/* table */}
        <WobblyBox color={INK} fill="#fff" radius={6} style={{ flex: 1, overflow: "hidden" }}>
          <div style={{ padding: "12px 16px", borderBottom: `1.5px dashed ${HATCH}`, display: "grid", gridTemplateColumns: "40px 2fr 1.4fr 0.8fr 0.8fr 1.2fr 60px", gap: 10, alignItems: "center" }}>
            {["", "Producto", "Dimensiones (cm)", "Peso", "Cantidad", "Restricciones", ""].map((h, i) => (
              <Mono key={i} size={11}>{h.toUpperCase()}</Mono>
            ))}
          </div>
          {[
            { sku: "BX-104", nombre: "Caja chica electrónica", dim: "30 × 20 × 15", peso: "4.2 kg", cant: 48, rest: ["⬒ apila", "↻ rota"] },
            { sku: "PL-220", nombre: "Pallet madera estándar", dim: "120 × 100 × 14", peso: "22 kg", cant: 12, rest: ["× no apila"] },
            { sku: "TB-555", nombre: "Tubo PVC 6m", dim: "600 × 12 × 12", peso: "8 kg", cant: 30, rest: ["× no rota", "⬒ apila"] },
            { sku: "MX-091", nombre: "Caja media mixta", dim: "60 × 40 × 30", peso: "12 kg", cant: 75, rest: ["⬒ apila"] },
          ].map((row, i) => (
            <div key={i} style={{ padding: "12px 16px", borderBottom: i < 3 ? `1px dashed ${HATCH}` : "none", display: "grid", gridTemplateColumns: "40px 2fr 1.4fr 0.8fr 0.8fr 1.2fr 60px", gap: 10, alignItems: "center" }}>
              <WobblyBox color={INK} fill={[accent, SAFIRA_YELLOW, SAFIRA_RED, "#666"][i] + "33"} radius={4} style={{ width: 26, height: 26 }}>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "center", height: "100%", fontFamily: '"Caveat", cursive', fontSize: 14, fontWeight: 700 }}>{String.fromCharCode(65 + i)}</div>
              </WobblyBox>
              <div>
                <Hand size={14} weight={600}>{row.nombre}</Hand>
                <div><Mono>{row.sku}</Mono></div>
              </div>
              <Hand size={13}>{row.dim}</Hand>
              <Hand size={13}>{row.peso}</Hand>
              <WobblyBox color={INK} radius={4} style={{ padding: "4px 10px", display: "inline-block", justifySelf: "start" }}>
                <Hand size={14} weight={600}>{row.cant}</Hand>
              </WobblyBox>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 4 }}>
                {row.rest.map(r => <Mono key={r} size={10} style={{ background: HATCH, padding: "2px 6px", borderRadius: 3 }}>{r}</Mono>)}
              </div>
              <Mono size={14} color={MUTED}>···</Mono>
            </div>
          ))}
          <div style={{ padding: "10px 16px", display: "flex", justifyContent: "space-between" }}>
            <Hand size={13} color={MUTED}>+ 8 productos más</Hand>
            <Hand size={13} weight={600}>Total: 165 unidades</Hand>
          </div>
        </WobblyBox>
      </div>
      <VarA_Footer accent={accent} />
    </div>
  );
}

// SCREEN 2 — Camión (cards)
function VarA_Camion({ accent = SAFIRA_ORANGE }) {
  const trucks = [
    { kind: "semi", nombre: "Semirremolque", dim: "13.6 × 2.45 × 2.7 m", vol: "90 m³", peso: "24 t", popular: true },
    { kind: "container", nombre: "Container 40' HC", dim: "12.0 × 2.35 × 2.7 m", vol: "76 m³", peso: "26 t" },
    { kind: "chasis", nombre: "Chasis con caja", dim: "7.2 × 2.40 × 2.5 m", vol: "43 m³", peso: "11 t" },
    { kind: "util", nombre: "Utilitario / Furgón", dim: "3.4 × 1.80 × 1.9 m", vol: "12 m³", peso: "1.2 t" },
  ];
  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100%", background: PAPER }}>
      <VarA_Header step={2} accent={accent} />
      <div style={{ flex: 1, padding: "24px 28px", display: "flex", flexDirection: "column", gap: 18, overflow: "auto" }}>
        <div>
          <SketchTitle size={26} accent={accent}>Elegí el camión</SketchTitle>
          <div style={{ marginTop: 6 }}><Hand size={13} color={MUTED}>Catálogo de unidades. Tocá para seleccionar — podés crear una unidad personalizada también.</Hand></div>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 16 }}>
          {trucks.map((t, i) => (
            <WobblyBox key={i} color={i === 0 ? accent : INK} fill={i === 0 ? accent + "0d" : "#fff"} strokeWidth={i === 0 ? 2.2 : 1.6} radius={8} style={{ padding: "18px 20px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 10 }}>
                <div>
                  <Hand size={18} weight={700}>{t.nombre}</Hand>
                  {t.popular && <div style={{ marginTop: 4 }}><Mono color={accent} size={10}>★ MÁS USADO</Mono></div>}
                </div>
                {i === 0 && (
                  <WobblyBox color={accent} fill={accent} radius={12} style={{ width: 24, height: 24 }}>
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", height: "100%", color: "#fff", fontSize: 14 }}>✓</div>
                  </WobblyBox>
                )}
              </div>
              <div style={{ display: "flex", justifyContent: "center", padding: "8px 0", marginBottom: 8 }}>
                <TruckSketch kind={t.kind} width={200} accent={accent} />
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 8, paddingTop: 10, borderTop: `1px dashed ${HATCH}` }}>
                <div><Mono size={10}>DIM</Mono><div><Hand size={12}>{t.dim}</Hand></div></div>
                <div><Mono size={10}>VOL</Mono><div><Hand size={12} weight={600}>{t.vol}</Hand></div></div>
                <div><Mono size={10}>CARGA MAX</Mono><div><Hand size={12} weight={600}>{t.peso}</Hand></div></div>
              </div>
            </WobblyBox>
          ))}
        </div>
        <WobblyBox color={MUTED} dashed radius={6} style={{ padding: "14px 18px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <Hand size={14} color={MUTED}>¿No está tu camión? Creá uno personalizado con dimensiones propias.</Hand>
          <SketchButton small>+ Crear unidad</SketchButton>
        </WobblyBox>
      </div>
      <VarA_Footer accent={accent} next="Calcular carga" />
    </div>
  );
}

// SCREEN 3 — Resultado (entra todo? + recomendación)
function VarA_Resultado({ accent = SAFIRA_ORANGE }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100%", background: PAPER }}>
      <VarA_Header step={3} accent={accent} />
      <div style={{ flex: 1, padding: "24px 28px", display: "flex", flexDirection: "column", gap: 20, overflow: "auto" }}>
        <SketchTitle size={26} accent={accent}>Resultado del cálculo</SketchTitle>

        {/* big verdict */}
        <WobblyBox color={accent} fill={accent + "0d"} strokeWidth={2.2} radius={8} style={{ padding: "22px 26px", display: "flex", alignItems: "center", gap: 20 }}>
          <Hex size={56} color={accent} fill={accent + "22"} strokeWidth={2.5} />
          <div style={{ flex: 1 }}>
            <Hand size={26} weight={700} color={accent}>Entra todo ✓</Hand>
            <div style={{ marginTop: 4 }}><Hand size={14}>165 de 165 unidades caben en el Semirremolque seleccionado.</Hand></div>
          </div>
        </WobblyBox>

        {/* metrics */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 14 }}>
          {[
            { label: "VOLUMEN USADO", val: "78 m³", sub: "de 90 m³ · 87%", ratio: 0.87 },
            { label: "PESO TOTAL", val: "18.4 t", sub: "de 24 t · 77%", ratio: 0.77 },
            { label: "TIEMPO ESTIMADO", val: "1h 20m", sub: "32 movimientos", ratio: null },
          ].map((m, i) => (
            <WobblyBox key={i} color={INK} fill="#fff" radius={6} style={{ padding: "14px 18px" }}>
              <Mono size={10}>{m.label}</Mono>
              <div style={{ marginTop: 6, marginBottom: 4 }}><Hand size={26} weight={700}>{m.val}</Hand></div>
              <Hand size={12} color={MUTED}>{m.sub}</Hand>
              {m.ratio !== null && (
                <div style={{ marginTop: 10, height: 6, background: HATCH, borderRadius: 3, overflow: "hidden" }}>
                  <div style={{ width: `${m.ratio * 100}%`, height: "100%", background: accent }} />
                </div>
              )}
            </WobblyBox>
          ))}
        </div>

        {/* recommendation */}
        <WobblyBox color={INK} fill="#fff" radius={6} style={{ padding: "20px 24px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 12 }}>
            <Annotation>★ Recomendación del sistema</Annotation>
          </div>
          <Hand size={16}>
            Conviene optimizar por <span style={{ color: accent, fontWeight: 700, textDecoration: "underline" }}>volumen</span>.
            Tus productos llenan más espacio que peso, así que el algoritmo va a priorizar empaquetar denso antes que distribuir carga.
          </Hand>
          <div style={{ marginTop: 16, display: "flex", gap: 10 }}>
            <WobblyBox color={accent} fill={accent} radius={4} strokeWidth={2}>
              <div style={{ padding: "8px 14px", display: "flex", alignItems: "center", gap: 8 }}>
                <div style={{ width: 14, height: 14, borderRadius: 7, background: "#fff", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <div style={{ width: 8, height: 8, borderRadius: 4, background: accent }} />
                </div>
                <Hand size={14} weight={600} style={{ color: "#fff" }}>Optimizar por volumen</Hand>
              </div>
            </WobblyBox>
            <WobblyBox color={INK} radius={4}>
              <div style={{ padding: "8px 14px", display: "flex", alignItems: "center", gap: 8 }}>
                <div style={{ width: 14, height: 14, borderRadius: 7, border: `1.5px solid ${INK}` }} />
                <Hand size={14}>Optimizar por peso (distribución)</Hand>
              </div>
            </WobblyBox>
          </div>
        </WobblyBox>
      </div>
      <VarA_Footer accent={accent} next="Generar render 3D" />
    </div>
  );
}

// SCREEN 4 — Render 3D
function VarA_Render({ accent = SAFIRA_ORANGE }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100%", background: PAPER }}>
      <VarA_Header step={4} accent={accent} />
      <div style={{ flex: 1, padding: "24px 28px", display: "flex", flexDirection: "column", gap: 16, overflow: "hidden" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
          <div>
            <SketchTitle size={26} accent={accent}>Así queda el camión</SketchTitle>
            <div style={{ marginTop: 6 }}><Hand size={13} color={MUTED}>Vista isométrica · podés rotar, hacer zoom y aislar productos.</Hand></div>
          </div>
          <div style={{ display: "flex", gap: 8 }}>
            <SketchButton small>Imprimir</SketchButton>
            <SketchButton small>Compartir link</SketchButton>
            <SketchButton small accent={accent}>Exportar PDF</SketchButton>
          </div>
        </div>

        {/* viewport */}
        <WobblyBox color={INK} fill="#fff" radius={6} style={{ flex: 1, position: "relative", overflow: "hidden", display: "flex" }}>
          {/* main 3d area */}
          <div style={{ flex: 1, position: "relative", display: "flex", alignItems: "center", justifyContent: "center", borderRight: `1.5px dashed ${HATCH}` }}>
            <IsoTruckCargo width={460} accent={accent} />
            {/* floating controls top-left */}
            <div style={{ position: "absolute", top: 14, left: 14, display: "flex", flexDirection: "column", gap: 6 }}>
              {["Frente", "Lateral", "Planta", "Iso"].map((v, i) => (
                <WobblyBox key={v} color={i === 3 ? accent : INK} fill={i === 3 ? accent + "22" : "#fff"} radius={4}>
                  <div style={{ padding: "6px 12px" }}><Hand size={12} weight={i === 3 ? 700 : 400}>{v}</Hand></div>
                </WobblyBox>
              ))}
            </div>
            {/* zoom bottom-right */}
            <div style={{ position: "absolute", bottom: 14, right: 14, display: "flex", gap: 6 }}>
              <WobblyBox color={INK} fill="#fff" radius={20} style={{ width: 32, height: 32 }}>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "center", height: "100%", fontSize: 18 }}>+</div>
              </WobblyBox>
              <WobblyBox color={INK} fill="#fff" radius={20} style={{ width: 32, height: 32 }}>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "center", height: "100%", fontSize: 18 }}>−</div>
              </WobblyBox>
            </div>
            <Annotation style={{ position: "absolute", top: 80, right: 30, transform: "rotate(-4deg)" }}>vista interactiva 3D ↗</Annotation>
          </div>

          {/* legend panel */}
          <div style={{ width: 220, padding: "16px 18px", display: "flex", flexDirection: "column", gap: 14 }}>
            <SketchTitle size={18}>Productos cargados</SketchTitle>
            {[
              { letra: "A", color: SAFIRA_ORANGE, nombre: "Caja chica", n: "48 / 48" },
              { letra: "B", color: SAFIRA_YELLOW, nombre: "Pallet madera", n: "12 / 12" },
              { letra: "C", color: "#666", nombre: "Tubo PVC", n: "30 / 30" },
              { letra: "D", color: SAFIRA_RED, nombre: "Caja mixta", n: "75 / 75" },
            ].map(p => (
              <div key={p.letra} style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <WobblyBox color={INK} fill={p.color + "55"} radius={3} style={{ width: 22, height: 22 }}>
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "center", height: "100%", fontFamily: '"Caveat", cursive', fontSize: 13, fontWeight: 700 }}>{p.letra}</div>
                </WobblyBox>
                <div style={{ flex: 1 }}>
                  <Hand size={13} weight={600}>{p.nombre}</Hand>
                  <div><Mono size={10}>{p.n}</Mono></div>
                </div>
              </div>
            ))}
            <div style={{ borderTop: `1px dashed ${HATCH}`, paddingTop: 12, marginTop: 4 }}>
              <Mono size={10}>CENTRO DE GRAVEDAD</Mono>
              <div style={{ marginTop: 4 }}><Hand size={13} weight={600}>OK · centrado</Hand></div>
            </div>
          </div>
        </WobblyBox>
      </div>
      <VarA_Footer accent={accent} next="Ver paso a paso" />
    </div>
  );
}

// SCREEN 5 — Paso a paso (lista numerada con miniaturas)
function VarA_Pasos({ accent = SAFIRA_ORANGE }) {
  const pasos = [
    { n: 1, txt: "Cargar 12 pallets de madera (B) al fondo, contra la pared frontal", peso: "264 kg" },
    { n: 2, txt: "Colocar 30 tubos PVC (C) acostados sobre los pallets, lado largo paralelo al eje", peso: "240 kg" },
    { n: 3, txt: "Apilar 75 cajas mixtas (D) en 3 niveles, alineadas a la izquierda", peso: "900 kg" },
    { n: 4, txt: "Llenar el espacio restante con 48 cajas chicas (A) en huecos disponibles", peso: "201 kg" },
    { n: 5, txt: "Cerrar puertas y verificar trabas. Trasladar a zona de despacho.", peso: "—" },
  ];
  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100%", background: PAPER }}>
      <VarA_Header step={5} accent={accent} />
      <div style={{ flex: 1, padding: "24px 28px", display: "flex", gap: 24, overflow: "hidden" }}>
        <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 16, overflow: "auto" }}>
          <div>
            <SketchTitle size={26} accent={accent}>Paso a paso</SketchTitle>
            <div style={{ marginTop: 6 }}><Hand size={13} color={MUTED}>Seguí los pasos en orden. Tocá un paso para ver la posición en el camión.</Hand></div>
          </div>
          {pasos.map((p, i) => (
            <WobblyBox key={p.n} color={i === 0 ? accent : INK} fill={i === 0 ? accent + "0d" : "#fff"} strokeWidth={i === 0 ? 2 : 1.6} radius={6} style={{ padding: "14px 18px", display: "flex", gap: 16, alignItems: "center" }}>
              <WobblyBox color={i === 0 ? accent : INK} fill={i === 0 ? accent : "transparent"} radius={20} style={{ width: 36, height: 36, flexShrink: 0 }}>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "center", height: "100%", fontFamily: '"Caveat", cursive', fontSize: 18, fontWeight: 700, color: i === 0 ? "#fff" : INK }}>{p.n}</div>
              </WobblyBox>
              <Hatched style={{ width: 70, height: 50, flexShrink: 0, borderRadius: 4 }} label="" />
              <div style={{ flex: 1 }}>
                <Hand size={15} weight={i === 0 ? 700 : 500}>{p.txt}</Hand>
                <div style={{ marginTop: 4 }}><Mono>peso parcial: {p.peso}</Mono></div>
              </div>
              {i === 0 && <Annotation>← actual</Annotation>}
            </WobblyBox>
          ))}
        </div>
        {/* mini 3D side */}
        <div style={{ width: 280, display: "flex", flexDirection: "column", gap: 12 }}>
          <SketchTitle size={16}>Posición actual</SketchTitle>
          <WobblyBox color={INK} fill="#fff" radius={6} style={{ padding: 10, height: 200 }}>
            <Hatched style={{ width: "100%", height: "100%", borderRadius: 4 }} label="MINIATURA 3D · paso 1" />
          </WobblyBox>
          <WobblyBox color={INK} fill="#fff" radius={6} style={{ padding: "12px 16px" }}>
            <Mono size={10}>PROGRESO</Mono>
            <div style={{ marginTop: 4 }}><Hand size={20} weight={700}>1 / 5</Hand></div>
            <div style={{ marginTop: 10, height: 6, background: HATCH, borderRadius: 3 }}>
              <div style={{ width: "20%", height: "100%", background: accent, borderRadius: 3 }} />
            </div>
          </WobblyBox>
          <SketchButton primary accent={accent}>✓ Marcar paso completo</SketchButton>
        </div>
      </div>
      <VarA_Footer accent={accent} next="Finalizar carga" lastStep />
    </div>
  );
}

Object.assign(window, { VarA_Productos, VarA_Camion, VarA_Resultado, VarA_Render, VarA_Pasos });
