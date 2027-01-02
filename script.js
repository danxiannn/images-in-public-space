/* =====================================================
   1. 内容：你只需要改这一部分
   ===================================================== */
const TITRE = "IMAGES IN PUBLIC SPACE";

const SECTIONS = [
  { num: "01/", titre: "Représenter", couleur: "#8c8a5c",
    groupes: ["Pouvoir et souveraineté", "Représentation collective", "Absence et contre-visualité"] },
  { num: "02/", titre: "Identifier", couleur: "#a8694a",
    groupes: ["Identité collective", "Identité territoriale", "Diffusion et coordination"] },
  { num: "03/", titre: "Occuper", couleur: "#5f7f8c",
    groupes: ["Prolifération publicitaire", "Régulation et retrait", "Détournement et résistance"] },
];

/* image  : 图片路径，例如 "images/louis.jpg"。空着就显示色块
   groupe : 必须和上面 groupes 里的名字一模一样
   mots   : 关键词，拼写要统一，下方的关键词列表会自动生成 */
const IMAGES = [
  { titre: "Portrait du roi", image: "images/LouisXIV.jpg", groupe: "Pouvoir et souveraineté", mots: ["Visibilité", "Contrôle"] },
  { titre: "Armoiries",
      image: "images/armoiries.jpg", autres: ["images/armoiries2.jpg"],
      groupe: "Pouvoir et souveraineté", mots: ["Identité", "Visibilité"] },
  { titre: "Révolution orange", annee: "2004-2005", lieu:"Kyiv, Ukraine", image: "images/revoOrange.jpg", groupe: "Représentation collective", mots: ["Identité", "Résistance", "Coordination"] },
  { titre: "Mouvement des parapluies", annee: "28 avril 2019",lieu:"Hong Kong", image: "images/parapluie.jpg", groupe: "Représentation collective", mots: ["Visibilité", "Résistance", "Communauté"] },
  { titre: "Black Bloc", annee: "Années 1980", 
      image: "images/blackBlock2.jpg", autres: ["images/blackBlock.jpg"],
      lieu:"Allemagne, puis international",groupe: "Représentation collective", mots: ["Absence", "Résistance", "Coordination"] },
  { titre: "Blank Placard Dance", annee: "1967", image: "images/blankPlacard.jpg", groupe: "Absence et contre-visualité", mots: ["Blanc", "Absence", "Résistance"] },
  { titre: "Le blanc envahit la ville — Fred Forest", annee: "octobre 1973",lieu:"São Paulo", image: "images/blancEnvahit.jpg", groupe: "Absence et contre-visualité", mots: ["Blanc", "Absence", "Résistance"] },
  { titre: "Feuilles blanches", annee: "2017-2022", image: "images/Russie.jpg", lieu:"Russie", groupe: "Absence et contre-visualité", mots: ["Blanc", "Absence", "Contrôle"] },

  { titre: "Clubs sportifs", 
      image: "images/sportif1.jpg", autres: ["images/sportif2.jpg", "images/sportif3.jpg"],
      groupe: "Identité collective", mots: ["Identité", "Communauté"] },
  { titre: "Groupes de fans",
      image: "images/fans1.jpg", autres: ["images/fans2.jpg", "images/fans3.jpg"],
      groupe: "Identité collective", mots: ["Communauté", "Coordination"] },
  { titre: "JO de Londres", annee: "2012", 
      image: "images/JOLondre.jpg", autres: ["images/JOLondre2.jpg"],
      groupe: "Identité territoriale", mots: ["Branding", "Coordination"] },
  { titre: "I amsterdam", annee: "2004", image: "images/amsterdam.jpg", groupe: "Identité territoriale", mots: ["Branding", "Identité"] },
  { titre: "Starbucks", annee: "", image: "images/starbucks.jpg", groupe: "Diffusion et coordination", mots: ["Branding", "Ubiquité"] },
  // { titre: "Templates visuels", annee: "", image: "", groupe: "Diffusion et coordination", mots: ["Ubiquité", "Coordination"] },

  { titre: "Los Angeles",
     image: "images/LA.jpg", autres: ["images/LA1.jpg", "images/LA2.jpg"], 
     groupe: "Prolifération publicitaire", mots: ["Publicité", "Saturation", "Ubiquité"] },
  { titre: "Cidade Limpa, São Paulo", annee: "2007", 
      image: "images/CidadeLimpa.jpg", autres: ["images/CidadeLimpa2.jpg"],
      groupe: "Régulation et retrait", mots: ["Blanc", "Publicité", "Contrôle"] },
  { titre: "Grenoble, retrait des panneaux", annee: "2015-2020", 
      image: "images/grenoble1.jpg", autres: ["images/grenoble2.jpg", "images/grenoble3.jpg", "images/grenoble4.jpg"],
      groupe: "Régulation et retrait", mots: ["Publicité", "Contrôle"] },
  { titre: "Interdiction des panneaux", annee: "2009", 
      image: "images/Chennai.jpg", autres: ["images/Chennai2.jpg"],
      lieu:"Chennai, Inde", groupe: "Régulation et retrait", mots: ["Publicité", "Contrôle"] },
  { titre: "Re+Public - NO AD", annee: "2014", auteur:"Re+Public, PublicAdCampaign、The Heavy Projects、Jowy Romano(Subway Art Blog)", lieu: "New York", image: "images/RePublic.jpg", source: "https://www.republiclab.com/no-ad/#google_vignette", groupe: "Détournement et résistance", mots: ["Publicité", "Résistance"] },
  { titre: "Tokyo No Ads, Nicolas Damiens", annee: "2015", 
      image: "images/tokyonoads.jpg", autres: ["images/tokyonoads2.jpg", "images/tokyonoads3.jpg"],
      source:"https://www.nicolasdamiens.com/project/tokyo-no-ads/",
      groupe: "Détournement et résistance", mots: ["Blanc", "Absence", "Publicité"] },
  { titre: "Mobstr, Buy more pointless stuff", annee: "10 février 2016", 
      image: "images/Mobstr1.jpg", 
      source:"https://www.mobstr.org/",
      groupe: "Détournement et résistance", mots: ["Publicité", "Résistance"] },
  { titre: "The joy of not being sold anything", auteur: "Banksy", annee: "2007", Lieu: "Londres", image: "images/banksyJoy.jpg", groupe: "Détournement et résistance", mots: ["Publicité", "Résistance"] },
  { titre: "Another crap advert", auteur: "Banksy", annee: "2002-2015", Lieu: "Londres", image: "images/banksyAD.jpg", groupe: "Détournement et résistance", mots: ["Publicité", "Résistance"] },
];

/* =====================================================
   2. 手感：想调速度和大小改这里
   ===================================================== */
const VITESSE = 28;    // 每秒移动多少像素，越大越快
const DENSITE = 0.2;   // 图片占画面的比例，越大图越大
const TAILLE_MAX = 260; // 图片最大尺寸

/* =====================================================
   3. 下面是程序，一般不用改
   ===================================================== */
const $ = id => document.getElementById(id);
const el = (tag, cls, texte) => {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (texte !== undefined) e.textContent = texte;
  return e;
};
const scene = $("scene"), lignes = $("lignes"), detail = $("detail");
let filtre = { type: "tout" };   // 当前选中的层级
let classe = matchMedia("(prefers-reduced-motion: reduce)").matches; // true = 整理状态
let survol = null;               // 鼠标停在哪张图上
let W = 0, H = 0;

/* --- 图片或色块 --- */
function creerVue(o) {
  const bloc = el("div", "vue");
  bloc.style.background = o.section.couleur;
  if (!o.image) return bloc;
  const img = el("img", "vue");
  img.alt = o.titre; img.draggable = false;
  img.onload = () => { o.r = img.naturalWidth / img.naturalHeight; placer(); };
  img.onerror = () => img.replaceWith(bloc);   // 路径写错时退回色块
  img.src = o.image;
  return img;
}

/* --- Riso：把图片重新印成单色 --- */
const CONTRASTE = 1.4, LUMIERE = 1.1, GRAIN = .22;   // 对比、亮度、颗粒多少
const couleurCss = nom => {                          // 读取 CSS 里的颜色
  const c = document.createElement("canvas").getContext("2d");
  c.fillStyle = getComputedStyle(document.documentElement).getPropertyValue(nom).trim();
  c.fillRect(0, 0, 1, 1);
  return c.getImageData(0, 0, 1, 1).data;
};
function imprimer(img, toile) {
  try {
    const encre = couleurCss("--riso"), papier = couleurCss("--riso-papier");
    const k = Math.min(1, 480 / Math.max(img.naturalWidth, img.naturalHeight));
    const w = toile.width = Math.round(img.naturalWidth * k), h = toile.height = Math.round(img.naturalHeight * k);
    const c = toile.getContext("2d");
    c.fillStyle = "#fff"; c.fillRect(0, 0, w, h);
    c.drawImage(img, 0, 0, w, h);
    const px = c.getImageData(0, 0, w, h), d = px.data;
    const g = 2, lg = Math.ceil(w / g);              // 颗粒大小
    const bruit = Array.from({ length: lg * Math.ceil(h / g) }, () => Math.random() < GRAIN ? .4 : 0);
    for (let i = 0; i < d.length; i += 4) {
      const n = i / 4, x = n % w, y = (n - x) / w;
      let v = (d[i] * .21 + d[i + 1] * .72 + d[i + 2] * .07) / 255;           // 变成灰度
      v = Math.min(1, Math.max(0, ((v - .5) * CONTRASTE + .5) * LUMIERE));
      v += (1 - v) * bruit[Math.floor(y / g) * lg + Math.floor(x / g)];       // 加颗粒
      for (let j = 0; j < 3; j++) d[i + j] = encre[j] + (papier[j] - encre[j]) * v;
    }
    c.putImageData(px, 0, 0);
  } catch (e) { toile.remove(); }                    // 不成功就显示原图
}

/* --- 创建所有图片 --- */
const ratios = [1.45, 1, 0.75, 1.33, 1.6, 0.8];
IMAGES.forEach((o, i) => {
  o.num = String(i + 1).padStart(2, "0");
  o.section = SECTIONS.find(s => s.groupes.includes(o.groupe));
  if (!o.section) throw new Error("groupe introuvable : " + o.groupe);
  o.r = ratios[i % ratios.length];
  const a = Math.random() * Math.PI * 2;
  o.vx = Math.cos(a) * VITESSE; o.vy = Math.sin(a) * VITESSE;
  o.w = o.h = 10; o.visible = true;
  o.el = el("button", "image");
  o.el.setAttribute("aria-label", o.titre);
  // o.el.append(creerVue(o), el("span", "num", o.num), el("span", "legende", o.titre));
  // o.el.onpointerenter = o.el.onfocus = () => { survol = o; majMenu(); };
    const vue = creerVue(o), riso = el("canvas", "riso");
  vue.addEventListener("load", () => imprimer(vue, riso));
  o.el.append(vue, riso, el("span", "num", o.num), el("span", "legende", o.titre));
  o.el.onpointerenter = e => { if (e.pointerType === "mouse") { survol = o; majMenu(); } };
  o.el.onfocus = () => { if (o.el.matches(":focus-visible")) { survol = o; majMenu(); } };
  o.el.onpointerleave = o.el.onblur = () => { if (survol === o) { survol = null; majMenu(); } };
  o.el.onclick = () => ouvrir(o);
  scene.append(o.el);
});

/* --- 目录 --- */
const boutons = [];
function bouton(texte, f, id) {
  const b = el("button", "", texte);
  if (id) b.id = id;
  b.onclick = () => choisir(f);
  boutons.push({ b, f });
  return b;
}
$("menu").append(bouton(TITRE, { type: "tout" }, "tout"));
SECTIONS.forEach(s => {
  s.el = el("div", "section");
  const ul = el("ul");
  s.lis = s.groupes.map(g => {
    const li = el("li");
    li.append(bouton(g, { type: "groupe", v: g }));
    ul.append(li);
    return li;
  });
  // s.el.append(bouton(s.num + " " + s.titre, { type: "section", v: s.num }), ul);
const b = bouton("", { type: "section", v: s.num });
b.append(el("span", "no", s.num), el("span", "", s.titre));
s.el.append(b, ul);
  $("menu").append(s.el);
});

/* --- 关键词 --- */
[...new Set(IMAGES.flatMap(o => o.mots))].sort((a, b) => a.localeCompare(b, "fr"))
  .forEach(m => $("mots").append(bouton(m, { type: "mot", v: m })));

/* --- 筛选 --- */
const memeFiltre = (a, b) => a.type === b.type && a.v === b.v;
const correspond = (o, f) =>
  f.type === "tout" ||
  (f.type === "section" && o.section.num === f.v) ||
  (f.type === "groupe" && o.groupe === f.v) ||
  (f.type === "mot" && o.mots.includes(f.v));

function choisir(f) {
  filtre = memeFiltre(f, filtre) ? { type: "tout" } : f;  // 再点一次就取消
  survol = null;
  placer(); majMenu();
}

function majMenu() {
  boutons.forEach(({ b, f }) => {
    let actif = memeFiltre(f, filtre)
      || (f.type === "tout" && (filtre.type === "section" || filtre.type === "groupe"))
      || (f.type === "section" && SECTIONS.some(s => s.num === f.v && s.groupes.includes(filtre.v)));
    // 悬停时亮起整条路径
      if (survol && f.type !== "mot") actif = correspond(survol, f);
    b.classList.toggle("actif", actif);
  });
  const g = SECTIONS.find(s => s.groupes.includes(filtre.v));
  SECTIONS.forEach(s => s.el.classList.toggle("ouverte", s.num === filtre.v || s === g));
  IMAGES.forEach(o => o.el.classList.toggle("survol", o === survol));
}

/* --- 计算每张图的目标大小；整理状态下还有目标位置 --- */
function placer() {
  W = scene.clientWidth; H = scene.clientHeight;
  IMAGES.forEach(o => {
    o.visible = correspond(o, filtre);
    o.el.classList.toggle("cachee", !o.visible);
    o.el.tabIndex = o.visible ? 0 : -1;
  });
  scene.classList.toggle("classe", classe);
  $("classer").textContent = classe ? "Libérer" : "Classer";
  lignes.replaceChildren();
  if (classe) return ranger();
  const n = IMAGES.filter(o => o.visible).length || 1;
  const s = Math.min(TAILLE_MAX, Math.sqrt(W * H * DENSITE / n));
  IMAGES.forEach(o => { o.tw = s * Math.sqrt(o.r); o.th = s / Math.sqrt(o.r); });
}

function trait(d, cls) {
  const p = document.createElementNS("http://www.w3.org/2000/svg", "path");
  p.setAttribute("d", d);
  if (cls) p.setAttribute("class", cls);
  lignes.append(p);
}

/* 整理状态：每一行对齐左边目录里的三级标题 */
function ranger() {
  const petit = innerWidth <= 820;
  const haut = scene.getBoundingClientRect().top;
  const rangs = [];
  if (petit) {
    for (let i = 0; i < IMAGES.length; i += 3) rangs.push({ l: IMAGES.slice(i, i + 3), i: i / 3 });
  } else {
    SECTIONS.forEach(s => s.groupes.forEach((g, i) => rangs.push({ l: IMAGES.filter(o => o.groupe === g), li: s.lis[i] })));
  }
  const max = Math.max(...rangs.map(r => r.l.length));
  const pas = (W - 40) / max;
  rangs.forEach(r => {
    let cy, hr;
    if (petit) { hr = H / rangs.length; cy = hr * (r.i + .5); }
    else { const b = r.li.getBoundingClientRect(); hr = b.height; cy = b.top + hr / 2 - haut; }
    const boite = Math.min(pas * .42, 92), hmax = Math.min(hr - 12, 70);
    r.l.forEach((o, k) => {
      o.tw = Math.min(boite, hmax * o.r); o.th = o.tw / o.r;
      o.tx = 46 + k * pas; o.ty = cy - o.th / 2;
      o.el.style.setProperty("--lg", Math.max(40, pas - o.tw - 34) + "px");
    });
  });
  /* 选中关键词时，用线把跨类别的图连起来 */
  if (filtre.type === "mot") {
    const pts = IMAGES.filter(o => o.visible).map(o => [o.tx + o.tw / 2, o.ty + o.th / 2]);
    trait(pts.map((p, i) => {
      if (!i) return `M${p}`;
      const q = pts[i - 1], my = (p[1] + q[1]) / 2;
      return p[1] === q[1] ? `L${p}` : `C${q[0]} ${my} ${p[0]} ${my} ${p}`;
    }).join(""), "lien");
  }
}

/* --- 动画：每一帧执行一次 --- */
const M = 24; // 左边留给编号的空间
function bouger(dt) {
  const k = 1 - Math.exp(-dt * 6);
  IMAGES.forEach(o => {
    o.w += (o.tw - o.w) * k; o.h += (o.th - o.h) * k;
    if (classe) { o.x += (o.tx - o.x) * k; o.y += (o.ty - o.y) * k; return; }
    if (o === survol) return;              // 悬停的图不动
    o.x += o.vx * dt; o.y += o.vy * dt;
  });
  if (!classe) {
    const l = IMAGES.filter(o => o.visible);
    for (let i = 0; i < l.length; i++) for (let j = i + 1; j < l.length; j++) choc(l[i], l[j]);
    IMAGES.forEach(bords);
  }
  IMAGES.forEach(o => {
    o.el.style.transform = `translate(${o.x}px,${o.y}px)`;
    o.el.style.width = o.w + "px"; o.el.style.height = o.h + "px";
  });
}
function bords(o) {
  if (o.x < M) { o.x = M; o.vx = Math.abs(o.vx); }
  if (o.x + o.w > W - 6) { o.x = W - 6 - o.w; o.vx = -Math.abs(o.vx); }
  if (o.y < 8) { o.y = 8; o.vy = Math.abs(o.vy); }
  if (o.y + o.h > H - 6) { o.y = H - 6 - o.h; o.vy = -Math.abs(o.vy); }
}
function choc(a, b) {
  const dx = Math.min(a.x + a.w, b.x + b.w) - Math.max(a.x, b.x) + M;
  const dy = Math.min(a.y + a.h, b.y + b.h) - Math.max(a.y, b.y) + 4;
  if (dx <= 0 || dy <= 0) return;
  const [p, v, t, d] = dx < dy ? ["x", "vx", "w", dx] : ["y", "vy", "h", dy];
  const sens = a[p] + a[t] / 2 < b[p] + b[t] / 2 ? 1 : -1; // 1 : a 在 b 前面
  const pa = a === survol ? 0 : b === survol ? 1 : .5;
  const c = Math.min(d, 3);                // 慢慢推开，避免突然跳动
  a[p] -= sens * c * pa; b[p] += sens * c * (1 - pa);
  if ((a[v] - b[v]) * sens > 0) {          // 正在靠近才反弹
    if (a === survol) b[v] = -b[v];
    else if (b === survol) a[v] = -a[v];
    else [a[v], b[v]] = [b[v], a[v]];
  }
  [a, b].forEach(o => {                    // 保持速度稳定
    const n = Math.hypot(o.vx, o.vy) || 1;
    if (n < VITESSE * .6 || n > VITESSE * 1.4) { o.vx *= VITESSE / n; o.vy *= VITESSE / n; }
  });
}

/* --- 点击放大 --- */
function ouvrir(o) {
  const photos = [o.image, ...(o.autres || [])];   // 封面 + 其他图
  const grande = $("grande"), plusieurs = photos.length > 1;
  grande.classList.toggle("plusieurs", plusieurs);
  grande.style.setProperty("--r", o.r);
  grande.replaceChildren(...photos.map(src => {
    const page = el("div", "page");
    page.append(creerVue({ ...o, image: src }));
    return page;
  }));

  const ul = el("ul");
  const ligne = (texte, cls) => { const li = el("li", cls, texte); ul.append(li); return li; };

  /* 左右翻页 */
  const pages = [...grande.children];
  const debut = p => p.offsetLeft - pages[0].offsetLeft;     // 每张图的起点
  const actuelle = () => pages.reduce((m, p, i) =>           // 现在停在第几张
    Math.abs(debut(p) - grande.scrollLeft) < Math.abs(debut(pages[m]) - grande.scrollLeft) ? i : m, 0);
  const glisser = sens => {
    const p = pages[actuelle() + sens];
    if (p) grande.scrollTo({ left: debut(p), behavior: "smooth" });
  };
  grande.onscroll = null; detail.onkeydown = null;
  if (plusieurs) {
    const li = ligne("", "pages"), compteur = el("span", "", "1 / " + photos.length);
    const g = el("button", "", "←"), d = el("button", "", "→");
    g.setAttribute("aria-label", "Image précédente"); d.setAttribute("aria-label", "Image suivante");
    g.onclick = () => glisser(-1); d.onclick = () => glisser(1);
    li.append(g, compteur, d);
    grande.onscroll = () => compteur.textContent = actuelle() + 1 + " / " + photos.length;
    detail.onkeydown = e => {
      if (e.key === "ArrowLeft") { e.preventDefault(); glisser(-1); }
      if (e.key === "ArrowRight") { e.preventDefault(); glisser(1); }
    };
  }

  /* 图片下面的文字 */
  ligne(o.titre, "titre").id = "titre-detail";
  const infos = [o.lieu, o.annee].filter(Boolean).join(", ");   // 地点和年份，空的自动跳过
  if (o.auteur) ligne(o.auteur);
  if (infos) ligne(infos);
  ligne(o.section.titre + " / " + o.groupe);

  /* 来源网址 */
  if (o.source) {
    const a = el("a", "", new URL(o.source).hostname.replace("www.", ""));
    a.href = o.source; a.target = "_blank"; a.rel = "noopener";
    ligne("Source : ").append(a);
  }

  /* 关键词 */
  const li = ligne("");
  o.mots.forEach(m => {
    const b = el("button", "mot", m);
    b.onclick = () => { detail.close(); filtre = { type: "tout" }; choisir({ type: "mot", v: m }); };
    li.append(b);
  });
  $("fiche").replaceChildren(ul);
  detail.tabIndex = -1;
  detail.showModal();
  detail.focus({ preventScroll: true });
  grande.scrollLeft = 0;
  // grande.scrollTop = 0;
}
// function ouvrir(o) {
//   $("grande").replaceChildren(creerVue(o));
//   $("grande").style.setProperty("--r", o.r);
//   const ul = el("ul");
//   const ligne = (texte, cls) => { const li = el("li", cls, texte); ul.append(li); return li; };
//   ligne(o.titre, "titre").id = "titre-detail";
//   ligne(o.annee || "Année à compléter");
//   ligne(o.section.num + " " + o.section.titre + " / " + o.groupe);
//   const li = ligne("");
//   o.mots.forEach(m => {
//     const b = el("button", "mot", m);
//     b.onclick = () => { detail.close(); filtre = { type: "tout" }; choisir({ type: "mot", v: m }); };
//     li.append(b);
//   });
//   $("fiche").replaceChildren(el("span", "", o.num), ul);
//   detail.showModal();
// }
$("fermer").onclick = () => detail.close();
// detail.onclick = e => { if (e.target === detail) detail.close(); };
detail.onclick = e => { if (!e.target.closest(".vue, #fiche")) detail.close(); };
detail.onclose = () => { survol = null; document.activeElement?.blur?.(); majMenu(); };

/* --- 启动 --- */
// $("classer").onclick = () => { classe = !classe; survol = null; placer(); majMenu(); };

$("classer").onclick = () => {
  const titres = [...$("menu").querySelectorAll(".section button")];
  const depart = titres.map(t => t.getBoundingClientRect());       // 记住现在的位置
  classe = !classe; survol = null; placer(); majMenu();
  titres.forEach((t, i) => {
    t.getAnimations().forEach(a => a.cancel());
    const arrivee = t.getBoundingClientRect();                     // 新位置
    const x = depart[i].left - arrivee.left, y = depart[i].top - arrivee.top;
    t.animate([{ transform: `translate(${x}px, ${y}px)` }, { transform: "none" }],
      { duration: 700, easing: "cubic-bezier(.2, .8, .2, 1)" });
  });
};

new ResizeObserver(placer).observe(scene);
placer();
{ /* 开始时把图分散放好 */
  const cols = Math.max(1, Math.round(Math.sqrt(IMAGES.length * W / Math.max(H, 1))));
  const rows = Math.ceil(IMAGES.length / cols);
  const ordre = IMAGES.map((_, i) => i).sort(() => Math.random() - .5);
  IMAGES.forEach((o, i) => {
    o.x = M + (ordre[i] % cols) * (W - M) / cols; o.y = 8 + Math.floor(ordre[i] / cols) * H / rows;
    o.w = o.tw; o.h = o.th;
  });
}
majMenu();
let avant = performance.now();
requestAnimationFrame(function boucle(t) {
  bouger(Math.min(.05, Math.max(0, (t - avant) / 1000))); avant = t;
  requestAnimationFrame(boucle);
});
