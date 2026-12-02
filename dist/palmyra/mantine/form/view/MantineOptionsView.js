import { getFieldLabel as e } from "../util.js";
import { getVariantClassName as t } from "./variantClassName.js";
import { CopyableValue as n } from "./CopyableValue.js";
import '../../../../assets/TextView.css';/* empty css                          */
import { FieldDecorator as r, useFieldManager as i } from "@palmyralabs/rt-forms";
import { useImperativeHandle as a } from "react";
import { Fragment as o, jsx as s, jsxs as c } from "react/jsx-runtime";
//#region src/palmyra/mantine/form/view/MantineOptionsView.tsx
function l(l) {
	let u = i(l.attribute, l), d = l.textAlign || "left", f = l.variant || "standard", { getValue: p } = u;
	return a(l.ref, () => ({ getValue: p }), [u]), /* @__PURE__ */ s(o, { children: !u.mutateOptions.visible && /* @__PURE__ */ s(r, {
		label: e(l),
		customContainerClass: l.customContainerClass,
		colspan: l.colspan,
		customFieldClass: l.customFieldClass,
		customLabelClass: l.customLabelClass,
		children: l.label ? /* @__PURE__ */ c("div", {
			className: "text-view-field-container",
			children: [/* @__PURE__ */ s("div", {
				className: "text-view-label",
				children: l.label
			}), /* @__PURE__ */ s("div", {
				style: { textAlign: d },
				className: t(f, l.label),
				children: /* @__PURE__ */ s(n, {
					copyable: l.copyable,
					value: l.options[p()],
					children: l.options[p()] || "--"
				})
			})]
		}) : /* @__PURE__ */ s("div", {
			style: { textAlign: d },
			children: /* @__PURE__ */ s("div", {
				className: t(f, l.title),
				children: /* @__PURE__ */ s(n, {
					copyable: l.copyable,
					value: l.options[p()],
					children: l.options[p()] || "--"
				})
			})
		})
	}) });
}
//#endregion
export { l as MantineOptionsView };
