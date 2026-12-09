import { n as e } from "../../../../chunks/md.js";
import { c as t, i as n } from "../../../../chunks/tb.js";
import { DropdownButton as r } from "../../widget/DropdownButton.js";
import { getColumnId as i } from "./useColumnChooser.js";
import { Checkbox as a, TextInput as o } from "@mantine/core";
import { useMemo as s, useRef as c, useState as l } from "react";
import { jsx as u, jsxs as d } from "react/jsx-runtime";
import { flushSync as f } from "react-dom";
import '../../../../assets/ColumnChooserButton.css';//#region src/palmyra/mantine/grid/controls/ColumnChooserButton.tsx
var p = (e) => {
	let t = typeof document < "u" ? document : null, n = typeof window < "u" && !!window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
	t && typeof t.startViewTransition == "function" && !n ? t.startViewTransition(() => f(e)) : e();
}, m = (e, t) => {
	let n = [], r = {};
	return e.forEach((e) => {
		let i = e.columnGroup || t;
		r[i] || (r[i] = [], n.push(i)), r[i].push(e);
	}), n.map((e) => ({
		name: e,
		columns: r[e]
	}));
}, h = (e, t) => e[t] !== !1, g = (f) => {
	let g = c(null), { columns: _ } = f, v = f.ungroupedLabel || "Columns", y = f.searchable !== !1, [b, x] = l(""), [S, C] = l({}), w = (e) => C((t) => ({
		...t,
		[e]: !t[e]
	})), T = !!f.onVisibilityChange, [E, D] = l({}), O = T ? f.visibility || {} : E, k = (e) => {
		p(() => {
			if (T) f.onVisibilityChange(e);
			else {
				D(e);
				let t = f.tableRef?.current;
				t && typeof t.setColumnVisibility == "function" && t.setColumnVisibility(e);
			}
		});
	}, A = b.trim().toLowerCase(), j = (e) => !A || String(e.label || i(e)).toLowerCase().includes(A) || i(e).toLowerCase().includes(A), M = s(() => m(_, v), [_, v]), N = M.map((e) => ({
		name: e.name,
		columns: e.columns.filter(j)
	})).filter((e) => e.columns.length > 0), P = _.reduce((e, t) => h(O, i(t)) ? e + 1 : e, 0), F = P === _.length, I = P > 0 && P < _.length, L = (e, t) => {
		k({
			...O,
			[e]: t
		});
	}, R = (e) => {
		if (e) k({});
		else {
			let e = {};
			_.forEach((t) => {
				e[i(t)] = !1;
			}), k(e);
		}
	}, z = (e, t) => {
		let n = { ...O };
		e.columns.forEach((e) => {
			n[i(e)] = t;
		}), k(n);
	}, B = (e) => {
		let t = e.columns.filter((e) => h(O, i(e))).length;
		return {
			all: t === e.columns.length,
			some: t > 0 && t < e.columns.length
		};
	}, V = M.filter((e) => e.name !== v).map((e) => e.name), H = V.some((e) => !S[e]), U = () => {
		if (H) {
			let e = {};
			V.forEach((t) => {
				e[t] = !0;
			}), C(e);
		} else C({});
	}, W = (e, t) => {
		let n = i(e), r = h(O, n);
		return /* @__PURE__ */ d("div", {
			className: "py-cc-row" + (t ? " py-cc-row-child" : ""),
			children: [/* @__PURE__ */ u(a, {
				radius: "sm",
				size: "sm",
				className: "py-cc-cb",
				checked: r,
				onChange: (e) => L(n, e.currentTarget.checked)
			}), /* @__PURE__ */ u("span", {
				className: "py-cc-name",
				onClick: () => L(n, !r),
				children: e.label || n
			})]
		}, n);
	};
	return /* @__PURE__ */ u(r, {
		title: f.title || "Columns",
		ref: g,
		PrefixAdornment: /* @__PURE__ */ u(n, {}),
		width: f.width || "300",
		children: /* @__PURE__ */ d("div", {
			className: "py-column-chooser",
			onMouseDown: (e) => e.stopPropagation(),
			children: [
				/* @__PURE__ */ d("div", {
					className: "py-cc-top",
					children: [
						V.length > 0 && /* @__PURE__ */ u("button", {
							type: "button",
							className: "py-cc-arrow-btn",
							"aria-label": H ? "Collapse all" : "Expand all",
							"aria-expanded": H,
							onClick: U,
							children: /* @__PURE__ */ u(e, { className: "py-cc-arrow" + (H ? " open" : "") })
						}),
						/* @__PURE__ */ u(a, {
							radius: "sm",
							size: "sm",
							className: "py-cc-cb py-cc-master",
							checked: F,
							indeterminate: I,
							"aria-label": "Select all columns",
							onChange: (e) => R(e.currentTarget.checked)
						}),
						y && /* @__PURE__ */ u(o, {
							className: "py-cc-search",
							size: "xs",
							radius: "md",
							placeholder: "Search...",
							value: b,
							leftSection: /* @__PURE__ */ u(t, { size: 14 }),
							onChange: (e) => x(e.currentTarget.value)
						})
					]
				}),
				/* @__PURE__ */ d("div", {
					className: "py-cc-scroll",
					children: [N.length === 0 && /* @__PURE__ */ u("div", {
						className: "py-cc-empty",
						children: "No columns found"
					}), N.map((t) => {
						if (t.name === v) return /* @__PURE__ */ u("div", { children: t.columns.map((e) => W(e, !1)) }, t.name);
						let n = B(t), r = !!A || !S[t.name];
						return /* @__PURE__ */ d("div", {
							className: "py-cc-group",
							children: [/* @__PURE__ */ d("div", {
								className: "py-cc-row py-cc-row-group",
								children: [
									/* @__PURE__ */ u("button", {
										type: "button",
										className: "py-cc-arrow-btn",
										"aria-label": r ? "Collapse" : "Expand",
										"aria-expanded": r,
										onClick: () => w(t.name),
										children: /* @__PURE__ */ u(e, { className: "py-cc-arrow" + (r ? " open" : "") })
									}),
									/* @__PURE__ */ u(a, {
										radius: "sm",
										size: "sm",
										className: "py-cc-cb",
										checked: n.all,
										indeterminate: n.some,
										onChange: (e) => z(t, e.currentTarget.checked)
									}),
									/* @__PURE__ */ u("span", {
										className: "py-cc-name py-cc-group-name",
										onClick: () => z(t, !n.all),
										children: t.name
									})
								]
							}), /* @__PURE__ */ u("div", {
								className: "py-cc-collapse" + (r ? " open" : ""),
								children: /* @__PURE__ */ u("div", {
									className: "py-cc-collapse-inner",
									children: t.columns.map((e) => W(e, !0))
								})
							})]
						}, t.name);
					})]
				}),
				/* @__PURE__ */ d("div", {
					className: "py-cc-footer",
					children: [/* @__PURE__ */ u("button", {
						type: "button",
						className: "py-cc-reset",
						onClick: () => R(!0),
						children: "Show all"
					}), f.tableRef?.current?.options?.enableColumnResizing && /* @__PURE__ */ u("button", {
						type: "button",
						className: "py-cc-reset",
						onClick: () => f.tableRef?.current?.resetColumnSizing?.(),
						children: "Reset widths"
					})]
				})
			]
		})
	});
};
//#endregion
export { g as ColumnChooserButton };
