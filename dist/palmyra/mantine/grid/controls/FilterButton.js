import { n as e } from "../../../../chunks/tb.js";
import { FilterForm as t } from "../plugins/filter/FilterForm.js";
import { DropdownButton as n } from "../../widget/DropdownButton.js";
import { useRef as r, useState as i } from "react";
import { jsx as a } from "react/jsx-runtime";
//#region src/palmyra/mantine/grid/controls/FilterButton.tsx
var o = (o) => {
	let s = r(null), c = (o.getPluginOptions ? o.getPluginOptions() : void 0)?.filter || {}, [l, u] = i(!1), [d, f] = i(0), { showCount: p, ...m } = c?.indicator || {}, h = {
		...m,
		...p && d > 0 ? {
			label: d,
			size: m.size ?? 20
		} : {}
	};
	return /* @__PURE__ */ a(n, {
		title: "Filter",
		ref: s,
		hasFilter: l,
		width: o.width || "650",
		disabled: c.disabled,
		PrefixAdornment: /* @__PURE__ */ a(e, {}),
		indicatorProps: h,
		children: /* @__PURE__ */ a(t, {
			...o,
			setHasFilter: u,
			setFilterCount: f,
			onClose: () => s.current?.close()
		})
	});
};
//#endregion
export { o as FilterButton };
