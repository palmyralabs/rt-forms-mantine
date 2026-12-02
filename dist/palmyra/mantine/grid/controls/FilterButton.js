import { n as e } from "../../../../chunks/tb.js";
import { FilterForm as t } from "../plugins/filter/FilterForm.js";
import { DropdownButton as n } from "../../widget/DropdownButton.js";
import { useRef as r } from "react";
import { jsx as i } from "react/jsx-runtime";
//#region src/palmyra/mantine/grid/controls/FilterButton.tsx
var a = (a) => {
	let o = r(null);
	return /* @__PURE__ */ i(n, {
		title: "Filter",
		ref: o,
		PrefixAdornment: /* @__PURE__ */ i(e, {}),
		width: a.width || "650",
		children: /* @__PURE__ */ i(t, {
			...a,
			onClose: () => o.current.close()
		})
	});
};
//#endregion
export { a as FilterButton };
