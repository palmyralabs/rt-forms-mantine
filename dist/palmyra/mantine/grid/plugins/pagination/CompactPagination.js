import { a as e, o as t } from "../../../../../chunks/fi.js";
import { PageSizeSelect as n } from "./PageSizeSelect.js";
import { ActionIcon as r, Group as i, Text as a } from "@mantine/core";
import { jsx as o, jsxs as s } from "react/jsx-runtime";
//#region src/palmyra/mantine/grid/plugins/pagination/CompactPagination.tsx
function c({ state: c }) {
	let { loading: l, totalRecords: u, rowsPerPage: d, currentPage: f, totalPages: p, startRecord: m, endRecord: h, pageSizeOptions: g, kb: _, pageSizePosition: v, paginationRadius: y, showSizeSelect: b, showRange: x, justify: S, goto: C, onPageSizeChange: w, onKeyDown: T } = c, E = b ? /* @__PURE__ */ o(n, {
		value: d,
		options: g,
		disabled: l,
		onChange: w
	}) : null, D = /* @__PURE__ */ s(i, {
		gap: 4,
		wrap: "nowrap",
		children: [
			/* @__PURE__ */ o(r, {
				variant: "default",
				size: "md",
				radius: y,
				disabled: l || f <= 0,
				onClick: () => C(f),
				"aria-label": "Previous page",
				children: /* @__PURE__ */ o(e, { size: 16 })
			}),
			/* @__PURE__ */ s(a, {
				size: "sm",
				fw: 500,
				children: [
					f + 1,
					"/",
					p
				]
			}),
			/* @__PURE__ */ o(r, {
				variant: "default",
				size: "md",
				radius: y,
				disabled: l || f + 1 >= p,
				onClick: () => C(f + 2),
				"aria-label": "Next page",
				children: /* @__PURE__ */ o(t, { size: 16 })
			})
		]
	});
	return /* @__PURE__ */ o("div", {
		className: "py-pagination-wrapper",
		children: /* @__PURE__ */ s(i, {
			className: "py-pagination py-pagination-compact",
			justify: S,
			align: "center",
			wrap: "nowrap",
			gap: "xs",
			w: "100%",
			tabIndex: _ ? 0 : void 0,
			onKeyDown: T,
			children: [
				v === "left" && E,
				x && /* @__PURE__ */ s(a, {
					size: "sm",
					fw: 600,
					className: "py-pagination-info",
					children: [
						m,
						"–",
						h,
						"/",
						u
					]
				}),
				v === "right" && E,
				D
			]
		})
	});
}
//#endregion
export { c as CompactPagination };
