import { useCallback as e, useEffect as t, useRef as n } from "react";
//#region src/palmyra/mantine/form/useUnsavedChangesGuard.ts
var r = (e) => {
	let t = /* @__PURE__ */ new WeakSet(), n = (e) => {
		if (e === void 0) return null;
		if (typeof e != "object" || !e) return e;
		if (t.has(e)) return null;
		if (t.add(e), Array.isArray(e)) return e.map(n);
		let r = {};
		return Object.keys(e).sort().forEach((t) => {
			let i = n(e[t]);
			i !== null && i !== "" ? r[t] = i : (e[t] === 0 || e[t] === !1) && (r[t] = e[t]);
		}), r;
	};
	try {
		return JSON.stringify(n(e));
	} catch {
		return "";
	}
}, i = (e, t) => r(e) === r(t), a = (e) => typeof e == "function" ? e : () => {
	let t = e?.current;
	return t && typeof t.getData == "function" ? t.getData() : void 0;
}, o = (r, o = {}) => {
	let s = o.enabled !== !1, c = o.isEqual || i, l = o.message || "You have unsaved changes. Leave without saving?", u = e(a(r), [r]), d = n(o.baseline), f = n(o.baseline !== void 0), p = e((e) => {
		d.current = e === void 0 ? u() : e, f.current = !0;
	}, [u]), m = e(() => !s || !f.current ? !1 : !c(u(), d.current), [
		s,
		u,
		c
	]);
	return t(() => {
		o.captureOnMount === !1 || f.current || p();
	}, []), t(() => {
		if (!s || !o.warnOnUnload || typeof window > "u") return;
		let e = (e) => {
			if (m()) return e.preventDefault(), e.returnValue = "", "";
		};
		return window.addEventListener("beforeunload", e), () => window.removeEventListener("beforeunload", e);
	}, [
		s,
		o.warnOnUnload,
		m
	]), {
		isDirty: m,
		captureBaseline: p,
		markSaved: p,
		getBaseline: () => d.current,
		confirm: e((e, t) => {
			if (!m()) {
				e();
				return;
			}
			(o.confirmFn || (typeof window < "u" ? window.confirm.bind(window) : () => !0))(t || l) && e();
		}, [
			m,
			l,
			o.confirmFn
		])
	};
};
//#endregion
export { o as useUnsavedChangesGuard };
