import { useEffect, useMemo, useRef, useState } from "react";

const STORAGE_KEY = "tenderete-ideas-v1";

const CATEGORIES = [
  { id: "idea", label: "Idea", icon: "💡" },
  { id: "app", label: "App", icon: "📱" },
  { id: "negocio", label: "Negocio", icon: "💼" },
  { id: "creativo", label: "Creativo", icon: "🎨" },
  { id: "personal", label: "Personal", icon: "🧠" },
  { id: "otro", label: "Otro", icon: "📌" },
];

const COLORS = [
  { id: "ambar", paper: "linear-gradient(165deg,#fffbeb 0%,#fef3c7 55%,#fde68a 100%)", swatch: "#fde68a", ink: "#451a03" },
  { id: "cielo", paper: "linear-gradient(165deg,#eff6ff 0%,#dbeafe 55%,#bfdbfe 100%)", swatch: "#bfdbfe", ink: "#172554" },
  { id: "menta", paper: "linear-gradient(165deg,#f0fdf4 0%,#dcfce7 55%,#bbf7d0 100%)", swatch: "#bbf7d0", ink: "#052e16" },
  { id: "rosa", paper: "linear-gradient(165deg,#fdf2f8 0%,#fce7f3 55%,#fbcfe8 100%)", swatch: "#fbcfe8", ink: "#500724" },
  { id: "lila", paper: "linear-gradient(165deg,#f5f3ff 0%,#ede9fe 55%,#ddd6fe 100%)", swatch: "#ddd6fe", ink: "#2e1065" },
  { id: "melocoton", paper: "linear-gradient(165deg,#fff7ed 0%,#ffedd5 55%,#fed7aa 100%)", swatch: "#fed7aa", ink: "#431407" },
  { id: "turquesa", paper: "linear-gradient(165deg,#ecfeff 0%,#cffafe 55%,#a5f3fc 100%)", swatch: "#a5f3fc", ink: "#083344" },
  { id: "blanco", paper: "linear-gradient(165deg,#ffffff 0%,#f5f5f4 55%,#e7e5e4 100%)", swatch: "#e7e5e4", ink: "#1c1917" },
];

function categoryOf(idea) {
  return CATEGORIES.find((c) => c.id === idea.category) || CATEGORIES[0];
}
function colorOf(idea) {
  return COLORS.find((c) => c.id === idea.color) || COLORS[0];
}
function uid() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 9);
}
function loadIdeas() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (saved && Array.isArray(saved.ideas)) {
      // Migración desde la v1 (categorías y colores en texto plano).
      return saved.ideas.map((idea) => ({
        ...idea,
        category:
          CATEGORIES.find((c) => idea.category && idea.category.includes(c.label))?.id || "idea",
        color: COLORS.some((c) => c.id === idea.color) ? idea.color : "ambar",
      }));
    }
  } catch {
    /* sin datos */
  }
  return [];
}
function dateLabel(ts) {
  return new Date(ts).toLocaleDateString("es-ES", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}
function useColumns(ref) {
  const [cols, setCols] = useState(4);
  useEffect(() => {
    const update = () => {
      const w = ref.current?.clientWidth || window.innerWidth;
      setCols(w >= 1180 ? 4 : w >= 880 ? 3 : w >= 580 ? 2 : 1);
    };
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, [ref]);
  return cols;
}

function Pin({ side }) {
  return (
    <span
      aria-hidden
      className={`absolute -top-6 z-10 h-12 w-[15px] rounded-[5px] shadow-[0_8px_14px_rgba(0,0,0,.55)] ${
        side === "left" ? "left-7 -rotate-3" : "right-7 rotate-3"
      }`}
      style={{
        background:
          "linear-gradient(90deg,#92400e 0%,#b45309 34%,#f59e0b 50%,#b45309 66%,#78350f 100%)",
      }}
    >
      <span className="absolute inset-x-[2px] top-[19px] h-[5px] rounded-full bg-stone-500 shadow-inner" />
      <span className="absolute inset-x-[3px] bottom-[5px] h-px bg-black/30" />
    </span>
  );
}

function Rope() {
  return (
    <svg
      aria-hidden
      className="pointer-events-none absolute -left-3 -right-3 top-3 h-9 w-[calc(100%+24px)]"
      viewBox="0 0 1000 40"
      preserveAspectRatio="none"
    >
      <path d="M0 6 Q 500 44 1000 6" fill="none" stroke="rgba(0,0,0,.8)" strokeWidth="7" />
      <path d="M0 4 Q 500 42 1000 4" fill="none" stroke="#d6d3d1" strokeWidth="3" />
      <path d="M0 3 Q 500 41 1000 3" fill="none" stroke="rgba(255,255,255,.75)" strokeWidth="1" />
    </svg>
  );
}

function IdeaCard({ idea, index, onEdit }) {
  const cat = categoryOf(idea);
  const color = colorOf(idea);
  const tilt = ((index % 5) - 2) * 0.8;
  return (
    <button
      type="button"
      onClick={() => onEdit(idea)}
      aria-label={`Editar idea ${idea.title}`}
      className="idea-card group relative mt-2 w-full cursor-pointer rounded-t-md rounded-b-2xl px-5 pb-5 pt-8 text-left shadow-[0_26px_42px_rgba(0,0,0,.65)] hover:shadow-[0_36px_54px_rgba(0,0,0,.75)]"
      style={{
        "--tilt": `${tilt}deg`,
        animationDelay: `${-(index % 7) * 0.7}s`,
        background: color.paper,
        color: color.ink,
      }}
    >
      <Pin side="left" />
      <Pin side="right" />
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 rounded-b-2xl opacity-60"
        style={{
          background:
            "repeating-linear-gradient(180deg,transparent 0 27px,rgba(87,83,78,.14) 27px 28px)",
        }}
      />
      <span className="relative flex items-center justify-between gap-3">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-black/[.07] px-2.5 py-1 text-[11px] font-black uppercase tracking-[.08em] opacity-80">
          {cat.icon} {cat.label}
        </span>
        {idea.star && <span className="text-lg leading-none text-amber-600">★</span>}
      </span>
      <h2 className="relative mt-3 text-[21px] font-extrabold leading-[1.18] tracking-[-.02em]">
        {idea.title}
      </h2>
      <p className="relative mt-2 line-clamp-5 whitespace-pre-wrap text-[15px] leading-relaxed opacity-75">
        {idea.text || "Sin descripción todavía."}
      </p>
      <span className="relative mt-5 flex items-center justify-between text-xs font-bold opacity-55">
        <span>{dateLabel(idea.updatedAt)}</span>
        <span className="opacity-0 transition-opacity group-hover:opacity-100">✎ Editar</span>
      </span>
    </button>
  );
}

function Switch({ label, hint, value, onChange }) {
  return (
    <div className="flex items-center justify-between gap-4 py-1">
      <div>
        <p className="text-sm font-bold text-stone-100">{label}</p>
        <p className="text-xs text-stone-400">{hint}</p>
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={value}
        aria-label={label}
        onClick={() => onChange(!value)}
        className={`relative h-8 w-[54px] shrink-0 rounded-full border transition-colors ${
          value ? "border-yellow-400 bg-yellow-400" : "border-zinc-700 bg-zinc-800"
        }`}
      >
        <span
          className={`absolute top-[3px] h-[22px] w-[22px] rounded-full transition-all ${
            value ? "left-[26px] bg-stone-900" : "left-[4px] bg-zinc-300"
          }`}
        />
      </button>
    </div>
  );
}

export default function App() {
  const [ideas, setIdeas] = useState(loadIdeas);
  const [filter, setFilter] = useState("todas");
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState("recientes");
  const [editing, setEditing] = useState(null); // null cerrado, {} nueva, idea existente
  const [toast, setToast] = useState("");
  const boardRef = useRef(null);
  const searchRef = useRef(null);
  const fileRef = useRef(null);
  const toastTimer = useRef(null);
  const cols = useColumns(boardRef);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ ideas }));
  }, [ideas]);

  useEffect(() => {
    const onKey = (e) => {
      const tag = (e.target.tagName || "").toLowerCase();
      const typing = ["input", "textarea", "select"].includes(tag);
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setEditing({});
      } else if (e.key === "/" && !typing) {
        e.preventDefault();
        searchRef.current?.focus();
      } else if (e.key === "Escape") {
        setEditing(null);
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  const showToast = (msg) => {
    setToast(msg);
    clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(""), 2600);
  };

  const counts = useMemo(() => {
    const active = ideas.filter((i) => !i.archived);
    return {
      todas: active.length,
      destacadas: active.filter((i) => i.star).length,
      archivadas: ideas.filter((i) => i.archived).length,
      byCategory: Object.fromEntries(
        CATEGORIES.map((c) => [c.id, active.filter((i) => i.category === c.id).length]),
      ),
    };
  }, [ideas]);

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = ideas.filter((idea) => {
      if (filter === "archivadas") {
        if (!idea.archived) return false;
      } else {
        if (idea.archived) return false;
        if (filter === "destacadas" && !idea.star) return false;
        if (!["todas", "destacadas"].includes(filter) && idea.category !== filter) return false;
      }
      if (q && !`${idea.title} ${idea.text} ${categoryOf(idea).label}`.toLowerCase().includes(q))
        return false;
      return true;
    });
    return list.sort((a, b) => {
      if (!!a.star !== !!b.star) return a.star ? -1 : 1;
      if (sort === "antiguas") return a.updatedAt - b.updatedAt;
      if (sort === "titulo") return a.title.localeCompare(b.title, "es");
      return b.updatedAt - a.updatedAt;
    });
  }, [ideas, filter, query, sort]);

  const rows = useMemo(() => {
    const out = [];
    for (let i = 0; i < visible.length; i += cols) out.push(visible.slice(i, i + cols));
    return out;
  }, [visible, cols]);

  const saveIdea = (draft) => {
    if (draft.id) {
      setIdeas((prev) =>
        prev.map((i) => (i.id === draft.id ? { ...i, ...draft, updatedAt: Date.now() } : i)),
      );
      showToast("Idea actualizada 🧺");
    } else {
      setIdeas((prev) => [
        { ...draft, id: uid(), createdAt: Date.now(), updatedAt: Date.now() },
        ...prev,
      ]);
      showToast("Idea tendida 🧺");
    }
    setEditing(null);
  };

  const deleteIdea = (id) => {
    setIdeas((prev) => prev.filter((i) => i.id !== id));
    setEditing(null);
    showToast("Idea borrada");
  };

  const exportIdeas = () => {
    const blob = new Blob(
      [JSON.stringify({ app: "tenderete-ideas", version: 2, ideas }, null, 2)],
      { type: "application/json" },
    );
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `tenderete-ideas-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 3000);
    showToast("Copia exportada");
  };

  const importIdeas = async (file) => {
    try {
      const data = JSON.parse(await file.text());
      if (!data || !Array.isArray(data.ideas)) throw new Error("formato");
      if (!confirm(`Se importarán ${data.ideas.length} ideas y sustituirán las actuales. ¿Seguir?`))
        return;
      setIdeas(data.ideas);
      showToast("Ideas importadas 🧺");
    } catch {
      showToast("Ese archivo no es válido");
    }
  };

  const navItems = [
    { id: "todas", label: "Todas", icon: "🧺", count: counts.todas },
    { id: "destacadas", label: "Destacadas", icon: "★", count: counts.destacadas },
    ...CATEGORIES.map((c) => ({ ...c, count: counts.byCategory[c.id] })),
    { id: "archivadas", label: "Archivadas", icon: "📦", count: counts.archivadas },
  ];

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-black text-stone-100">
      {/* Ambiente: resplandores y estrellas sobre el negro */}
      <div aria-hidden className="pointer-events-none fixed inset-0">
        <div className="absolute -top-40 left-[8%] h-96 w-[42rem] rounded-full bg-yellow-400/10 blur-3xl" />
        <div className="absolute -top-40 right-[4%] h-96 w-[38rem] rounded-full bg-sky-500/10 blur-3xl" />
        <div
          className="absolute inset-0 opacity-50 [mask-image:linear-gradient(180deg,#000,transparent_55%)]"
          style={{
            backgroundImage:
              "radial-gradient(rgba(255,255,255,.55) 1px,transparent 1.4px)",
            backgroundSize: "130px 130px",
            backgroundPosition: "20px 30px",
          }}
        />
      </div>

      <header className="sticky top-0 z-30 border-b border-white/[.08] bg-black/70 backdrop-blur-xl">
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-center gap-x-5 gap-y-3 px-5 py-4 sm:px-7">
          <div className="grid h-[52px] w-[52px] place-items-center rounded-2xl border border-zinc-700 bg-gradient-to-br from-zinc-800 to-zinc-950 text-[27px] shadow-[0_12px_30px_rgba(0,0,0,.6)]">
            🧺
          </div>
          <div>
            <h1 className="text-[clamp(24px,3vw,34px)] font-black leading-none tracking-[-.035em]">
              Tenderete <span className="text-yellow-400">de ideas</span>
            </h1>
            <p className="mt-1.5 text-sm text-stone-400">
              Como tender la ropa, pero con lo que se te ocurre.
            </p>
          </div>
          <div className="ml-auto flex flex-wrap items-center gap-2.5">
            <div className="relative">
              <input
                ref={searchRef}
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Buscar una idea…"
                aria-label="Buscar ideas"
                className="h-[46px] w-[min(320px,72vw)] rounded-2xl border border-zinc-800 bg-white/[.06] pl-4 pr-11 text-[15px] text-stone-100 outline-none transition placeholder:text-stone-500 focus:border-yellow-400 focus:ring-4 focus:ring-yellow-400/15"
              />
              <kbd className="absolute right-3 top-1/2 -translate-y-1/2 rounded-md border border-zinc-700 border-b-2 px-1.5 text-xs text-stone-400">
                /
              </kbd>
            </div>
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              aria-label="Ordenar ideas"
              className="h-[46px] cursor-pointer rounded-2xl border border-zinc-800 bg-white/[.06] px-3 text-sm font-bold text-stone-200 outline-none focus:border-yellow-400"
            >
              <option value="recientes">Más recientes</option>
              <option value="antiguas">Más antiguas</option>
              <option value="titulo">Por título</option>
            </select>
            <button
              type="button"
              onClick={exportIdeas}
              className="h-[46px] rounded-2xl border border-zinc-800 bg-white/[.06] px-4 font-bold transition hover:bg-white/[.11]"
            >
              Exportar
            </button>
            <button
              type="button"
              onClick={() => fileRef.current?.click()}
              className="h-[46px] rounded-2xl border border-zinc-800 bg-white/[.06] px-4 font-bold transition hover:bg-white/[.11]"
            >
              Importar
            </button>
            <input
              ref={fileRef}
              type="file"
              accept="application/json,.json"
              hidden
              onChange={(e) => {
                if (e.target.files[0]) importIdeas(e.target.files[0]);
                e.target.value = "";
              }}
            />
            <button
              type="button"
              onClick={() => setEditing({})}
              className="h-[46px] rounded-2xl bg-yellow-400 px-5 font-black text-stone-900 shadow-[0_10px_28px_rgba(250,204,21,.25)] transition hover:brightness-110"
            >
              ＋ Tender idea
            </button>
          </div>
        </div>
      </header>

      <div className="relative z-10 mx-auto grid max-w-[1440px] gap-8 px-5 pb-24 sm:px-7 lg:grid-cols-[220px_1fr]">
        <aside className="pt-6 lg:sticky lg:top-32 lg:self-start">
          <nav aria-label="Filtros" className="flex flex-wrap gap-2 lg:flex-col lg:gap-1">
            {navItems.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setFilter(item.id)}
                aria-pressed={filter === item.id}
                className={`flex items-center gap-2.5 rounded-full px-4 py-2.5 text-sm font-bold transition lg:w-full lg:rounded-2xl ${
                  filter === item.id
                    ? "bg-white text-black"
                    : "border border-zinc-800 bg-white/[.04] text-stone-400 hover:bg-white/[.09] hover:text-stone-100 lg:border-transparent lg:bg-transparent"
                }`}
              >
                <span aria-hidden>{item.icon}</span>
                {item.label}
                <span
                  className={`ml-auto rounded-full px-2 py-0.5 text-xs font-black ${
                    filter === item.id ? "bg-black/10" : "bg-white/[.07] text-stone-500"
                  }`}
                >
                  {item.count}
                </span>
              </button>
            ))}
          </nav>
          <div className="mt-6 hidden rounded-3xl border border-white/[.08] bg-white/[.04] p-4 text-sm leading-relaxed text-stone-400 lg:block">
            <p className="font-black text-stone-100">Atajos</p>
            <p className="mt-2">
              <kbd className="rounded-md border border-zinc-700 border-b-2 px-1.5 text-xs">⌘K</kbd>{" "}
              tender una idea
            </p>
            <p className="mt-1.5">
              <kbd className="rounded-md border border-zinc-700 border-b-2 px-1.5 text-xs">/</kbd>{" "}
              buscar en el tenderete
            </p>
            <p className="mt-3 text-xs text-stone-500">
              Tus ideas se guardan solo en este ordenador.
            </p>
          </div>
        </aside>

        <main ref={boardRef} className="min-w-0 pt-2" aria-label="Ideas tendidas">
          <p className="pt-4 text-sm font-bold text-stone-500">
            {visible.length} {visible.length === 1 ? "idea tendida" : "ideas tendidas"}
          </p>
          {visible.length === 0 ? (
            <div className="relative px-5 pb-16 pt-10">
              <Rope />
              <div className="pt-16 text-center">
                <div className="text-6xl">🧺</div>
                <h2 className="mt-4 text-2xl font-black tracking-tight">
                  El tenderete está vacío
                </h2>
                <p className="mx-auto mt-2 max-w-sm text-stone-400">
                  {ideas.length
                    ? "Nada coincide con ese filtro o búsqueda."
                    : "Tiende tu primera idea y déjala secar al sol."}
                </p>
                <button
                  type="button"
                  onClick={() => setEditing({})}
                  className="mt-6 h-[46px] rounded-2xl bg-yellow-400 px-5 font-black text-stone-900 shadow-[0_10px_28px_rgba(250,204,21,.25)] transition hover:brightness-110"
                >
                  ＋ Tender una idea
                </button>
              </div>
            </div>
          ) : (
            rows.map((row, r) => (
              <section key={r} className="relative px-1.5 pb-7 pt-9">
                <Rope />
                <div
                  className="grid items-start gap-x-7 gap-y-8"
                  style={{ gridTemplateColumns: `repeat(${cols},minmax(0,1fr))` }}
                >
                  {row.map((idea, i) => (
                    <IdeaCard
                      key={idea.id}
                      idea={idea}
                      index={r * cols + i}
                      onEdit={setEditing}
                    />
                  ))}
                </div>
              </section>
            ))
          )}
        </main>
      </div>

      {editing && (
        <Editor
          idea={editing.id ? editing : null}
          nextColor={COLORS[ideas.length % COLORS.length].id}
          onClose={() => setEditing(null)}
          onSave={saveIdea}
          onDelete={deleteIdea}
        />
      )}

      {toast && (
        <div
          role="status"
          className="fixed bottom-7 left-1/2 z-[60] -translate-x-1/2 rounded-full bg-white px-5 py-3 font-black text-black shadow-[0_20px_50px_rgba(0,0,0,.6)] [animation:toastIn_.25s_ease]"
        >
          {toast}
        </div>
      )}
    </div>
  );
}

function Editor({ idea, nextColor, onClose, onSave, onDelete }) {
  const [title, setTitle] = useState(idea?.title || "");
  const [text, setText] = useState(idea?.text || "");
  const [category, setCategory] = useState(idea?.category || "idea");
  const [color, setColor] = useState(idea?.color || nextColor);
  const [star, setStar] = useState(!!idea?.star);
  const [archived, setArchived] = useState(!!idea?.archived);
  const titleRef = useRef(null);

  useEffect(() => {
    titleRef.current?.focus();
  }, []);

  const submit = (e) => {
    e.preventDefault();
    const cleanTitle = title.trim() || text.trim().slice(0, 60);
    if (!cleanTitle) {
      titleRef.current?.focus();
      return;
    }
    onSave({
      id: idea?.id,
      title: cleanTitle,
      text: text.trim(),
      category,
      color,
      star,
      archived,
    });
  };

  const labelCls =
    "mt-5 block text-xs font-black uppercase tracking-[.07em] text-stone-400";
  const fieldCls =
    "mt-2 w-full rounded-2xl border border-zinc-800 bg-zinc-900 px-4 py-3 text-base text-stone-100 outline-none transition placeholder:text-stone-600 focus:border-yellow-400 focus:ring-4 focus:ring-yellow-400/15";

  return (
    <div
      className="fixed inset-0 z-50 grid place-items-center bg-black/70 p-4 backdrop-blur-sm [animation:fadeIn_.2s_ease]"
      onClick={onClose}
    >
      <form
        onSubmit={submit}
        onClick={(e) => e.stopPropagation()}
        className="max-h-[92vh] w-full max-w-[620px] overflow-y-auto rounded-[26px] border border-zinc-700 bg-zinc-950 p-6 shadow-[0_40px_100px_rgba(0,0,0,.85)] [animation:rise_.28s_ease] sm:p-7"
      >
        <h2 className="text-[25px] font-black tracking-[-.025em]">
          {idea ? "Editar idea" : "Nueva idea"}
        </h2>
        <p className="mt-1 text-sm text-stone-400">Cuélgala en el tenderete y déjala secar.</p>

        <label htmlFor="idea-title" className={labelCls}>
          Título
        </label>
        <input
          id="idea-title"
          ref={titleRef}
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Ej.: app para…"
          autoComplete="off"
          className={fieldCls}
        />

        <label htmlFor="idea-text" className={labelCls}>
          La idea
        </label>
        <textarea
          id="idea-text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Escribe aquí todo lo que se te ocurra…"
          className={`${fieldCls} min-h-[150px] resize-y leading-relaxed`}
        />

        <label htmlFor="idea-category" className={labelCls}>
          Categoría
        </label>
        <div className="mt-2 flex flex-wrap gap-2">
          {CATEGORIES.map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => setCategory(c.id)}
              aria-pressed={category === c.id}
              className={`rounded-full px-4 py-2.5 text-sm font-bold transition ${
                category === c.id
                  ? "bg-white text-black"
                  : "border border-zinc-800 bg-white/[.05] text-stone-400 hover:bg-white/[.1] hover:text-stone-100"
              }`}
            >
              {c.icon} {c.label}
            </button>
          ))}
        </div>

        <span className={labelCls}>Color de la prenda</span>
        <div className="mt-2 flex flex-wrap gap-2.5">
          {COLORS.map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => setColor(c.id)}
              aria-pressed={color === c.id}
              aria-label={`Color ${c.id}`}
              className={`h-11 w-11 rounded-2xl shadow-inner transition ${
                color === c.id ? "scale-110 ring-[3px] ring-white" : "hover:scale-105"
              }`}
              style={{ background: c.paper }}
            />
          ))}
        </div>

        <div className="mt-6 space-y-2 border-t border-white/[.08] pt-4">
          <Switch
            label="⭐ Destacada"
            hint="Se queda siempre al principio del tenderete."
            value={star}
            onChange={setStar}
          />
          <Switch
            label="📦 Archivada"
            hint="La recoges del tenderete sin borrarla."
            value={archived}
            onChange={setArchived}
          />
        </div>

        <div className="mt-7 flex flex-wrap items-center gap-2.5">
          {idea && (
            <button
              type="button"
              onClick={() => {
                if (confirm("¿Borrar esta idea para siempre?")) onDelete(idea.id);
              }}
              className="h-[46px] rounded-2xl border border-red-500/40 bg-red-500/10 px-4 font-bold text-red-300 transition hover:bg-red-500/20"
            >
              Borrar
            </button>
          )}
          <span className="flex-1" />
          <button
            type="button"
            onClick={onClose}
            className="h-[46px] rounded-2xl border border-zinc-800 bg-white/[.06] px-5 font-bold transition hover:bg-white/[.11]"
          >
            Cancelar
          </button>
          <button
            type="submit"
            className="h-[46px] rounded-2xl bg-yellow-400 px-5 font-black text-stone-900 shadow-[0_10px_28px_rgba(250,204,21,.25)] transition hover:brightness-110"
          >
            {idea ? "Guardar cambios" : "Tender idea"}
          </button>
        </div>
      </form>
    </div>
  );
}
