import { c as e, l as t, s as n, t as r, v as i, y as a } from "../../../chunks/fi.js";
import '../../../assets/EditableGrid.css';/* empty css                           */
import { ActionIcon as o, Badge as s, Button as c, Group as l, Indicator as u, Popover as d, ScrollArea as f, Stack as p, Table as m, Text as h, Tooltip as g } from "@mantine/core";
import { useCallback as _, useRef as v, useState as y } from "react";
import { Fragment as b, jsx as x, jsxs as S } from "react/jsx-runtime";
//#region src/palmyra/mantine/grid/EditGridToolbar.tsx
var C = (e) => e == null || e === "" ? "—" : typeof e == "object" ? JSON.stringify(e) : String(e);
function w() {
	let e = v(null), [t, n] = y({
		count: 0,
		cells: [],
		groups: []
	}), [r, i] = y({
		canUndo: !1,
		canRedo: !1
	}), [a, o] = y([]), [s, c] = y(!1), l = _((e, t) => {
		let r = e.reduce((e, t) => e + Object.keys(t.changes).length, 0), i = Object.values(t.reduce((e, t) => ((e[t.id] = e[t.id] || {
			id: t.id,
			row: t.row,
			cells: []
		}).cells.push(t), e), {}));
		n({
			count: r,
			cells: t,
			groups: i
		});
	}, []), u = _((e) => i(e), []), d = _((e) => o(e), []), f = _(() => (c(!0), Promise.resolve(e.current?.save()).finally(() => c(!1))), []), p = _(() => {
		e.current?.discard();
	}, []), m = _(() => {
		e.current?.undo();
	}, []), h = _(() => {
		e.current?.redo();
	}, []);
	return {
		gridRef: e,
		gridProps: {
			editGridRef: e,
			onDirtyChange: l,
			onHistoryChange: u,
			onValidityChange: d
		},
		dirtyCount: t.count,
		cells: t.cells,
		groups: t.groups,
		canUndo: r.canUndo,
		canRedo: r.canRedo,
		errors: a,
		saving: s,
		save: f,
		discard: p,
		undo: m,
		redo: h
	};
}
function T(_) {
	let v = _.controller, y = _.showUndoRedo ?? !0, w = _.dirtyList ?? !0, T = v.errors.length, E = v.dirtyCount, D = /* @__PURE__ */ x(f.Autosize, {
		mah: 300,
		children: /* @__PURE__ */ S(m, {
			withTableBorder: !0,
			withColumnBorders: !0,
			stickyHeader: !0,
			verticalSpacing: 4,
			horizontalSpacing: 8,
			className: "py-editgrid-dirty-table",
			children: [/* @__PURE__ */ x(m.Thead, { children: /* @__PURE__ */ S(m.Tr, { children: [
				/* @__PURE__ */ x(m.Th, { children: "Row" }),
				/* @__PURE__ */ x(m.Th, { children: "Field" }),
				/* @__PURE__ */ x(m.Th, { children: "Old" }),
				/* @__PURE__ */ x(m.Th, { children: "New" })
			] }) }), /* @__PURE__ */ x(m.Tbody, { children: v.groups.flatMap((e) => e.cells.map((t, n) => /* @__PURE__ */ S(m.Tr, { children: [n === 0 && /* @__PURE__ */ x(m.Td, {
				rowSpan: e.cells.length,
				className: "py-editgrid-dirty-rowcell",
				children: /* @__PURE__ */ x(h, {
					size: "xs",
					fw: 600,
					children: _.getRowLabel ? _.getRowLabel(e.row, e.id) : "#" + e.id
				})
			}), _.renderDirtyItem ? /* @__PURE__ */ x(m.Td, {
				colSpan: 3,
				children: _.renderDirtyItem(t)
			}) : /* @__PURE__ */ S(b, { children: [
				/* @__PURE__ */ x(m.Td, { children: /* @__PURE__ */ x(h, {
					size: "xs",
					fw: 500,
					children: t.attribute
				}) }),
				/* @__PURE__ */ x(m.Td, { children: /* @__PURE__ */ x(h, {
					size: "xs",
					c: "dimmed",
					td: "line-through",
					children: C(t.oldValue)
				}) }),
				/* @__PURE__ */ x(m.Td, { children: /* @__PURE__ */ x(h, {
					size: "xs",
					fw: 600,
					children: C(t.value)
				}) })
			] })] }, e.id + "::" + t.attribute))) })]
		})
	}), O = /* @__PURE__ */ x(s, {
		variant: E ? "light" : "outline",
		color: E ? "orange" : "gray",
		size: "lg",
		children: E ? `${E} unsaved ${E === 1 ? "change" : "changes"}` : "No changes"
	}), k = /* @__PURE__ */ S(l, {
		gap: "xs",
		wrap: "nowrap",
		className: "py-editgrid-toolbar" + (_.className ? " " + _.className : ""),
		children: [
			y && /* @__PURE__ */ S(l, {
				gap: 2,
				wrap: "nowrap",
				children: [/* @__PURE__ */ x(g, {
					label: "Undo",
					withArrow: !0,
					children: /* @__PURE__ */ x(o, {
						variant: "default",
						size: "sm",
						"aria-label": "Undo",
						disabled: !v.canUndo || v.saving,
						onClick: v.undo,
						children: /* @__PURE__ */ x(n, { size: 14 })
					})
				}), /* @__PURE__ */ x(g, {
					label: "Redo",
					withArrow: !0,
					children: /* @__PURE__ */ x(o, {
						variant: "default",
						size: "sm",
						"aria-label": "Redo",
						disabled: !v.canRedo || v.saving,
						onClick: v.redo,
						children: /* @__PURE__ */ x(e, { size: 14 })
					})
				})]
			}),
			T > 0 && /* @__PURE__ */ S(s, {
				color: "red",
				variant: "light",
				size: "lg",
				leftSection: /* @__PURE__ */ x(r, { size: 13 }),
				children: [T, " invalid"]
			}),
			O,
			/* @__PURE__ */ x(c, {
				size: "xs",
				variant: "default",
				leftSection: /* @__PURE__ */ x(i, { size: 14 }),
				disabled: !E || v.saving,
				onClick: v.discard,
				children: _.discardLabel || "Discard"
			}),
			/* @__PURE__ */ x(c, {
				size: "xs",
				leftSection: /* @__PURE__ */ x(a, { size: 14 }),
				loading: v.saving,
				disabled: !E || T > 0,
				onClick: () => {
					v.save().catch(() => {});
				},
				children: _.saveLabel || "Save changes"
			})
		]
	});
	return _.compact ? /* @__PURE__ */ S(d, {
		width: 420,
		position: "bottom-end",
		withArrow: !0,
		shadow: "md",
		withinPortal: !0,
		children: [/* @__PURE__ */ x(d.Target, { children: /* @__PURE__ */ x(u, {
			label: E || void 0,
			size: 16,
			disabled: !E,
			color: T ? "red" : "orange",
			offset: 4,
			children: /* @__PURE__ */ x(o, {
				variant: E ? "light" : "default",
				color: T ? "red" : E ? "orange" : "gray",
				size: "lg",
				"aria-label": "Edits",
				children: _.icon || /* @__PURE__ */ x(t, { size: 18 })
			})
		}) }), /* @__PURE__ */ x(d.Dropdown, {
			p: "xs",
			children: /* @__PURE__ */ S(p, {
				gap: "sm",
				children: [k, w && E > 0 && D]
			})
		})]
	}) : w && E > 0 ? /* @__PURE__ */ S(p, {
		gap: 6,
		children: [k, /* @__PURE__ */ S(d, {
			width: 420,
			position: "bottom-start",
			withArrow: !0,
			shadow: "md",
			withinPortal: !0,
			children: [/* @__PURE__ */ x(d.Target, { children: /* @__PURE__ */ S(c, {
				size: "compact-xs",
				variant: "subtle",
				children: [
					"View ",
					E,
					" change",
					E === 1 ? "" : "s"
				]
			}) }), /* @__PURE__ */ x(d.Dropdown, {
				p: 6,
				children: D
			})]
		})]
	}) : k;
}
//#endregion
export { T as EditGridToolbar, w as useEditGridController };
