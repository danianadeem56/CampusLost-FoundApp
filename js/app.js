const seed = [
  {
    id: 1,
    t: "lost",
    n: "AirPods",
    c: "Electronics",
    l: "Library",
    d: "2026-12-03",
    ds: "White charging case with a small scratch on the lid.",
    by: "ayesha@uni.edu",
    who: "Ayesha",
    img: "",
  },
  {
    id: 2,
    t: "found",
    n: "Wallet",
    c: "Personal Items",
    l: "Main Gate",
    d: "2026-12-03",
    ds: "Black leather wallet, found near the gate bench.",
    by: "bilal@uni.edu",
    who: "Bilal",
    img: "",
  },
  {
    id: 3,
    t: "lost",
    n: "Notebook",
    c: "Books",
    l: "Classroom",
    d: "2026-12-02",
    ds: "Blue notebook with a physics cover.",
    by: "sara@uni.edu",
    who: "Sara",
    img: "",
  },
  {
    id: 4,
    t: "found",
    n: "ID Card",
    c: "Personal Items",
    l: "Cafeteria",
    d: "2026-12-02",
    ds: "Student ID card, name partly worn out.",
    by: "hamza@uni.edu",
    who: "Hamza",
    img: "",
  },
  {
    id: 5,
    t: "lost",
    n: "Calculator",
    c: "Electronics",
    l: "Computer Lab",
    d: "2026-12-01",
    ds: "Casio scientific calculator with initials on the back.",
    by: "zoya@uni.edu",
    who: "Zoya",
    img: "",
  },
];
const CATS = ["Electronics", "Books", "Accessories", "Personal Items", "Other"],
  LOCS = ["Library", "Cafeteria", "Main Gate", "Computer Lab", "Classroom"];
function ld(k, d) {
  try {
    const v = localStorage.getItem("cf_" + k);
    return v ? JSON.parse(v) : d;
  } catch (e) {
    return d;
  }
}
function sv() {
  try {
    localStorage.setItem("cf_u", JSON.stringify(S.u));
    localStorage.setItem("cf_items", JSON.stringify(S.items));
    localStorage.setItem("cf_notes", JSON.stringify(S.notes));
  } catch (e) {}
}
const S = {
  u: ld("u", null),
  items: ld("items", seed),
  notes: ld("notes", []),
  v: "welcome",
  f: "all",
  q: "",
  cat: "All",
  id: null,
  rt: "lost",
  img: "",
  err: "",
};
if (S.u) S.v = "home";
const esc = (s) =>
  String(s).replace(
    /[&<>"]/g,
    (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c],
  );
const g = (id) => document.getElementById(id);
function go(v, o) {
  S.v = v;
  S.err = "";
  Object.assign(S, o || {});
  if (v === "list" && !(o && "q" in o)) S.q = "";
  render();
  scrollTo(0, 0);
}
function thumb(i) {
  return `<div class="th ${i.t === "found" ? "f" : ""}">${i.img ? `<img src="${i.img}" alt="">` : esc(i.n[0])}</div>`;
}
function card(i) {
  return `<button class="card" onclick="go('detail',{id:${i.id}})">${thumb(i)}<div><h3>${i.t === "lost" ? "Lost" : "Found"} ${esc(i.n)}</h3><small>${esc(i.l)} · ${esc(i.d)}</small></div><span class="tag ${i.t === "found" ? "f" : ""}">${i.t === "lost" ? "Lost" : "Found"}</span></button>`;
}
function nav(a) {
  return `<div class="nav">${[
    ["home", "Home"],
    ["report", "Report"],
    ["mine", "My Posts"],
    ["profile", "Profile"],
  ]
    .map(
      ([k, t]) =>
        `<button class="${a === k ? "on" : ""}" onclick="go('${k}')">${t}</button>`,
    )
    .join("")}</div>`;
}
function logo() {
  return '<div class="logo">Campus<b>Find</b></div>';
}
function field(id, l, t, ph) {
  return `<label for="${id}">${l}</label><input id="${id}" type="${t || "text"}" placeholder="${ph || ""}">`;
}
function match(i) {
  const q = S.q.toLowerCase();
  return (
    (S.f === "all" || i.t === S.f) &&
    (S.cat === "All" || i.c === S.cat) &&
    (!q || (i.n + i.ds + i.l).toLowerCase().includes(q))
  );
}
function results() {
  const r = S.items.filter(match);
  return r.length
    ? r.map(card).join("")
    : '<p class="sub c">No matching items found.</p>';
}
const V = {
  welcome: () =>
    `<div class="c" style="padding-top:50px">${logo()}<div class="hero" style="height:240px;margin:36px 0 26px">🎒</div><h1 style="font-size:30px">Lost something?<br>Find it here.</h1><p class="sub">Report lost or found items and help your campus community get them back.</p><button class="btn" onclick="go('signup')">Get Started</button><button class="btn s" onclick="go('login')">Login</button></div>`,
  login: () =>
    `${logo()}<h1 style="margin-top:50px">Welcome back</h1><p class="sub">Login to continue using CampusFind.</p>${field("e", "Email address", "email", "you@university.edu")}${field("p", "Password", "password", "Enter password")}<p class="err">${S.err}</p><button class="btn" onclick="login()">Login</button><p class="sub c" style="margin-top:18px">New here? <button class="lk" onclick="go('signup')">Sign up</button></p>`,
  signup: () =>
    `${logo()}<h1 style="margin-top:30px">Create account</h1><p class="sub">Join your campus community.</p>${field("n", "Full name", "text", "Enter full name")}${field("e", "Email address", "email", "you@university.edu")}${field("p", "Password", "password", "Create password")}<label for="r">Role</label><select id="r"><option>Student</option><option>Teacher</option><option>Staff</option></select><p class="err">${S.err}</p><button class="btn" onclick="signup()">Create Account</button><p class="sub c" style="margin-top:14px">Already registered? <button class="lk" onclick="go('login')">Login</button></p>`,
  home: () =>
    `${logo()}<h1>Hello, ${esc(S.u.name.split(" ")[0])}</h1><p class="sub">What are you looking for today?</p><input placeholder="Search lost or found items… (press Enter)" aria-label="Search" onkeydown="if(event.key==='Enter')go('list',{f:'all',cat:'All',q:this.value})"><div class="tiles"><button class="tile" onclick="go('list',{f:'lost',cat:'All'})"><b>Lost Items</b>${S.items.filter((i) => i.t === "lost").length} reports</button><button class="tile f" onclick="go('list',{f:'found',cat:'All'})"><b>Found Items</b>${S.items.filter((i) => i.t === "found").length} reports</button></div><h2>Latest reports</h2>${S.items.slice().reverse().slice(0, 4).map(card).join("")}${nav("home")}`,
  list: () =>
    `<h1>${S.f === "all" ? "All items" : S.f === "lost" ? "Lost items" : "Found items"}</h1><p class="sub">Search and filter reports.</p><input id="sq" aria-label="Search" placeholder="Search items…" value="${esc(S.q)}" oninput="S.q=this.value;g('res').innerHTML=results()"><div class="row">${["all", "lost", "found"].map((k) => `<button class="chip ${S.f === k ? "on" : ""}" onclick="S.f='${k}';render()">${k[0].toUpperCase() + k.slice(1)}</button>`).join("")}</div><div class="row">${["All", ...CATS].map((k) => `<button class="chip ${S.cat === k ? "on" : ""}" onclick="S.cat='${k}';render()">${k}</button>`).join("")}</div><div id="res">${results()}</div>${nav("home")}`,
  report: () =>
    `<h1>Report an item</h1><p class="sub">Provide details about the item.</p><div class="row">${["lost", "found"].map((k) => `<button class="chip ${S.rt === k ? "on" : ""}" style="flex:1" onclick="S.rt='${k}';keep()">${k[0].toUpperCase() + k.slice(1)}</button>`).join("")}</div>${field("n", "Item name", "text", "e.g. Black wallet")}<label for="c">Category</label><select id="c">${CATS.map((x) => `<option>${x}</option>`).join("")}</select><label for="l">Campus location</label><select id="l">${LOCS.map((x) => `<option>${x}</option>`).join("")}</select>${field("d", "Date", "date")}<label for="ds">Description</label><textarea id="ds" placeholder="Describe the item…"></textarea><label for="im">Photo</label><input id="im" type="file" accept="image/*" onchange="pic(this)" style="padding:10px 14px">${S.img ? `<img src="${S.img}" alt="Preview" style="width:100%;border-radius:12px;margin-bottom:12px">` : ""}<p class="err">${S.err}</p><button class="btn" onclick="submitR()">Submit Report</button>${nav("report")}`,
  detail: () => {
    const i = S.items.find((x) => x.id === S.id);
    if (!i) return "<p>Not found</p>";
    const mine = i.by === S.u.email;
    return `<button class="back" onclick="go('list',{q:''})">← Back</button><div class="hero">${i.img ? `<img src="${i.img}" alt="">` : esc(i.n[0])}</div><div style="display:flex;justify-content:space-between;align-items:center"><h1 style="margin:0">${esc(i.n)}</h1><span class="tag ${i.t === "found" ? "f" : ""}">${i.t === "lost" ? "Lost" : "Found"}</span></div><p class="sub" style="margin-top:8px">${esc(i.l)} · ${esc(i.d)} · ${esc(i.c)}</p><h2>Description</h2><p class="sub">${esc(i.ds || "No description.")}</p><h2>Posted by</h2><div class="card"><div class="th f" style="width:44px;height:44px;font-size:16px">${esc(i.who[0])}</div><div><h3>${esc(i.who)}</h3><small>Campus member</small></div></div>${mine ? '<p class="sub">This is your report.</p>' : `<button class="btn" onclick="contact(${i.id})">Contact Poster</button>`}${nav("home")}`;
  },
  mine: () => {
    const m = S.items.filter((i) => i.by === S.u.email);
    return `<h1>My reports</h1><p class="sub">Manage your lost and found reports.</p>${m.length ? m.map((i) => `${card(i)}<button class="btn d" style="margin:-4px 0 14px;min-height:40px" onclick="del(${i.id})">Delete / mark resolved</button>`).join("") : '<p class="sub">You have no reports yet.</p>'}<button class="btn" onclick="go('report')">+ Add New Report</button>${nav("mine")}`;
  },
  profile: () =>
    `<h1>My profile</h1><div class="c"><div class="av">${esc(
      S.u.name
        .split(" ")
        .map((w) => w[0])
        .join("")
        .slice(0, 2)
        .toUpperCase(),
    )}</div><h3 style="margin:0">${esc(S.u.name)}</h3><p class="sub" style="margin-bottom:8px">${esc(S.u.email)}</p><span class="tag f">${esc(S.u.role)}</span></div><div style="height:20px"></div><button class="card" onclick="go('notes')"><div><h3>Notifications</h3><small>${S.notes.length} updates</small></div></button><button class="card" onclick="go('mine')"><div><h3>My Reports</h3><small>${S.items.filter((i) => i.by === S.u.email).length} reports</small></div></button><button class="btn s" onclick="logout()">Logout</button>${nav("profile")}`,
  notes: () =>
    `<button class="back" onclick="go('profile')">← Back</button><h1>Notifications</h1><p class="sub">Stay updated about your reports.</p>${S.notes.length ? S.notes.map((n) => `<div class="card"><div><h3>${esc(n.t)}</h3><small>${esc(n.s)}</small></div></div>`).join("") : '<p class="sub">No notifications yet.</p>'}${nav("profile")}`,
};
function render() {
  g("app").innerHTML = V[S.v]();
}
function keep() {
  const f = ["n", "c", "l", "d", "ds"].map((k) => g(k).value);
  render();
  ["n", "c", "l", "d", "ds"].forEach((k, x) => (g(k).value = f[x]));
}
function login() {
  const e = g("e").value.trim().toLowerCase(),
    p = g("p").value;
  if (!e || !p) {
    S.err = "Enter email and password.";
    return render();
  }
  const a = ld("acc", []).find((x) => x.e === e && x.p === p);
  if (!a) {
    S.err = "Wrong email or password, or no account yet.";
    return render();
  }
  S.u = { name: a.n, email: a.e, role: a.r };
  sv();
  go("home");
}
function signup() {
  const n = g("n").value.trim(),
    e = g("e").value.trim().toLowerCase(),
    p = g("p").value,
    r = g("r").value;
  if (!n || !e || p.length < 4) {
    S.err = "Fill all fields (password: 4+ characters).";
    return render();
  }
  const acc = ld("acc", []);
  if (acc.some((x) => x.e === e)) {
    S.err = "Account already exists. Please login.";
    return render();
  }
  acc.push({ n, e, p, r });
  try {
    localStorage.setItem("cf_acc", JSON.stringify(acc));
  } catch (x) {}
  S.u = { name: n, email: e, role: r };
  sv();
  go("home");
}
function logout() {
  S.u = null;
  sv();
  go("welcome");
}
function pic(el) {
  const f = el.files[0];
  if (!f) return;
  const rd = new FileReader();
  rd.onload = () => {
    const im = new Image();
    im.onload = () => {
      const s = Math.min(1, 500 / im.width),
        c = document.createElement("canvas");
      c.width = im.width * s;
      c.height = im.height * s;
      c.getContext("2d").drawImage(im, 0, 0, c.width, c.height);
      S.img = c.toDataURL("image/jpeg", 0.7);
      keep();
    };
    im.src = rd.result;
  };
  rd.readAsDataURL(f);
}
function submitR() {
  const n = g("n").value.trim(),
    d = g("d").value || new Date().toISOString().slice(0, 10);
  if (!n) {
    S.err = "Please enter the item name.";
    keep();
    return;
  }
  S.items.push({
    id: Date.now(),
    t: S.rt,
    n,
    c: g("c").value,
    l: g("l").value,
    d,
    ds: g("ds").value.trim(),
    by: S.u.email,
    who: S.u.name,
    img: S.img,
  });
  S.img = "";
  S.notes.unshift({
    t: "Report submitted",
    s: n + " was added to the " + S.rt + " list.",
  });
  sv();
  go("mine");
}
function del(id) {
  S.items = S.items.filter((i) => i.id !== id);
  S.notes.unshift({
    t: "Report update",
    s: "A report was removed or marked resolved.",
  });
  sv();
  render();
}
function contact(id) {
  const i = S.items.find((x) => x.id === id);
  S.notes.unshift({
    t: "Contact request sent",
    s: "You asked " + i.who + " about " + i.n + ".",
  });
  sv();
  alert("Contact request sent to " + i.who + " (demo).");
}
render();
