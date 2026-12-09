import { a as e, s as t } from "../../../../../chunks/tb.js";
import n from "./FieldGenerator.js";
import { HelperGuide as r } from "./HelperGuide.js";
import { Button as i, Drawer as a, HoverCard as o, Modal as s } from "@mantine/core";
import { FieldGroupContainer as c, PalmyraForm as l, convertToField as u } from "@palmyralabs/rt-forms";
import { useRef as d, useState as f } from "react";
import { Fragment as p, jsx as m, jsxs as h } from "react/jsx-runtime";
import { getHotkeyHandler as ee, useHotkeys as g } from "@mantine/hooks";
import { getValueByKey as _, setValueByKey as v } from "@palmyralabs/ts-utils";
import '../../../../../assets/FilterForm.css';//#region src/palmyra/mantine/grid/plugins/filter/FilterForm.tsx
var y = (e) => e == null || e === "" ? !1 : Array.isArray(e) ? e.some((e) => y(e)) : typeof e != "object" || Object.values(e).some((e) => y(e)), b = (b) => {
	let x = b.filterController, S = x ? { ...x.getGroup("filter") } : b.queryRef.current.getCurrentFilter() || {}, C = d(null), w = b.defaultFilter || {}, [T, E] = f(!1), D = b.getPluginOptions ? b.getPluginOptions() : "", O = D?.filter?.helper || D?.helper || b.helper, k = O?.viewType || "popover", A = D?.filter?.buttonPosition || b.buttonPosition || "bottom", j = O?.customizedHelper || /* @__PURE__ */ m(r, {}), M = D?.filter || b.filterProps, N = M?.onKeyDown?.onReset ?? "", P = M?.onKeyDown?.onApplyFilter ?? "", F = M?.onKeyDown?.disabled, I = () => {
		k === "inline" && E((e) => !e);
	}, L = D?.onFilter || b.onFilter, R = D?.onReset || b.onReset, [z, B] = f(() => Object.values(S || {}).some((e) => y(e))), V = u(b.columns), H = {};
	(b.columns || []).forEach((e) => {
		e?.attribute && (H[e.attribute] = e);
	});
	let U = (e) => {
		Object.keys(H).forEach((t) => {
			let n = H[t];
			if (n.type !== "serverlookup" && n.type !== "autoComplete") return;
			let r = _(t, e);
			if (r == null || r === "") return;
			let i = n.queryOptions?.labelAttribute || n.lookupOptions?.labelAttribute, a = (e) => e && typeof e == "object" && i ? e[i] : e, o = Array.isArray(r) ? r.map(a) : a(r), s = n.queryOptions?.queryAttribute;
			s && s !== t ? (v(t, e, void 0), v(s, e, o)) : v(t, e, o);
		});
	}, W = () => B(G()), G = () => {
		let e = C.current?.getData() || {};
		if (Object.values(e).some((e) => y(e))) return !0;
		let t = x ? x.getGroup("filter") : b.queryRef.current?.getCurrentFilter?.() || {};
		return Object.values(t || {}).some((e) => y(e));
	}, K = () => V.map((e) => {
		let t = e, r = H[t.attribute] || {}, i = r.type === "select" ? "select" : t.type, a = t.placeholder || (typeof e.label == "string" ? `Enter ${e.label}` : void 0), o = {
			...t,
			type: i,
			placeholder: a,
			multiple: r.multiple,
			queryOptions: r.queryOptions,
			lookupOptions: r.lookupOptions,
			fetchDefault: r.fetchDefault,
			pageSize: r.pageSize,
			defaultParams: r.defaultParams,
			min: r.min,
			max: r.max,
			valueAsLabel: r.type === "serverlookup"
		};
		return n(o, e.label);
	}), q = b.onClose || ((e) => {});
	Object.keys(w || {}).map((e) => {
		let t = w[e];
		v(e, S, t);
	});
	let J = (e) => {
		x ? (x.applyFilter("filter", e), q(e)) : b.queryRef.current ? (b.queryRef.current.setFilter(e), q(e)) : console.warn("Query reference not found");
	}, Y = () => {
		b?.setHasFilter?.(!1), b?.setFilterCount?.(0), G() && (x ? (x.reset("filter"), q({})) : J({}), R && R(x));
	}, X = () => {
		if (!G()) {
			b.setHasFilter?.(!1), b.setFilterCount?.(0);
			return;
		}
		let e = C.current?.getData() || {}, t = structuredClone(e);
		U(t);
		let n = {};
		for (let [e, r] of Object.entries(t)) {
			if (typeof r == "string" && r?.length > 7e3) {
				alert(e);
				return;
			}
			y(r) && (n[e] = r);
		}
		b.setHasFilter?.(!0), b.setFilterCount?.(Object.keys(n).length), J(n), L && L(n, x);
	}, te = b.column || 2, Z = /* @__PURE__ */ m("button", {
		type: "button",
		className: `filter-help-toggle ${T ? "active" : ""}`,
		onClick: I,
		children: T ? "× Close Guide" : "? Help"
	}), ne = () => O?.visible ? k === "popover" ? /* @__PURE__ */ h(o, {
		position: "bottom-start",
		shadow: "md",
		width: 500,
		withArrow: !0,
		withinPortal: !0,
		zIndex: 999,
		openDelay: 200,
		closeDelay: 300,
		children: [/* @__PURE__ */ m(o.Target, { children: /* @__PURE__ */ m("span", {
			style: { display: "inline-flex" },
			children: Z
		}) }), /* @__PURE__ */ m(o.Dropdown, { children: /* @__PURE__ */ m("div", {
			className: "filter-helper-popup",
			children: j
		}) })]
	}) : k === "modal" ? /* @__PURE__ */ h(p, { children: [Z, /* @__PURE__ */ m(s, {
		zIndex: 999,
		opened: T,
		onClose: () => E(!1),
		title: "Process Guide",
		centered: !0,
		size: "lg",
		overlayProps: {
			backgroundOpacity: .45,
			blur: 2
		},
		children: /* @__PURE__ */ m("div", {
			className: "filter-helper-modal",
			children: j
		})
	})] }) : k === "drawer" ? /* @__PURE__ */ h(p, { children: [Z, /* @__PURE__ */ m(a, {
		zIndex: 999,
		opened: T,
		onClose: () => E(!1),
		title: "Process Guide",
		position: "right",
		size: "550px",
		overlayProps: { backgroundOpacity: .35 },
		children: /* @__PURE__ */ m("div", {
			className: "filter-helper-drawer",
			children: j
		})
	})] }) : Z : null, re = O?.visible === !0 && k === "inline" ? /* @__PURE__ */ m("div", {
		className: `filter-guide-wrapper ${T ? "expanded" : ""}`,
		children: j
	}) : null, Q = /* @__PURE__ */ h("div", {
		className: `py-filter-button-container fixed-buttons ${A === "top" ? "buttons-top" : "buttons-bottom"}`,
		children: [/* @__PURE__ */ m("div", {
			className: "py-filter-button-left",
			children: ne()
		}), /* @__PURE__ */ h("div", {
			className: "py-filter-button-right",
			children: [/* @__PURE__ */ m(i, {
				className: `py-reset-button${z ? "" : " py-reset-button-disabled"}`,
				onClick: Y,
				disabled: !z,
				leftSection: /* @__PURE__ */ m(t, { size: 14 }),
				children: "Reset"
			}), /* @__PURE__ */ m(i, {
				className: `py-filter-button${z ? "" : " py-filter-button-disabled"}`,
				onClick: X,
				disabled: !z,
				leftSection: /* @__PURE__ */ m(e, { size: 14 }),
				children: "Filter"
			})]
		})]
	}), $ = [[P, () => X()], [N, () => Y()]];
	g($);
	let ie = ee($);
	return /* @__PURE__ */ m("div", {
		className: "filter-container",
		onMouseDown: (e) => e.stopPropagation(),
		onKeyDown: F ? void 0 : ie,
		children: /* @__PURE__ */ h("div", { children: [
			A === "top" && Q,
			re,
			/* @__PURE__ */ m("div", {
				className: "filter-form-scroll",
				onChange: W,
				onInput: W,
				onClick: W,
				onBlur: W,
				children: /* @__PURE__ */ m(l, {
					formData: S,
					ref: C,
					children: /* @__PURE__ */ m(c, {
						columns: te,
						children: K()
					})
				})
			}),
			A !== "top" && Q
		] })
	});
};
//#endregion
export { b as FilterForm };
