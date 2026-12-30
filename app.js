{
  const $ = s => document.querySelector(s);
  const vista = $("#vista");
  const LLAVE = "visora-resultados";
  const esc = t => String(t).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
  const mezclar = a => {
    a = [...a];
    for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
    return a;
  };

  // --- Imágenes: foto si existe, dibujo si no hay o si falla la carga ---
  const imagen = (cat, n, clase = "") => {
    const it = cat.items[n];
    const dentro = it.foto ? `<img src="${esc(it.foto)}" alt="" data-n="${n}" data-dibujo="${esc(it.dibujo || "")}">` : DIBUJOS[it.dibujo](n);
    return `<span class="img ${clase}${cat.completas ? " completa" : ""}">${dentro}</span>`;
  };
  document.addEventListener("error", e => {
    const d = e.target.dataset?.dibujo;
    if (d) e.target.parentNode.innerHTML = DIBUJOS[d](+e.target.dataset.n);
  }, true);

  const pintar = (html, avance = 0, paso = "") => {
    vista.innerHTML = html;
    $("#avance i").style.width = avance * 100 + "%";
    $("#paso").textContent = paso;
    const h = vista.querySelector("h1");
    h.tabIndex = -1;
    h.focus({ preventScroll: true });
    scrollTo(0, 0);
  };

  // --- Guardado en este navegador ---
  let memoria = [];
  const leer = () => { try { return JSON.parse(localStorage.getItem(LLAVE)) || []; } catch { return memoria; } };
  const guardar = lista => { memoria = lista; try { localStorage.setItem(LLAVE, JSON.stringify(lista)); } catch { /* queda en memoria */ } };

  // --- Código: posiciones elegidas en orden, por categoría, más un control ---
  const control = t => ([...t].reduce((s, c, i) => s + c.charCodeAt(0) * (i + 3), 0) % 36).toString(36).toUpperCase();
  const codificar = eleccion => {
    const t = CATEGORIAS.map(c => eleccion[c.id].map(n => n.toString(36)).join("")).join("-").toUpperCase();
    return `VX-${t}-${control(t)}`;
  };
  const descifrar = texto => {
    const m = texto.toUpperCase().match(/VX((?:-[0-9A-Z]+)+)-([0-9A-Z])(?![0-9A-Z-])/);
    if (!m || control(m[1].slice(1)) !== m[2]) return null;
    const partes = m[1].slice(1).split("-");
    if (partes.length !== CATEGORIAS.length) return null;
    const eleccion = {};
    for (const [i, c] of CATEGORIAS.entries()) {
      eleccion[c.id] = [...partes[i]].map(x => parseInt(x, 36));
      if (eleccion[c.id].some(n => !c.items[n])) return null;
    }
    return eleccion;
  };

  // --- Recorrido ---
  let turno = 0; // invalida temporizadores al cambiar de pantalla
  const inicio = () => {
    const mio = ++turno;
    pintar(`<h1>Confirma que eres una persona</h1><p>Completa esta verificación para entrar a la página.</p>
      <button class="robot" id="robot" type="button"><i></i><span>No soy un robot</span></button>`);
    $("#robot").onclick = e => {
      const b = e.currentTarget;
      b.disabled = true;
      b.classList.add("cargando");
      b.lastElementChild.textContent = "Comprobando…";
      setTimeout(() => { if (mio === turno) comenzar(); }, 1300);
    };
  };

  const comenzar = () => {
    const eleccion = {};
    const pasos = CATEGORIAS.flatMap(c => [
      ...mezclar(c.items.keys()).slice(0, c.identificar).map(n => ({ c, n })),
      { c },
    ]);
    const ir = i => {
      if (i === pasos.length) return final(eleccion);
      const { c, n } = pasos[i];
      const marco = [i / pasos.length, `${i + 1} de ${pasos.length}`];
      n === undefined ? elegir(c, marco, sel => { eleccion[c.id] = sel; ir(i + 1); }) : identificar(c, n, marco, () => ir(i + 1));
    };
    ir(0);
  };

  const identificar = (c, n, marco, sigue) => {
    const it = c.items[n], bien = it[c.opcion];
    const otras = mezclar(new Set(c.items.map(x => x[c.opcion]).filter(x => x !== bien))).slice(0, 3);
    pintar(`<h1>${esc(c.pregunta)}</h1><p>Tu respuesta ayuda a entrenar el modelo de reconocimiento.</p>
      ${imagen(c, n, "grande")}${it.artista ? `<p class="pie"><strong>${esc(it.nombre)}</strong>, ${esc(it.artista)}</p>` : ""}
      <div class="opciones">${mezclar([bien, ...otras]).map(o => `<button type="button">${esc(o)}</button>`).join("")}</div>`, ...marco);
    vista.querySelectorAll(".opciones button").forEach(b => { b.onclick = sigue; });
  };

  const elegir = (c, marco, sigue) => {
    const sel = [], max = AJUSTES.maximo;
    pintar(`<h1>${esc(c.elegir)}</h1><p>Marca hasta ${max}, empezando por la mejor. Se usan para crear recomendaciones para el cliente.</p>
      <div class="rejilla${c.completas ? " doble" : ""}">${mezclar(c.items.keys()).map(n => `<button type="button" aria-pressed="false" data-n="${n}">${imagen(c, n)}${esc(c.items[n].nombre)}${c.items[n].artista ? `<small>${esc(c.items[n].artista)}</small>` : ""}</button>`).join("")}</div>
      <div class="pila"><button class="btn" id="seguir" type="button" disabled>Verificar</button></div>`, ...marco);
    const botones = vista.querySelectorAll(".rejilla button");
    botones.forEach(b => {
      b.onclick = () => {
        const n = +b.dataset.n, i = sel.indexOf(n);
        if (i >= 0) sel.splice(i, 1);
        else if (sel.length < max) sel.push(n);
        else return;
        botones.forEach(x => {
          const p = sel.indexOf(+x.dataset.n);
          x.setAttribute("aria-pressed", p >= 0);
          x.querySelector("b")?.remove();
          if (p >= 0) x.insertAdjacentHTML("beforeend", `<b>${p + 1}</b>`);
        });
        $("#seguir").disabled = !sel.length;
      };
    });
    $("#seguir").onclick = () => sigue(sel);
  };

  const final = eleccion => {
    const codigo = codificar(eleccion);
    guardar([{ codigo, fecha: Date.now() }, ...leer()]);
    const texto = encodeURIComponent(`Mi código de verificación es ${codigo}`);
    pintar(`<h1>Verificación completa</h1><p>Para activar tu acceso, envía este código a la persona que te compartió el enlace.</p>
      <div class="codigo">${codigo}</div>
      <div class="pila"><a class="btn" target="_blank" rel="noopener" href="https://wa.me/${AJUSTES.whatsapp}?text=${texto}">Enviar por WhatsApp</a>
      <button class="btn claro" id="copiar" type="button">Copiar código</button></div>`, 1, "Listo");
    $("#copiar").onclick = async e => {
      const b = e.currentTarget;
      try { await navigator.clipboard.writeText(codigo); b.textContent = "Código copiado"; }
      catch { b.textContent = "Mantén presionado el código para copiarlo"; }
    };
  };

  // --- Panel oculto: 5 toques al logo, o #panel al final de la dirección ---
  let abierto = false;
  const panel = () => {
    turno++;
    if (abierto) return resultados();
    pintar(`<h1>Panel de servicio</h1><form id="f"><label for="clave">Clave</label><input id="clave" type="password" inputmode="numeric" autocomplete="off">
      <p class="error" role="alert"></p><button class="btn">Entrar</button></form>`, 0, "Servicio");
    $("#f").onsubmit = e => {
      e.preventDefault();
      if ($("#clave").value === AJUSTES.clave) { abierto = true; resultados(); }
      else $(".error").textContent = "Clave incorrecta.";
    };
  };

  const resultados = () => {
    const lista = leer();
    const bloques = lista.map((r, i) => {
      const el = descifrar(r.codigo);
      return `<article class="res"><div class="fila"><span>${esc(new Date(r.fecha).toLocaleString("es", { dateStyle: "medium", timeStyle: "short" }))}<br>${esc(r.codigo)}</span><button type="button" data-borrar="${i}">Borrar</button></div>
        ${el ? CATEGORIAS.map(c => `<h2>${esc(c.nombre)}</h2><ol>${el[c.id].map((n, p) => `<li>${imagen(c, n)}<strong>${p + 1}.</strong> ${esc(c.items[n].nombre)}</li>`).join("")}</ol>`).join("") : "<p>Este código ya no coincide con las listas de datos.js.</p>"}</article>`;
    }).join("");
    pintar(`<h1>Respuestas</h1><p>Pega aquí el código que te enviaron. Las verificaciones hechas en este dispositivo aparecen solas.</p>
      <form id="f"><label for="cod">Código recibido</label><input id="cod" autocomplete="off" autocapitalize="characters" placeholder="VX-…">
      <p class="error" role="alert"></p><button class="btn">Ver respuestas</button></form>
      <div class="pila"><button class="btn claro" id="salir" type="button">Volver a la verificación</button></div>
      ${bloques || `<p class="res">Todavía no hay respuestas.</p>`}`, 0, "Servicio");
    $("#f").onsubmit = e => {
      e.preventDefault();
      const el = descifrar($("#cod").value);
      if (!el) { $(".error").textContent = "Código no válido. Revisa que esté completo."; return; }
      const codigo = codificar(el);
      guardar([{ codigo, fecha: Date.now() }, ...leer().filter(r => r.codigo !== codigo)]);
      resultados();
    };
    vista.querySelectorAll("[data-borrar]").forEach(b => {
      b.onclick = () => {
        if (!b.dataset.seguro) { b.dataset.seguro = 1; b.textContent = "¿Seguro? Borrar"; return; }
        guardar(leer().filter((_, i) => i !== +b.dataset.borrar));
        resultados();
      };
    });
    $("#salir").onclick = () => {
      abierto = false;
      if (location.hash) history.replaceState(null, "", location.pathname + location.search);
      inicio();
    };
  };

  let toques = 0, reloj;
  $("#marca").onclick = () => {
    clearTimeout(reloj);
    reloj = setTimeout(() => { toques = 0; }, 1500);
    if (++toques === 5) { toques = 0; panel(); }
  };
  addEventListener("hashchange", () => { if (location.hash === "#panel") panel(); });

  $("#marca span").textContent = AJUSTES.marca;
  location.hash === "#panel" ? panel() : inicio();
}
