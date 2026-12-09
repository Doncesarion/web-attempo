// Publicación en Instagram (@attempo.app) con la API oficial de Meta.
// Lo corre la GitHub Action .github/workflows/instagram.yml. El token NUNCA va en el repo:
// llega como secreto IG_TOKEN.
//
// ACCION=probar    -> revisa la cuenta y el límite de publicación; si hay PIEZA, valida sus archivos. No publica nada.
// ACCION=publicar  -> publica la PIEZA (exige CONFIRMAR igual al nombre de la pieza).
import { readFileSync, existsSync, statSync, appendFileSync } from "node:fs";
import { join, extname } from "node:path";

const {
  IG_TOKEN,
  IG_USER_ID = "17841425045716628",
  GRAPH_HOST = "graph.facebook.com",
  GRAPH_VERSION = "v25.0",
  ACCION = "probar",
  PIEZA = "",
  CONFIRMAR = "",
  RAW_BASE = "", // https://raw.githubusercontent.com/<repo>/<sha>  (el repo es público)
  GITHUB_STEP_SUMMARY,
} = process.env;

const API = `https://${GRAPH_HOST}/${GRAPH_VERSION}`;
const VIDEO = new Set([".mp4", ".mov"]);
const IMAGEN = new Set([".jpg", ".jpeg", ".png"]);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function resumen(linea) {
  console.log(linea);
  if (GITHUB_STEP_SUMMARY) appendFileSync(GITHUB_STEP_SUMMARY, linea + "\n");
}
function fallar(msg) {
  resumen(`❌ ${msg}`);
  process.exit(1);
}

async function graph(path, { method = "GET", params } = {}) {
  const url = new URL(API + path);
  const opts = { method, headers: { Authorization: `Bearer ${IG_TOKEN}` } };
  if (params && method === "GET") for (const [k, v] of Object.entries(params)) url.searchParams.set(k, v);
  if (params && method !== "GET") opts.body = new URLSearchParams(params);
  const res = await fetch(url, opts);
  const json = await res.json().catch(() => ({}));
  if (!res.ok || json.error) {
    const e = json.error || {};
    throw new Error(`${method} ${path}: ${e.message || res.status} (code ${e.code ?? "?"}, subcode ${e.error_subcode ?? "-"})`);
  }
  return json;
}

async function probarCuenta() {
  const cuenta = await graph(`/${IG_USER_ID}`, { params: { fields: "username,name,media_count,followers_count" } });
  const limite = await graph(`/${IG_USER_ID}/content_publishing_limit`, { params: { fields: "quota_usage,config" } });
  const cfg = limite.data?.[0] || {};
  resumen(`## Conexión con Instagram OK`);
  resumen(`- Cuenta: @${cuenta.username} (${cuenta.name ?? "sin nombre"})`);
  resumen(`- Publicaciones: ${cuenta.media_count} · Seguidores: ${cuenta.followers_count ?? "?"}`);
  resumen(`- Publicaciones por API en las últimas 24 h: ${cfg.quota_usage ?? "?"} de ${cfg.config?.quota_total ?? "?"}`);
  try {
    const yo = await graph(`/me`, { params: { fields: "id,name" } });
    const perms = await graph(`/me/permissions`);
    resumen(`- Token de: ${yo.name} (${yo.id})`);
    resumen(`- Permisos del token: ${(perms.data || []).map((x) => `${x.permission}=${x.status}`).join(", ")}`);
  } catch (e) {
    resumen(`- No pude leer los permisos del token: ${e.message}`);
  }
  return cuenta;
}

function leerPieza(nombre) {
  if (!/^[a-z0-9][a-z0-9-]*$/.test(nombre)) fallar(`Nombre de pieza inválido: «${nombre}»`);
  const dir = join("instagram", "piezas", nombre);
  const archivoJson = join(dir, "pieza.json");
  if (!existsSync(archivoJson)) fallar(`No existe ${archivoJson}`);
  const p = JSON.parse(readFileSync(archivoJson, "utf8"));
  const captionTxt = join(dir, "caption.txt");
  p.caption = existsSync(captionTxt) ? readFileSync(captionTxt, "utf8").trim() : (p.caption || "").trim();
  p.dir = dir;

  const tipos = ["reel", "imagen", "carrusel", "historia"];
  if (!tipos.includes(p.tipo)) fallar(`tipo debe ser uno de: ${tipos.join(", ")}`);
  if (!Array.isArray(p.archivos) || p.archivos.length === 0) fallar("Falta la lista «archivos»");
  for (const a of [...p.archivos, ...(p.portada ? [p.portada] : [])]) {
    const ruta = join(dir, a);
    if (!existsSync(ruta)) fallar(`No existe el archivo ${ruta}`);
    const ext = extname(a).toLowerCase();
    if (!VIDEO.has(ext) && !IMAGEN.has(ext)) fallar(`Formato no soportado: ${a} (usa jpg, png, mp4 o mov)`);
  }
  if (p.tipo === "reel" && (p.archivos.length !== 1 || !VIDEO.has(extname(p.archivos[0]).toLowerCase())))
    fallar("Un reel lleva exactamente un video (mp4/mov)");
  if (p.tipo === "imagen" && (p.archivos.length !== 1 || !IMAGEN.has(extname(p.archivos[0]).toLowerCase())))
    fallar("Una imagen lleva exactamente un jpg/png");
  if (p.tipo === "carrusel" && (p.archivos.length < 2 || p.archivos.length > 10)) fallar("Un carrusel lleva de 2 a 10 archivos");
  if (p.tipo === "historia" && p.archivos.length !== 1) fallar("Una historia lleva un solo archivo");
  if (p.tipo !== "historia" && !p.caption) fallar("Falta el texto (caption.txt o «caption»)");
  if (p.caption.length > 2200) fallar(`El texto tiene ${p.caption.length} caracteres (máximo 2.200)`);
  const hashtags = (p.caption.match(/#[\p{L}\p{N}_]+/gu) || []).length;
  if (hashtags > 30) fallar(`El texto tiene ${hashtags} hashtags (máximo 30)`);

  resumen(`## Pieza «${nombre}» válida`);
  resumen(`- Tipo: ${p.tipo} · Archivos: ${p.archivos.map((a) => `${a} (${(statSync(join(dir, a)).size / 1e6).toFixed(1)} MB)`).join(", ")}`);
  if (p.portada) resumen(`- Portada: ${p.portada}`);
  resumen(`- Texto (${p.caption.length} caracteres, ${hashtags} hashtags):\n\n\`\`\`\n${p.caption}\n\`\`\``);
  return p;
}

function urlPublica(p, archivo) {
  if (!RAW_BASE) fallar("Falta RAW_BASE para armar la URL pública de las imágenes");
  return `${RAW_BASE}/${p.dir}/${archivo}`.replace(/ /g, "%20");
}

// Video: subida directa del archivo (no necesita URL pública).
async function subirVideo(contenedorId, ruta) {
  const datos = readFileSync(ruta);
  const res = await fetch(`https://rupload.facebook.com/ig-api-upload/${GRAPH_VERSION}/${contenedorId}`, {
    method: "POST",
    headers: { Authorization: `OAuth ${IG_TOKEN}`, offset: "0", file_size: String(datos.length) },
    body: datos,
  });
  const json = await res.json().catch(() => ({}));
  if (!res.ok || json.success === false) throw new Error(`Subida del video falló: ${JSON.stringify(json.debug_info || json)}`);
}

async function esperarListo(id) {
  for (let i = 0; i < 60; i++) {
    const { status_code, status } = await graph(`/${id}`, { params: { fields: "status_code,status" } });
    if (status_code === "FINISHED") return;
    if (status_code === "ERROR" || status_code === "EXPIRED") throw new Error(`Contenedor ${id}: ${status_code} ${status || ""}`);
    await sleep(10_000);
  }
  throw new Error(`Contenedor ${id} no terminó de procesarse en 10 minutos`);
}

async function crearContenedor(p, archivo, extra) {
  const ext = extname(archivo).toLowerCase();
  if (VIDEO.has(ext)) {
    try {
      const { id } = await graph(`/${IG_USER_ID}/media`, { method: "POST", params: { ...extra, upload_type: "resumable" } });
      await subirVideo(id, join(p.dir, archivo));
      return id;
    } catch (e) {
      resumen(`- Subida directa falló (${e.message}); reintento con la URL pública del video`);
      const { id } = await graph(`/${IG_USER_ID}/media`, { method: "POST", params: { ...extra, video_url: urlPublica(p, archivo) } });
      return id;
    }
  }
  const { id } = await graph(`/${IG_USER_ID}/media`, { method: "POST", params: { ...extra, image_url: urlPublica(p, archivo) } });
  return id;
}

async function publicar(p) {
  let contenedor;
  if (p.tipo === "reel") {
    const extra = { media_type: "REELS", caption: p.caption, share_to_feed: String(p.compartir_en_feed !== false) };
    if (p.portada) extra.cover_url = urlPublica(p, p.portada);
    if (p.thumb_offset_ms) extra.thumb_offset = String(p.thumb_offset_ms);
    if (p.nombre_audio) extra.audio_name = p.nombre_audio;
    if (p.ubicacion_id) extra.location_id = String(p.ubicacion_id);
    if (p.colaboradores?.length) extra.collaborators = JSON.stringify(p.colaboradores);
    contenedor = await crearContenedor(p, p.archivos[0], extra);
  } else if (p.tipo === "imagen") {
    const extra = { caption: p.caption };
    if (p.colaboradores?.length) extra.collaborators = JSON.stringify(p.colaboradores);
    contenedor = await crearContenedor(p, p.archivos[0], extra);
  } else if (p.tipo === "historia") {
    const esVideo = VIDEO.has(extname(p.archivos[0]).toLowerCase());
    contenedor = await crearContenedor(p, p.archivos[0], { media_type: "STORIES" });
    if (!esVideo) resumen("- Historia de imagen creada");
  } else {
    const hijos = [];
    for (const a of p.archivos) {
      const esVideo = VIDEO.has(extname(a).toLowerCase());
      const id = await crearContenedor(p, a, { is_carousel_item: "true", ...(esVideo ? { media_type: "VIDEO" } : {}) });
      await esperarListo(id);
      hijos.push(id);
    }
    const extra = { media_type: "CAROUSEL", children: hijos.join(","), caption: p.caption };
    if (p.colaboradores?.length) extra.collaborators = JSON.stringify(p.colaboradores);
    ({ id: contenedor } = await graph(`/${IG_USER_ID}/media`, { method: "POST", params: extra }));
  }
  await esperarListo(contenedor);
  const { id } = await graph(`/${IG_USER_ID}/media_publish`, { method: "POST", params: { creation_id: contenedor } });
  const { permalink } = await graph(`/${id}`, { params: { fields: "permalink" } }).catch(() => ({}));
  resumen(`## ✅ Publicado`);
  resumen(`- ${permalink || `id ${id}`}`);
}


// Solo lectura: métricas de las últimas publicaciones y de la cuenta.
async function metricas() {
  const { data = [] } = await graph(`/${IG_USER_ID}/media`, {
    params: { fields: "id,caption,media_type,media_product_type,permalink,timestamp,like_count,comments_count", limit: "10" },
  });
  resumen(`\n## Métricas por publicación`);
  const nombres = ["views", "reach", "likes", "comments", "shares", "saved", "total_interactions", "ig_reels_avg_watch_time", "ig_reels_video_view_total_time", "profile_visits", "follows"];
  for (const m of data) {
    resumen(`\n### ${m.timestamp} · ${m.media_product_type}/${m.media_type} · ${m.permalink}`);
    resumen(`- like_count ${m.like_count} · comments_count ${m.comments_count}`);
    for (const n of nombres) {
      try {
        const r = await graph(`/${m.id}/insights`, { params: { metric: n } });
        const v = r.data?.[0]?.values?.[0]?.value ?? r.data?.[0]?.total_value?.value;
        resumen(`- ${n}: ${JSON.stringify(v)}`);
      } catch (e) { resumen(`- ${n}: (no disponible: ${e.message.slice(0, 120)})`); }
    }
  }
  resumen(`\n## Cuenta (últimos 3 días)`);
  const since = Math.floor(Date.now() / 1000) - 3 * 86400;
  for (const n of ["reach", "views", "profile_views", "accounts_engaged", "total_interactions", "follows_and_unfollows", "website_clicks"]) {
    try {
      const r = await graph(`/${IG_USER_ID}/insights`, { params: { metric: n, period: "day", metric_type: "total_value", since: String(since), until: String(Math.floor(Date.now() / 1000)) } });
      resumen(`- ${n}: ${JSON.stringify(r.data?.[0]?.total_value ?? r.data?.[0]?.values)}`);
    } catch (e) { resumen(`- ${n}: (no disponible: ${e.message.slice(0, 120)})`); }
  }
}

if (!IG_TOKEN) fallar("Falta el secreto IG_TOKEN en el repositorio (Settings → Secrets and variables → Actions)");
try {
  await probarCuenta();
  const pieza = PIEZA ? leerPieza(PIEZA.trim()) : null;
  if (ACCION === "publicar") {
    if (!pieza) fallar("Para publicar hay que indicar la pieza");
    if (CONFIRMAR.trim() !== PIEZA.trim()) fallar("Para publicar, escribe en «confirmar» el mismo nombre de la pieza");
    await publicar(pieza);
  } else {
    if (process.env.METRICAS !== "no") await metricas();
    resumen(`\nModo prueba: no se publicó nada.`);
  }
} catch (e) {
  fallar(e.message);
}
