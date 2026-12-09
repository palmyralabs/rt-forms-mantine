import { n as e } from "../../../../chunks/md.js";
import { c as t, i as n } from "../../../../chunks/tb.js";
import { DropdownButton as r } from "../../widget/DropdownButton.js";
import { getColumnId as i } from "./useColumnChooser.js";
import { Checkbox as a, TextInput as o } from "@mantine/core";
import { useEffect as s, useMemo as c, useRef as l, useState as u } from "react";
import { jsx as d, jsxs as f } from "react/jsx-runtime";
import { flushSync as p } from "react-dom";
import '../../../../assets/ColumnChooserButton.css';//#region src/palmyra/mantine/grid/controls/ColumnChooserButton.tsx
var m = (e) => {
	let t = typeof document < "u" ? document : null, n = typeof window < "u" && !!window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
	t && typeof t.startViewTransition == "function" && !n ? t.startViewTransition(() => p(e)) : e();
}, h = (e, t) => {
	let n = [], r = {};
	return e.forEach((e) => {
		let i = e.columnGroup || t;
		r[i] || (r[i] = [], n.push(i)), r[i].push(e);
	}), n.map((e) => ({
		name: e,
		columns: r[e]
	}));
}, g = (e, t) => e[t] !== !1, _ = (p) => {
	let _ = l(null), { columns: v } = p, y = p.ungroupedLabel || "Columns", b = p.searchable !== !1, [, x] = u(!1);
	s(() => {
		x(!0);
	}, []);
	let [S, C] = u(""), [w, T] = u({}), E = (e) => T((t) => ({
		...t,
		[e]: !t[e]
	})), D = !!p.onVisibilityChange, [O, k] = u({}), A = D ? p.visibility || {} : O, j = (e) => {
		m(() => {
			if (D) p.onVisibilityChange(e);
			else {
				k(e);
				let t = p.tableRef?.current;
				t && typeof t.setColumnVisibility == "function" && t.setColumnVisibility(e);
			}
		});
	}, M = S.trim().toLowerCase(), N = (e) => !M || String(e.label || i(e)).toLowerCase().includes(M) || i(e).toLowerCase().includes(M), P = c(() => h(v, y), [v, y]), F = P.map((e) => ({
		name: e.name,
		columns: e.columns.filter(N)
	})).filter((e) => e.columns.length > 0), I = v.reduce((e, t) => g(A, i(t)) ? e + 1 : e, 0), L = I === v.length, R = I > 0 && I < v.length, z = (e, t) => {
		j({
			...A,
			[e]: t
		});
	}, B = (e) => {
		if (e) j({});
		else {
			let e = {};
			v.forEach((t) => {
				e[i(t)] = !1;
			}), j(e);
		}
	}, V = (e, t) => {
		let n = { ...A };
		e.columns.forEach((e) => {
			n[i(e)] = t;
		}), j(n);
	}, H = (e) => {
		let t = e.columns.filter((e) => g(A, i(e))).length;
		return {
			all: t === e.columns.length,
			some: t > 0 && t < e.columns.length
		};
	}, U = P.filter((e) => e.name !== y).map((e) => e.name), W = U.some((e) => !w[e]), G = () => {
		if (W) {
			let e = {};
			U.forEach((t) => {
				e[t] = !0;
			}), T(e);
		} else T({});
	}, K = (e, t) => {
		let n = i(e), r = g(A, n);
		return /* @__PURE__ */ f("div", {
			className: "py-cc-row" + (t ? " py-cc-row-child" : ""),
			children: [/* @__PURE__ */ d(a, {
				radius: "sm",
				size: "sm",
				className: "py-cc-cb",
				checked: r,
				onChange: (e) => z(n, e.currentTarget.checked)
			}), /* @__PURE__ */ d("span", {
				className: "py-cc-name",
				onClick: () => z(n, !r),
				children: e.label || n
			})]
		}, n);
	};
	return /* @__PURE__ */ d(r, {
		title: p.title || "Columns",
		ref: _,
		PrefixAdornment: /* @__PURE__ */ d(n, {}),
		width: p.width || "300",
		children: /* @__PURE__ */ f("div", {
			className: "py-column-chooser",
			onMouseDown: (e) => e.stopPropagation(),
			children: [
				/* @__PURE__ */ f("div", {
					className: "py-cc-top",
					children: [
						U.length > 0 && /* @__PURE__ */ d("button", {
							type: "button",
							className: "py-cc-arrow-btn",
							"aria-label": W ? "Collapse all" : "Expand all",
							"aria-expanded": W,
							onClick: G,
							children: /* @__PURE__ */ d(e, { className: "py-cc-arrow" + (W ? " open" : "") })
						}),
						/* @__PURE__ */ d(a, {
							radius: "sm",
							size: "sm",
							className: "py-cc-cb py-cc-master",
							checked: L,
							indeterminate: R,
							"aria-label": "Select all columns",
							onChange: (e) => B(e.currentTarget.checked)
						}),
						b && /* @__PURE__ */ d(o, {
							className: "py-cc-search",
							size: "xs",
							radius: "md",
							placeholder: "Search...",
							value: S,
							leftSection: /* @__PURE__ */ d(t, { size: 14 }),
							onChange: (e) => C(e.currentTarget.value)
						})
					]
				}),
				/* @__PURE__ */ f("div", {
					className: "py-cc-scroll",
					children: [F.length === 0 && /* @__PURE__ */ d("div", {
						className: "py-cc-empty",
						children: "No columns found"
					}), F.map((t) => {
						if (t.name === y) return /* @__PURE__ */ d("div", { children: t.columns.map((e) => K(e, !1)) }, t.name);
						let n = H(t), r = !!M || !w[t.name];
						return /* @__PURE__ */ f("div", {
							className: "py-cc-group",
							children: [/* @__PURE__ */ f("div", {
								className: "py-cc-row py-cc-row-group",
								children: [
									/* @__PURE__ */ d("button", {
										type: "button",
										className: "py-cc-arrow-btn",
										"aria-label": r ? "Collapse" : "Expand",
										"aria-expanded": r,
										onClick: () => E(t.name),
										children: /* @__PURE__ */ d(e, { className: "py-cc-arrow" + (r ? " open" : "") })
									}),
									/* @__PURE__ */ d(a, {
										radius: "sm",
										size: "sm",
										className: "py-cc-cb",
										checked: n.all,
										indeterminate: n.some,
										onChange: (e) => V(t, e.currentTarget.checked)
									}),
									/* @__PURE__ */ d("span", {
										className: "py-cc-name py-cc-group-name",
										onClick: () => V(t, !n.all),
										children: t.name
									})
								]
							}), /* @__PURE__ */ d("div", {
								className: "py-cc-collapse" + (r ? " open" : ""),
								children: /* @__PURE__ */ d("div", {
									className: "py-cc-collapse-inner",
									children: t.columns.map((e) => K(e, !0))
								})
							})]
						}, t.name);
					})]
				}),
				/* @__PURE__ */ f("div", {
					className: "py-cc-footer",
					children: [/* @__PURE__ */ d("button", {
						type: "button",
						className: "py-cc-reset",
						onClick: () => B(!0),
						children: "Show all"
					}), p.tableRef?.current?.options?.enableColumnResizing && /* @__PURE__ */ d("button", {
						type: "button",
						className: "py-cc-reset",
						onClick: () => p.tableRef?.current?.resetColumnSizing?.(),
						children: "Reset widths"
					})]
				})
			]
		})
	});
};
//#endregion
export { _ as ColumnChooserButton };
