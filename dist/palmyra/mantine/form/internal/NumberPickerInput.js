import { PickerInputBase as e } from "./PickerInputBase.js";
import { t } from "../../../../chunks/pi.js";
import { Button as n } from "@mantine/core";
import { useState as r } from "react";
import { jsx as i } from "react/jsx-runtime";
import { useDisclosure as a } from "@mantine/hooks";
import '../../../../assets/NumberPickerInput.css';//#region src/palmyra/mantine/form/internal/NumberPickerInput.tsx
var o = [
	[
		{
			label: "1",
			value: 1
		},
		{
			label: "2",
			value: 2
		},
		{
			label: "3",
			value: 3
		}
	],
	[
		{
			label: "4",
			value: 4
		},
		{
			label: "5",
			value: 5
		},
		{
			label: "6",
			value: 6
		}
	],
	[
		{
			label: "7",
			value: 7
		},
		{
			label: "8",
			value: 8
		},
		{
			label: "9",
			value: 9
		}
	],
	[
		{
			label: ".",
			value: "."
		},
		{
			label: "0",
			value: 0
		},
		{
			label: /* @__PURE__ */ i(t, { className: "py-number-btn-icon" }),
			value: "D",
			isAction: !0
		}
	],
	[{
		label: "Clear All",
		value: "CA",
		isAction: !0
	}]
], s = (t) => {
	let [s, c] = r(""), [l, u] = a(!1), d = () => {
		c("");
	}, f = (e) => {
		e === "D" ? c((e) => e.slice(0, -1)) : e === "CA" ? d() : c((t) => t + e);
	}, p = (e) => /* @__PURE__ */ i(n, {
		onClick: () => f(e.label),
		className: "py-number-btn",
		children: e.label
	}), m = (e) => /* @__PURE__ */ i(n, {
		onClick: () => f(e.value),
		className: "py-number-btn",
		children: e.label
	});
	return /* @__PURE__ */ i(e, {
		formattedValue: s,
		dropdownOpened: l,
		dropdownHandlers: u,
		onClear: d,
		label: t.label,
		error: t.error,
		rightSection: t.rightSection,
		shouldClear: !1,
		value: s,
		dropdownType: "popover",
		type: "PickerInputBase",
		__staticSelector: "DatePickerInput",
		children: /* @__PURE__ */ i("div", {
			className: "py-number-picker-container",
			children: o.map((e, t) => /* @__PURE__ */ i("div", {
				className: "py-number-picker",
				children: e.map((e, t) => e.isAction ? /* @__PURE__ */ i(m, {
					label: e.label,
					value: e.value
				}, t) : /* @__PURE__ */ i(p, {
					label: e.label,
					value: e.value
				}, t))
			}, t))
		})
	});
};
//#endregion
export { s as NumberPickerInput };
