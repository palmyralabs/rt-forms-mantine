import { getFieldLabel as e } from "./util.js";
import t from "../options/OptionsParser.js";
import { Switch as n } from "@mantine/core";
import { FieldDecorator as r, getFieldHandler as i, useFieldManager as a } from "@palmyralabs/rt-forms";
import { useEffect as o, useImperativeHandle as s, useMemo as c, useRef as l } from "react";
import { Fragment as u, jsx as d } from "react/jsx-runtime";
//#region src/palmyra/mantine/form/MantineSwitch.tsx
function f(f) {
	let p = c(() => t(f.options, f.label), [f.options, f.label]), m = a(f.attribute, f, {
		format: (e) => {
			if (p) return e ? p.checked.value : p.unchecked.value;
		},
		parse: (e) => p ? e == p.checked.value : !1
	}), { getError: h, getValue: g, setValue: _, mutateOptions: v, refreshError: y } = m, b = h(), x = g(), S = l(null);
	s(f.ref, () => ({
		...i(m),
		focus() {
			S.current && (S.current.checked = !0, S.current.focus());
		},
		getOptions() {},
		setOptions(e) {}
	}), [m]);
	let C = () => {
		_(!x);
	};
	o(() => {
		E.onChange = () => w();
	}, [x]);
	let w = () => {
		let e = x ? "checked" : "unchecked";
		if (p) return p[e].title;
	}, T = () => {
		let e = x ? "checked" : "unchecked";
		if (p) return p[e].value;
	};
	var E = m.getFieldProps();
	E.onChange = (e, t) => {
		f.readOnly || (_(e.target.checked), f.onChange && f.onChange(e.target.checked));
	}, E.onBlur = (e) => {
		f.onBlur && f.onBlur(e);
	};
	let D = p ? b.message : "Invalid options, must contain two keys";
	return /* @__PURE__ */ d(u, { children: !v.visible && /* @__PURE__ */ d(r, {
		label: e(f),
		customContainerClass: f.customContainerClass,
		colspan: f.colspan,
		customFieldClass: f.customFieldClass,
		customLabelClass: f.customLabelClass,
		children: /* @__PURE__ */ d(n, {
			checked: x,
			onClick: C,
			value: T(),
			label: w(),
			defaultValue: f.defaultValue,
			disabled: f.readOnly,
			error: D,
			ref: (e) => {
				S.current = e;
			},
			...E
		})
	}) });
}
//#endregion
export { f as MantineSwitch };
