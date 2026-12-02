//#region src/palmyra/mantine/grid/base/gridPersistence.ts
var e = "py-grid:", t = (e) => {
	if (!e) return {};
	try {
		return JSON.parse(e);
	} catch {
		return {};
	}
}, n = (e) => !e || typeof e == "object" && Object.keys(e).length === 0, r = (r) => ({
	read(n) {
		try {
			return t(r().getItem(e + n));
		} catch {
			return {};
		}
	},
	write(t, i) {
		try {
			let a = r(), o = e + t;
			n(i) ? a.removeItem(o) : a.setItem(o, JSON.stringify(i));
		} catch {}
	}
}), i = (e) => (e || "grid").replace(/[^a-zA-Z0-9_.-]/g, "_"), a = {
	read(e) {
		if (typeof window > "u") return {};
		try {
			return t(new URLSearchParams(window.location.search).get("gs_" + i(e)));
		} catch {
			return {};
		}
	},
	write(e, t) {
		if (typeof window < "u") try {
			let r = new URL(window.location.href), a = "gs_" + i(e);
			n(t) ? r.searchParams.delete(a) : r.searchParams.set(a, JSON.stringify(t)), window.history.replaceState(window.history.state, "", r.toString());
		} catch {}
	}
}, o = {
	read: () => ({}),
	write: () => {}
}, s = "sessionStorage", c = (e) => {
	e && e.mode && (s = e.mode);
}, l = () => s, u = (e) => {
	switch (e || s) {
		case "localStorage": return r(() => window.localStorage);
		case "urlParams": return a;
		case "none": return o;
		default: return r(() => window.sessionStorage);
	}
}, d = (e) => e ? typeof e == "string" ? e : e.query || e.get || e.list || JSON.stringify(e) : "grid", f = (e) => {
	let t = e && e.persist || {}, n = t.mode || s, r = t.key || e && e.lsKey || d(e && e.endPoint);
	return {
		enabled: n !== "none",
		mode: n,
		key: r
	};
}, p = (e) => typeof e == "string" ? e : d(e), m = (e, t) => {
	try {
		let n = u(t).read(p(e));
		return n && n.filter || {};
	} catch {
		return {};
	}
}, h = (e) => String(e ?? "").replace(/^\*+|\*+$/g, ""), g = (e) => e ? "*" + e + "*" : void 0;
//#endregion
export { c as configureGridPersistence, g as containsFilter, l as getGridPersistenceMode, u as getGridStore, m as getPersistedGridFilter, p as gridPersistenceKey, f as resolveGridPersistence, h as stripWildcards };
