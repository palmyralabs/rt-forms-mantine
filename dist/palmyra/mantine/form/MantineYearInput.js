import { getErrorAdornment as e, getFieldLabel as t, useErrorVariant as n } from "./util.js";
import { t as r } from "../../../chunks/fa.js";
import { DateUtils as i } from "./DateUtils.js";
import { ActionIcon as a, Popover as o, TextInput as s } from "@mantine/core";
import { FieldDecorator as c, getFieldHandler as l, useFieldManager as u } from "@palmyralabs/rt-forms";
import { useEffect as d, useImperativeHandle as f, useRef as p, useState as m } from "react";
import { Fragment as h, jsx as g, jsxs as _ } from "react/jsx-runtime";
import { YearPicker as v } from "@mantine/dates";
import y from "dayjs";
//#region src/palmyra/mantine/form/MantineYearInput.tsx
function b(b) {
	let x = (typeof b.valueFormat == "string" ? b.valueFormat : void 0) || "YYYY", { parse: S, format: C, revert: w } = i(b), T = u(b.attribute, b, {
		format: C,
		parse: S
	}), { getError: E, getValue: D, setValue: O, mutateOptions: k, refreshError: A } = T, j = E(), M = D(), [N, P] = m(""), [F, I] = m(void 0), L = p(null);
	d(() => {
		if (M) {
			let e = y(M);
			P(e.format(x)), I(e.toDate());
		} else P("");
	}, [M]), f(b.ref, () => ({
		...l(T),
		focus() {
			L.current?.focus();
		},
		setCurrent() {}
	}), [T]);
	let { serverPattern: R, ...z } = T.getFieldProps();
	z.onChange = (e) => {
		b.readOnly || (O(e ? y(e) : void 0), b.onChange?.(e));
	}, z.onBlur = (e) => {
		A(), b.onBlur?.(e);
	};
	let B = (e) => {
		P(e);
		let t = y(e, [x], !1);
		t?.isValid() ? O(t.endOf("year")) : e.trim() === "" && O(void 0);
	}, V = w(M), H = b.rightSection ?? /* @__PURE__ */ g(r, {}), U = /* @__PURE__ */ g(a, {
		variant: "subtle",
		children: H
	}), W = n(b), G = e(W, j, U);
	return /* @__PURE__ */ g(h, { children: !k.visible && /* @__PURE__ */ g(c, {
		label: t(b),
		customContainerClass: b.customContainerClass,
		colspan: b.colspan,
		customFieldClass: b.customFieldClass,
		customLabelClass: b.customLabelClass,
		children: /* @__PURE__ */ _(o, {
			width: "auto",
			position: "bottom-start",
			children: [/* @__PURE__ */ g(o.Target, { children: /* @__PURE__ */ g(s, {
				ref: L,
				value: N,
				onChange: (e) => B(e.currentTarget.value),
				rightSection: G.rightSection,
				error: G.error,
				label: b.label
			}) }), /* @__PURE__ */ g(o.Dropdown, { children: /* @__PURE__ */ g(v, {
				value: V,
				date: F,
				onDateChange: I,
				...z
			}) })]
		})
	}) });
}
//#endregion
export { b as MantineYearInput };
