import { getErrorAdornment as e, getFieldLabel as t, useErrorVariant as n } from "./util.js";
import { SmartLookup as r } from "./SmartLookup.js";
import { t as i } from "../../../chunks/io.js";
import { t as ee } from "../../../chunks/rx.js";
import { Button as a, CloseButton as te, Group as o, Modal as s, Paper as c, Popover as l, Text as u } from "@mantine/core";
import { FieldDecorator as ne, StoreFactoryContext as re, getFieldHandler as ie, useServerLookupFieldManager as ae } from "@palmyralabs/rt-forms";
import { useContext as oe, useEffect as se, useImperativeHandle as ce, useRef as d, useState as f } from "react";
import { Fragment as p, jsx as m, jsxs as h } from "react/jsx-runtime";
import { delayGenerator as g } from "@palmyralabs/ts-utils";
import { useDisclosure as _ } from "@mantine/hooks";
//#region src/palmyra/mantine/form/MantineSmartLookup.tsx
function v(v) {
	let y = g(v.queryOptions.delay || 200), b = d(null), x = ae(v.attribute, v), { getError: le, getValue: ue, setValue: S, options: de, getFieldProps: fe, setSearchText: C, refreshOptions: w, getOptionValue: T, getOptionKey: pe, refreshError: me } = x, he = le(), E = v.queryOptions.idAttribute || v.lookupOptions?.idAttribute || "id", ge = v.queryOptions.labelAttribute || v.lookupOptions?.labelAttribute || "name", D = v.display || "inline", [O, k] = f(!1), [A, { open: j, close: M }] = _(!1), [N, P] = f(""), [F, I] = f(!1), [L, R] = f({}), [_e, z] = f(!1), B = ue(), V = B ? v.getOptionLabel ? v.getOptionLabel(B) : T(B) : "", H = oe(re), ve = (e) => v.transformResult ? v.transformResult(e) || [] : Array.isArray(e) ? e : e?.result || [], U = d(void 0);
	se(() => {
		if (B != null && B !== "" && typeof B != "object" && U.current !== B) {
			U.current = B;
			try {
				let e = H?.getLookupStore?.({}, v.queryOptions.endPoint, E);
				if (!e?.query) return;
				e.query({ filter: { [E]: B } }).then((e) => {
					let t = ve(e)?.[0];
					t && typeof t == "object" && S(t);
				}).catch(() => {});
			} catch (e) {
				console.error("Error resolving lookup value", e);
			}
		}
	}, [B]);
	let ye = () => {
		k(!0), A ? M() : (j(), y(w));
	};
	ce(v.ref, () => ({
		...ie(x),
		focus() {
			b.current?.focus();
		}
	}), [x]);
	let W = v.allowAdd !== !1 && !!v.renderAddForm, G = W && !!N && N !== V && (typeof v.allowAdd != "function" || v.allowAdd(N)), K = typeof v.addTitle == "function" ? v.addTitle(N) : v.addTitle || "Create new", be = (e) => {
		R({ [ge]: e }), I(!0), M();
	}, q = () => {
		I(!1), z(!1), R({});
	}, xe = (e) => {
		S(e);
		let t = v.getOptionLabel ? v.getOptionLabel(e) : T(e);
		P(""), v.onChange && v.onChange(t, e), v.onCreateSuccess && v.onCreateSuccess(e), v.onSaveSuccess && v.onSaveSuccess(e), q();
	}, J = (e) => {
		z(!1), v.onCreateError && v.onCreateError(e), v.onSaveFailure && v.onSaveFailure(e);
	}, Se = () => {
		let e = v.getCreatePayload ? v.getCreatePayload(L, N) : L, t = v.createEndPoint || v.queryOptions.endPoint, n = null;
		try {
			if (v.onSave) n = Promise.resolve(v.onSave(e, N));
			else if (t && H?.getFormStore) {
				let r = H.getFormStore({}, t, E);
				n = Promise.resolve(r.post(e));
			}
		} catch (e) {
			return J(e);
		}
		n && (z(!0), n.then((t) => {
			let n;
			if (v.getCreatedRecord) n = v.getCreatedRecord(t, e);
			else {
				let r = t && typeof t == "object" ? t.result || t.data || t : { [E]: t };
				n = {
					...e,
					...r
				};
			}
			xe(n);
		}).catch(J));
	}, Ce = {
		onValueChange: (e, t) => {
			S(e), P(""), v.onChange && v.onChange(t, e), M();
		},
		onChange: (e) => {
			P(e || ""), y(C, e), v.onChange && v.onChange(e);
		},
		onDropdownOpen: () => {
			O || j(), k(!1), y(w);
		},
		onDropdownClose: () => {
			O || M(), k(!1);
		},
		onBlur: (e) => {
			me(), v.onBlur && v.onBlur(e);
		}
	}, we = () => {
		S(null), P(""), C?.(""), v.onChange && v.onChange("", null);
	}, Te = v.readOnly, Ee = v.disabled, De = B && !Te && !Ee ? /* @__PURE__ */ m(ee, {
		onClick: we,
		style: { cursor: "pointer" }
	}) : /* @__PURE__ */ m(i, {
		onClick: ye,
		style: { cursor: "pointer" }
	}), Y = n(v), X = e(Y, he, De), Z = /* @__PURE__ */ m(r, {
		readOnly: v.readOnly,
		rightSection: X.rightSection,
		...fe(),
		value: V,
		getOptionKey: pe,
		getOptionValue: T,
		getOptionLabel: v.getOptionLabel,
		renderOption: v.renderOption,
		noOptionsLabel: v.noOptionsLabel,
		data: de,
		dropdownOpened: A,
		label: v.label,
		error: X.error,
		addText: G ? N : void 0,
		addLabel: G && v.addLabel ? v.addLabel(N) : void 0,
		onAddClick: be,
		...Ce
	}), Q = /* @__PURE__ */ h(o, {
		justify: "space-between",
		align: "center",
		wrap: "nowrap",
		mb: "xs",
		children: [/* @__PURE__ */ m(u, {
			size: "sm",
			fw: 600,
			children: K
		}), /* @__PURE__ */ m(te, {
			size: "sm",
			"aria-label": "Close",
			onClick: q
		})]
	}), $ = /* @__PURE__ */ h(p, { children: [v.renderAddForm && v.renderAddForm({
		searchText: N,
		data: L,
		setData: R
	}), /* @__PURE__ */ h(o, {
		justify: "flex-end",
		gap: "xs",
		mt: "sm",
		children: [/* @__PURE__ */ m(a, {
			variant: "default",
			size: "xs",
			onClick: q,
			children: v.cancelLabel || "Cancel"
		}), /* @__PURE__ */ m(a, {
			size: "xs",
			loading: _e,
			onClick: Se,
			children: v.createLabel || "Create"
		})]
	})] });
	return /* @__PURE__ */ h(ne, {
		label: t(v),
		customContainerClass: v.customContainerClass,
		colspan: v.colspan,
		customFieldClass: v.customFieldClass,
		customLabelClass: v.customLabelClass,
		children: [
			D === "popover" && W ? /* @__PURE__ */ h(l, {
				opened: F,
				onClose: q,
				position: "bottom-start",
				width: "target",
				withinPortal: !0,
				shadow: "md",
				trapFocus: !0,
				children: [/* @__PURE__ */ m(l.Target, { children: /* @__PURE__ */ m("div", { children: Z }) }), /* @__PURE__ */ h(l.Dropdown, { children: [Q, $] })]
			}) : Z,
			D === "inline" && W && F && /* @__PURE__ */ h(c, {
				withBorder: !0,
				radius: "sm",
				p: "sm",
				mt: 6,
				shadow: "xs",
				className: "py-smartlookup-addform",
				children: [Q, $]
			}),
			D === "modal" && W && /* @__PURE__ */ m(s, {
				opened: F,
				onClose: q,
				title: K,
				centered: !0,
				children: $
			})
		]
	});
}
//#endregion
export { v as MantineSmartLookup };
