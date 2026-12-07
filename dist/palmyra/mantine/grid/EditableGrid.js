import { c as e, s as t, t as n, v as ee, y as te } from "../../../chunks/fi.js";
import { GridX as r } from "./GridX.js";
import '../../../assets/EditableGrid.css';/* empty css                           */
import { ActionIcon as i, Badge as a, Button as o, Group as s, Popover as c, ScrollArea as ne, Table as l, Text as u, Tooltip as d, UnstyledButton as re } from "@mantine/core";
import { useImperativeHandle as ie, useRef as f, useState as p } from "react";
import { Fragment as m, jsx as h, jsxs as g } from "react/jsx-runtime";
//#region src/palmyra/mantine/grid/EditableGrid.tsx
var ae = {
	edits: {},
	rows: [],
	cells: [],
	canUndo: !1,
	canRedo: !1
}, _ = (e) => e == null || e === "" ? "—" : typeof e == "object" ? JSON.stringify(e) : String(e);
function v(v) {
	let { mode: y = "batch", showEditToolbar: b, editToolbarPosition: x = "top", saveAllLabel: S = "Save changes", discardLabel: C = "Discard", dirtyLabel: w, dirtyList: T, showUndoRedo: oe = !0, renderDirtyItem: E, getRowLabel: D, onBatchSave: O, onDirtyChange: k, onValidityChange: A, onHistoryChange: j, editRef: se, editGridRef: ce, onCellSave: le, autoSave: ue, ref: de, ...fe } = v, M = f(null), N = se ?? M, P = f(null), F = de ?? P, [I, L] = p(ae), [R, z] = p([]), [B, V] = p(!1), pe = (e) => {
		L(e), k && k(e.rows, e.cells), j && j({
			canUndo: e.canUndo,
			canRedo: e.canRedo
		});
	}, me = (e) => {
		z(e), A && A(e);
	}, H = I.rows, U = I.cells, W = H.reduce((e, t) => e + Object.keys(t.changes).length, 0), G = Object.values(U.reduce((e, t) => ((e[t.id] = e[t.id] || {
		id: t.id,
		row: t.row,
		cells: []
	}).cells.push(t), e), {})), K = () => {
		N.current?.clear(), z([]);
	}, q = () => N.current?.undo?.(), J = () => N.current?.redo?.(), Y = () => H.length ? R.length ? Promise.reject(/* @__PURE__ */ Error("Fix validation errors before saving")) : O ? (V(!0), Promise.resolve().then(() => O(H)).then((e) => (N.current?.clear(), F.current?.refresh?.(), e)).finally(() => V(!1))) : (K(), Promise.resolve()) : Promise.resolve();
	ie(ce, () => ({
		save: Y,
		discard: K,
		undo: q,
		redo: J,
		canUndo: () => I.canUndo,
		canRedo: () => I.canRedo,
		getEditedRows: () => H,
		getEditedCells: () => U,
		getEditedGroups: () => G,
		isDirty: () => H.length > 0,
		isValid: () => R.length === 0,
		getErrors: () => R,
		dirtyCount: () => W,
		refresh: () => F.current?.refresh?.()
	}), [
		I,
		B,
		R
	]);
	let he = y === "cell" ? {
		onCellSave: le,
		autoSave: ue
	} : {}, ge = b ?? y === "batch", _e = w ? w(W) : W ? `${W} unsaved ${W === 1 ? "change" : "changes"}` : "No changes", X = T !== !1 && W > 0, Z = /* @__PURE__ */ h(a, {
		variant: W ? "light" : "outline",
		color: W ? "orange" : "gray",
		size: "lg",
		className: X ? "py-editgrid-count" : void 0,
		children: _e
	}), Q = /* @__PURE__ */ h(ne.Autosize, {
		mah: 320,
		children: /* @__PURE__ */ g(l, {
			withTableBorder: !0,
			withColumnBorders: !0,
			stickyHeader: !0,
			verticalSpacing: 4,
			horizontalSpacing: 8,
			className: "py-editgrid-dirty-table",
			children: [/* @__PURE__ */ h(l.Thead, { children: /* @__PURE__ */ g(l.Tr, { children: [
				/* @__PURE__ */ h(l.Th, { children: "Row" }),
				/* @__PURE__ */ h(l.Th, { children: "Field" }),
				/* @__PURE__ */ h(l.Th, { children: "Old" }),
				/* @__PURE__ */ h(l.Th, { children: "New" })
			] }) }), /* @__PURE__ */ h(l.Tbody, { children: G.flatMap((e) => e.cells.map((t, n) => /* @__PURE__ */ g(l.Tr, { children: [n === 0 && /* @__PURE__ */ h(l.Td, {
				rowSpan: e.cells.length,
				className: "py-editgrid-dirty-rowcell",
				children: /* @__PURE__ */ h(u, {
					size: "xs",
					fw: 600,
					children: D ? D(e.row, e.id) : "#" + e.id
				})
			}), E ? /* @__PURE__ */ h(l.Td, {
				colSpan: 3,
				children: E(t)
			}) : /* @__PURE__ */ g(m, { children: [
				/* @__PURE__ */ h(l.Td, { children: /* @__PURE__ */ h(u, {
					size: "xs",
					fw: 500,
					children: t.attribute
				}) }),
				/* @__PURE__ */ h(l.Td, { children: /* @__PURE__ */ h(u, {
					size: "xs",
					c: "dimmed",
					td: "line-through",
					children: _(t.oldValue)
				}) }),
				/* @__PURE__ */ h(l.Td, { children: /* @__PURE__ */ h(u, {
					size: "xs",
					fw: 600,
					children: _(t.value)
				}) })
			] })] }, e.id + "::" + t.attribute))) })]
		})
	}), ve = X ? /* @__PURE__ */ g(c, {
		width: 360,
		position: "bottom-end",
		withArrow: !0,
		shadow: "md",
		withinPortal: !0,
		children: [/* @__PURE__ */ h(c.Target, { children: /* @__PURE__ */ h(re, {
			"aria-label": "Show edited cells",
			children: Z
		}) }), /* @__PURE__ */ h(c.Dropdown, {
			p: 6,
			children: Q
		})]
	}) : Z, $ = ge ? /* @__PURE__ */ g(s, {
		justify: "flex-end",
		gap: "xs",
		className: "py-editgrid-toolbar",
		children: [
			oe && /* @__PURE__ */ g(s, {
				gap: 2,
				children: [/* @__PURE__ */ h(d, {
					label: "Undo",
					withArrow: !0,
					children: /* @__PURE__ */ h(i, {
						variant: "default",
						size: "sm",
						"aria-label": "Undo",
						disabled: !I.canUndo || B,
						onClick: q,
						children: /* @__PURE__ */ h(t, { size: 14 })
					})
				}), /* @__PURE__ */ h(d, {
					label: "Redo",
					withArrow: !0,
					children: /* @__PURE__ */ h(i, {
						variant: "default",
						size: "sm",
						"aria-label": "Redo",
						disabled: !I.canRedo || B,
						onClick: J,
						children: /* @__PURE__ */ h(e, { size: 14 })
					})
				})]
			}),
			R.length > 0 && /* @__PURE__ */ g(a, {
				color: "red",
				variant: "light",
				size: "lg",
				leftSection: /* @__PURE__ */ h(n, { size: 13 }),
				children: [R.length, " invalid"]
			}),
			ve,
			/* @__PURE__ */ h(o, {
				size: "xs",
				variant: "default",
				leftSection: /* @__PURE__ */ h(ee, { size: 14 }),
				disabled: !W || B,
				onClick: K,
				children: C
			}),
			/* @__PURE__ */ h(o, {
				size: "xs",
				leftSection: /* @__PURE__ */ h(te, { size: 14 }),
				loading: B,
				disabled: !W || R.length > 0,
				onClick: () => {
					Y().catch(() => {});
				},
				children: S
			})
		]
	}) : null;
	return /* @__PURE__ */ g("div", {
		className: "py-editgrid",
		children: [
			$ && x === "top" && $,
			/* @__PURE__ */ h(r, {
				...fe,
				ref: F,
				editable: !0,
				editRef: N,
				onEditsChange: pe,
				onValidityChange: me,
				...he
			}),
			$ && x === "bottom" && $
		]
	});
}
//#endregion
export { v as EditableGrid };
