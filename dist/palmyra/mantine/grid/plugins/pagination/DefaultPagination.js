import { c as e, s as t } from "../../../../../chunks/fi.js";
import { PageSizeSelect as n } from "./PageSizeSelect.js";
import { ActionIcon as r, Group as i, NumberInput as a, Pagination as o, Text as s } from "@mantine/core";
import { Fragment as c, jsx as l, jsxs as u } from "react/jsx-runtime";
//#region src/palmyra/mantine/grid/plugins/pagination/DefaultPagination.tsx
function d({ state: d }) {
	let { opts: f, loading: p, totalRecords: m, rowsPerPage: h, currentPage: g, totalPages: _, startRecord: v, endRecord: y, pageSizeOptions: b, tier: x, bigScreen: S, kb: C, pageSizePosition: w, paginationRadius: T, paginationWithEdges: E, siblings: D, boundaries: O, jumpInterval: k, showSizeSelect: A, showRange: j, justify: M, controlsClass: N, goInput: P, goto: F, jumpBack: I, jumpForward: L, onPageSizeChange: R, onGoChange: z, onKeyDown: B } = d, V = A ? /* @__PURE__ */ u(i, {
		gap: 6,
		wrap: "nowrap",
		children: [S && /* @__PURE__ */ l(s, {
			size: "xs",
			c: "dimmed",
			children: "Rows per page"
		}), /* @__PURE__ */ l(n, {
			value: h,
			options: b,
			disabled: p,
			onChange: R
		})]
	}) : null, H = j ? /* @__PURE__ */ l(s, {
		size: "sm",
		c: "dimmed",
		className: "py-pagination-info",
		children: x === "sm" || x === "xs" ? /* @__PURE__ */ u(c, { children: [
			/* @__PURE__ */ u("b", { children: [
				v,
				" – ",
				y
			] }),
			" of ",
			/* @__PURE__ */ l("b", { children: m })
		] }) : x === "md" ? /* @__PURE__ */ u(c, { children: [
			"Showing ",
			/* @__PURE__ */ u("b", { children: [
				v,
				" – ",
				y
			] }),
			" of ",
			/* @__PURE__ */ l("b", { children: m })
		] }) : /* @__PURE__ */ u(c, { children: [
			"Showing ",
			/* @__PURE__ */ u("b", { children: [
				v,
				" – ",
				y
			] }),
			" of ",
			/* @__PURE__ */ l("b", { children: m }),
			" Results"
		] })
	}) : null, U = /* @__PURE__ */ u(i, {
		gap: 6,
		wrap: "nowrap",
		children: [
			k > 0 && S && /* @__PURE__ */ l(r, {
				variant: "default",
				size: f.size || "md",
				radius: T,
				className: "py-pagination-jump",
				disabled: p || g <= 0,
				onClick: I,
				"aria-label": `Back ${k} pages`,
				title: `Back ${k} pages`,
				children: /* @__PURE__ */ l(t, { size: 16 })
			}),
			/* @__PURE__ */ l(o, {
				total: _,
				value: g + 1,
				onChange: F,
				disabled: p,
				size: f.size || "sm",
				radius: T,
				withControls: f.withControls !== !1,
				withEdges: E && k === 0,
				siblings: D,
				boundaries: O
			}),
			k > 0 && S && /* @__PURE__ */ l(r, {
				variant: "default",
				size: f.size || "md",
				radius: T,
				className: "py-pagination-jump",
				disabled: p || g + 1 >= _,
				onClick: L,
				"aria-label": `Forward ${k} pages`,
				title: `Forward ${k} pages`,
				children: /* @__PURE__ */ l(e, { size: 16 })
			})
		]
	});
	return /* @__PURE__ */ l("div", {
		className: "py-pagination-wrapper",
		children: /* @__PURE__ */ u(i, {
			justify: M,
			align: "center",
			wrap: "wrap",
			gap: "sm",
			w: "100%",
			tabIndex: C ? 0 : void 0,
			onKeyDown: B,
			className: "py-pagination",
			children: [/* @__PURE__ */ u(i, {
				gap: "md",
				wrap: "nowrap",
				children: [w === "left" && V, H]
			}), /* @__PURE__ */ u(i, {
				gap: "md",
				wrap: "nowrap",
				className: N,
				children: [
					w === "right" && V,
					U,
					f.showGoTo && (x === "xl" || x === "lg") && /* @__PURE__ */ u(i, {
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
							value: P,
							onChange: z,
							disabled: p,
							hideControls: !0,
							clampBehavior: "strict"
						})]
					})
				]
			})]
		})
	});
}
//#endregion
export { d as DefaultPagination };
