import { Checkbox as e } from "@mantine/core";
import { useEffect as t, useRef as n, useState as r } from "react";
import { jsx as i } from "react/jsx-runtime";
import { getFilteredRowModel as a } from "@tanstack/react-table";
//#region src/palmyra/mantine/grid/base/useGridSelection.tsx
var o = (o) => {
	let { selectable: s, idKey: c, dataRef: l, position: u = "first", maxSelected: d, defaultSelectedIds: f, defaultSelected: p, defaultSelectBy: m, isRowSelectable: h, getTotalRecords: g, fetchAllRows: _, onSelectionChange: v } = o, y = p || (m ? (e) => m.values.some((t) => e[m.attribute] === t) : void 0), [b, x] = r(() => {
		let e = {};
		return (f || []).forEach((t) => {
			e[String(t)] = !0;
		}), e;
	}), [S, C] = r(!1), [w, T] = r(!1), E = n({}), D = !!s, O = s === "multi" || s === !0, k = n(/* @__PURE__ */ new Set()), A = (l.current || []).map((e) => String(e[c])).join(",");
	t(() => {
		if (!y) return;
		let e = {}, t = Object.keys(b).filter((e) => b[e]).length;
		(l.current || []).forEach((n) => {
			let r = String(n[c]);
			k.current.has(r) || (k.current.add(r), (!h || h(n)) && (d != null && t >= d || y(n) && (E.current[r] = n, e[r] = !0, t++)));
		}), Object.keys(e).length && (C(!1), x((t) => ({
			...t,
			...e
		})));
	}, [A]);
	let j = (e) => {
		C(!1), x((t) => {
			let n = typeof e == "function" ? e(t) : e;
			return Object.keys(n).forEach((e) => {
				if (n[e]) {
					let t = (l.current || []).find((t) => String(t[c]) === e);
					t && (E.current[e] = t);
				}
			}), Object.keys(E.current).forEach((e) => {
				n[e] || delete E.current[e];
			}), n;
		});
	};
	(l.current || []).forEach((e) => {
		let t = String(e[c]);
		b[t] && (E.current[t] = e);
	});
	let M = Object.keys(b).filter((e) => b[e]), N = M.map((e) => E.current[e]).filter(Boolean), P = M.join(",") + "|" + N.length;
	t(() => {
		D && v && v(N);
	}, [P]);
	let F = () => {
		C(!1), x({}), E.current = {};
	}, I = (e) => {
		let t = d == null ? e : e.slice(0, d), n = {};
		t.forEach((e) => {
			let t = String(e);
			n[t] = !0;
			let r = (l.current || []).find((e) => String(e[c]) === t);
			r && (E.current[t] = r);
		}), C(!1), x(n);
	}, L = async () => {
		if (_) {
			T(!0);
			try {
				let e = await _(), t = {}, n = 0;
				e.forEach((e) => {
					if (d != null && n >= d || h && !h(e)) return;
					let r = String(e[c]);
					t[r] = !0, E.current[r] = e, n++;
				}), x(t), C(!0);
			} finally {
				T(!1);
			}
		}
	}, R = O && d != null && d > 0, z = R && M.length >= d, B = (l.current || []).filter((e) => !h || h(e)).map((e) => String(e[c])), V = B.length > 0 && B.every((e) => b[e]), H = g ? g() : B.length;
	return {
		enabled: D,
		multi: O,
		getTableOptions: () => ({
			state: { rowSelection: b },
			enableRowSelection: (e) => !(h && !h(e.original) || z && !b[e.id]),
			enableMultiRowSelection: O,
			onRowSelectionChange: j,
			getRowId: (e) => String(e[c]),
			getFilteredRowModel: a(),
			debug: !1
		}),
		preProcessColumns: (t) => {
			let n = {
				id: "select",
				header: O && !R ? ({ table: t }) => {
					let n = (() => {
						try {
							return t.getIsAllRowsSelected();
						} catch {
							return !1;
						}
					})(), r = (() => {
						try {
							return t.getIsSomeRowsSelected();
						} catch {
							return !1;
						}
					})();
					return /* @__PURE__ */ i(e, {
						size: "xs",
						checked: n,
						indeterminate: r,
						onChange: t.getToggleAllRowsSelectedHandler()
					});
				} : () => null,
				cell: ({ row: t }) => /* @__PURE__ */ i("div", {
					onClick: (e) => e.stopPropagation(),
					children: /* @__PURE__ */ i(e, {
						size: "xs",
						checked: t.getIsSelected(),
						disabled: !t.getCanSelect(),
						indeterminate: t.getIsSomeSelected(),
						onChange: t.getToggleSelectedHandler()
					})
				})
			};
			u === "last" ? t.push(n) : t.unshift(n);
		},
		selectedRows: N,
		selectedIds: M,
		clear: F,
		selectIds: I,
		selectAllPages: L,
		allPagesSelected: S,
		atCap: z,
		banner: {
			showSelectAll: O && !R && V && !S && !!_ && H > B.length,
			showClearAll: O && !R && S,
			total: H,
			pageCount: B.length,
			loading: w,
			onSelectAll: L,
			onClear: F
		}
	};
};
//#endregion
export { o as useGridSelection };
