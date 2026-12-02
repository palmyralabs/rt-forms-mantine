import { i as e, o as t } from "../../../../chunks/fi.js";
import n from "./ColumnHeader.js";
import r from "./LoadingChild.js";
import { getByPath as i } from "./useGridInlineEdit.js";
import { ActionIcon as a, Badge as o, Group as s, Table as c } from "@mantine/core";
import { useBaseGridManager as l } from "@palmyralabs/rt-forms";
import { Fragment as u, useEffect as d, useRef as f, useState as p } from "react";
import { Fragment as m, jsx as h, jsxs as g } from "react/jsx-runtime";
import { flexRender as _, useReactTable as v } from "@tanstack/react-table";
import '../../../../assets/BaseTable.css';//#region src/palmyra/mantine/grid/base/BaseTable.tsx
var y = (e) => {
	let t = [], n = [], r = [];
	return e.forEach((e) => {
		let i = e.column.getIsPinned();
		i === "left" ? t.push(e) : i === "right" ? r.push(e) : n.push(e);
	}), [
		...t,
		...n,
		...r
	];
}, b = (e) => {
	let t = e.getIsPinned();
	if (!t) return;
	let n = e.getSize(), r = {
		position: "sticky",
		zIndex: 3,
		width: n,
		minWidth: n,
		maxWidth: n
	};
	return t === "left" && (r.left = e.getStart("left")), t === "right" && (r.right = e.getAfter("right")), r;
}, x = (e) => {
	let t = e.getIsPinned();
	if (!t) return "";
	let n = " py-grid-col-pinned py-grid-col-pinned-" + t;
	return t === "left" && e.getIsLastColumn && e.getIsLastColumn("left") && (n += " py-grid-col-pin-left-edge"), t === "right" && e.getIsFirstColumn && e.getIsFirstColumn("right") && (n += " py-grid-col-pin-right-edge"), n;
}, S = (e) => {
	let t = Number(e);
	return isNaN(t) ? 0 : t;
}, C = (e, t, n) => {
	if (typeof n == "function") return n(e, t);
	let r = e.map((e) => i(e, t)).filter((e) => e != null && e !== "");
	switch (n) {
		case "count": return e.length;
		case "sum": return r.reduce((e, t) => e + S(t), 0);
		case "avg": return r.length ? r.reduce((e, t) => e + S(t), 0) / r.length : 0;
		case "min": return r.length ? Math.min(...r.map(S)) : "";
		case "max": return r.length ? Math.max(...r.map(S)) : "";
		default: return "";
	}
}, w = (e, t) => typeof e == "number" ? t === "avg" ? e.toFixed(2) : Number.isInteger(e) ? e.toLocaleString() : e.toFixed(2) : e;
function T(S) {
	let { rowData: T, customizer: E } = S, D = S.initParams?.sort || {}, { onColumnSort: O, options: k, EmptyChildren: A, onRowClick: j } = l(S), M = f(null), N = E?.getTableRef ? E.getTableRef() : M, [P, F] = p(() => new Set((S.defaultCollapsedGroups || []).map(String))), I = (e) => F((t) => {
		let n = new Set(t);
		return n.has(e) ? n.delete(e) : n.add(e), n;
	}), L = S.tableOptions || {}, R = !!L.enableColumnResizing, z = (e) => {
		if (typeof e == "number") return e;
		if (typeof e == "string") {
			let t = e.match(/^(\d+(?:\.\d+)?)\s*px$/) || e.match(/^(\d+(?:\.\d+)?)$/);
			if (t) return parseFloat(t[1]);
		}
	}, B = (e) => (e || []).map((e) => {
		if (e?.size != null) return e;
		let t = z(e?.meta?.columnDef?.width);
		if (t == null) return e;
		let n = {
			...e,
			size: t
		};
		return t < 20 && (n.minSize = t), n;
	}), V = (() => {
		let e = [...S.columnPinning?.left || []], t = [...S.columnPinning?.right || []];
		return (k.columns || []).forEach((n) => {
			let r = n?.meta?.columnDef?.pin ?? n?.pin, i = n?.meta?.attribute ?? n?.accessorKey ?? n?.id ?? n?.meta?.columnDef?.attribute;
			i != null && r && (r === "left" && !e.includes(String(i)) ? e.push(String(i)) : r === "right" && !t.includes(String(i)) && t.push(String(i)));
		}), {
			left: e,
			right: t
		};
	})(), H = V.left.length + V.right.length > 0, U = !!(S.rowPinning && (S.rowPinning.top?.length || 0) + (S.rowPinning.bottom?.length || 0) > 0), W = {
		...k,
		...L,
		columns: R || H ? B(k.columns) : k.columns,
		data: k.data
	};
	if (R && !W.columnResizeMode && (W.columnResizeMode = "onChange"), H || U) {
		W.state = {
			...W.state || {},
			...H ? { columnPinning: V } : {},
			...U ? { rowPinning: {
				top: S.rowPinning?.top || [],
				bottom: S.rowPinning?.bottom || []
			} } : {}
		}, H && (W.enableColumnPinning = !0), U && (W.enableRowPinning = !0, W.keepPinnedRows = !0);
		let e = S.idProperty;
		U && e && !W.getRowId && (W.getRowId = (t) => String(t?.[e]));
	}
	let G = v(W);
	N.current = G, S.tableRef && (S.tableRef.current = G);
	let K = f(!1);
	d(() => {
		if (S.onTableReady && !K.current) {
			K.current = !0;
			try {
				S.onTableReady(G);
			} catch (e) {
				console.error(e);
			}
		}
	}, [G]);
	let q = (e) => {
		let t = e.column?.columnDef?.meta?.attribute;
		if (t) return D[t];
	}, J = R ? {
		layout: "fixed",
		style: {
			width: G.getTotalSize(),
			minWidth: "100%"
		}
	} : {}, Y = (e, t, n) => {
		let r = "py-grid-data-row py-grid-data-row-" + (t % 2 == 1 ? "even" : "odd"), i = n ? {} : { animationDelay: Math.min(t, 14) * 18 + "ms" }, a = W.meta?.renderDetail, o = a && e.getIsExpanded && e.getIsExpanded() && e.depth === 0, s = e.getVisibleCells(), l = H ? y(s) : s, d = W.meta?.expandOnRowClick && e.getCanExpand && e.getCanExpand(), f = d ? () => W.meta?.onRowToggle?.(e) : void 0, p = r + (d ? " py-grid-row-clickable" : "") + (n ? " py-grid-row-pinned py-grid-row-pinned-" + n : "");
		return /* @__PURE__ */ g(u, { children: [/* @__PURE__ */ h(c.Tr, {
			className: p,
			style: i,
			onClick: f,
			children: l.map((t) => {
				let n = t.column.columnDef.meta, r = "py-grid-data-cell " + (n?.columnDef?.type === "number" ? " py-grid-data-cell-type-number" : "") + (H ? x(t.column) : ""), i = R ? t.column.getSize() : n?.columnDef?.width, a = H && t.column.getIsPinned() ? b(t.column) : i ? {
					width: i,
					minWidth: i
				} : void 0;
				return /* @__PURE__ */ h(c.Td, {
					className: r,
					style: a,
					onClick: () => j(e.original),
					children: _(t.column.columnDef.cell, t.getContext())
				}, t.id);
			})
		}), o && /* @__PURE__ */ h(c.Tr, {
			className: "py-grid-detail-row",
			children: /* @__PURE__ */ h(c.Td, {
				colSpan: l.length,
				className: "py-grid-detail-cell",
				children: /* @__PURE__ */ h("div", {
					className: "py-grid-detail-content",
					children: a(e.original)
				})
			})
		})] }, (n ? n + "-" : "") + e.id);
	}, X = () => {
		let n = U ? G.getCenterRows() : G.getRowModel().rows, r = G.getVisibleFlatColumns().length, l = S.groupBy;
		if (!l) return n.map((e, t) => Y(e, t));
		let d = [], f = {};
		n.forEach((e) => {
			let t = String(i(e.original, l) ?? "—");
			t in f || (f[t] = [], d.push(t)), f[t].push(e);
		});
		let p = S.aggregations || {}, m = Object.keys(p), _ = 0;
		return d.map((n) => {
			let i = f[n], l = P.has(n), d = i.map((e) => e.original);
			return /* @__PURE__ */ g(u, { children: [/* @__PURE__ */ h(c.Tr, {
				className: "py-grid-group-row",
				onClick: () => S.groupCollapsible !== !1 && I(n),
				children: /* @__PURE__ */ h(c.Td, {
					colSpan: r,
					className: "py-grid-group-cell",
					children: /* @__PURE__ */ g(s, {
						gap: "xs",
						wrap: "nowrap",
						children: [
							S.groupCollapsible !== !1 && /* @__PURE__ */ h(a, {
								size: "sm",
								variant: "subtle",
								color: "gray",
								"aria-label": l ? "Expand group" : "Collapse group",
								onClick: (e) => {
									e.stopPropagation(), I(n);
								},
								children: h(l ? t : e, { size: 14 })
							}),
							/* @__PURE__ */ h("span", {
								className: "py-grid-group-label",
								children: n
							}),
							/* @__PURE__ */ h(o, {
								size: "sm",
								variant: "light",
								color: "gray",
								children: i.length
							}),
							m.map((e) => /* @__PURE__ */ g("span", {
								className: "py-grid-group-agg",
								children: [
									e,
									": ",
									/* @__PURE__ */ h("b", { children: w(C(d, e, p[e]), p[e]) })
								]
							}, e))
						]
					})
				})
			}), !l && i.map((e) => Y(e, _++))] }, "grp-" + n);
		});
	}, Z = () => {
		if (!U) return X();
		let e = G.getTopRows(), t = G.getBottomRows();
		return /* @__PURE__ */ g(m, { children: [
			e.map((e, t) => Y(e, t, "top")),
			X(),
			t.map((e, t) => Y(e, t, "bottom"))
		] });
	};
	return /* @__PURE__ */ h(m, { children: /* @__PURE__ */ g("div", {
		className: S.className,
		children: [/* @__PURE__ */ h("div", {
			className: "py-baseGrid-scroll",
			style: S.maxHeight == null ? void 0 : {
				maxHeight: S.maxHeight,
				overflowY: "auto"
			},
			children: /* @__PURE__ */ g(c, {
				"aria-label": S["aria-label"],
				className: "py-baseGrid",
				stickyHeader: !!S.stickyHeader,
				...J,
				children: [
					/* @__PURE__ */ h(c.Thead, {
						className: "py-grid-header",
						children: G.getHeaderGroups().map((e) => /* @__PURE__ */ h(c.Tr, {
							className: "py-grid-header-row",
							children: (H ? y(e.headers) : e.headers).map((e) => e.isPlaceholder ? null : /* @__PURE__ */ h(n, {
								header: e,
								sortMode: q(e),
								onSortChange: O,
								resizeEnabled: R,
								pinStyle: H ? b(e.column) : void 0,
								pinClassName: H ? x(e.column) : void 0,
								children: _(e.column.columnDef.header, e.getContext())
							}, e.id))
						}, e.id))
					}),
					T == null || T == null || T.length == 0 ? /* @__PURE__ */ h(m, {}) : /* @__PURE__ */ h(c.Tbody, { children: Z() }),
					!S.showFooter || T == null || T == null || T.length == 0 ? /* @__PURE__ */ h(m, {}) : /* @__PURE__ */ h(c.Tfoot, {
						className: "py-grid-footer",
						children: G.getFooterGroups().map((e) => /* @__PURE__ */ h(c.Tr, {
							className: "py-grid-footer-row",
							children: e.headers.map((e) => /* @__PURE__ */ h(c.Td, {
								className: "py-grid-footer-cell",
								children: e.isPlaceholder ? null : _(e.column.columnDef.footer, e.getContext())
							}, e.id))
						}, e.id))
					})
				]
			})
		}), T == null ? /* @__PURE__ */ h("div", { children: /* @__PURE__ */ h(r, {}) }) : T == null ? /* @__PURE__ */ h("div", { children: "Error while loading data" }) : T.length == 0 ? /* @__PURE__ */ h(A, {}) : /* @__PURE__ */ h(m, {})]
	}) });
}
//#endregion
export { T as default };
