import { CompactPagination as e } from "./CompactPagination.js";
import { DefaultPagination as t } from "./DefaultPagination.js";
import { SecondaryPagination as n } from "./SecondaryPagination.js";
import { usePaginationView as r } from "./usePaginationView.js";
import { jsx as i } from "react/jsx-runtime";
import '../../../../../assets/SelectablePagination.css';//#region src/palmyra/mantine/grid/plugins/pagination/SelectablePagination.tsx
function a(a) {
	let o = r(a);
	return o ? o.isSecondary ? /* @__PURE__ */ i(n, { state: o }) : o.compact ? /* @__PURE__ */ i(e, { state: o }) : /* @__PURE__ */ i(t, { state: o }) : null;
}
//#endregion
export { a as SelectablePagination };
