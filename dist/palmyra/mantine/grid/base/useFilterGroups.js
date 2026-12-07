import { useRef as e } from "react";
//#region src/palmyra/mantine/grid/base/useFilterGroups.ts
var t = (e) => ({
	...e.search,
	...e.filter,
	...e.quickSearch
}), n = (e, t) => {
	let n = t?.order || {};
	return Object.keys(e).sort((e, t) => (n[e] || 0) - (n[t] || 0)).reduce((t, n) => ({
		...t,
		...e[n]
	}), {});
}, r = (t, r) => {
	let i = e({
		search: {},
		filter: {},
		quickSearch: {}
	}), a = e({}), o = e(0), s = e(/* @__PURE__ */ new Set()), c = e(n);
	c.current = r || n;
	let l = e(null);
	if (!l.current) {
		let e = () => c.current(i.current, { order: a.current }), n = () => {
			t.current?.setFilter?.(e());
		}, r = (e) => {
			a.current = {
				...a.current,
				[e]: ++o.current
			};
		}, u = (e, t) => {
			i.current = {
				...i.current,
				[e]: t || {}
			}, r(e);
		}, d = (e, t, n) => {
			let r = {
				action: e,
				group: t,
				value: n || {},
				groups: i.current
			};
			s.current.forEach((e) => e(r));
		};
		l.current = {
			onChange: (e, t) => {
				u(e, t), n(), d("change", e, t);
			},
			addFilter: (e, t) => {
				u(e, {
					...i.current[e] || {},
					...t || {}
				}), n(), d("add", e, t);
			},
			applyFilter: (e, t) => {
				u(e, t), n(), d("apply", e, t);
			},
			reset: (e, t) => {
				if (e) {
					if (t) {
						let n = Array.isArray(t) ? t : [t], r = { ...i.current[e] || {} };
						n.forEach((e) => {
							delete r[e];
						}), u(e, r);
					} else u(e, {});
				} else i.current = {
					search: {},
					filter: {},
					quickSearch: {}
				};
				n(), d("reset", e || "all", {});
			},
			setGroup: (e, t) => {
				u(e, t), n(), d("change", e, t);
			},
			seedGroup: (e, t) => {
				u(e, t);
			},
			getGroup: (e) => i.current[e] || {},
			getGroups: () => i.current,
			getCombined: e,
			apply: n,
			subscribe: (e) => (s.current.add(e), () => {
				s.current.delete(e);
			})
		};
	}
	return l.current;
};
//#endregion
export { t as combineFilterGroups, n as latestFilterGroup, r as useFilterGroups };
