import { a as e, o as t } from "../../../../../chunks/fi.js";
import { ActionIcon as n, Group as r, NumberInput as i, Pagination as a, Select as o, Text as s } from "@mantine/core";
import { useCallback as c, useImperativeHandle as l, useState as u } from "react";
import { jsx as d, jsxs as f } from "react/jsx-runtime";
import { delayGenerator as p } from "@palmyralabs/ts-utils";
import { useViewportSize as m } from "@mantine/hooks";
import '../../../../../assets/SelectablePagination.css';//#region src/palmyra/mantine/grid/plugins/pagination/SelectablePagination.tsx
function h(h) {
	let g = c(p(50), []), _ = c(p(400), []), v = h.queryRef?.current, [, y] = u(0), [b, x] = u(""), { width: S } = m();
	if (l(h.ref, () => ({ refresh() {
		g(() => y((e) => e + 1));
	} }), [h.ref]), !v) return null;
	let C = h.paginationOptions || {}, w = (C.variant || "default") === "secondary", T = C.responsive !== !1, E = C.compactWidth || 640, D = C.pageSizePosition || "right", O = !!C.keyboardNavigation, k = C.align || "apart", A = Array.isArray(h.pageSize) ? h.pageSize : h.pageSize ? [h.pageSize] : [20], j = v.getTotalRecords?.() || 0, M = v.getQueryLimit?.()?.limit || A[0] || 20, N = v.getPageNo?.() || 0, P = Math.ceil(j / M) || 0, F = j ? N * M + 1 : 0, I = Math.min((N + 1) * M, j), L = C.disableOnLoading !== !1 && !!v.isLoading, R = +!!h.ignoreSinglePage;
	if (isNaN(P) || P <= R) return null;
	let z = !!C.compact || w && T && S > 0 && S < E, B = C.radius ?? (w ? "xl" : "sm"), V = C.withEdges ?? w, H = (e) => {
		let t = e - 1;
		e < 1 || e > P || t !== (v.getPageNo?.() || 0) && v.gotoPage(t);
	}, U = (e) => {
		if (!e) return;
		let t = parseInt(e, 10);
		t !== (v.getQueryLimit?.()?.limit || M) && v.setPageSize(t);
	}, W = (e) => {
		x(e);
		let t = Number(e);
		t >= 1 && t <= P && _(() => H(t));
	}, G = O ? (e) => {
		e.key === "ArrowLeft" || e.key === "PageUp" ? (e.preventDefault(), H(N)) : e.key === "ArrowRight" || e.key === "PageDown" ? (e.preventDefault(), H(N + 2)) : e.key === "Home" ? (e.preventDefault(), H(1)) : e.key === "End" && (e.preventDefault(), H(P));
	} : void 0, K = C.showPageSize !== !1 && A.length > 1, q = C.showRange !== !1, J = k === "apart" ? "space-between" : k === "center" ? "center" : k === "right" ? "flex-end" : "flex-start", Y = "py-pagination-controls" + (k === "apart" ? "" : " py-pagination-controls-inline"), X = K ? /* @__PURE__ */ f(r, {
		gap: 6,
		wrap: "nowrap",
		children: [/* @__PURE__ */ d(s, {
			size: "xs",
			c: "dimmed",
			children: "Rows per page"
		}), /* @__PURE__ */ d(o, {
			size: "xs",
			className: "py-pagination-size",
			value: String(M),
			onChange: U,
			disabled: L,
			checkIconPosition: "right",
			allowDeselect: !1,
			comboboxProps: { withinPortal: !0 },
			data: A.map((e) => ({
				value: String(e),
				label: String(e)
			}))
		})]
	}) : null;
	return /* @__PURE__ */ d("div", {
		className: "py-pagination-wrapper",
		children: /* @__PURE__ */ f(r, {
			justify: J,
			align: "center",
			wrap: "wrap",
			gap: "sm",
			w: "100%",
			tabIndex: O ? 0 : void 0,
			onKeyDown: G,
			className: "py-pagination",
			children: [/* @__PURE__ */ f(r, {
				gap: "md",
				wrap: "nowrap",
				children: [!z && D === "left" && X, !z && q && /* @__PURE__ */ f(s, {
					size: "sm",
					c: "dimmed",
					className: "py-pagination-info",
					children: [
						"Showing ",
						/* @__PURE__ */ f("b", { children: [
							F,
							" – ",
							I
						] }),
						" of ",
						/* @__PURE__ */ d("b", { children: j })
					]
				})]
			}), /* @__PURE__ */ f(r, {
				gap: "md",
				wrap: "nowrap",
				className: Y,
				children: [
					!z && D === "right" && X,
					z ? /* @__PURE__ */ f(r, {
						gap: 6,
						wrap: "nowrap",
						children: [
							/* @__PURE__ */ d(n, {
								variant: "default",
								size: "md",
								disabled: L || N <= 0,
								onClick: () => H(N),
								"aria-label": "Previous page",
								children: /* @__PURE__ */ d(e, { size: 16 })
							}),
							/* @__PURE__ */ f(s, {
								size: "sm",
								fw: 500,
								children: [
									"Page ",
									N + 1,
									" / ",
									P
								]
							}),
							/* @__PURE__ */ d(n, {
								variant: "default",
								size: "md",
								disabled: L || N + 1 >= P,
								onClick: () => H(N + 2),
								"aria-label": "Next page",
								children: /* @__PURE__ */ d(t, { size: 16 })
							})
						]
					}) : /* @__PURE__ */ d(a, {
						total: P,
						value: N + 1,
						onChange: H,
						disabled: L,
						size: C.size || "sm",
						radius: B,
						withControls: C.withControls !== !1,
						withEdges: V,
						siblings: C.siblings ?? 1,
						boundaries: C.boundaries ?? 1
					}),
					!z && C.showGoTo && /* @__PURE__ */ f(r, {
						gap: 6,
						wrap: "nowrap",
						children: [/* @__PURE__ */ d(s, {
							size: "xs",
							c: "dimmed",
							children: "Go to"
						}), /* @__PURE__ */ d(i, {
							size: "xs",
							className: "py-pagination-goto",
							min: 1,
							max: P,
							value: b,
							onChange: W,
							disabled: L,
							hideControls: !0,
							clampBehavior: "strict"
						})]
					})
				]
			})]
		})
	});
}
//#endregion
export { h as SelectablePagination };
