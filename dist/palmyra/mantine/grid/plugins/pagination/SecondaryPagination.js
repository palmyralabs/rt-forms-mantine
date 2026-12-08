import { a as e, o as t } from "../../../../../chunks/fi.js";
import { PageSizeSelect as n } from "./PageSizeSelect.js";
import { ActionIcon as r, Group as i, Pagination as a, Text as o } from "@mantine/core";
import { Fragment as s, jsx as c, jsxs as l } from "react/jsx-runtime";
//#region src/palmyra/mantine/grid/plugins/pagination/SecondaryPagination.tsx
function u({ state: u }) {
	let { opts: d, loading: f, totalRecords: p, rowsPerPage: m, currentPage: h, totalPages: g, startRecord: _, endRecord: v, pageSizeOptions: y, tier: b, kb: x, showSizeSelect: S, showRange: C, goto: w, onPageSizeChange: T, onKeyDown: E } = u, D = b === "xs", O = b === "xl", k = d.withEdges ?? (b === "xl" || b === "lg"), A = d.siblings ?? (b === "sm" ? 0 : 1), j = C && (b === "xl" || b === "lg" || D), M = S ? /* @__PURE__ */ l(i, {
		gap: 6,
		wrap: "nowrap",
		children: [
			O && /* @__PURE__ */ c(o, {
				size: "sm",
				c: "dimmed",
				children: "Show"
			}),
			/* @__PURE__ */ c(n, {
				value: m,
				options: y,
				disabled: f,
				onChange: T
			}),
			O && /* @__PURE__ */ c(o, {
				size: "sm",
				c: "dimmed",
				children: "per page"
			})
		]
	}) : null, N = j ? /* @__PURE__ */ c(o, {
		size: "sm",
		c: "dimmed",
		className: "py-pagination-info",
		children: D ? /* @__PURE__ */ l(s, { children: [
			/* @__PURE__ */ l("b", { children: [
				_,
				"–",
				v
			] }),
			"/",
			p
		] }) : /* @__PURE__ */ l(s, { children: [
			/* @__PURE__ */ l("b", { children: [
				_,
				" – ",
				v
			] }),
			" of ",
			/* @__PURE__ */ c("b", { children: p })
		] })
	}) : null, P = D ? /* @__PURE__ */ c("div", {
		className: "py-pagination-pill",
		children: /* @__PURE__ */ l(i, {
			gap: 6,
			wrap: "nowrap",
			align: "center",
			children: [
				/* @__PURE__ */ c(r, {
					variant: "subtle",
					radius: "xl",
					size: "md",
					color: "gray",
					disabled: f || h <= 0,
					onClick: () => w(h),
					"aria-label": "Previous page",
					children: /* @__PURE__ */ c(e, { size: 16 })
				}),
				/* @__PURE__ */ l(o, {
					size: "sm",
					fw: 600,
					className: "py-pagination-pill-label",
					children: [
						h + 1,
						"/",
						g
					]
				}),
				/* @__PURE__ */ c(r, {
					variant: "subtle",
					radius: "xl",
					size: "md",
					color: "gray",
					disabled: f || h + 1 >= g,
					onClick: () => w(h + 2),
					"aria-label": "Next page",
					children: /* @__PURE__ */ c(t, { size: 16 })
				})
			]
		})
	}) : /* @__PURE__ */ c("div", {
		className: "py-pagination-pill",
		children: /* @__PURE__ */ c(a, {
			total: g,
			value: h + 1,
			onChange: w,
			disabled: f,
			size: d.size || "sm",
			radius: "xl",
			withControls: d.withControls !== !1,
			withEdges: k,
			siblings: A,
			boundaries: d.boundaries ?? 1
		})
	});
	return /* @__PURE__ */ c("div", {
		className: "py-pagination-wrapper",
		children: /* @__PURE__ */ l(i, {
			justify: "space-between",
			align: "center",
			wrap: "wrap",
			gap: "sm",
			w: "100%",
			className: "py-pagination py-pagination-secondary",
			tabIndex: x ? 0 : void 0,
			onKeyDown: E,
			children: [
				/* @__PURE__ */ l(i, {
					gap: "xs",
					wrap: "nowrap",
					children: [
						M,
						O && N && /* @__PURE__ */ c(o, {
							size: "sm",
							c: "dimmed",
							children: "·"
						}),
						!D && N
					]
				}),
				D && N,
				P
			]
		})
	});
}
//#endregion
export { u as SecondaryPagination };
