import { a as e, c as t, o as n, s as r } from "../../../../../chunks/fi.js";
import { PageSizeSelect as i } from "./PageSizeSelect.js";
import { ActionIcon as a, Group as o, NumberInput as s, Pagination as c, Text as l } from "@mantine/core";
import { Fragment as u, jsx as d, jsxs as f } from "react/jsx-runtime";
//#region src/palmyra/mantine/grid/plugins/pagination/SecondaryPagination.tsx
function p({ state: p }) {
	let { opts: m, loading: h, totalRecords: g, rowsPerPage: _, currentPage: v, totalPages: y, startRecord: b, endRecord: x, pageSizeOptions: S, tier: C, bigScreen: w, kb: T, pageSizePosition: E, showSizeSelect: D, showRange: O, justify: k, jumpInterval: A, goInput: j, goto: M, jumpBack: N, jumpForward: P, onPageSizeChange: F, onGoChange: I, onKeyDown: L } = p, R = C === "xs", z = C === "xl", B = m.withEdges ?? (C === "xl" || C === "lg"), V = m.siblings ?? (C === "sm" ? 0 : 1), H = m.radius ?? "xl", U = O && (C === "xl" || C === "lg" || R), W = !!m.showGoTo && (C === "xl" || C === "lg"), G = A > 0 && w && !R, K = E !== "right", q = D ? /* @__PURE__ */ f(o, {
		gap: 6,
		wrap: "nowrap",
		children: [
			z && /* @__PURE__ */ d(l, {
				size: "sm",
				c: "dimmed",
				children: "Show"
			}),
			/* @__PURE__ */ d(i, {
				value: _,
				options: S,
				disabled: h,
				onChange: F
			}),
			z && /* @__PURE__ */ d(l, {
				size: "sm",
				c: "dimmed",
				children: "per page"
			})
		]
	}) : null, J = U ? /* @__PURE__ */ d(l, {
		size: "sm",
		c: "dimmed",
		className: "py-pagination-info",
		children: R ? /* @__PURE__ */ f(u, { children: [
			/* @__PURE__ */ f("b", { children: [
				b,
				"–",
				x
			] }),
			"/",
			g
		] }) : /* @__PURE__ */ f(u, { children: [
			/* @__PURE__ */ f("b", { children: [
				b,
				" – ",
				x
			] }),
			" of ",
			/* @__PURE__ */ d("b", { children: g })
		] })
	}) : null, Y = R ? /* @__PURE__ */ d("div", {
		className: "py-pagination-pill",
		children: /* @__PURE__ */ f(o, {
			gap: 6,
			wrap: "nowrap",
			align: "center",
			children: [
				/* @__PURE__ */ d(a, {
					variant: "subtle",
					radius: H,
					size: "md",
					color: "gray",
					disabled: h || v <= 0,
					onClick: () => M(v),
					"aria-label": "Previous page",
					children: /* @__PURE__ */ d(e, { size: 16 })
				}),
				/* @__PURE__ */ f(l, {
					size: "sm",
					fw: 600,
					className: "py-pagination-pill-label",
					children: [
						v + 1,
						"/",
						y
					]
				}),
				/* @__PURE__ */ d(a, {
					variant: "subtle",
					radius: H,
					size: "md",
					color: "gray",
					disabled: h || v + 1 >= y,
					onClick: () => M(v + 2),
					"aria-label": "Next page",
					children: /* @__PURE__ */ d(n, { size: 16 })
				})
			]
		})
	}) : /* @__PURE__ */ d("div", {
		className: "py-pagination-pill",
		children: /* @__PURE__ */ d(c, {
			total: y,
			value: v + 1,
			onChange: M,
			disabled: h,
			size: m.size || "sm",
			radius: H,
			withControls: m.withControls !== !1,
			withEdges: B && !G,
			siblings: V,
			boundaries: m.boundaries ?? 1
		})
	}), X = G ? /* @__PURE__ */ d(a, {
		variant: "subtle",
		radius: H,
		size: "md",
		color: "gray",
		className: "py-pagination-jump",
		disabled: h || v <= 0,
		onClick: N,
		"aria-label": `Back ${A} pages`,
		title: `Back ${A} pages`,
		children: /* @__PURE__ */ d(r, { size: 16 })
	}) : null, Z = G ? /* @__PURE__ */ d(a, {
		variant: "subtle",
		radius: H,
		size: "md",
		color: "gray",
		className: "py-pagination-jump",
		disabled: h || v + 1 >= y,
		onClick: P,
		"aria-label": `Forward ${A} pages`,
		title: `Forward ${A} pages`,
		children: /* @__PURE__ */ d(t, { size: 16 })
	}) : null;
	return /* @__PURE__ */ d("div", {
		className: "py-pagination-wrapper",
		children: /* @__PURE__ */ f(o, {
			justify: k,
			align: "center",
			wrap: "wrap",
			gap: "sm",
			w: "100%",
			className: "py-pagination py-pagination-secondary",
			tabIndex: T ? 0 : void 0,
			onKeyDown: L,
			children: [
				/* @__PURE__ */ f(o, {
					gap: "xs",
					wrap: "nowrap",
					children: [
						K && q,
						K && z && J && /* @__PURE__ */ d(l, {
							size: "sm",
							c: "dimmed",
							children: "·"
						}),
						!R && J
					]
				}),
				R && J,
				/* @__PURE__ */ f(o, {
					gap: "sm",
					wrap: "nowrap",
					children: [
						!K && q,
						/* @__PURE__ */ f(o, {
							gap: 6,
							wrap: "nowrap",
							children: [
								X,
								Y,
								Z
							]
						}),
						W ? /* @__PURE__ */ f(o, {
							gap: 6,
							wrap: "nowrap",
							children: [/* @__PURE__ */ d(l, {
								size: "xs",
								c: "dimmed",
								children: "Go to"
							}), /* @__PURE__ */ d(s, {
								size: "xs",
								className: "py-pagination-goto",
								min: 1,
								max: y,
								value: j,
								onChange: I,
								disabled: h,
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
export { p as SecondaryPagination };
