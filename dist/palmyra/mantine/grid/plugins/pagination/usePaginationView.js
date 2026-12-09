import { useCallback as e, useImperativeHandle as t, useRef as n, useState as r } from "react";
import { useViewportSize as i } from "@mantine/hooks";
import { delayGenerator as a } from "@palmyralabs/ts-utils";
//#region src/palmyra/mantine/grid/plugins/pagination/usePaginationView.ts
function o(o) {
	let s = e(a(50), []), c = e(a(400), []), l = o.queryRef?.current, [, u] = r(0), [d, f] = r(""), p = n(""), { width: m } = i();
	if (t(o.ref, () => ({ refresh() {
		s(() => u((e) => e + 1));
	} }), [o.ref]), !l) return null;
	let h = o.paginationOptions || {}, g = (h.variant || "default") === "secondary", _ = h.responsive !== !1, v = h.pageSizePosition || "right", y = !!h.keyboardNavigation, b = h.align || "apart", x = Array.isArray(o.pageSize) ? o.pageSize : o.pageSize ? [o.pageSize] : [20], S = l.getTotalRecords?.() || 0, C = l.getQueryLimit?.()?.limit || x[0] || 20, w = l.getPageNo?.() || 0, T = Math.ceil(S / C) || 0, E = S ? w * C + 1 : 0, D = Math.min((w + 1) * C, S), O = h.disableOnLoading !== !1 && !!l.isLoading, k = +!!o.ignoreSinglePage;
	if (isNaN(T) || T <= k) return null;
	let A = m > 0 ? m : 1200, j = _ ? A >= 1200 ? "xl" : A >= 700 ? "lg" : A >= 768 ? "md" : A >= 576 ? "sm" : "xs" : "xl", M = j === "xl" || j === "lg", N = !!h.compact || j === "xs", P = h.radius ?? "md", F = h.withEdges ?? M, I = h.siblings ?? (j === "sm" ? 0 : 1), L = h.boundaries ?? 1, R = (e) => {
		let t = e - 1;
		e == 0 && l.gotoPage(0), !(e < 1 || e > T) && t !== (l.getPageNo?.() || 0) && (h.beforePageChange && h.beforePageChange(e) === !1 || (l.gotoPage(t), h.onPageChange?.(e)));
	}, z = h.jumpInterval && h.jumpInterval > 0 ? Math.floor(h.jumpInterval) : 0, B = () => R(Math.max(w + 1 - z, 1)), V = () => R(Math.min(w + 1 + z, T)), H = (e) => {
		if (!e) return;
		let t = parseInt(e, 10);
		t !== (l.getQueryLimit?.()?.limit || C) && l.setPageSize(t);
	}, U = (e) => {
		f(e), p.current = e, c(() => {
			let e = p.current;
			(e === "" || e == null) && R(0);
			let t = Number(e);
			t >= 1 && t <= T && R(t);
		});
	}, W = y ? (e) => {
		e.key === "ArrowLeft" || e.key === "PageUp" ? (e.preventDefault(), R(w)) : e.key === "ArrowRight" || e.key === "PageDown" ? (e.preventDefault(), R(w + 2)) : e.key === "Home" ? (e.preventDefault(), R(1)) : e.key === "End" && (e.preventDefault(), R(T));
	} : void 0;
	return {
		opts: h,
		loading: O,
		totalRecords: S,
		rowsPerPage: C,
		currentPage: w,
		totalPages: T,
		startRecord: E,
		endRecord: D,
		pageSizeOptions: x,
		tier: j,
		bigScreen: M,
		compact: N,
		isSecondary: g,
		kb: y,
		pageSizePosition: v,
		paginationRadius: P,
		paginationWithEdges: F,
		siblings: I,
		boundaries: L,
		jumpInterval: z,
		showSizeSelect: h.showPageSize !== !1 && x.length > 1,
		showRange: h.showRange !== !1,
		justify: b === "apart" ? "space-between" : b === "center" ? "center" : b === "right" ? "flex-end" : "flex-start",
		controlsClass: "py-pagination-controls" + (b === "apart" ? "" : " py-pagination-controls-inline"),
		goInput: d,
		goto: R,
		jumpBack: B,
		jumpForward: V,
		onPageSizeChange: H,
		onGoChange: U,
		onKeyDown: W
	};
}
//#endregion
export { o as usePaginationView };
