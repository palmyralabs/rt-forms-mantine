import { i as e, o as t } from "../../../../chunks/fi.js";
import { ActionIcon as n, Group as r, Loader as i } from "@mantine/core";
import { useState as a } from "react";
import { jsx as o, jsxs as s } from "react/jsx-runtime";
import { getExpandedRowModel as c } from "@tanstack/react-table";
//#region src/palmyra/mantine/grid/base/useGridExpansion.tsx
var l = (e) => e === !0 ? {} : { ...e || {} }, u = (u) => {
	let { expandable: d, getSubRows: f, childrenKey: p = "children", loadChildren: m, renderDetail: h, getRowCanExpand: g, accordion: _, expandOnRowClick: v, treeLines: y, defaultExpanded: b, expandPosition: x = "first", onExpandedChange: S, idKey: C } = u, w = !!d && (!!f || !!m || !!h), T = !!f || !!m, E = u.expanded !== void 0, [D, O] = a(b ?? {}), k = E ? u.expanded : D, [A, j] = a({}), [M, N] = a({}), P = (e) => {
		E || O(e), S && S(e);
	}, F = (e) => {
		let t = k, n = typeof e == "function" ? e(t) : e;
		if (_ && n && n !== !0 && typeof n == "object") {
			let e = l(t), r = Object.keys(n).filter((t) => n[t] && !e[t]);
			r.length && (n = { [r[0]]: !0 });
		}
		P(n);
	}, I = (e) => {
		if (f) return f(e) || [];
		let t = e[p];
		return Array.isArray(t) ? t : [];
	}, L = (e) => {
		if (!m || !e) return e;
		let t = (e) => e.map((e) => {
			let n = String(e[C]), r = A[n], i = e[p];
			return r === void 0 ? Array.isArray(i) && i.length ? {
				...e,
				[p]: t(i)
			} : e : {
				...e,
				[p]: t(r)
			};
		});
		return t(e);
	}, R = (e) => {
		let t = e.original, n = String(t[C]);
		if (A[n] !== void 0) return A[n].length > 0;
		if (m) return t.hasChildren !== !1;
		let r = f ? f(t) : t[p];
		return Array.isArray(r) && r.length > 0;
	}, z = (e) => {
		if (!m) return;
		let t = String(e.original[C]);
		A[t] !== void 0 || M[t] || (N((e) => ({
			...e,
			[t]: !0
		})), Promise.resolve().then(() => m(e.original)).then((e) => j((n) => ({
			...n,
			[t]: e || []
		}))).catch(() => j((e) => ({
			...e,
			[t]: []
		}))).finally(() => N((e) => {
			let n = { ...e };
			return delete n[t], n;
		})));
	}, B = g || (T ? R : () => !!h), V = (e) => {
		T && !e.getIsExpanded() && z(e), e.getToggleExpandedHandler()();
	}, H = () => ({
		state: { expanded: k },
		onExpandedChange: F,
		getExpandedRowModel: c(),
		getRowCanExpand: B,
		...T ? { getSubRows: I } : {},
		meta: {
			renderDetail: h,
			expandOnRowClick: v,
			onRowToggle: V
		}
	}), U = (a) => {
		if (!w) return;
		let c = {
			id: "expander",
			header: () => null,
			cell: ({ row: a }) => {
				let c = String(a.original[C]), l = M[c], u = (e) => {
					e.stopPropagation(), V(a);
				}, d = "py-grid-tree-indent" + (y ? " py-grid-tree-line" : "");
				return /* @__PURE__ */ s(r, {
					gap: 2,
					wrap: "nowrap",
					children: [T && Array.from({ length: a.depth }).map((e, t) => /* @__PURE__ */ o("span", { className: d }, t)), l ? /* @__PURE__ */ o(i, { size: 14 }) : a.getCanExpand() ? /* @__PURE__ */ o(n, {
						variant: "subtle",
						color: "gray",
						size: "sm",
						onClick: u,
						"aria-label": a.getIsExpanded() ? "Collapse" : "Expand",
						children: a.getIsExpanded() ? /* @__PURE__ */ o(e, { size: 14 }) : /* @__PURE__ */ o(t, { size: 14 })
					}) : null]
				});
			}
		};
		x === "last" ? a.push(c) : a.unshift(c);
	}, W = (e, t) => {
		let n = l(k), r = String(e);
		t ? n[r] = !0 : delete n[r], P(_ && t ? { [r]: !0 } : n);
	};
	return {
		enabled: w,
		isTree: T,
		getTableOptions: H,
		preProcessColumns: U,
		decorateData: L,
		childrenState: A,
		expanded: k,
		api: {
			expand: (e) => W(e, !0),
			collapse: (e) => W(e, !1),
			toggle: (e) => W(e, !l(k)[String(e)]),
			expandAll: () => P(!0),
			collapseAll: () => P({}),
			isExpanded: (e) => k === !0 || !!l(k)[String(e)]
		}
	};
};
//#endregion
export { u as useGridExpansion };
