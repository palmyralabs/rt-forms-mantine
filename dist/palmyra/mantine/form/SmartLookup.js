import { g as e } from "../../../chunks/fi.js";
import { getFieldLabel as t } from "./util.js";
import { Button as n, CloseButton as r, Group as i, Modal as ee, MultiSelect as te, Paper as ne, Popover as a, Select as re, Text as ie } from "@mantine/core";
import { FieldDecorator as ae, StoreFactoryContext as oe, getFieldHandler as se, useFieldManager as ce } from "@palmyralabs/rt-forms";
import { useContext as le, useEffect as o, useImperativeHandle as ue, useMemo as s, useRef as c, useState as l } from "react";
import { Fragment as u, jsx as d, jsxs as f } from "react/jsx-runtime";
import { delayGenerator as de } from "@palmyralabs/ts-utils";
//#region src/palmyra/mantine/form/SmartLookup.tsx
var p = (e) => {
	let t = /* @__PURE__ */ new Set();
	return e.filter((e) => !t.has(e.value) && (t.add(e.value), !0));
};
function m(m) {
	let h = m.idAttribute || "id", g = m.labelAttribute || "name", fe = m.queryAttribute || g, _ = m.fetchLimit == null ? 15 : m.fetchLimit, v = !!m.multiple, y = m.display || "inline", b = ce(m.attribute, m), { getError: x, getValue: pe, setValue: S, mutateOptions: me, refreshError: he } = b, ge = x(), C = c(null), _e = m.variant || "default", w = le(oe), [T, E] = l([]), [ve, D] = l(!1), [O, ye] = l(""), [k, A] = l(!1), [j, M] = l({}), [N, P] = l(!1), F = c({}), I = c(0), L = c(!0), R = c(!1), z = c(""), B = c(!1), be = s(() => de(300), []), V = pe(), H = v ? Array.isArray(V) ? V.map((e) => String(e)) : V != null && V !== "" ? [String(V)] : [] : [], U = v ? null : V != null && V !== "" ? String(V) : null, xe = v ? H.length > 0 : U != null, W = m.allowAdd !== !1 && !!m.renderAddForm, Se = W && (typeof m.allowAdd != "function" || m.allowAdd(O)), G = (e) => {
		let t = String(e[h]);
		return F.current[t] = e, {
			value: t,
			label: m.getOptionLabel ? m.getOptionLabel(e) : String(e[g])
		};
	}, K = (e) => {
		if (!m.endPoint || !w?.getLookupStore || R.current || !e && !L.current) return;
		let t = e ? 0 : I.current;
		R.current = !0, D(!0);
		try {
			let n = w.getLookupStore({}, m.endPoint, g), r = {
				offset: t,
				limit: _
			};
			z.current && (r.filter = { [fe]: "*" + z.current + "*" }), n.query(r).then((n) => {
				let r = m.transformResult ? m.transformResult(n) || [] : Array.isArray(n) ? n : n?.result || n?.data || n?.items || [], i = r.map(G);
				I.current = t + r.length, L.current = r.length === _, E((t) => e ? i : p([...t, ...i]));
			}).catch(() => {
				e && E([]);
			}).finally(() => {
				R.current = !1, D(!1);
			});
		} catch {
			R.current = !1, D(!1);
		}
	};
	o(() => {
		z.current = "", L.current = !0, I.current = 0, E([]);
	}, [m.endPoint]);
	let Ce = v ? H.join(",") : U || "";
	o(() => {
		let e = (v ? H : U ? [U] : []).filter((e) => e && !F.current[e]);
		if (e.length && m.endPoint && w?.getLookupStore) try {
			let t = w.getLookupStore({}, m.endPoint, g);
			e.forEach((e) => {
				t.query({
					filter: { [h]: e },
					limit: 1
				}).then((e) => {
					let t = m.transformResult ? m.transformResult(e) || [] : Array.isArray(e) ? e : e?.result || e?.data || e?.items || [];
					if (t.length > 0) {
						let e = G(t[0]);
						E((t) => p([e, ...t]));
					}
				}).catch(() => {});
			});
		} catch {}
	}, [Ce]);
	let we = () => {
		B.current = !0, z.current = "", L.current = !0, I.current = 0, K(!0);
	}, Te = () => {
		B.current = !1;
	}, Ee = (e) => {
		B.current && (z.current = e || "", ye(e || ""), L.current = !0, be(() => {
			B.current && K(!0);
		}));
	};
	ue(m.ref, () => ({
		...se(b),
		focus() {
			C?.current?.focus();
		},
		setOptions(e) {},
		getOptions() {
			return T;
		}
	}), [b, T]);
	let De = (e, t) => {
		if (m.readOnly) return;
		S(e || null);
		let n = e == null ? null : F.current[String(e)];
		m.onChange && m.onChange(e, n);
	}, Oe = (e) => {
		if (m.readOnly) return;
		S(e);
		let t = e.map((e) => F.current[e]).filter(Boolean);
		m.onChange && m.onChange(e, t);
	}, ke = (e) => {
		he(), m.onBlur && m.onBlur(e);
	}, Ae = () => {
		M({ [g]: O }), A(!0);
	}, q = () => {
		A(!1), P(!1), M({});
	}, J = (e) => {
		let t = G(e);
		E((e) => p([t, ...e]));
		let n = String(e[h]);
		if (v) {
			let e = Array.from(/* @__PURE__ */ new Set([...H, n]));
			S(e), m.onChange && m.onChange(e, e.map((e) => F.current[e]).filter(Boolean));
		} else S(e[h]), m.onChange && m.onChange(n, e);
		m.onCreateSuccess && m.onCreateSuccess(e), m.onSaveSuccess && m.onSaveSuccess(e), q();
	}, je = () => {
		let e = m.getCreatePayload ? m.getCreatePayload(j, O) : j, t = m.createEndPoint || m.endPoint, n = null;
		if (m.onSave) n = Promise.resolve(m.onSave(e, O));
		else if (t && w?.getFormStore) {
			let r = w.getFormStore({}, t, h);
			n = Promise.resolve(r.post(e));
		}
		if (n) {
			P(!0);
			try {
				n.then((t) => {
					let n;
					if (m.getCreatedRecord) n = m.getCreatedRecord(t, e);
					else {
						let r = t && typeof t == "object" ? t.result || t.data || t : { [h]: t };
						n = {
							...e,
							...r
						};
					}
					J(n);
				}).catch((e) => {
					P(!1), m.onCreateError && m.onCreateError(e), m.onSaveFailure && m.onSaveFailure(e);
				});
			} catch (e) {
				P(!1), m.onCreateError && m.onCreateError(e), m.onSaveFailure && m.onSaveFailure(e);
			}
		}
	}, Me = !!m.clearable && xe && !m.readOnly && !m.disabled, Ne = m.renderOption ? (e) => m.renderOption(F.current[e.option.value], e.option) : void 0, Pe = Se && O ? /* @__PURE__ */ d(n, {
		variant: "light",
		size: "xs",
		fullWidth: !0,
		leftSection: /* @__PURE__ */ d(e, { size: 14 }),
		onClick: Ae,
		children: m.addLabel ? m.addLabel(O) : `Add "${O}"`
	}) : m.nothingFoundMessage || "No options found", Y = typeof m.addTitle == "function" ? m.addTitle(O) : m.addTitle || "Create new", X = {
		ref: C,
		data: T,
		onBlur: ke,
		onSearchChange: Ee,
		onDropdownOpen: we,
		onDropdownClose: Te,
		filter: ({ options: e }) => e,
		placeholder: ve ? "Loading..." : m.placeholder,
		label: m.label,
		searchable: m.searchable,
		clearable: Me,
		disabled: m.disabled,
		readOnly: m.readOnly,
		variant: _e,
		error: ge.message,
		renderOption: Ne,
		nothingFoundMessage: Pe
	}, Z = v ? /* @__PURE__ */ d(te, {
		...X,
		value: H,
		onChange: Oe
	}) : /* @__PURE__ */ d(re, {
		...X,
		value: U,
		onChange: De
	}), Q = /* @__PURE__ */ f(i, {
		justify: "space-between",
		align: "center",
		wrap: "nowrap",
		mb: "xs",
		children: [/* @__PURE__ */ d(ie, {
			size: "sm",
			fw: 600,
			children: Y
		}), /* @__PURE__ */ d(r, {
			size: "sm",
			"aria-label": "Close",
			onClick: q
		})]
	}), $ = /* @__PURE__ */ f(u, { children: [m.renderAddForm && m.renderAddForm({
		searchText: O,
		data: j,
		setData: M
	}), /* @__PURE__ */ f(i, {
		justify: "flex-end",
		gap: "xs",
		mt: "sm",
		children: [/* @__PURE__ */ d(n, {
			variant: "default",
			size: "xs",
			onClick: q,
			children: m.cancelLabel || "Cancel"
		}), /* @__PURE__ */ d(n, {
			size: "xs",
			loading: N,
			onClick: je,
			children: m.createLabel || "Create"
		})]
	})] });
	return /* @__PURE__ */ d(u, { children: !me.visible && /* @__PURE__ */ f(ae, {
		label: t(m),
		customContainerClass: m.customContainerClass,
		colspan: m.colspan,
		customFieldClass: m.customFieldClass,
		customLabelClass: m.customLabelClass,
		children: [
			y === "popover" && W ? /* @__PURE__ */ f(a, {
				opened: k,
				onClose: q,
				position: "bottom-start",
				width: "target",
				withinPortal: !0,
				shadow: "md",
				trapFocus: !0,
				children: [/* @__PURE__ */ d(a.Target, { children: /* @__PURE__ */ d("div", { children: Z }) }), /* @__PURE__ */ f(a.Dropdown, { children: [Q, $] })]
			}) : Z,
			y === "inline" && W && k && /* @__PURE__ */ f(ne, {
				withBorder: !0,
				radius: "sm",
				p: "sm",
				mt: 6,
				shadow: "xs",
				className: "py-smartlookup-addform",
				children: [Q, $]
			}),
			y === "modal" && W && /* @__PURE__ */ d(ee, {
				opened: k,
				onClose: q,
				title: Y,
				centered: !0,
				children: $
			})
		]
	}) });
}
//#endregion
export { m as SmartLookup };
