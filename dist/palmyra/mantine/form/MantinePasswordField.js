import { C as e, n as t, r as n } from "../../../chunks/fi.js";
import { getFieldLabel as r, getLabelNode as i } from "./util.js";
import { Group as a, PasswordInput as o, Progress as s, Stack as c, Text as l, ThemeIcon as u } from "@mantine/core";
import { FieldDecorator as d, getFieldHandler as f, useFieldManager as p } from "@palmyralabs/rt-forms";
import { useImperativeHandle as m, useRef as h, useState as g } from "react";
import { Fragment as _, jsx as v, jsxs as y } from "react/jsx-runtime";
//#region src/palmyra/mantine/form/MantinePasswordField.tsx
var b = [
	{
		re: /.{8,}/,
		label: "At least 8 characters"
	},
	{
		re: /[a-z]/,
		label: "Lowercase letter"
	},
	{
		re: /[A-Z]/,
		label: "Uppercase letter"
	},
	{
		re: /[0-9]/,
		label: "Number"
	},
	{
		re: /[^A-Za-z0-9]/,
		label: "Special character"
	}
];
function x(x) {
	let S = p(x.attribute, x), { getError: C, getValue: w, setValue: T, mutateOptions: E, refreshError: D } = S, O = C(), k = h(null), A = x.variant || "default", [j, M] = g(!1), [N, P] = g("");
	m(x.ref, () => ({
		...f(S),
		focus() {
			k.current.focus();
		}
	}), [S]);
	var F = S.getFieldProps();
	F.onChange = (e) => {
		x.readOnly || (T(e.target.value), x.onChange && x.onChange(e));
	}, F.onBlur = (e) => {
		x.onBlur && x.onBlur(e);
	}, [
		"labelInfo",
		"showStrength",
		"showRequirements",
		"strengthRules",
		"capsLockWarning",
		"withConfirm",
		"confirmLabel",
		"confirmPlaceholder",
		"onConfirmChange"
	].forEach((e) => delete F[e]);
	let I = (e) => {
		if (x.capsLockWarning !== !1) try {
			e.getModifierState && M(e.getModifierState("CapsLock"));
		} catch {}
	}, L = w() || "", R = x.capsLockWarning !== !1 && j, z = x.strengthRules || b, B = z.filter((e) => e.re.test(L)).length, V = z.length ? Math.round(B / z.length * 100) : 0, H = V >= 100 ? "teal" : V >= 60 ? "yellow" : "red", U = V >= 100 ? "Strong" : V >= 60 ? "Medium" : "Weak", W = x.withConfirm && N.length > 0 && N !== L, G = (e) => {
		let t = e.target.value;
		P(t), x.onConfirmChange && x.onConfirmChange(t === L);
	};
	return /* @__PURE__ */ v(_, { children: !E.visible && /* @__PURE__ */ v(d, {
		label: r(x),
		customContainerClass: x.customContainerClass,
		colspan: x.colspan,
		customFieldClass: x.customFieldClass,
		customLabelClass: x.customLabelClass,
		children: /* @__PURE__ */ y("div", { children: [
			/* @__PURE__ */ v(o, {
				defaultValue: x.defaultValue,
				variant: A,
				ref: k,
				...F,
				label: i(x),
				description: x.description,
				placeholder: x.placeholder,
				value: w(),
				error: O.message,
				onKeyUp: I,
				onKeyDown: I
			}),
			R && /* @__PURE__ */ y(a, {
				gap: 4,
				mt: 4,
				wrap: "nowrap",
				children: [/* @__PURE__ */ v(t, {
					size: 12,
					color: "var(--mantine-color-orange-6)"
				}), /* @__PURE__ */ v(l, {
					size: "xs",
					c: "orange",
					children: "Caps Lock is on"
				})]
			}),
			x.showStrength && L.length > 0 && /* @__PURE__ */ y(_, { children: [/* @__PURE__ */ y(a, {
				gap: "xs",
				wrap: "nowrap",
				mt: 6,
				children: [/* @__PURE__ */ v(s, {
					value: V,
					color: H,
					size: "sm",
					radius: "xl",
					flex: 1
				}), /* @__PURE__ */ v(l, {
					size: "xs",
					c: H,
					fw: 500,
					children: U
				})]
			}), x.showRequirements && /* @__PURE__ */ v(c, {
				gap: 2,
				mt: 4,
				children: z.map((t, r) => {
					let i = t.re.test(L);
					return /* @__PURE__ */ y(a, {
						gap: 6,
						wrap: "nowrap",
						children: [/* @__PURE__ */ v(u, {
							size: 14,
							radius: "xl",
							variant: "light",
							color: i ? "teal" : "gray",
							children: v(i ? n : e, { size: 9 })
						}), /* @__PURE__ */ v(l, {
							size: "xs",
							c: i ? "teal" : "dimmed",
							children: t.label
						})]
					}, r);
				})
			})] }),
			x.withConfirm && /* @__PURE__ */ v(o, {
				mt: "xs",
				variant: A,
				label: x.confirmLabel || "Confirm password",
				placeholder: x.confirmPlaceholder || "Re-enter password",
				value: N,
				onChange: G,
				onKeyUp: I,
				onKeyDown: I,
				error: W ? "Passwords do not match" : void 0
			})
		] })
	}) });
}
//#endregion
export { x as MantinePasswordField };
