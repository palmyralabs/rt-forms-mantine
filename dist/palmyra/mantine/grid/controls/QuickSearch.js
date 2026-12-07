import { n as e, r as t } from "../../../../chunks/io.js";
import { TextInput as n, rem as r } from "@mantine/core";
import { useEffect as i, useMemo as a, useRef as o, useState as s } from "react";
import { Fragment as c, jsx as l, jsxs as u } from "react/jsx-runtime";
import { delayGenerator as d } from "@palmyralabs/ts-utils";
import '../../../../assets/QuickSearch.css';//#region src/palmyra/mantine/grid/controls/QuickSearch.tsx
var f = (f) => {
	let { width: p, queryRef: m, columns: h, attribute: g, fields: _, filterController: v, visible: y, placeholder: b, delay: x, ...S } = f, C = a(() => d(x ?? 300), [x]), [w, T] = s(""), E = o("");
	E.current = w;
	let D = y != 0, O = w.length > 0;
	i(() => {
		if (v) return v.subscribe(() => {
			let e = v.getGroup("quickSearch");
			(!e || Object.keys(e).length === 0) && E.current !== "" && T("");
		});
	}, [v]);
	let k = (e) => {
		let t = e && e.length > 0, n = g || "_quickSearch";
		if (v) {
			if (!t) {
				v.onChange("quickSearch", {});
				return;
			}
			let r = { [n]: "*" + e + "*" };
			_ && _.length > 0 && (r._quickSearchFields = _.join(",")), v.onChange("quickSearch", r);
			return;
		}
		m?.current && (t ? m.current.setQuickSearch("*" + e + "*") : m.current.setQuickSearch(null));
	};
	return /* @__PURE__ */ u(c, { children: [" ", D && /* @__PURE__ */ l(n, {
		value: w,
		rightSection: /* @__PURE__ */ u("span", {
			className: "py-quicksearch-adornment",
			children: [/* @__PURE__ */ l(t, {
				className: "py-quicksearch-icon py-quicksearch-search" + (O ? " is-hidden" : ""),
				style: {
					width: r(18),
					height: r(18)
				}
			}), /* @__PURE__ */ l(e, {
				role: "button",
				"aria-label": "Clear search",
				onClick: () => {
					T(""), k("");
				},
				className: "py-quicksearch-icon py-quicksearch-clear" + (O ? " is-visible" : ""),
				style: {
					width: r(18),
					height: r(18)
				}
			})]
		}),
		onChange: (e) => {
			let t = e.target.value;
			T(t), C(() => k(t));
		},
		className: "py-dataGrid-search-field",
		placeholder: b || "Quick Search",
		...S
	})] });
};
//#endregion
export { f as QuickSearch };
