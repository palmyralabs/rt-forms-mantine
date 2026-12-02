import { jsx as e, jsxs as t } from "react/jsx-runtime";
import '../../assets/ColumnSum.css';//#region src/palmyra/mantine/ColumnSum.tsx
var n = "₹", r = (e, t) => {
	switch (t) {
		case "avg": return e.length > 0 ? e.reduce((e, t) => e + t, 0) / e.length : 0;
		case "min": return e.length > 0 ? Math.min(...e) : 0;
		case "max": return e.length > 0 ? Math.max(...e) : 0;
		case "count": return e.length;
		default: return e.reduce((e, t) => e + t, 0);
	}
};
function i(i, a = !1, o = !0) {
	let s = i && typeof i == "object" ? i : {
		isPercentageAverage: !!i,
		useNumberFormat: a,
		showLabel: o
	}, c = s.aggregate || (s.isPercentageAverage ? "avg" : "sum"), l = s.decimals == null ? 2 : s.decimals, u = s.locale || "en-IN", d = s.currency == null ? n : s.currency, f = s.showLabel !== !1;
	return (n) => (i) => {
		let a = r(i.table.getFilteredRowModel().rows.map((e) => Number(e.getValue(n.attribute))).filter((e) => !isNaN(e) && e != null), c), o = n.label || "", p = s.isPercentageAverage ? `Average ${o} :` : o.includes("Total") ? o + " :" : "Total " + o + " :", m = s.label == null ? p : s.label, h;
		if (s.format) h = s.format(a, n);
		else if (s.isPercentageAverage) h = `${a.toFixed(l)}%`;
		else if (c === "count") h = String(a);
		else {
			let e = a.toLocaleString(u, {
				minimumFractionDigits: 0,
				maximumFractionDigits: l
			});
			h = s.useNumberFormat ? e : d + e;
		}
		let g = "py-columnsum-value" + (a < 0 ? " py-columnsum-value-negative" : "");
		return /* @__PURE__ */ t("div", {
			className: "py-columnsum" + (s.className ? " " + s.className : ""),
			children: [f && /* @__PURE__ */ e("div", { children: /* @__PURE__ */ e("span", {
				className: "py-columnsum-label",
				children: m
			}) }), /* @__PURE__ */ e("div", {
				className: g,
				children: h
			})]
		});
	};
}
var a = (t = "") => () => () => /* @__PURE__ */ e("div", {
	className: "py-static-footer",
	children: t
});
//#endregion
export { i as columnSum, a as staticFooter };
