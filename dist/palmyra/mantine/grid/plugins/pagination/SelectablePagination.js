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
	let C = h.paginationOptions || {}, w = C.responsive !== !1, T = C.compactWidth || 640, E = C.pageSizePosition || "right", D = !!C.keyboardNavigation, O = C.align || "apart", k = Array.isArray(h.pageSize) ? h.pageSize : h.pageSize ? [h.pageSize] : [20], A = v.getTotalRecords?.() || 0, j = v.getQueryLimit?.()?.limit || k[0] || 20, M = v.getPageNo?.() || 0, N = Math.ceil(A / j) || 0, P = A ? M * j + 1 : 0, F = Math.min((M + 1) * j, A), I = C.disableOnLoading !== !1 && !!v.isLoading, L = +!!h.ignoreSinglePage;
	if (isNaN(N) || N <= L) return null;
	let R = !!C.compact || w && S > 0 && S < T, z = (e) => {
		let t = e - 1;
		e < 1 || e > N || t !== (v.getPageNo?.() || 0) && v.gotoPage(t);
	}, B = (e) => {
		if (!e) return;
		let t = parseInt(e, 10);
		t !== (v.getQueryLimit?.()?.limit || j) && v.setPageSize(t);
	}, V = (e) => {
		x(e);
		let t = Number(e);
		t >= 1 && t <= N && _(() => z(t));
	}, H = D ? (e) => {
		e.key === "ArrowLeft" || e.key === "PageUp" ? (e.preventDefault(), z(M)) : e.key === "ArrowRight" || e.key === "PageDown" ? (e.preventDefault(), z(M + 2)) : e.key === "Home" ? (e.preventDefault(), z(1)) : e.key === "End" && (e.preventDefault(), z(N));
	} : void 0, U = C.showPageSize !== !1 && k.length > 1, W = C.showRange !== !1, G = O === "apart" ? "space-between" : O === "center" ? "center" : O === "right" ? "flex-end" : "flex-start", K = "py-pagination-controls" + (O === "apart" ? "" : " py-pagination-controls-inline"), q = U ? /* @__PURE__ */ f(r, {
		gap: 6,
		wrap: "nowrap",
		children: [/* @__PURE__ */ d(s, {
			size: "xs",
			c: "dimmed",
			children: "Rows per page"
		}), /* @__PURE__ */ d(o, {
			size: "xs",
			className: "py-pagination-size",
			value: String(j),
			onChange: B,
			disabled: I,
			checkIconPosition: "right",
			allowDeselect: !1,
			comboboxProps: { withinPortal: !0 },
			data: k.map((e) => ({
				value: String(e),
				label: String(e)
			}))
		})]
	}) : null;
	return /* @__PURE__ */ d("div", {
		className: "py-pagination-wrapper",
		children: /* @__PURE__ */ f(r, {
			justify: G,
			align: "center",
			wrap: "wrap",
			gap: "sm",
			w: "100%",
			tabIndex: D ? 0 : void 0,
			onKeyDown: H,
			className: "py-pagination",
			children: [/* @__PURE__ */ f(r, {
				gap: "md",
				wrap: "nowrap",
				children: [!R && E === "left" && q, !R && W && /* @__PURE__ */ f(s, {
					size: "sm",
					c: "dimmed",
					className: "py-pagination-info",
					children: [
						"Showing ",
						/* @__PURE__ */ f("b", { children: [
							P,
							" – ",
							F
						] }),
						" of ",
						/* @__PURE__ */ d("b", { children: A })
					]
				})]
			}), /* @__PURE__ */ f(r, {
				gap: "md",
				wrap: "nowrap",
				className: K,
				children: [
					!R && E === "right" && q,
					R ? /* @__PURE__ */ f(r, {
						gap: 6,
						wrap: "nowrap",
						children: [
							/* @__PURE__ */ d(n, {
								variant: "default",
								size: "md",
								disabled: I || M <= 0,
								onClick: () => z(M),
								"aria-label": "Previous page",
								children: /* @__PURE__ */ d(e, { size: 16 })
							}),
							/* @__PURE__ */ f(s, {
								size: "sm",
								fw: 500,
								children: [
									"Page ",
									M + 1,
									" / ",
									N
								]
							}),
							/* @__PURE__ */ d(n, {
								variant: "default",
								size: "md",
								disabled: I || M + 1 >= N,
								onClick: () => z(M + 2),
								"aria-label": "Next page",
								children: /* @__PURE__ */ d(t, { size: 16 })
							})
						]
					}) : /* @__PURE__ */ d(a, {
						total: N,
						value: M + 1,
						onChange: z,
						disabled: I,
						size: C.size || "sm",
						radius: C.radius || "xl",
						withControls: C.withControls !== !1,
						withEdges: C.withEdges !== !1,
						siblings: C.siblings ?? 1,
						boundaries: C.boundaries ?? 1
					}),
					!R && C.showGoTo && /* @__PURE__ */ f(r, {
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
							max: N,
							value: b,
							onChange: V,
							disabled: I,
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
