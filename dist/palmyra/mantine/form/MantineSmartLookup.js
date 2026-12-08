import { getErrorAdornment as e, getFieldLabel as t, useErrorVariant as n } from "./util.js";
import { t as r } from "../../../chunks/io.js";
import { t as i } from "../../../chunks/rx.js";
import { SmartLookup as ee } from "./SmartLookup.js";
import { Button as a, CloseButton as te, Group as o, Modal as ne, Paper as re, Popover as s, Text as c } from "@mantine/core";
import { FieldDecorator as l, StoreFactoryContext as ie, getFieldHandler as ae, useServerLookupFieldManager as oe } from "@palmyralabs/rt-forms";
import { useContext as se, useEffect as u, useImperativeHandle as ce, useRef as d, useState as f } from "react";
import { Fragment as le, jsx as p, jsxs as m } from "react/jsx-runtime";
import { useDisclosure as h } from "@mantine/hooks";
import { delayGenerator as g } from "@palmyralabs/ts-utils";
//#region src/palmyra/mantine/form/MantineSmartLookup.tsx
var _ = /* @__PURE__ */ "renderAddForm.allowAdd.display.addLabel.addTitle.createEndPoint.getCreatePayload.onSave.getCreatedRecord.createLabel.cancelLabel.onSaveSuccess.onSaveFailure.onCreateSuccess.onCreateError.transformResult.labelInfo.getOptionLabel.getOptionValue.getOptionKey.renderOption.noOptionsLabel.queryOptions.lookupOptions.fetchDefault.defaultParams.initParams.colspan.customContainerClass.customFieldClass.customLabelClass.customLabel".split(".");
function v(v) {
	let y = g(v.queryOptions.delay || 200), b = d(null), x = oe(v.attribute, v), { getError: ue, getValue: de, setValue: S, options: fe, getFieldProps: pe, setSearchText: C, refreshOptions: w, getOptionValue: T, getOptionKey: me, refreshError: he } = x, ge = ue(), E = v.queryOptions.idAttribute || v.lookupOptions?.idAttribute || "id", D = v.queryOptions.labelAttribute || v.lookupOptions?.labelAttribute || "name", O = v.display || "inline", [k, A] = f(!1), [j, { open: M, close: N }] = h(!1), [P, F] = f(""), [I, L] = f(!1), [R, z] = f({}), [_e, B] = f(!1), V = de(), H = V ? v.getOptionLabel ? v.getOptionLabel(V) : T(V) : "";
	u(() => {
		F(H || "");
	}, [H]);
	let U = se(ie), ve = (e) => v.transformResult ? v.transformResult(e) || [] : Array.isArray(e) ? e : e?.result || [], W = d(void 0);
	u(() => {
		if (V != null && V !== "" && typeof V != "object" && W.current !== V) {
			W.current = V;
			try {
				let e = U?.getLookupStore?.({}, v.queryOptions.endPoint, E);
				if (!e?.query) return;
				e.query({ filter: { [E]: V } }).then((e) => {
					let t = ve(e)?.[0];
					t && typeof t == "object" && S(t);
				}).catch(() => {});
			} catch (e) {
				console.error("Error resolving lookup value", e);
			}
		}
	}, [V]);
	let ye = () => {
		A(!0), j ? N() : (M(), y(w));
	};
	ce(v.ref, () => ({
		...ae(x),
		focus() {
			b.current?.focus();
		}
	}), [x]);
	let G = v.allowAdd !== !1 && !!v.renderAddForm, K = G && !!P && P !== H && (typeof v.allowAdd != "function" || v.allowAdd(P)), q = typeof v.addTitle == "function" ? v.addTitle(P) : v.addTitle || "Create new", be = (e) => {
		z({ [D]: e }), L(!0), N();
	}, J = () => {
		L(!1), B(!1), z({});
	}, xe = (e) => {
		S(e);
		let t = v.getOptionLabel ? v.getOptionLabel(e) : T(e);
		F(t), v.onChange && v.onChange(t, e), v.onCreateSuccess && v.onCreateSuccess(e), v.onSaveSuccess && v.onSaveSuccess(e), J();
	}, Y = (e) => {
		B(!1), v.onCreateError && v.onCreateError(e), v.onSaveFailure && v.onSaveFailure(e);
	}, Se = () => {
		let e = v.getCreatePayload ? v.getCreatePayload(R, P) : R, t = v.createEndPoint || v.queryOptions.endPoint, n = null;
		try {
			if (v.onSave) n = Promise.resolve(v.onSave(e, P));
			else if (t && U?.getFormStore) {
				let r = U.getFormStore({}, t, E);
				n = Promise.resolve(r.post(e));
			}
		} catch (e) {
			return Y(e);
		}
		n && (B(!0), n.then((t) => {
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
		}).catch(Y));
	}, Ce = {
		onValueChange: (e, t) => {
			S(e), F(t), v.onChange && v.onChange(t, e), N();
		},
		onChange: (e) => {
			F(e || ""), y(C, e), v.onChange && v.onChange(e);
		},
		onDropdownOpen: () => {
			k || M(), A(!1), y(w);
		},
		onDropdownClose: () => {
			k || N(), A(!1);
		},
		onBlur: (e) => {
			he(), v.onBlur && v.onBlur(e);
		}
	}, we = () => {
		S(null), F(""), C?.(""), v.onChange && v.onChange("", null);
	}, Te = v.readOnly, Ee = v.disabled, De = v.clearable !== !1 && (V || P) && !Te && !Ee ? /* @__PURE__ */ p(i, {
		onMouseDown: (e) => {
			e.preventDefault(), we();
		},
		style: { cursor: "pointer" }
	}) : /* @__PURE__ */ p(r, {
		onClick: ye,
		style: { cursor: "pointer" }
	}), Oe = n(v), X = e(Oe, ge, De), Z = /* @__PURE__ */ p(ee, {
		readOnly: v.readOnly,
		rightSection: X.rightSection,
		...(() => {
			let e = { ...pe() };
			return _.forEach((t) => delete e[t]), e;
		})(),
		value: P,
		getOptionKey: me,
		getOptionValue: T,
		getOptionLabel: v.getOptionLabel,
		renderOption: v.renderOption,
		noOptionsLabel: v.noOptionsLabel,
		data: fe,
		dropdownOpened: j,
		label: v.label,
		error: X.error,
		addText: K ? P : void 0,
		addLabel: K && v.addLabel ? v.addLabel(P) : void 0,
		onAddClick: be,
		...Ce
	}), Q = /* @__PURE__ */ m(o, {
		justify: "space-between",
		align: "center",
		wrap: "nowrap",
		mb: "xs",
		children: [/* @__PURE__ */ p(c, {
			size: "sm",
			fw: 600,
			children: q
		}), /* @__PURE__ */ p(te, {
			size: "sm",
			"aria-label": "Close",
			onClick: J
		})]
	}), $ = /* @__PURE__ */ m(le, { children: [v.renderAddForm && v.renderAddForm({
		searchText: P,
		data: R,
		setData: z
	}), /* @__PURE__ */ m(o, {
		justify: "flex-end",
		gap: "xs",
		mt: "sm",
		children: [/* @__PURE__ */ p(a, {
			variant: "default",
			size: "xs",
			onClick: J,
			children: v.cancelLabel || "Cancel"
		}), /* @__PURE__ */ p(a, {
			size: "xs",
			loading: _e,
			onClick: Se,
			children: v.createLabel || "Create"
		})]
	})] });
	return /* @__PURE__ */ m(l, {
		label: t(v),
		customContainerClass: v.customContainerClass,
		colspan: v.colspan,
		customFieldClass: v.customFieldClass,
		customLabelClass: v.customLabelClass,
		children: [
			O === "popover" && G ? /* @__PURE__ */ m(s, {
				opened: I,
				onClose: J,
				position: "bottom-start",
				width: "target",
				withinPortal: !0,
				shadow: "md",
				trapFocus: !0,
				children: [/* @__PURE__ */ p(s.Target, { children: /* @__PURE__ */ p("div", { children: Z }) }), /* @__PURE__ */ m(s.Dropdown, { children: [Q, $] })]
			}) : Z,
			O === "inline" && G && I && /* @__PURE__ */ m(re, {
				withBorder: !0,
				radius: "sm",
				p: "sm",
				mt: 6,
				shadow: "xs",
				className: "py-smartlookup-addform",
				children: [Q, $]
			}),
			O === "modal" && G && /* @__PURE__ */ p(ne, {
				opened: I,
				onClose: J,
				title: q,
				centered: !0,
				children: $
			})
		]
	});
}
//#endregion
export { v as MantineSmartLookup };
