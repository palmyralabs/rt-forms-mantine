import { CloseButton as e, Input as t, Modal as n, Popover as r, factory as i, useInputProps as a } from "@mantine/core";
import { Fragment as o, jsx as s, jsxs as c } from "react/jsx-runtime";
//#region src/palmyra/mantine/form/internal/PickerInputBase.tsx
var l = {}, u = i((i) => {
	let { inputProps: u, wrapperProps: d, placeholder: f, classNames: p, styles: m, unstyled: h, popoverProps: g, modalProps: _, dropdownType: v, children: y, formattedValue: b, dropdownHandlers: x, dropdownOpened: S, onClick: C, clearable: w, onClear: T, clearButtonProps: E, rightSection: D, shouldClear: O, readOnly: k, disabled: A, value: j, name: M, form: N, type: P, ...F } = a("PickerInputBase", l, i), I = D || (w && O && !k && !A ? /* @__PURE__ */ s(e, {
		variant: "transparent",
		onClick: T,
		unstyled: h,
		size: u.size || "sm",
		...E
	}) : null), L = () => {
		P === "range" && Array.isArray(j) && j[0] && !j[1] && T(), x.close();
	};
	return /* @__PURE__ */ c(o, { children: [v === "modal" && !k && /* @__PURE__ */ s(n, {
		opened: S,
		onClose: L,
		withCloseButton: !1,
		size: "auto",
		"data-dates-modal": !0,
		unstyled: h,
		..._,
		children: y
	}), /* @__PURE__ */ s(t.Wrapper, {
		...d,
		children: /* @__PURE__ */ c(r, {
			position: "bottom-start",
			opened: S,
			trapFocus: !0,
			returnFocus: !0,
			unstyled: h,
			...g,
			disabled: g?.disabled || v === "modal" || k,
			onChange: (e) => {
				e || (g?.onClose?.(), L());
			},
			children: [/* @__PURE__ */ s(r.Target, { children: /* @__PURE__ */ s(t, {
				"data-dates-input": !0,
				"data-read-only": k || void 0,
				disabled: A,
				component: "button",
				type: "button",
				multiline: !0,
				onClick: (e) => {
					C?.(e), x.toggle();
				},
				rightSection: I,
				...u,
				classNames: { ...p },
				...F,
				children: b || /* @__PURE__ */ s(t.Placeholder, {
					error: u.error,
					unstyled: h,
					className: p?.placeholder,
					style: m?.placeholder,
					children: f
				})
			}) }), /* @__PURE__ */ s(r.Dropdown, {
				"data-dates-dropdown": !0,
				children: y
			})]
		})
	})] });
});
//#endregion
export { u as PickerInputBase };
