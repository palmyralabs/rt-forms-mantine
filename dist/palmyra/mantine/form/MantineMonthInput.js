import { getFieldLabel as e } from "./util.js";
import { t } from "../../../chunks/fa.js";
import { DateUtils as n, getDefaultDatePattern as r } from "./DateUtils.js";
import { ActionIcon as i, Popover as a, TextInput as o } from "@mantine/core";
import { FieldDecorator as s, getFieldHandler as c, useFieldManager as l } from "@palmyralabs/rt-forms";
import { useEffect as u, useImperativeHandle as d, useRef as f, useState as p } from "react";
import { Fragment as m, jsx as h, jsxs as g } from "react/jsx-runtime";
import { MonthPicker as _ } from "@mantine/dates";
import v from "dayjs";
//#region src/palmyra/mantine/form/MantineMonthInput.tsx
function y(y) {
	let b = y.valueFormat || r(), { parse: x, format: S, revert: C } = n(y), w = l(y.attribute, y, {
		format: S,
		parse: x
	}), { getError: T, getValue: E, setValue: D, mutateOptions: O, refreshError: k } = w, A = T(), j = E(), [M, N] = p(""), P = f(null);
	u(() => {
		if (j) {
			let e = v(j).format(b);
			N(e);
		} else N("");
	}, [j]), d(y.ref, () => ({
		...c(w),
		focus() {
			P.current?.focus();
		},
		setCurrent() {}
	}), [w]);
	let { serverPattern: F, ...I } = w.getFieldProps();
	I.onChange = (e) => {
		y.readOnly || (D(e ? v(e) : void 0), y.onChange?.(e));
	}, I.onBlur = (e) => {
		k(), y.onBlur?.(e);
	};
	let L = (e) => {
		N(e);
		let t = v(e, [b], !1);
		t?.isValid() ? D(t.endOf("month")) : e.trim() === "" && D(void 0);
	}, R = C(j), z = y.rightSection ?? /* @__PURE__ */ h(t, {});
	return /* @__PURE__ */ h(m, { children: !O.visible && /* @__PURE__ */ h(s, {
		label: e(y),
		customContainerClass: y.customContainerClass,
		colspan: y.colspan,
		customFieldClass: y.customFieldClass,
		customLabelClass: y.customLabelClass,
		children: /* @__PURE__ */ g(a, {
			width: "auto",
			position: "bottom-start",
			children: [/* @__PURE__ */ h(a.Target, { children: /* @__PURE__ */ h(o, {
				ref: P,
				value: M,
				onChange: (e) => L(e.currentTarget.value),
				rightSection: /* @__PURE__ */ h(i, {
					variant: "subtle",
					children: z
				}),
				error: A?.message,
				label: y.label
			}) }), /* @__PURE__ */ h(a.Dropdown, { children: /* @__PURE__ */ h(_, {
				value: R,
				...I
			}) })]
		})
	}) });
}
//#endregion
export { y as MantineMonthInput };
