import { a as e, o as t } from "../../../../../chunks/fi.js";
import { PageSizeSelect as n } from "./PageSizeSelect.js";
import { ActionIcon as r, Group as i, Text as a } from "@mantine/core";
import { jsx as o, jsxs as s } from "react/jsx-runtime";
//#region src/palmyra/mantine/grid/plugins/pagination/CompactPagination.tsx
function c({ state: c }) {
	let { loading: l, totalRecords: u, rowsPerPage: d, currentPage: f, totalPages: p, startRecord: m, endRecord: h, pageSizeOptions: g, kb: _, paginationRadius: v, showSizeSelect: y, showRange: b, goto: x, onPageSizeChange: S, onKeyDown: C } = c;
	return /* @__PURE__ */ o("div", {
		className: "py-pagination-wrapper",
		children: /* @__PURE__ */ s(i, {
			className: "py-pagination py-pagination-compact",
			justify: "space-between",
			align: "center",
			wrap: "nowrap",
			gap: "xs",
			w: "100%",
			tabIndex: _ ? 0 : void 0,
			onKeyDown: C,
			children: [
				y ? /* @__PURE__ */ o(n, {
					value: d,
					options: g,
					disabled: l,
					onChange: S
				}) : null,
				b && /* @__PURE__ */ s(a, {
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
				/* @__PURE__ */ s(i, {
					gap: 4,
					wrap: "nowrap",
					children: [
						/* @__PURE__ */ o(r, {
							variant: "default",
							size: "md",
							radius: v,
							disabled: l || f <= 0,
							onClick: () => x(f),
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
							radius: v,
							disabled: l || f + 1 >= p,
							onClick: () => x(f + 2),
							"aria-label": "Next page",
							children: /* @__PURE__ */ o(t, { size: 16 })
						})
					]
				})
			]
		})
	});
}
//#endregion
export { c as CompactPagination };
