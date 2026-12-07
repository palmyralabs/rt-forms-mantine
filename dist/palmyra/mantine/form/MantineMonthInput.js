import { getErrorAdornment as e, getFieldLabel as t, useErrorVariant as n } from "./util.js";
import { t as r } from "../../../chunks/fa.js";
import { DateUtils as i, getDefaultDatePattern as a } from "./DateUtils.js";
import { ActionIcon as o, Popover as s, TextInput as c } from "@mantine/core";
import { FieldDecorator as l, getFieldHandler as u, useFieldManager as d } from "@palmyralabs/rt-forms";
import { useEffect as f, useImperativeHandle as p, useRef as m, useState as h } from "react";
import { Fragment as g, jsx as _, jsxs as v } from "react/jsx-runtime";
import { MonthPicker as y } from "@mantine/dates";
import b from "dayjs";
//#region src/palmyra/mantine/form/MantineMonthInput.tsx
function x(x) {
	let S = x.valueFormat || a(), { parse: C, format: w, revert: T } = i(x), E = d(x.attribute, x, {
		format: w,
		parse: C
	}), { getError: D, getValue: O, setValue: k, mutateOptions: A, refreshError: j } = E, M = D(), N = O(), [P, F] = h(""), I = m(null);
	f(() => {
		if (N) {
			let e = b(N).format(S);
			F(e);
		} else F("");
	}, [N]), p(x.ref, () => ({
		...u(E),
		focus() {
			I.current?.focus();
		},
		setCurrent() {}
	}), [E]);
	let { serverPattern: L, ...R } = E.getFieldProps();
	R.onChange = (e) => {
		x.readOnly || (k(e ? b(e) : void 0), x.onChange?.(e));
	}, R.onBlur = (e) => {
		j(), x.onBlur?.(e);
	};
	let z = (e) => {
		F(e);
		let t = b(e, [S], !1);
		t?.isValid() ? k(t.endOf("month")) : e.trim() === "" && k(void 0);
	}, B = T(N), V = x.rightSection ?? /* @__PURE__ */ _(r, {}), H = /* @__PURE__ */ _(o, {
		variant: "subtle",
		children: V
	}), U = n(x), W = e(U, M, H);
	return /* @__PURE__ */ _(g, { children: !A.visible && /* @__PURE__ */ _(l, {
		label: t(x),
		customContainerClass: x.customContainerClass,
		colspan: x.colspan,
		customFieldClass: x.customFieldClass,
		customLabelClass: x.customLabelClass,
		children: /* @__PURE__ */ v(s, {
			width: "auto",
			position: "bottom-start",
			children: [/* @__PURE__ */ _(s.Target, { children: /* @__PURE__ */ _(c, {
				ref: I,
				value: P,
				onChange: (e) => z(e.currentTarget.value),
				rightSection: W.rightSection,
				error: W.error,
				label: x.label
			}) }), /* @__PURE__ */ _(s.Dropdown, { children: /* @__PURE__ */ _(y, {
				value: B,
				...R
			}) })]
		})
	}) });
}
//#endregion
export { x as MantineMonthInput };
