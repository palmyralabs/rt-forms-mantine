import { getFieldLabel as e } from "./util.js";
import { MultiSelect as t } from "@mantine/core";
import { FieldDecorator as n, getFieldHandler as r, useFieldManager as i } from "@palmyralabs/rt-forms";
import { useImperativeHandle as a, useRef as o } from "react";
import { Fragment as s, jsx as c } from "react/jsx-runtime";
//#region src/palmyra/mantine/form/MantineMultiSelect.tsx
function l(l) {
	let u = i(l.attribute, l, {
		format: (e) => e,
		parse: (e) => e || []
	}), { getError: d, getValue: f, setValue: p, mutateOptions: m, refreshError: h } = u, g = d(), _ = o(null), v = l.variant || "default";
	a(l.ref, () => ({
		...r(u),
		focus() {
			_ && _.current.focus();
		},
		setOptions(e) {},
		getOptions() {}
	}), [u]);
	var y = u.getFieldProps();
	l.readOnly && (y.inputProps = { readOnly: !0 }), y.onChange = (e) => {
		l.readOnly || (p(e), l.onChange && l.onChange(e));
	}, y.onBlur = (e) => {
		l.onBlur && l.onBlur(e);
	};
	let b = y.options || {}, x = Object.keys(b).map((e, t) => ({
		label: b[e],
		value: e
	}));
	return /* @__PURE__ */ c(s, { children: !m.visible && /* @__PURE__ */ c(n, {
		label: e(l),
		customContainerClass: l.customContainerClass,
		colspan: l.colspan,
		customFieldClass: l.customFieldClass,
		customLabelClass: l.customLabelClass,
		children: /* @__PURE__ */ c(t, {
			defaultValue: l?.defaultValue,
			data: x,
			value: f(),
			...y,
			variant: v,
			error: g.message
		})
	}) });
}
//#endregion
export { l as MantineMultiSelect };
