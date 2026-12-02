import { S as e, l as t, r as n } from "../../../../chunks/fi.js";
import { EditableCell as r } from "./EditableCell.js";
import { ActionIcon as i, Group as a } from "@mantine/core";
import { generatePredicate as o, validate as s } from "@palmyralabs/rt-forms";
import { useEffect as c, useRef as l, useState as u } from "react";
import { jsx as d, jsxs as ee } from "react/jsx-runtime";
//#region src/palmyra/mantine/grid/base/useGridInlineEdit.tsx
var f = (e, t) => {
	if (e != null) return t.indexOf(".") < 0 ? e[t] : t.split(".").reduce((e, t) => e?.[t], e);
}, p = (e, t, n) => {
	if (t.indexOf(".") < 0) {
		e[t] = n;
		return;
	}
	let r = t.split("."), i = r.pop(), a = r.reduce((e, t) => e[t] = e[t] || {}, e);
	a[i] = n;
}, m = (m) => {
	let { editable: te, editableColumns: h, editors: g, idKey: _, onCellEdit: v, isCellEditable: ne, getEditorType: re, save: y, updateRowOnSave: b = !0, onSaveSuccess: x, onSaveError: S, onValidityChange: C, rowEdit: w, rowActionsPosition: ie = "last", rowSave: T, onRowSaveSuccess: E, onRowSaveError: D, rowEditIcon: ae, rowSaveIcon: O, rowCancelIcon: oe, renderRowActions: k } = m, A = !!te, j = A && !!w, [M, N] = u(null), [se, P] = u(null), [F, I] = u({
		stack: [{}],
		index: 0
	}), L = F.stack[F.index] || {}, R = F.index > 0, z = F.index < F.stack.length - 1, [ce, B] = u({}), [V, H] = u({}), [U, W] = u({}), G = l({}), K = l({}), le = (e) => I((t) => {
		let n = e(t.stack[t.index] || {}), r = [...t.stack.slice(0, t.index + 1), n];
		return {
			stack: r,
			index: r.length - 1
		};
	}), ue = () => I((e) => e.index > 0 ? {
		...e,
		index: e.index - 1
	} : e), de = () => I((e) => e.index < e.stack.length - 1 ? {
		...e,
		index: e.index + 1
	} : e), q = (e, t) => {
		let n = g?.[e]?.validation;
		if (!n) return "";
		try {
			let e = o(n), r = s(t, e, n);
			return r?.status ? r.message || "Invalid value" : "";
		} catch {
			return "";
		}
	}, J = h || (g ? Object.keys(g) : void 0), fe = (e) => A && (!J || J.includes(e)), pe = (e, t) => {
		let n = String(e.original[_]);
		return L[n] && t in L[n] ? L[n][t] : f(e.original, t);
	}, Y = (e, t, n, r) => {
		e((e) => {
			let i = {
				...e,
				[t]: { ...e[t] }
			};
			return r == null ? delete i[t][n] : i[t][n] = r, i;
		});
	}, X = (e, t) => I((n) => {
		let r = n.stack[n.index] || {};
		if (!r[e]) return n;
		let i = { ...r[e] };
		delete i[t];
		let a = [...n.stack];
		return a[n.index] = {
			...r,
			[e]: i
		}, {
			stack: a,
			index: n.index
		};
	}), me = (e, t, n) => {
		let r = String(e.original[_]);
		K.current[r] = e.original;
		let i = L[r] && t in L[r] ? L[r][t] : f(e.original, t);
		le((e) => ({
			...e,
			[r]: {
				...e[r],
				[t]: n
			}
		}));
		let a = {
			id: e.original[_],
			attribute: t,
			value: n,
			oldValue: i,
			row: e.original,
			changes: { [t]: n }
		};
		v && v(a), !q(t, n) && (j || y && (Y(H, r, t, null), Y(B, r, t, !0), Promise.resolve().then(() => y(a)).then((i) => {
			b && (p(e.original, t, n), X(r, t)), x && x({
				...a,
				response: i
			});
		}).catch((e) => {
			X(r, t), Y(H, r, t, e?.message || "Save failed"), S && S({
				...a,
				error: e
			});
		}).finally(() => Y(B, r, t, null))));
	}, he = (e, t) => {
		let n = String(e.original[_]);
		if (ce[n]?.[t]) return "saving";
		if (V[n]?.[t] || U[n]?.[t]) return "error";
	}, ge = (e, t) => {
		let n = String(e.original[_]);
		return U[n]?.[t] || V[n]?.[t] || void 0;
	}, Z = () => {
		let e = [];
		return Object.keys(U).forEach((t) => Object.keys(U[t] || {}).forEach((n) => {
			let r = U[t][n];
			r && e.push({
				id: t,
				attribute: n,
				message: r
			});
		})), e;
	}, _e = () => Z().length === 0;
	c(() => {
		C && C(Z());
	}, [U]);
	let ve = (e, t) => {
		let n = String(e.original[_]);
		return !!(L[n] && t in L[n]);
	}, Q = () => Object.entries(L).filter(([, e]) => Object.keys(e).length > 0).map(([e, t]) => ({
		id: e,
		changes: t
	})), ye = () => Q().flatMap((e) => Object.keys(e.changes).map((t) => ({
		id: e.id,
		attribute: t,
		value: e.changes[t],
		oldValue: f(K.current[e.id], t),
		row: K.current[e.id]
	}))), be = () => {
		I({
			stack: [{}],
			index: 0
		}), H({}), W({}), K.current = {};
	};
	c(() => {
		let e = {};
		Object.keys(L).forEach((t) => Object.keys(L[t] || {}).forEach((n) => {
			let r = q(n, L[t][n]);
			r && ((e[t] = e[t] || {})[n] = r);
		})), W(e);
	}, [F]), c(() => {
		m.onEditsChange && m.onEditsChange({
			edits: L,
			rows: Q(),
			cells: ye(),
			canUndo: R,
			canRedo: z
		});
	}, [F]);
	let $ = (e) => I((t) => {
		let n = t.stack[t.index] || {};
		if (!n[e]) return t;
		let r = { ...n };
		delete r[e];
		let i = [...t.stack];
		return i[t.index] = r, {
			stack: i,
			index: t.index
		};
	}), xe = (e) => N(e), Se = (e) => {
		$(e), W((t) => {
			let n = { ...t };
			return delete n[e], n;
		}), K.current[e] && delete K.current[e], N((t) => t === e ? null : t);
	}, Ce = (e) => {
		let t = String(e.original[_]), n = L[t] || {};
		if (!Object.keys(n).length) return N(null), Promise.resolve();
		let r = Object.keys(n).map((e) => ({
			attr: e,
			msg: q(e, n[e])
		})).filter((e) => e.msg);
		if (r.length) {
			let e = {};
			return r.forEach((t) => {
				e[t.attr] = t.msg;
			}), W((n) => ({
				...n,
				[t]: e
			})), Promise.reject(/* @__PURE__ */ Error("Fix validation errors"));
		}
		P(t);
		let i = () => {
			b && Object.keys(n).forEach((t) => p(e.original, t, n[t])), $(t), N(null);
		};
		return Promise.resolve().then(() => T ? T(e.original, n, e.original[_]) : void 0).then((t) => {
			i(), E && E(e.original, n, t);
		}).catch((t) => {
			throw D && D(e.original, n, t), t;
		}).finally(() => P((e) => e === t ? null : e));
	}, we = (e) => j && M === String(e.original[_]);
	return {
		enabled: A,
		getTableOptions: () => ({ meta: {
			updateData: me,
			getEditedValue: pe,
			getEditorType: re,
			isCellEditable: ne,
			getCellStatus: he,
			getCellError: ge,
			isCellDirty: ve,
			rowEditEnabled: j,
			isRowEditing: we,
			getEditor: (e) => g?.[e],
			getLookupLabel: (e, t) => G.current[e + ":" + String(t)],
			setLookupLabel: (e, t, n) => {
				G.current[e + ":" + String(t)] = n;
			}
		} }),
		preProcessColumns: (o) => {
			if (!A || (o.forEach((e) => {
				let t = e?.meta?.attribute || e?.accessorKey || e?.id;
				t && fe(t) && (e.cell = (e) => /* @__PURE__ */ d(r, {
					ctx: e,
					attribute: t
				}));
			}), !j)) return;
			let s = {
				id: "py-row-actions",
				header: () => null,
				cell: ({ row: r }) => {
					let o = String(r.original[_]), s = M === o, c = se === o, l = () => xe(o), u = () => {
						Ce(r).catch(() => {});
					}, f = () => Se(o);
					return k ? /* @__PURE__ */ d("div", {
						onClick: (e) => e.stopPropagation(),
						children: k({
							row: r.original,
							id: o,
							editing: s,
							saving: c,
							edit: l,
							save: u,
							cancel: f
						})
					}) : s ? /* @__PURE__ */ ee(a, {
						gap: 2,
						wrap: "nowrap",
						onClick: (e) => e.stopPropagation(),
						children: [/* @__PURE__ */ d(i, {
							size: "sm",
							color: "teal",
							variant: "light",
							"aria-label": "Save row",
							loading: c,
							onClick: u,
							children: O || /* @__PURE__ */ d(n, { size: 14 })
						}), /* @__PURE__ */ d(i, {
							size: "sm",
							color: "gray",
							variant: "light",
							"aria-label": "Cancel row",
							onClick: f,
							children: oe || /* @__PURE__ */ d(e, { size: 14 })
						})]
					}) : /* @__PURE__ */ d(i, {
						size: "sm",
						variant: "subtle",
						color: "blue",
						"aria-label": "Edit row",
						onClick: (e) => {
							e.stopPropagation(), l();
						},
						children: ae || /* @__PURE__ */ d(t, { size: 14 })
					});
				}
			};
			ie === "first" ? o.unshift(s) : o.push(s);
		},
		edits: L,
		errors: V,
		validationErrors: U,
		getErrors: Z,
		isValid: _e,
		getEditedRows: Q,
		clear: be,
		undo: ue,
		redo: de,
		canUndo: R,
		canRedo: z
	};
};
//#endregion
export { f as getByPath, p as setByPath, m as useGridInlineEdit };
