import { C as e, n as t, r as n } from "../../../chunks/fi.js";
import { getErrorAdornment as r, getFieldLabel as i, getLabelNode as a, useErrorVariant as o } from "./util.js";
import { Group as s, PasswordInput as c, Progress as l, Stack as u, Text as d, ThemeIcon as f } from "@mantine/core";
import { FieldDecorator as p, getFieldHandler as m, useFieldManager as h } from "@palmyralabs/rt-forms";
import { useImperativeHandle as g, useRef as _, useState as v } from "react";
import { Fragment as y, jsx as b, jsxs as x } from "react/jsx-runtime";
//#region src/palmyra/mantine/form/MantinePasswordField.tsx
var S = [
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
function C(C) {
	let w = h(C.attribute, C), { getError: T, getValue: E, setValue: D, mutateOptions: O, refreshError: k } = w, A = T(), j = _(null), M = C.variant || "default", [N, P] = v(!1), [F, I] = v("");
	g(C.ref, () => ({
		...m(w),
		focus() {
			j.current.focus();
		}
	}), [w]);
	var L = w.getFieldProps();
	L.onChange = (e) => {
		C.readOnly || (D(e.target.value), C.onChange && C.onChange(e));
	}, L.onBlur = (e) => {
		C.onBlur && C.onBlur(e);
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
	].forEach((e) => delete L[e]);
	let R = (e) => {
		if (C.capsLockWarning !== !1) try {
			e.getModifierState && P(e.getModifierState("CapsLock"));
		} catch {}
	}, z = E() || "", B = C.capsLockWarning !== !1 && N, V = C.strengthRules || S, H = V.filter((e) => e.re.test(z)).length, U = V.length ? Math.round(H / V.length * 100) : 0, W = U >= 100 ? "teal" : U >= 60 ? "yellow" : "red", G = U >= 100 ? "Strong" : U >= 60 ? "Medium" : "Weak", K = C.withConfirm && F.length > 0 && F !== z, q = (e) => {
		let t = e.target.value;
		I(t), C.onConfirmChange && C.onConfirmChange(t === z);
	}, J = o(C), Y = r(J, A, L.leftSection);
	return /* @__PURE__ */ b(y, { children: !O.visible && /* @__PURE__ */ b(p, {
		label: i(C),
		customContainerClass: C.customContainerClass,
		colspan: C.colspan,
		customFieldClass: C.customFieldClass,
		customLabelClass: C.customLabelClass,
		children: /* @__PURE__ */ x("div", { children: [
			/* @__PURE__ */ b(c, {
				defaultValue: C.defaultValue,
				variant: M,
				ref: j,
				...L,
				label: a(C),
				description: C.description,
				placeholder: C.placeholder,
				value: E(),
				error: Y.error,
				leftSection: Y.rightSection,
				onKeyUp: R,
				onKeyDown: R
			}),
			B && /* @__PURE__ */ x(s, {
				gap: 4,
				mt: 4,
				wrap: "nowrap",
				children: [/* @__PURE__ */ b(t, {
					size: 12,
					color: "var(--mantine-color-orange-6)"
				}), /* @__PURE__ */ b(d, {
					size: "xs",
					c: "orange",
					children: "Caps Lock is on"
				})]
			}),
			C.showStrength && z.length > 0 && /* @__PURE__ */ x(y, { children: [/* @__PURE__ */ x(s, {
				gap: "xs",
				wrap: "nowrap",
				mt: 6,
				children: [/* @__PURE__ */ b(l, {
					value: U,
					color: W,
					size: "sm",
					radius: "xl",
					flex: 1
				}), /* @__PURE__ */ b(d, {
					size: "xs",
					c: W,
					fw: 500,
					children: G
				})]
			}), C.showRequirements && /* @__PURE__ */ b(u, {
				gap: 2,
				mt: 4,
				children: V.map((t, r) => {
					let i = t.re.test(z);
					return /* @__PURE__ */ x(s, {
						gap: 6,
						wrap: "nowrap",
						children: [/* @__PURE__ */ b(f, {
							size: 14,
							radius: "xl",
							variant: "light",
							color: i ? "teal" : "gray",
							children: b(i ? n : e, { size: 9 })
						}), /* @__PURE__ */ b(d, {
							size: "xs",
							c: i ? "teal" : "dimmed",
							children: t.label
						})]
					}, r);
				})
			})] }),
			C.withConfirm && /* @__PURE__ */ b(c, {
				mt: "xs",
				variant: M,
				label: C.confirmLabel || "Confirm password",
				placeholder: C.confirmPlaceholder || "Re-enter password",
				value: F,
				onChange: q,
				onKeyUp: R,
				onKeyDown: R,
				error: K ? "Passwords do not match" : void 0
			})
		] })
	}) });
}
//#endregion
export { C as MantinePasswordField };
