import { getErrorAdornment as e, getFieldLabel as t, useErrorVariant as n } from "./util.js";
import { MultiSelect as r } from "@mantine/core";
import { FieldDecorator as i, getFieldHandler as a, useFieldManager as o } from "@palmyralabs/rt-forms";
import { useImperativeHandle as s, useRef as c } from "react";
import { Fragment as l, jsx as u } from "react/jsx-runtime";
//#region src/palmyra/mantine/form/MantineMultiSelect.tsx
function d(d) {
	let f = o(d.attribute, d, {
		format: (e) => e,
		parse: (e) => e || []
	}), { getError: p, getValue: m, setValue: h, mutateOptions: g, refreshError: _ } = f, v = p(), y = c(null), b = d.variant || "default";
	s(d.ref, () => ({
		...a(f),
		focus() {
			y && y.current.focus();
		},
		setOptions(e) {},
		getOptions() {}
	}), [f]);
	var x = f.getFieldProps();
	d.readOnly && (x.inputProps = { readOnly: !0 }), x.onChange = (e) => {
		d.readOnly || (h(e), d.onChange && d.onChange(e));
	}, x.onBlur = (e) => {
		d.onBlur && d.onBlur(e);
	};
	let S = x.options || {}, C = Object.keys(S).map((e, t) => ({
		label: S[e],
		value: e
	})), w = n(d), T = e(w, v, x.rightSection);
	return /* @__PURE__ */ u(l, { children: !g.visible && /* @__PURE__ */ u(i, {
		label: t(d),
		customContainerClass: d.customContainerClass,
		colspan: d.colspan,
		customFieldClass: d.customFieldClass,
		customLabelClass: d.customLabelClass,
		children: /* @__PURE__ */ u(r, {
			defaultValue: d?.defaultValue,
			data: C,
			value: m(),
			...x,
			variant: b,
			error: T.error,
			rightSection: T.rightSection
		})
	}) });
}
//#endregion
export { d as MantineMultiSelect };
