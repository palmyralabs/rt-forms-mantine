import { t as e } from "./iconBase.js";
import { Tooltip as t } from "@mantine/core";
import { Fragment as n, jsx as r, jsxs as i } from "react/jsx-runtime";
//#region node_modules/react-icons/bs/index.mjs
function a(t) {
	return e({
		tag: "svg",
		attr: {
			fill: "currentColor",
			viewBox: "0 0 16 16"
		},
		child: [{
			tag: "path",
			attr: { d: "M8 15A7 7 0 1 1 8 1a7 7 0 0 1 0 14m0 1A8 8 0 1 0 8 0a8 8 0 0 0 0 16" },
			child: []
		}, {
			tag: "path",
			attr: { d: "m8.93 6.588-2.29.287-.082.38.45.083c.294.07.352.176.288.469l-.738 3.468c-.194.897.105 1.319.808 1.319.545 0 1.178-.252 1.465-.598l.088-.416c-.2.176-.492.246-.686.246-.275 0-.375-.193-.304-.533zM9 4.5a1 1 0 1 1-2 0 1 1 0 0 1 2 0" },
			child: []
		}]
	})(t);
}
//#endregion
//#region src/palmyra/mantine/widget/InfoTooltip.tsx
var o = function() {
	return /* @__PURE__ */ r(a, { className: "header-info-icon" });
}, s = (e) => {
	if (e) {
		if (typeof e == "function") return e();
		if (typeof e == "object" && e.toolTip) {
			let n = e;
			return /* @__PURE__ */ i("div", {
				className: "info-header",
				children: [/* @__PURE__ */ r("span", {
					className: "header-content-text",
					children: n.title
				}), /* @__PURE__ */ r(t, {
					label: n.toolTip,
					children: /* @__PURE__ */ r("span", {
						style: { paddingBottom: "2px" },
						children: /* @__PURE__ */ r(o, {})
					})
				})]
			});
		}
		let n = typeof e == "string" ? e : e.title;
		return /* @__PURE__ */ r("span", {
			className: "header-content-text",
			children: n
		});
	}
	return /* @__PURE__ */ r(n, {});
};
//#endregion
export { s as n, o as t };
