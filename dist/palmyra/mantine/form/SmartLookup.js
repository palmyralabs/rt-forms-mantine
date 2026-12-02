import { g as e } from "../../../chunks/fi.js";
import { getFieldLabel as t } from "./util.js";
import { Button as n, Group as r, Modal as i, MultiSelect as ee, Paper as te, Popover as a, Select as ne, Text as o } from "@mantine/core";
import { FieldDecorator as s, StoreFactoryContext as re, getFieldHandler as ie, useFieldManager as ae } from "@palmyralabs/rt-forms";
import { useContext as oe, useEffect as c, useImperativeHandle as se, useMemo as ce, useRef as l, useState as u } from "react";
import { Fragment as d, jsx as f, jsxs as p } from "react/jsx-runtime";
import { delayGenerator as le } from "@palmyralabs/ts-utils";
//#region src/palmyra/mantine/form/SmartLookup.tsx
var m = (e) => {
	let t = /* @__PURE__ */ new Set();
	return e.filter((e) => !t.has(e.value) && (t.add(e.value), !0));
};
function h(h) {
	let g = h.idAttribute || "id", _ = h.labelAttribute || "name", ue = h.queryAttribute || _, v = h.fetchLimit == null ? 15 : h.fetchLimit, y = !!h.multiple, b = h.display || "inline", x = ae(h.attribute, h), { getError: S, getValue: de, setValue: C, mutateOptions: fe, refreshError: pe } = x, me = S(), w = l(null), he = h.variant || "default", T = oe(re), [E, D] = u([]), [ge, O] = u(!1), [k, _e] = u(""), [A, j] = u(!1), [M, N] = u({}), [P, F] = u(!1), I = l({}), L = l(0), R = l(!0), z = l(!1), B = l(""), V = l(!1), ve = ce(() => le(300), []), H = de(), U = y ? Array.isArray(H) ? H.map((e) => String(e)) : H != null && H !== "" ? [String(H)] : [] : [], W = y ? null : H != null && H !== "" ? String(H) : null, ye = y ? U.length > 0 : W != null, G = h.allowAdd !== !1 && !!h.renderAddForm, be = G && (typeof h.allowAdd != "function" || h.allowAdd(k)), K = (e) => {
		let t = String(e[g]);
		return I.current[t] = e, {
			value: t,
			label: h.getOptionLabel ? h.getOptionLabel(e) : String(e[_])
		};
	}, q = (e) => {
		if (!h.endPoint || !T?.getLookupStore || z.current || !e && !R.current) return;
		let t = e ? 0 : L.current;
		z.current = !0, O(!0);
		try {
			let n = T.getLookupStore({}, h.endPoint, _), r = {
				offset: t,
				limit: v
			};
			B.current && (r.filter = { [ue]: "*" + B.current + "*" }), n.query(r).then((n) => {
				let r = Array.isArray(n) ? n : n?.result || n?.data || n?.items || [], i = r.map(K);
				L.current = t + r.length, R.current = r.length === v, D((t) => e ? i : m([...t, ...i]));
			}).catch(() => {
				e && D([]);
			}).finally(() => {
				z.current = !1, O(!1);
			});
		} catch {
			z.current = !1, O(!1);
		}
	};
	c(() => {
		B.current = "", R.current = !0, L.current = 0, D([]);
	}, [h.endPoint]);
	let xe = y ? U.join(",") : W || "";
	c(() => {
		let e = (y ? U : W ? [W] : []).filter((e) => e && !I.current[e]);
		if (e.length && h.endPoint && T?.getLookupStore) try {
			let t = T.getLookupStore({}, h.endPoint, _);
			e.forEach((e) => {
				t.query({
					filter: { [g]: e },
					limit: 1
				}).then((e) => {
					let t = Array.isArray(e) ? e : e?.result || e?.data || e?.items || [];
					if (t.length > 0) {
						let e = K(t[0]);
						D((t) => m([e, ...t]));
					}
				}).catch(() => {});
			});
		} catch {}
	}, [xe]);
	let Se = () => {
		V.current = !0, B.current = "", R.current = !0, L.current = 0, q(!0);
	}, Ce = () => {
		V.current = !1;
	}, we = (e) => {
		V.current && (B.current = e || "", _e(e || ""), R.current = !0, ve(() => {
			V.current && q(!0);
		}));
	};
	se(h.ref, () => ({
		...ie(x),
		focus() {
			w?.current?.focus();
		},
		setOptions(e) {},
		getOptions() {
			return E;
		}
	}), [x, E]);
	let Te = (e, t) => {
		if (h.readOnly) return;
		C(e || null);
		let n = e == null ? null : I.current[String(e)];
		h.onChange && h.onChange(e, n);
	}, J = (e) => {
		if (h.readOnly) return;
		C(e);
		let t = e.map((e) => I.current[e]).filter(Boolean);
		h.onChange && h.onChange(e, t);
	}, Ee = (e) => {
		pe(), h.onBlur && h.onBlur(e);
	}, De = () => {
		N({ [_]: k }), j(!0);
	}, Y = () => {
		j(!1), F(!1), N({});
	}, Oe = (e) => {
		let t = K(e);
		D((e) => m([t, ...e]));
		let n = String(e[g]);
		if (y) {
			let e = Array.from(/* @__PURE__ */ new Set([...U, n]));
			C(e), h.onChange && h.onChange(e, e.map((e) => I.current[e]).filter(Boolean));
		} else C(e[g]), h.onChange && h.onChange(n, e);
		h.onCreateSuccess && h.onCreateSuccess(e), h.onSaveSuccess && h.onSaveSuccess(e), Y();
	}, ke = () => {
		let e = h.createEndPoint || h.endPoint;
		if (!e || !T?.getFormStore) return;
		let t = h.getCreatePayload ? h.getCreatePayload(M, k) : M;
		F(!0);
		try {
			let n = T.getFormStore({}, e, g);
			Promise.resolve(n.post(t)).then((e) => {
				let n;
				if (h.getCreatedRecord) n = h.getCreatedRecord(e, t);
				else {
					let r = e && typeof e == "object" ? e.result || e.data || e : { [g]: e };
					n = {
						...t,
						...r
					};
				}
				Oe(n);
			}).catch((e) => {
				F(!1), h.onCreateError && h.onCreateError(e), h.onSaveFailure && h.onSaveFailure(e);
			});
		} catch (e) {
			F(!1), h.onCreateError && h.onCreateError(e), h.onSaveFailure && h.onSaveFailure(e);
		}
	}, Ae = !!h.clearable && ye && !h.readOnly && !h.disabled, je = h.renderOption ? (e) => h.renderOption(I.current[e.option.value], e.option) : void 0, Me = be && k ? /* @__PURE__ */ f(n, {
		variant: "light",
		size: "xs",
		fullWidth: !0,
		leftSection: /* @__PURE__ */ f(e, { size: 14 }),
		onClick: De,
		children: h.addLabel ? h.addLabel(k) : `Add "${k}"`
	}) : h.nothingFoundMessage || "No options found", X = typeof h.addTitle == "function" ? h.addTitle(k) : h.addTitle || "Create new", Z = {
		ref: w,
		data: E,
		onBlur: Ee,
		onSearchChange: we,
		onDropdownOpen: Se,
		onDropdownClose: Ce,
		filter: ({ options: e }) => e,
		placeholder: ge ? "Loading..." : h.placeholder,
		label: h.label,
		searchable: h.searchable,
		clearable: Ae,
		disabled: h.disabled,
		readOnly: h.readOnly,
		variant: he,
		error: me.message,
		renderOption: je,
		nothingFoundMessage: Me
	}, Q = y ? /* @__PURE__ */ f(ee, {
		...Z,
		value: U,
		onChange: J
	}) : /* @__PURE__ */ f(ne, {
		...Z,
		value: W,
		onChange: Te
	}), $ = /* @__PURE__ */ p(d, { children: [h.renderAddForm && h.renderAddForm({
		searchText: k,
		data: M,
		setData: N
	}), /* @__PURE__ */ p(r, {
		justify: "flex-end",
		gap: "xs",
		mt: "sm",
		children: [/* @__PURE__ */ f(n, {
			variant: "default",
			size: "xs",
			onClick: Y,
			children: h.cancelLabel || "Cancel"
		}), /* @__PURE__ */ f(n, {
			size: "xs",
			loading: P,
			onClick: ke,
			children: h.createLabel || "Create"
		})]
	})] });
	return /* @__PURE__ */ f(d, { children: !fe.visible && /* @__PURE__ */ p(s, {
		label: t(h),
		customContainerClass: h.customContainerClass,
		colspan: h.colspan,
		customFieldClass: h.customFieldClass,
		customLabelClass: h.customLabelClass,
		children: [
			b === "popover" && G ? /* @__PURE__ */ p(a, {
				opened: A,
				onClose: Y,
				position: "bottom-start",
				width: "target",
				withinPortal: !0,
				shadow: "md",
				trapFocus: !0,
				children: [/* @__PURE__ */ f(a.Target, { children: /* @__PURE__ */ f("div", { children: Q }) }), /* @__PURE__ */ p(a.Dropdown, { children: [/* @__PURE__ */ f(o, {
					size: "sm",
					fw: 600,
					mb: "xs",
					children: X
				}), $] })]
			}) : Q,
			b === "inline" && G && A && /* @__PURE__ */ p(te, {
				withBorder: !0,
				radius: "sm",
				p: "sm",
				mt: 6,
				shadow: "xs",
				className: "py-smartlookup-addform",
				children: [/* @__PURE__ */ f(o, {
					size: "sm",
					fw: 600,
					mb: "xs",
					children: X
				}), $]
			}),
			b === "modal" && G && /* @__PURE__ */ f(i, {
				opened: A,
				onClose: Y,
				title: X,
				centered: !0,
				children: $
			})
		]
	}) });
}
//#endregion
export { h as SmartLookup };
