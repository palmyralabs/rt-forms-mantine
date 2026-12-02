import { getFieldLabel as e } from "./util.js";
import { t } from "../../../chunks/fa.js";
import { DateUtils as n } from "./DateUtils.js";
import { ActionIcon as r, Popover as i, TextInput as a } from "@mantine/core";
import { FieldDecorator as o, getFieldHandler as s, useFieldManager as c } from "@palmyralabs/rt-forms";
import { useEffect as l, useImperativeHandle as u, useRef as d, useState as f } from "react";
import { Fragment as p, jsx as m, jsxs as h } from "react/jsx-runtime";
import { YearPicker as g } from "@mantine/dates";
import _ from "dayjs";
//#region src/palmyra/mantine/form/MantineYearInput.tsx
function v(v) {
	let y = (typeof v.valueFormat == "string" ? v.valueFormat : void 0) || "YYYY", { parse: b, format: x, revert: S } = n(v), C = c(v.attribute, v, {
		format: x,
		parse: b
	}), { getError: w, getValue: T, setValue: E, mutateOptions: D, refreshError: O } = C, k = w(), A = T(), [j, M] = f(""), [N, P] = f(void 0), F = d(null);
	l(() => {
		if (A) {
			let e = _(A);
			M(e.format(y)), P(e.toDate());
		} else M("");
	}, [A]), u(v.ref, () => ({
		...s(C),
		focus() {
			F.current?.focus();
		},
		setCurrent() {}
	}), [C]);
	let { serverPattern: I, ...L } = C.getFieldProps();
	L.onChange = (e) => {
		v.readOnly || (E(e ? _(e) : void 0), v.onChange?.(e));
	}, L.onBlur = (e) => {
		O(), v.onBlur?.(e);
	};
	let R = (e) => {
		M(e);
		let t = _(e, [y], !1);
		t?.isValid() ? E(t.endOf("year")) : e.trim() === "" && E(void 0);
	}, z = S(A), B = v.rightSection ?? /* @__PURE__ */ m(t, {});
	return /* @__PURE__ */ m(p, { children: !D.visible && /* @__PURE__ */ m(o, {
		label: e(v),
		customContainerClass: v.customContainerClass,
		colspan: v.colspan,
		customFieldClass: v.customFieldClass,
		customLabelClass: v.customLabelClass,
		children: /* @__PURE__ */ h(i, {
			width: "auto",
			position: "bottom-start",
			children: [/* @__PURE__ */ m(i.Target, { children: /* @__PURE__ */ m(a, {
				ref: F,
				value: j,
				onChange: (e) => R(e.currentTarget.value),
				rightSection: /* @__PURE__ */ m(r, {
					variant: "subtle",
					children: B
				}),
				error: k?.message,
				label: v.label
			}) }), /* @__PURE__ */ m(i.Dropdown, { children: /* @__PURE__ */ m(g, {
				value: z,
				date: N,
				onDateChange: P,
				...L
			}) })]
		})
	}) });
}
//#endregion
export { v as MantineYearInput };
