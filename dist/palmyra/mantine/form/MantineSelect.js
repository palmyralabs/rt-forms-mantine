import { getFieldLabel as e, keyToString as t } from "./util.js";
import { t as n } from "../../../chunks/io.js";
import { Select as r } from "@mantine/core";
import { FieldDecorator as i, getFieldHandler as a, useFieldManager as o } from "@palmyralabs/rt-forms";
import { useImperativeHandle as s, useRef as c } from "react";
import { Fragment as l, jsx as u } from "react/jsx-runtime";
//#region src/palmyra/mantine/form/MantineSelect.tsx
function d(d) {
	let f = o(d.attribute, d), { getError: p, getValue: m, setValue: h, mutateOptions: g, refreshError: _ } = f, v = p(), y = c(null), b = d.variant || "default";
	var x = m();
	s(d.ref, () => ({
		...a(f),
		focus() {
			y && y.current.focus();
		},
		setOptions(e) {},
		getOptions() {}
	}), [f]);
	var S = f.getFieldProps();
	d.readOnly && (S.inputProps = { readOnly: !0 }), S.onChange = (e, t) => {
		d.readOnly || (h(t ? t.value : null), d.onChange && d.onChange(e, t));
	}, S.onBlur = (e) => {
		d.onBlur && d.onBlur(e);
	};
	let C = Object.keys(S.options).map((e, n) => ({
		label: S.options[e],
		value: t(e)
	})), w = x != null && x !== "", T = !!d.clearable && w && !d.readOnly && !d.disabled, E = T ? void 0 : d.rightSection ? d.rightSection : /* @__PURE__ */ u(n, {});
	return /* @__PURE__ */ u(l, { children: !g.visible && /* @__PURE__ */ u(i, {
		label: e(d),
		customContainerClass: d.customContainerClass,
		colspan: d.colspan,
		customFieldClass: d.customFieldClass,
		customLabelClass: d.customLabelClass,
		children: /* @__PURE__ */ u(r, {
			data: C,
			value: t(x),
			...S,
			variant: b,
			error: v.message,
			clearable: T,
			rightSection: E
		})
	}) });
}
//#endregion
export { d as MantineSelect };
