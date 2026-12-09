import { i as e, o as t } from "../../../../chunks/fi.js";
import n from "./ColumnHeader.js";
import r from "./LoadingChild.js";
import { getByPath as i } from "./useGridInlineEdit.js";
import { getGridStore as a } from "./gridPersistence.js";
import { ActionIcon as o, Badge as s, Group as c, Table as l } from "@mantine/core";
import { useBaseGridManager as u } from "@palmyralabs/rt-forms";
import { Fragment as d, useEffect as f, useMemo as p, useRef as m, useState as h } from "react";
import { Fragment as g, jsx as _, jsxs as v } from "react/jsx-runtime";
import { flexRender as y, useReactTable as b } from "@tanstack/react-table";
import '../../../../assets/BaseTable.css';//#region src/palmyra/mantine/grid/base/BaseTable.tsx
var x = (e) => {
	let t = [], n = [], r = [];
	return e.forEach((e) => {
		let i = e.column.getIsPinned();
		i === "left" ? t.push(e) : i === "right" ? r.push(e) : n.push(e);
	}), [
		...t,
		...n,
		...r
	];
}, S = (e) => {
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
}, C = (e) => {
	let t = e.getIsPinned();
	if (!t) return "";
	let n = " py-grid-col-pinned py-grid-col-pinned-" + t;
	return t === "left" && e.getIsLastColumn && e.getIsLastColumn("left") && (n += " py-grid-col-pin-left-edge"), t === "right" && e.getIsFirstColumn && e.getIsFirstColumn("right") && (n += " py-grid-col-pin-right-edge"), n;
}, w = (e) => {
	let t = Number(e);
	return isNaN(t) ? 0 : t;
}, T = (e, t, n) => {
	if (typeof n == "function") return n(e, t);
	let r = e.map((e) => i(e, t)).filter((e) => e != null && e !== "");
	switch (n) {
		case "count": return e.length;
		case "sum": return r.reduce((e, t) => e + w(t), 0);
		case "avg": return r.length ? r.reduce((e, t) => e + w(t), 0) / r.length : 0;
		case "min": return r.length ? Math.min(...r.map(w)) : "";
		case "max": return r.length ? Math.max(...r.map(w)) : "";
		default: return "";
	}
}, E = (e, t) => typeof e == "number" ? t === "avg" ? e.toFixed(2) : Number.isInteger(e) ? e.toLocaleString() : e.toFixed(2) : e;
function D(w) {
	let { rowData: D, customizer: O } = w, k = w.initParams?.sort || {}, { onColumnSort: ee, options: A, EmptyChildren: te, onRowClick: j } = u(w), M = m(null), N = O?.getTableRef ? O.getTableRef() : M, [P, F] = h(() => new Set((w.defaultCollapsedGroups || []).map(String))), I = (e) => F((t) => {
		let n = new Set(t);
		return n.has(e) ? n.delete(e) : n.add(e), n;
	}), L = w.tableOptions || {}, R = !!L.enableColumnResizing, z = R ? w.columnWidthPersist : void 0, B = p(() => z ? a(z.mode) : null, [z?.mode]), V = z ? z.key + "::cols" : "", [H, U] = h(() => {
		if (!z || !B) return {};
		let e = B.read(V);
		return e && e.columnSizing || {};
	});
	f(() => {
		z && B && B.write(V, Object.keys(H).length ? { columnSizing: H } : {});
	}, [H, V]);
	let W = (e) => {
		if (typeof e == "number") return e;
		if (typeof e == "string") {
			let t = e.match(/^(\d+(?:\.\d+)?)\s*px$/) || e.match(/^(\d+(?:\.\d+)?)$/);
			if (t) return parseFloat(t[1]);
		}
	}, G = (e) => (e || []).map((e) => {
		if (e?.size != null) return e;
		let t = W(e?.meta?.columnDef?.width);
		if (t == null) return e;
		let n = {
			...e,
			size: t
		};
		return t < 20 && (n.minSize = t), n;
	}), K = (() => {
		let e = [...w.columnPinning?.left || []], t = [...w.columnPinning?.right || []];
		return (A.columns || []).forEach((n) => {
			let r = n?.meta?.columnDef?.pin ?? n?.pin, i = n?.meta?.attribute ?? n?.accessorKey ?? n?.id ?? n?.meta?.columnDef?.attribute;
			i != null && r && (r === "left" && !e.includes(String(i)) ? e.push(String(i)) : r === "right" && !t.includes(String(i)) && t.push(String(i)));
		}), {
			left: e,
			right: t
		};
	})(), q = K.left.length + K.right.length > 0, J = !!(w.rowPinning && (w.rowPinning.top?.length || 0) + (w.rowPinning.bottom?.length || 0) > 0), Y = {
		...A,
		...L,
		columns: R || q ? G(A.columns) : A.columns,
		data: A.data
	};
	if (R && !Y.columnResizeMode && (Y.columnResizeMode = "onChange"), R && (Y.state = {
		...Y.state || {},
		columnSizing: H
	}, Y.onColumnSizingChange = U), q || J) {
		Y.state = {
			...Y.state || {},
			...q ? { columnPinning: K } : {},
			...J ? { rowPinning: {
				top: w.rowPinning?.top || [],
				bottom: w.rowPinning?.bottom || []
			} } : {}
		}, q && (Y.enableColumnPinning = !0), J && (Y.enableRowPinning = !0, Y.keepPinnedRows = !0);
		let e = w.idProperty;
		J && e && !Y.getRowId && (Y.getRowId = (t) => String(t?.[e]));
	}
	let X = b(Y);
	N.current = X, w.tableRef && (w.tableRef.current = X);
	let Z = m(!1);
	f(() => {
		if (w.onTableReady && !Z.current) {
			Z.current = !0;
			try {
				w.onTableReady(X);
			} catch (e) {
				console.error(e);
			}
		}
	}, [X]);
	let ne = (e) => {
		let t = e.column?.columnDef?.meta?.attribute;
		if (t) return k[t];
	}, re = R ? {
		layout: "fixed",
		style: {
			width: X.getTotalSize(),
			minWidth: "100%"
		}
	} : {}, Q = (e, t, n) => {
		let r = "py-grid-data-row py-grid-data-row-" + (t % 2 == 1 ? "even" : "odd"), i = n ? {} : { animationDelay: Math.min(t, 14) * 18 + "ms" }, a = Y.meta?.renderDetail, o = a && e.getIsExpanded && e.getIsExpanded() && e.depth === 0, s = e.getVisibleCells(), c = q ? x(s) : s, u = Y.meta?.expandOnRowClick && e.getCanExpand && e.getCanExpand(), f = u ? () => Y.meta?.onRowToggle?.(e) : void 0, p = r + (u ? " py-grid-row-clickable" : "") + (n ? " py-grid-row-pinned py-grid-row-pinned-" + n : "");
		return /* @__PURE__ */ v(d, { children: [/* @__PURE__ */ _(l.Tr, {
			className: p,
			style: i,
			onClick: f,
			children: c.map((t) => {
				let n = t.column.columnDef.meta, r = "py-grid-data-cell " + (n?.columnDef?.type === "number" ? " py-grid-data-cell-type-number" : "") + (q ? C(t.column) : ""), i = R ? t.column.getSize() : n?.columnDef?.width, a = q && t.column.getIsPinned() ? S(t.column) : i ? {
					width: i,
					minWidth: i
				} : void 0;
				return /* @__PURE__ */ _(l.Td, {
					className: r,
					style: a,
					onClick: () => j(e.original),
					children: y(t.column.columnDef.cell, t.getContext())
				}, t.id);
			})
		}), o && /* @__PURE__ */ _(l.Tr, {
			className: "py-grid-detail-row",
			children: /* @__PURE__ */ _(l.Td, {
				colSpan: c.length,
				className: "py-grid-detail-cell",
				children: /* @__PURE__ */ _("div", {
					className: "py-grid-detail-content",
					children: a(e.original)
				})
			})
		})] }, (n ? n + "-" : "") + e.id);
	}, $ = () => {
		let n = J ? X.getCenterRows() : X.getRowModel().rows, r = X.getVisibleFlatColumns().length, a = w.groupBy;
		if (!a) return n.map((e, t) => Q(e, t));
		let u = [], f = {};
		n.forEach((e) => {
			let t = String(i(e.original, a) ?? "—");
			t in f || (f[t] = [], u.push(t)), f[t].push(e);
		});
		let p = w.aggregations || {}, m = Object.keys(p), h = 0;
		return u.map((n) => {
			let i = f[n], a = P.has(n), u = i.map((e) => e.original);
			return /* @__PURE__ */ v(d, { children: [/* @__PURE__ */ _(l.Tr, {
				className: "py-grid-group-row",
				onClick: () => w.groupCollapsible !== !1 && I(n),
				children: /* @__PURE__ */ _(l.Td, {
					colSpan: r,
					className: "py-grid-group-cell",
					children: /* @__PURE__ */ v(c, {
						gap: "xs",
						wrap: "nowrap",
						children: [
							w.groupCollapsible !== !1 && /* @__PURE__ */ _(o, {
								size: "sm",
								variant: "subtle",
								color: "gray",
								"aria-label": a ? "Expand group" : "Collapse group",
								onClick: (e) => {
									e.stopPropagation(), I(n);
								},
								children: _(a ? t : e, { size: 14 })
							}),
							/* @__PURE__ */ _("span", {
								className: "py-grid-group-label",
								children: n
							}),
							/* @__PURE__ */ _(s, {
								size: "sm",
								variant: "light",
								color: "gray",
								children: i.length
							}),
							m.map((e) => /* @__PURE__ */ v("span", {
								className: "py-grid-group-agg",
								children: [
									e,
									": ",
									/* @__PURE__ */ _("b", { children: E(T(u, e, p[e]), p[e]) })
								]
							}, e))
						]
					})
				})
			}), !a && i.map((e) => Q(e, h++))] }, "grp-" + n);
		});
	}, ie = () => {
		if (!J) return $();
		let e = X.getTopRows(), t = X.getBottomRows();
		return /* @__PURE__ */ v(g, { children: [
			e.map((e, t) => Q(e, t, "top")),
			$(),
			t.map((e, t) => Q(e, t, "bottom"))
		] });
	};
	return /* @__PURE__ */ _(g, { children: /* @__PURE__ */ v("div", {
		className: w.className,
		children: [/* @__PURE__ */ _("div", {
			className: "py-baseGrid-scroll",
			style: w.maxHeight == null ? void 0 : {
				maxHeight: w.maxHeight,
				overflowY: "auto"
			},
			children: /* @__PURE__ */ v(l, {
				"aria-label": w["aria-label"],
				className: "py-baseGrid",
				stickyHeader: !!w.stickyHeader,
				...re,
				children: [
					/* @__PURE__ */ _(l.Thead, {
						className: "py-grid-header",
						children: X.getHeaderGroups().map((e) => /* @__PURE__ */ _(l.Tr, {
							className: "py-grid-header-row",
							children: (q ? x(e.headers) : e.headers).map((e) => e.isPlaceholder ? null : /* @__PURE__ */ _(n, {
								header: e,
								sortMode: ne(e),
								onSortChange: ee,
								resizeEnabled: R,
								pinStyle: q ? S(e.column) : void 0,
								pinClassName: q ? C(e.column) : void 0,
								children: y(e.column.columnDef.header, e.getContext())
							}, e.id))
						}, e.id))
					}),
					D == null || D == null || D.length == 0 ? /* @__PURE__ */ _(g, {}) : /* @__PURE__ */ _(l.Tbody, { children: ie() }),
					!w.showFooter || D == null || D == null || D.length == 0 ? /* @__PURE__ */ _(g, {}) : /* @__PURE__ */ _(l.Tfoot, {
						className: "py-grid-footer",
						children: X.getFooterGroups().map((e) => /* @__PURE__ */ _(l.Tr, {
							className: "py-grid-footer-row",
							children: e.headers.map((e) => /* @__PURE__ */ _(l.Td, {
								className: "py-grid-footer-cell",
								children: e.isPlaceholder ? null : y(e.column.columnDef.footer, e.getContext())
							}, e.id))
						}, e.id))
					})
				]
			})
		}), D == null ? /* @__PURE__ */ _("div", { children: /* @__PURE__ */ _(r, {}) }) : D == null ? /* @__PURE__ */ _("div", { children: "Error while loading data" }) : D.length == 0 ? /* @__PURE__ */ _(te, {}) : /* @__PURE__ */ _(g, {})]
	}) });
}
//#endregion
export { D as default };
