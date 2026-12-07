import { getFieldLabel as e } from "./util.js";
import { SmartLookup as t } from "./SmartLookup.js";
import { t as n } from "../../../chunks/io.js";
import { t as r } from "../../../chunks/rx.js";
import { Button as i, CloseButton as ee, Group as a, Modal as o, Paper as s, Popover as c, Text as te } from "@mantine/core";
import { FieldDecorator as ne, StoreFactoryContext as re, getFieldHandler as l, useServerLookupFieldManager as ie } from "@palmyralabs/rt-forms";
import { useContext as ae, useEffect as oe, useImperativeHandle as u, useRef as d, useState as f } from "react";
import { Fragment as p, jsx as m, jsxs as h } from "react/jsx-runtime";
import { delayGenerator as se } from "@palmyralabs/ts-utils";
import { useDisclosure as ce } from "@mantine/hooks";
//#region src/palmyra/mantine/form/MantineSmartLookup.tsx
function g(g) {
	let _ = se(g.queryOptions.delay || 200), le = d(null), v = ie(g.attribute, g), { getError: y, getValue: ue, setValue: b, options: x, getFieldProps: de, setSearchText: S, refreshOptions: C, getOptionValue: w, getOptionKey: T, refreshError: E } = v, fe = y(), D = g.queryOptions.idAttribute || g.lookupOptions?.idAttribute || "id", pe = g.queryOptions.labelAttribute || g.lookupOptions?.labelAttribute || "name", O = g.display || "inline", [k, A] = f(!1), [j, { open: M, close: N }] = ce(!1), [P, F] = f(""), [I, L] = f(!1), [R, z] = f({}), [B, V] = f(!1), H = ue();
	console.log(H, "valuevaluevalue");
	let U = H ? g.getOptionLabel ? g.getOptionLabel(H) : w(H) : "", W = ae(re), me = (e) => g.transformResult ? g.transformResult(e) || [] : Array.isArray(e) ? e : e?.result || [], G = d(void 0);
	oe(() => {
		if (H != null && H !== "" && typeof H != "object" && G.current !== H) {
			G.current = H;
			try {
				let e = W?.getLookupStore?.({}, g.queryOptions.endPoint, D);
				if (!e?.query) return;
				e.query({ filter: { [D]: H } }).then((e) => {
					let t = me(e)?.[0];
					t && typeof t == "object" && b(t);
				}).catch(() => {});
			} catch (e) {
				console.error("Error resolving lookup value", e);
			}
		}
	}, [H]);
	let he = () => {
		A(!0), j ? N() : (M(), _(C));
	};
	u(g.ref, () => ({
		...l(v),
		focus() {
			le.current?.focus();
		}
	}), [v]);
	let K = g.allowAdd !== !1 && !!g.renderAddForm, q = K && !!P && P !== U && (typeof g.allowAdd != "function" || g.allowAdd(P)), J = typeof g.addTitle == "function" ? g.addTitle(P) : g.addTitle || "Create new", ge = (e) => {
		z({ [pe]: e }), L(!0), N();
	}, Y = () => {
		L(!1), V(!1), z({});
	}, _e = (e) => {
		b(e);
		let t = g.getOptionLabel ? g.getOptionLabel(e) : w(e);
		F(""), g.onChange && g.onChange(t, e), g.onCreateSuccess && g.onCreateSuccess(e), g.onSaveSuccess && g.onSaveSuccess(e), Y();
	}, X = (e) => {
		V(!1), g.onCreateError && g.onCreateError(e), g.onSaveFailure && g.onSaveFailure(e);
	}, ve = () => {
		let e = g.getCreatePayload ? g.getCreatePayload(R, P) : R, t = g.createEndPoint || g.queryOptions.endPoint, n = null;
		try {
			if (g.onSave) n = Promise.resolve(g.onSave(e, P));
			else if (t && W?.getFormStore) {
				let r = W.getFormStore({}, t, D);
				n = Promise.resolve(r.post(e));
			}
		} catch (e) {
			return X(e);
		}
		n && (V(!0), n.then((t) => {
			let n;
			if (g.getCreatedRecord) n = g.getCreatedRecord(t, e);
			else {
				let r = t && typeof t == "object" ? t.result || t.data || t : { [D]: t };
				n = {
					...e,
					...r
				};
			}
			_e(n);
		}).catch(X));
	}, ye = {
		onValueChange: (e, t) => {
			b(e), F(""), g.onChange && g.onChange(t, e), N();
		},
		onChange: (e) => {
			F(e || ""), _(S, e), g.onChange && g.onChange(e);
		},
		onDropdownOpen: () => {
			k || M(), A(!1), _(C);
		},
		onDropdownClose: () => {
			k || N(), A(!1);
		},
		onBlur: (e) => {
			E(), g.onBlur && g.onBlur(e);
		}
	}, be = () => {
		b(null), F(""), S?.(""), g.onChange && g.onChange("", null);
	}, xe = g.readOnly, Se = g.disabled, Ce = H && !xe && !Se ? /* @__PURE__ */ m(r, {
		onClick: be,
		style: { cursor: "pointer" }
	}) : /* @__PURE__ */ m(n, {
		onClick: he,
		style: { cursor: "pointer" }
	}), Z = /* @__PURE__ */ m(t, {
		readOnly: g.readOnly,
		rightSection: Ce,
		...de(),
		value: U,
		getOptionKey: T,
		getOptionValue: w,
		getOptionLabel: g.getOptionLabel,
		renderOption: g.renderOption,
		noOptionsLabel: g.noOptionsLabel,
		data: x,
		dropdownOpened: j,
		label: g.label,
		error: fe.message,
		addText: q ? P : void 0,
		addLabel: q && g.addLabel ? g.addLabel(P) : void 0,
		onAddClick: ge,
		...ye
	}), Q = /* @__PURE__ */ h(a, {
		justify: "space-between",
		align: "center",
		wrap: "nowrap",
		mb: "xs",
		children: [/* @__PURE__ */ m(te, {
			size: "sm",
			fw: 600,
			children: J
		}), /* @__PURE__ */ m(ee, {
			size: "sm",
			"aria-label": "Close",
			onClick: Y
		})]
	}), $ = /* @__PURE__ */ h(p, { children: [g.renderAddForm && g.renderAddForm({
		searchText: P,
		data: R,
		setData: z
	}), /* @__PURE__ */ h(a, {
		justify: "flex-end",
		gap: "xs",
		mt: "sm",
		children: [/* @__PURE__ */ m(i, {
			variant: "default",
			size: "xs",
			onClick: Y,
			children: g.cancelLabel || "Cancel"
		}), /* @__PURE__ */ m(i, {
			size: "xs",
			loading: B,
			onClick: ve,
			children: g.createLabel || "Create"
		})]
	})] });
	return /* @__PURE__ */ h(ne, {
		label: e(g),
		customContainerClass: g.customContainerClass,
		colspan: g.colspan,
		customFieldClass: g.customFieldClass,
		customLabelClass: g.customLabelClass,
		children: [
			O === "popover" && K ? /* @__PURE__ */ h(c, {
				opened: I,
				onClose: Y,
				position: "bottom-start",
				width: "target",
				withinPortal: !0,
				shadow: "md",
				trapFocus: !0,
				children: [/* @__PURE__ */ m(c.Target, { children: /* @__PURE__ */ m("div", { children: Z }) }), /* @__PURE__ */ h(c.Dropdown, { children: [Q, $] })]
			}) : Z,
			O === "inline" && K && I && /* @__PURE__ */ h(s, {
				withBorder: !0,
				radius: "sm",
				p: "sm",
				mt: 6,
				shadow: "xs",
				className: "py-smartlookup-addform",
				children: [Q, $]
			}),
			O === "modal" && K && /* @__PURE__ */ m(o, {
				opened: I,
				onClose: Y,
				title: J,
				centered: !0,
				children: $
			})
		]
	});
}
//#endregion
export { g as MantineSmartLookup };
