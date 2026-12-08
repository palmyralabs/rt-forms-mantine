import { Select as e } from "@mantine/core";
import { jsx as t } from "react/jsx-runtime";
//#region src/palmyra/mantine/grid/plugins/pagination/PageSizeSelect.tsx
function n(n) {
	let { value: r, options: i, disabled: a, onChange: o } = n;
	return /* @__PURE__ */ t(e, {
		size: "xs",
		className: "py-pagination-size",
		value: String(r),
		onChange: o,
		disabled: a,
		checkIconPosition: "right",
		allowDeselect: !1,
		comboboxProps: { withinPortal: !0 },
		data: i.map((e) => ({
			value: String(e),
			label: String(e)
		}))
	});
}
//#endregion
export { n as PageSizeSelect };
