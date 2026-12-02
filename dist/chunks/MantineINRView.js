import { t as e } from "./iconBase.js";
import { getFieldLabel as t } from "../palmyra/mantine/form/util.js";
import { i as n, r } from "./md.js";
import { getVariantClassName as i } from "../palmyra/mantine/form/view/variantClassName.js";
import { CopyableValue as a } from "../palmyra/mantine/form/view/CopyableValue.js";
import { formatAmount as o } from "../palmyra/mantine/FormatCurrency.js";
import { Tooltip as s } from "@mantine/core";
import { FieldDecorator as c, getFieldHandler as l, useFieldManager as u } from "@palmyralabs/rt-forms";
import { useImperativeHandle as d, useRef as f, useState as p } from "react";
import { Fragment as m, jsx as h, jsxs as g } from "react/jsx-runtime";
//#region node_modules/react-icons/go/index.mjs
function _(t) {
	return e({
		tag: "svg",
		attr: { viewBox: "0 0 24 24" },
		child: [{
			tag: "path",
			attr: { d: "M13.003 7.754a.75.75 0 0 1 .75-.75h5.232a.75.75 0 0 1 .53 1.28l-2.776 2.777c.55.097 1.057.253 1.492.483.905.477 1.504 1.284 1.504 2.418 0 .966-.471 1.75-1.172 2.27-.687.511-1.587.77-2.521.77-1.367 0-2.274-.528-2.667-.756a.75.75 0 0 1 .755-1.297c.331.193.953.553 1.912.553.673 0 1.243-.188 1.627-.473.37-.275.566-.635.566-1.067 0-.5-.219-.836-.703-1.091-.538-.284-1.375-.443-2.471-.443a.75.75 0 0 1-.53-1.28l2.643-2.644h-3.421a.75.75 0 0 1-.75-.75ZM7.88 15.215a1.4 1.4 0 0 0-1.446.83.75.75 0 0 1-1.37-.61 2.899 2.899 0 0 1 2.986-1.71c.589.06 1.139.323 1.557.743.434.446.685 1.058.685 1.778 0 1.641-1.254 2.437-2.12 2.986-.538.341-1.18.694-1.495 1.273H9.75a.75.75 0 0 1 0 1.5h-4a.75.75 0 0 1-.75-.75c0-1.799 1.337-2.63 2.243-3.21 1.032-.659 1.55-1.031 1.55-1.8 0-.355-.116-.584-.26-.732a1.071 1.071 0 0 0-.652-.298Zm.234-13.121a.75.75 0 0 1 .386.656V9h1.252a.75.75 0 0 1 0 1.5H5.75a.75.75 0 0 1 0-1.5H7V4.103l-.853.533a.749.749 0 1 1-.795-1.272l2-1.25a.749.749 0 0 1 .762-.02Z" },
			child: []
		}]
	})(t);
}
//#endregion
//#region src/palmyra/mantine/form/view/MantineINRView.tsx
function v(e) {
	let v = u(e.attribute, e), { getValue: y, mutateOptions: b } = v, x = e.textAlign || "left", S = f(null), C = e.variant || "standard", w = e.valueFormat || "text";
	d(e.ref, () => ({
		...l(v),
		focus() {
			S.current.focus();
		}
	}), [v]);
	let [T, E] = p(w === "text"), D = y(), O = () => {
		w !== "percentage" && E(!T);
	}, k = (e) => {
		if (e >= 1e7) {
			let t = (e / 1e7).toFixed(2);
			return `${t} Crore${Number(t) > 1 ? "s" : ""}`;
		}
		if (e >= 1e5) {
			let t = (e / 1e5).toFixed(2);
			return `${t} Lakh${Number(t) > 1 ? "s" : ""}`;
		}
		if (e >= 1e3) {
			let t = (e / 1e3).toFixed(2);
			return `${Number(t)} Thousand`;
		}
		if (e >= 100) {
			let t = (e / 100).toFixed(2);
			return `${Number(t)} Hundred`;
		}
		if (e >= 1) {
			let t = e.toFixed(0), n = Number(t);
			return `${n} Rupee${n > 1 ? "s" : ""}`;
		}
		if (e < 1) return 0;
		o(e);
	};
	var A = v.getFieldProps();
	let j = null;
	return j = ["amount", "text"].includes(w) ? /* @__PURE__ */ g(m, { children: [/* @__PURE__ */ h(s, {
		label: T ? "Switch to Digits" : "Switch to Words",
		withArrow: !0,
		children: /* @__PURE__ */ h("div", {
			onClick: O,
			style: { cursor: "pointer" },
			children: h(T ? _ : n, {})
		})
	}), /* @__PURE__ */ g("div", {
		style: {
			display: "flex",
			alignItems: "center"
		},
		children: [/* @__PURE__ */ h(r, {}), /* @__PURE__ */ h(a, {
			copyable: e.copyable,
			value: D,
			children: T ? k(D) : o(D, e.maxFraction)
		})]
	})] }) : /* @__PURE__ */ g(m, { children: [
		/* @__PURE__ */ h("div", {}),
		/* @__PURE__ */ h("div", {}),
		/* @__PURE__ */ g("div", {
			style: {
				display: "flex",
				alignItems: "center",
				justifyContent: "end"
			},
			children: [
				Number(D)?.toFixed(e.maxFraction || 2),
				" ",
				w == "percentage" && "%"
			]
		})
	] }), /* @__PURE__ */ h(m, { children: !b.visible && /* @__PURE__ */ h(c, {
		label: t(e),
		customContainerClass: e.customContainerClass,
		colspan: e.colspan,
		customFieldClass: e.customFieldClass,
		customLabelClass: e.customLabelClass,
		children: e.label ? /* @__PURE__ */ g("div", {
			...A,
			className: "text-view-field-container",
			children: [/* @__PURE__ */ h("div", {
				className: "text-view-label",
				children: e.label
			}), /* @__PURE__ */ h("div", {
				className: i(C, e.label),
				style: {
					display: "flex",
					alignItems: "center",
					justifyContent: "space-between"
				},
				children: j
			})]
		}) : /* @__PURE__ */ h("div", {
			...A,
			style: { textAlign: x },
			children: /* @__PURE__ */ h("div", {
				className: i(C, e.title),
				style: {
					display: "flex",
					alignItems: "center",
					justifyContent: "space-between"
				},
				children: j
			})
		})
	}) });
}
//#endregion
export { v as t };
