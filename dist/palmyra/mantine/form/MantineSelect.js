import { getErrorAdornment as e, getFieldLabel as t, keyToString as n, useErrorVariant as r } from "./util.js";
import { t as i } from "../../../chunks/io.js";
import { MultiSelect as a, Select as o } from "@mantine/core";
import { FieldDecorator as s, getFieldHandler as c, useFieldManager as l } from "@palmyralabs/rt-forms";
import { useImperativeHandle as u, useRef as d } from "react";
import { Fragment as f, jsx as p } from "react/jsx-runtime";
//#region src/palmyra/mantine/form/MantineSelect.tsx
function m(m) {
	let h = !!m.multiple, g = l(m.attribute, m), { getError: _, getValue: v, setValue: y, mutateOptions: b, refreshError: x } = g, S = _(), C = d(null), w = m.variant || "default", T = r(m);
	var E = v();
	u(m.ref, () => ({
		...c(g),
		focus() {
			C && C.current.focus();
		},
		setOptions(e) {},
		getOptions() {}
	}), [g]);
	var D = g.getFieldProps();
	m.readOnly && (D.inputProps = { readOnly: !0 }), D.onChange = h ? (e) => {
		m.readOnly || (y(e), m.onChange && m.onChange(e));
	} : (e, t) => {
		m.readOnly || (y(t ? t.value : null), m.onChange && m.onChange(e, t));
	}, D.onBlur = (e) => {
		m.onBlur && m.onBlur(e);
	};
	let O = D.options || {}, k = Object.keys(O).map((e, t) => ({
		label: O[e],
		value: n(e)
	}));
	if (h) {
		let n = Array.isArray(E) ? E : E != null && E !== "" ? [E] : [], r = e(T, S, D.rightSection);
		return /* @__PURE__ */ p(f, { children: !b.visible && /* @__PURE__ */ p(s, {
			label: t(m),
			customContainerClass: m.customContainerClass,
			colspan: m.colspan,
			customFieldClass: m.customFieldClass,
			customLabelClass: m.customLabelClass,
			children: /* @__PURE__ */ p(a, {
				data: k,
				value: n,
				...D,
				variant: w,
				error: r.error,
				rightSection: r.rightSection
			})
		}) });
	}
	let A = E != null && E !== "", j = !!m.clearable && A && !m.readOnly && !m.disabled, M = j ? void 0 : m.rightSection ? m.rightSection : /* @__PURE__ */ p(i, {}), N = e(T, S, M);
	return /* @__PURE__ */ p(f, { children: !b.visible && /* @__PURE__ */ p(s, {
		label: t(m),
		customContainerClass: m.customContainerClass,
		colspan: m.colspan,
		customFieldClass: m.customFieldClass,
		customLabelClass: m.customLabelClass,
		children: /* @__PURE__ */ p(o, {
			data: k,
			value: n(E),
			...D,
			variant: w,
			error: N.error,
			clearable: j,
			rightSection: N.rightSection
		})
	}) });
}
//#endregion
export { m as MantineSelect };
