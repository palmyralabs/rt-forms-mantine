import { MantineNumberField as e } from "./MantineNumberField.js";
import { Fragment as t, jsx as n } from "react/jsx-runtime";
//#region src/palmyra/mantine/form/MantineCurrencyField.tsx
var r = {
	INR: {
		symbol: "₹",
		group: "lakh",
		decimals: 2,
		separator: ",",
		decimalSeparator: "."
	},
	USD: {
		symbol: "$",
		group: "thousand",
		decimals: 2,
		separator: ",",
		decimalSeparator: "."
	},
	EUR: {
		symbol: "€",
		group: "thousand",
		decimals: 2,
		separator: ".",
		decimalSeparator: ","
	},
	GBP: {
		symbol: "£",
		group: "thousand",
		decimals: 2,
		separator: ",",
		decimalSeparator: "."
	},
	JPY: {
		symbol: "¥",
		group: "thousand",
		decimals: 0,
		separator: ",",
		decimalSeparator: "."
	},
	CNY: {
		symbol: "¥",
		group: "wan",
		decimals: 2,
		separator: ",",
		decimalSeparator: "."
	},
	AED: {
		symbol: "د.إ ",
		group: "thousand",
		decimals: 2,
		separator: ",",
		decimalSeparator: "."
	},
	SGD: {
		symbol: "S$",
		group: "thousand",
		decimals: 2,
		separator: ",",
		decimalSeparator: "."
	}
};
function i(i) {
	let a = r[(i.currency || "INR").toUpperCase()] || r.INR, o = i.symbol == null ? a.symbol : i.symbol, s = i.thousandsGroupStyle || a.group, c = i.decimals == null ? a.decimals : i.decimals, l = i.thousandSeparator == null ? a.separator : i.thousandSeparator, u = i.decimalSeparator == null ? a.decimalSeparator : i.decimalSeparator, { currency: d, symbol: f, decimals: p, locale: m, ...h } = i;
	return /* @__PURE__ */ n(e, {
		attribute: i.attribute || "",
		...h,
		styles: { input: { textAlign: "right" } },
		prefix: o,
		placeholder: i.placeholder || i.currency || "INR",
		rightSection: i.rightSection || /* @__PURE__ */ n(t, {}),
		rightSectionWidth: i.rightSection ? "" : 10,
		thousandSeparator: l,
		thousandsGroupStyle: s,
		decimalScale: i.decimalScale == null ? c : i.decimalScale,
		decimalSeparator: u
	});
}
//#endregion
export { i as MantineCurrencyField };
