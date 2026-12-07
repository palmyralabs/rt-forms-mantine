import { i as e, n as t } from "../../../../../chunks/tb.js";
import n from "./FieldGenerator.js";
import { HelperGuide as r } from "./HelperGuide.js";
import { Button as i, Drawer as a, HoverCard as o, Modal as s } from "@mantine/core";
import { FieldGroupContainer as c, PalmyraForm as l, convertToField as ee } from "@palmyralabs/rt-forms";
import { useRef as u, useState as d } from "react";
import { Fragment as f, jsx as p, jsxs as m } from "react/jsx-runtime";
import { getValueByKey as h, setValueByKey as g } from "@palmyralabs/ts-utils";
import { getHotkeyHandler as te, useHotkeys as _ } from "@mantine/hooks";
import '../../../../../assets/FilterForm.css';//#region src/palmyra/mantine/grid/plugins/filter/FilterForm.tsx
var v = (e) => e == null || e === "" ? !1 : Array.isArray(e) ? e.some((e) => v(e)) : typeof e != "object" || Object.values(e).some((e) => v(e)), y = (y) => {
	let b = y.filterController, x = b ? { ...b.getGroup("filter") } : y.queryRef.current.getCurrentFilter() || {}, S = u(null), C = y.defaultFilter || {}, [w, T] = d(!1), E = y.getPluginOptions ? y.getPluginOptions() : "", D = E?.filter?.helper || E?.helper || y.helper, O = D?.viewType || "popover", k = E?.filter?.buttonPosition || y.buttonPosition || "bottom", A = D?.customizedHelper || /* @__PURE__ */ p(r, {}), j = y.filterProps?.onKeyDown?.onReset ?? "", M = y.filterProps?.onKeyDown?.onApplyFilter ?? "", N = y.filterProps?.onKeyDown?.disabled, P = () => {
		O === "inline" && T((e) => !e);
	}, F = E?.onFilter || y.onFilter, I = E?.onReset || y.onReset, [L, R] = d(() => Object.values(x || {}).some((e) => v(e))), z = ee(y.columns), B = {};
	(y.columns || []).forEach((e) => {
		e?.attribute && (B[e.attribute] = e);
	});
	let V = (e) => {
		Object.keys(B).forEach((t) => {
			let n = B[t];
			if (n.type !== "serverlookup" && n.type !== "autoComplete") return;
			let r = h(t, e);
			if (r == null || r === "") return;
			let i = n.queryOptions?.labelAttribute || n.lookupOptions?.labelAttribute, a = (e) => e && typeof e == "object" && i ? e[i] : e, o = Array.isArray(r) ? r.map(a) : a(r), s = n.queryOptions?.queryAttribute;
			s && s !== t ? (g(t, e, void 0), g(s, e, o)) : g(t, e, o);
		});
	}, H = () => R(U()), U = () => {
		let e = S.current?.getData() || {};
		if (Object.values(e).some((e) => v(e))) return !0;
		let t = b ? b.getGroup("filter") : y.queryRef.current?.getCurrentFilter?.() || {};
		return Object.values(t || {}).some((e) => v(e));
	}, W = () => z.map((e) => {
		let t = e, r = B[t.attribute] || {}, i = r.type === "select" ? "select" : t.type, a = t.placeholder || (typeof e.label == "string" ? `Enter ${e.label}` : void 0), o = {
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
	}), G = y.onClose || ((e) => {});
	Object.keys(C || {}).map((e) => {
		let t = C[e];
		g(e, x, t);
	});
	let K = (e) => {
		b ? (b.applyFilter("filter", e), G(e)) : y.queryRef.current ? (y.queryRef.current.setFilter(e), G(e)) : console.warn("Query reference not found");
	}, q = () => {
		y?.setHasFilter?.(!1), y?.setFilterCount?.(0), U() && (b ? (b.reset("filter"), G({})) : K({}), I && I(b));
	}, J = () => {
		if (!U()) {
			y.setHasFilter?.(!1), y.setFilterCount?.(0);
			return;
		}
		let e = S.current?.getData() || {}, t = structuredClone(e);
		V(t);
		let n = {};
		for (let [e, r] of Object.entries(t)) {
			if (typeof r == "string" && r?.length > 7e3) {
				alert(e);
				return;
			}
			v(r) && (n[e] = r);
		}
		y.setHasFilter?.(!0), y.setFilterCount?.(Object.keys(n).length), K(n), F && F(n, b);
	}, Y = y.column || 2, X = /* @__PURE__ */ p("button", {
		type: "button",
		className: `filter-help-toggle ${w ? "active" : ""}`,
		onClick: P,
		children: w ? "× Close Guide" : "? Help"
	}), Z = () => D?.visible ? O === "popover" ? /* @__PURE__ */ m(o, {
		position: "bottom-start",
		shadow: "md",
		width: 500,
		withArrow: !0,
		withinPortal: !0,
		zIndex: 999,
		openDelay: 200,
		closeDelay: 300,
		children: [/* @__PURE__ */ p(o.Target, { children: /* @__PURE__ */ p("span", {
			style: { display: "inline-flex" },
			children: X
		}) }), /* @__PURE__ */ p(o.Dropdown, { children: /* @__PURE__ */ p("div", {
			className: "filter-helper-popup",
			children: A
		}) })]
	}) : O === "modal" ? /* @__PURE__ */ m(f, { children: [X, /* @__PURE__ */ p(s, {
		zIndex: 999,
		opened: w,
		onClose: () => T(!1),
		title: "Process Guide",
		centered: !0,
		size: "lg",
		overlayProps: {
			backgroundOpacity: .45,
			blur: 2
		},
		children: /* @__PURE__ */ p("div", {
			className: "filter-helper-modal",
			children: A
		})
	})] }) : O === "drawer" ? /* @__PURE__ */ m(f, { children: [X, /* @__PURE__ */ p(a, {
		zIndex: 999,
		opened: w,
		onClose: () => T(!1),
		title: "Process Guide",
		position: "right",
		size: "550px",
		overlayProps: { backgroundOpacity: .35 },
		children: /* @__PURE__ */ p("div", {
			className: "filter-helper-drawer",
			children: A
		})
	})] }) : X : null, ne = D?.visible === !0 && O === "inline" ? /* @__PURE__ */ p("div", {
		className: `filter-guide-wrapper ${w ? "expanded" : ""}`,
		children: A
	}) : null, Q = /* @__PURE__ */ m("div", {
		className: `py-filter-button-container fixed-buttons ${k === "top" ? "buttons-top" : "buttons-bottom"}`,
		children: [/* @__PURE__ */ p("div", {
			className: "py-filter-button-left",
			children: Z()
		}), /* @__PURE__ */ m("div", {
			className: "py-filter-button-right",
			children: [/* @__PURE__ */ p(i, {
				className: "py-reset-button",
				onClick: q,
				disabled: !L,
				leftSection: /* @__PURE__ */ p(e, { size: 14 }),
				children: "Reset"
			}), /* @__PURE__ */ p(i, {
				className: "py-filter-button",
				onClick: J,
				disabled: !L,
				leftSection: /* @__PURE__ */ p(t, { size: 14 }),
				children: "Filter"
			})]
		})]
	}), $ = [[M, () => J()], [j, () => q()]];
	_($);
	let re = te($);
	return /* @__PURE__ */ p("div", {
		className: "filter-container",
		onMouseDown: (e) => e.stopPropagation(),
		onKeyDown: N ? void 0 : re,
		children: /* @__PURE__ */ m("div", { children: [
			k === "top" && Q,
			ne,
			/* @__PURE__ */ p("div", {
				className: "filter-form-scroll",
				onChange: H,
				onInput: H,
				onClick: H,
				onBlur: H,
				children: /* @__PURE__ */ p(l, {
					formData: x,
					ref: S,
					children: /* @__PURE__ */ p(c, {
						columns: Y,
						children: W()
					})
				})
			}),
			k !== "top" && Q
		] })
	});
};
//#endregion
export { y as FilterForm };
