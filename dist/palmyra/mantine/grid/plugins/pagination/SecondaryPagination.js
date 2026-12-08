import { a as e, o as t } from "../../../../../chunks/fi.js";
import { PageSizeSelect as n } from "./PageSizeSelect.js";
import { ActionIcon as r, Group as i, NumberInput as a, Pagination as o, Text as s } from "@mantine/core";
import { Fragment as c, jsx as l, jsxs as u } from "react/jsx-runtime";
//#region src/palmyra/mantine/grid/plugins/pagination/SecondaryPagination.tsx
function d({ state: d }) {
	let { opts: f, loading: p, totalRecords: m, rowsPerPage: h, currentPage: g, totalPages: _, startRecord: v, endRecord: y, pageSizeOptions: b, tier: x, kb: S, pageSizePosition: C, showSizeSelect: w, showRange: T, justify: E, goInput: D, goto: O, onPageSizeChange: k, onGoChange: A, onKeyDown: j } = d, M = x === "xs", N = x === "xl", P = f.withEdges ?? (x === "xl" || x === "lg"), F = f.siblings ?? (x === "sm" ? 0 : 1), I = f.radius ?? "xl", L = T && (x === "xl" || x === "lg" || M), R = !!f.showGoTo && (x === "xl" || x === "lg"), z = C !== "right", B = w ? /* @__PURE__ */ u(i, {
		gap: 6,
		wrap: "nowrap",
		children: [
			N && /* @__PURE__ */ l(s, {
				size: "sm",
				c: "dimmed",
				children: "Show"
			}),
			/* @__PURE__ */ l(n, {
				value: h,
				options: b,
				disabled: p,
				onChange: k
			}),
			N && /* @__PURE__ */ l(s, {
				size: "sm",
				c: "dimmed",
				children: "per page"
			})
		]
	}) : null, V = L ? /* @__PURE__ */ l(s, {
		size: "sm",
		c: "dimmed",
		className: "py-pagination-info",
		children: M ? /* @__PURE__ */ u(c, { children: [
			/* @__PURE__ */ u("b", { children: [
				v,
				"–",
				y
			] }),
			"/",
			m
		] }) : /* @__PURE__ */ u(c, { children: [
			/* @__PURE__ */ u("b", { children: [
				v,
				" – ",
				y
			] }),
			" of ",
			/* @__PURE__ */ l("b", { children: m })
		] })
	}) : null, H = M ? /* @__PURE__ */ l("div", {
		className: "py-pagination-pill",
		children: /* @__PURE__ */ u(i, {
			gap: 6,
			wrap: "nowrap",
			align: "center",
			children: [
				/* @__PURE__ */ l(r, {
					variant: "subtle",
					radius: I,
					size: "md",
					color: "gray",
					disabled: p || g <= 0,
					onClick: () => O(g),
					"aria-label": "Previous page",
					children: /* @__PURE__ */ l(e, { size: 16 })
				}),
				/* @__PURE__ */ u(s, {
					size: "sm",
					fw: 600,
					className: "py-pagination-pill-label",
					children: [
						g + 1,
						"/",
						_
					]
				}),
				/* @__PURE__ */ l(r, {
					variant: "subtle",
					radius: I,
					size: "md",
					color: "gray",
					disabled: p || g + 1 >= _,
					onClick: () => O(g + 2),
					"aria-label": "Next page",
					children: /* @__PURE__ */ l(t, { size: 16 })
				})
			]
		})
	}) : /* @__PURE__ */ l("div", {
		className: "py-pagination-pill",
		children: /* @__PURE__ */ l(o, {
			total: _,
			value: g + 1,
			onChange: O,
			disabled: p,
			size: f.size || "sm",
			radius: I,
			withControls: f.withControls !== !1,
			withEdges: P,
			siblings: F,
			boundaries: f.boundaries ?? 1
		})
	});
	return /* @__PURE__ */ l("div", {
		className: "py-pagination-wrapper",
		children: /* @__PURE__ */ u(i, {
			justify: E,
			align: "center",
			wrap: "wrap",
			gap: "sm",
			w: "100%",
			className: "py-pagination py-pagination-secondary",
			tabIndex: S ? 0 : void 0,
			onKeyDown: j,
			children: [
				/* @__PURE__ */ u(i, {
					gap: "xs",
					wrap: "nowrap",
					children: [
						z && B,
						z && N && V && /* @__PURE__ */ l(s, {
							size: "sm",
							c: "dimmed",
							children: "·"
						}),
						!M && V
					]
				}),
				M && V,
				/* @__PURE__ */ u(i, {
					gap: "sm",
					wrap: "nowrap",
					children: [
						!z && B,
						H,
						R ? /* @__PURE__ */ u(i, {
							gap: 6,
							wrap: "nowrap",
							children: [/* @__PURE__ */ l(s, {
								size: "xs",
								c: "dimmed",
								children: "Go to"
							}), /* @__PURE__ */ l(a, {
								size: "xs",
								className: "py-pagination-goto",
								min: 1,
								max: _,
								value: D,
								onChange: A,
								disabled: p,
								hideControls: !0,
								clampBehavior: "strict"
							})]
						}) : null
					]
				})
			]
		})
	});
}
//#endregion
export { d as SecondaryPagination };
