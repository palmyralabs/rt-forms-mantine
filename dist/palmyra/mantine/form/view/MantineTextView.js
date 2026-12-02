import { getFieldLabel as e } from "../util.js";
import { getVariantClassName as t } from "./variantClassName.js";
import { CopyableValue as n } from "./CopyableValue.js";
import { FieldDecorator as r, getFieldHandler as i, useFieldManager as a } from "@palmyralabs/rt-forms";
import { useImperativeHandle as o, useRef as s } from "react";
import { Fragment as c, jsx as l, jsxs as u } from "react/jsx-runtime";
//#region src/palmyra/mantine/form/view/MantineTextView.tsx
function d(d) {
	let f = a(d.attribute, d), { getValue: p, mutateOptions: m } = f, h = d.textAlign || "left", g = d.viewType || "normal", _ = s(null), v = d.variant || "standard";
	o(d.ref, () => ({
		...i(f),
		focus() {
			_.current.focus();
		}
	}), [f]);
	var { textAlign: y, ...b } = f.getFieldProps();
	return /* @__PURE__ */ l(c, { children: !m.visible && /* @__PURE__ */ l(r, {
		label: e(d),
		customContainerClass: d.customContainerClass,
		colspan: d.colspan,
		customFieldClass: d.customFieldClass,
		customLabelClass: d.customLabelClass,
		children: d.label ? /* @__PURE__ */ u("div", {
			...b,
			className: "text-view-field-container",
			children: [/* @__PURE__ */ l("div", {
				className: "text-view-label",
				children: d.label
			}), /* @__PURE__ */ l("div", {
				className: t(v, d.label),
				children: /* @__PURE__ */ l(n, {
					copyable: d.copyable,
					value: p(),
					children: p() || "--"
				})
			})]
		}) : /* @__PURE__ */ l("div", {
			...b,
			style: { textAlign: h },
			children: /* @__PURE__ */ l("div", {
				className: t(v, d.title),
				children: /* @__PURE__ */ l(n, {
					copyable: d.copyable,
					value: p(),
					children: g == "preformatted" ? /* @__PURE__ */ u("pre", { children: [
						" ",
						p() || "--",
						" "
					] }) : /* @__PURE__ */ l(c, { children: p() || "--" })
				})
			})
		})
	}) });
}
//#endregion
export { d as MantineTextView };
