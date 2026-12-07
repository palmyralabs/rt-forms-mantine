import { r as e } from "../../../../../chunks/tb.js";
import { jsx as t, jsxs as n } from "react/jsx-runtime";
//#region src/palmyra/mantine/grid/plugins/filter/HelperGuide.tsx
var r = () => {
	let r = {
		title: "Filter Syntax",
		subtitle: "Type these directly into any column header input field to narrow data",
		notes: "The filter input for each column must not exceed the maximum allowed limit of 7,000 characters. Please reduce the input length to stay within this limit.",
		categories: [{
			type: "Text Searches",
			items: [{
				action: "Exact Search",
				syntax: "Full sentence",
				example: "Gate Steel",
				output: "Returns exact string matches only"
			}, {
				action: "Partial Search",
				syntax: "*keyword*",
				example: "*pip*",
				output: "Matches strings containing text (e.g., 'pipeline')"
			}]
		}, {
			type: "Null & Empty Checks",
			items: [{
				action: "Empty Cells",
				syntax: "@null",
				example: "@null",
				output: "Isolates blank cells (col IS NULL)"
			}, {
				action: "Filled Cells",
				syntax: "!null",
				example: "!null",
				output: "Isolates populated cells (col IS NOT NULL)"
			}]
		}]
	};
	return /* @__PURE__ */ n("div", {
		className: "filter-guide",
		children: [
			/* @__PURE__ */ n("div", {
				className: "filter-guide-header",
				children: [/* @__PURE__ */ n("div", { children: [/* @__PURE__ */ t("h3", { children: r.title }), /* @__PURE__ */ t("p", { children: r.subtitle })] }), /* @__PURE__ */ t("span", {
					className: "filter-guide-badge",
					children: "Case-Insensitive"
				})]
			}),
			r.notes && /* @__PURE__ */ n("div", {
				className: "filter-guide-note",
				children: [/* @__PURE__ */ t(e, { size: 19 }), /* @__PURE__ */ t("span", { children: r.notes })]
			}),
			/* @__PURE__ */ t("div", {
				className: "filter-guide-grid",
				children: r.categories?.map((e, r) => /* @__PURE__ */ n("div", {
					className: "filter-guide-category",
					children: [/* @__PURE__ */ t("h4", { children: e.type }), /* @__PURE__ */ t("div", {
						className: "filter-guide-items",
						children: e.items.map((e, r) => /* @__PURE__ */ n("div", {
							className: "filter-guide-item",
							children: [/* @__PURE__ */ n("div", {
								className: "filter-guide-item-header",
								children: [/* @__PURE__ */ t("span", { children: e.action }), /* @__PURE__ */ t("code", { children: e.syntax })]
							}), /* @__PURE__ */ n("div", {
								className: "filter-guide-example",
								children: [/* @__PURE__ */ n("div", { children: [/* @__PURE__ */ t("span", { children: "Example:" }), /* @__PURE__ */ t("code", { children: e.example })] }), /* @__PURE__ */ t("p", { children: e.output })]
							})]
						}, r))
					})]
				}, r))
			})
		]
	});
};
//#endregion
export { r as HelperGuide };
