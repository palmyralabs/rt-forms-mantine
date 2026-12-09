import { a as e, i as t, n, r } from "../../../../chunks/pi.js";
import { l as i } from "../../../../chunks/tb.js";
import { DropdownButton as a } from "../../widget/DropdownButton.js";
import { useRef as o } from "react";
import { Fragment as s, jsx as c, jsxs as l } from "react/jsx-runtime";
import '../../../../assets/ExportDataButton.css';//#region src/palmyra/mantine/grid/controls/ExportDataButton.tsx
var u = (u) => {
	let { exportOption: d } = u, f = o(null), p = u.visible != 0, m = (e) => {
		let t = u.queryRef.current, n = {
			...t.getQueryRequest(),
			format: e,
			limit: -1
		};
		t.export(n), f.current.close();
	}, h = {
		csv: () => m("csv"),
		pdf: () => m("pdf"),
		excel: () => m("excel"),
		doc: () => m("doc")
	}, g = {
		csv: /* @__PURE__ */ c(n, { className: "py-export-button-list-icon" }),
		pdf: /* @__PURE__ */ c(t, { className: "py-export-button-list-icon" }),
		excel: /* @__PURE__ */ c(e, { className: "py-export-button-list-icon" }),
		doc: /* @__PURE__ */ c(r, { className: "py-export-button-list-icon" })
	};
	return /* @__PURE__ */ c(s, { children: p && /* @__PURE__ */ c(a, {
		title: "Export",
		ref: f,
		disabled: u.disabled,
		PrefixAdornment: /* @__PURE__ */ c(i, { className: "py-export-button-icon" }),
		children: /* @__PURE__ */ c("div", {
			onClick: (e) => e.stopPropagation(),
			className: "py-export-button-container",
			children: /* @__PURE__ */ c("ul", { children: Object.entries(d).map(([e, t]) => /* @__PURE__ */ l("li", {
				onClick: h[e],
				children: [g[e], /* @__PURE__ */ c("span", {
					className: "py-export-list-text",
					children: t
				})]
			}, e)) })
		})
	}) });
};
//#endregion
export { u as ExportDataButton };
