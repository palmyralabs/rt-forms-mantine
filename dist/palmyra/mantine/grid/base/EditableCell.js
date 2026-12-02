import { t as e } from "../../../../chunks/fi.js";
import { formatAmount as t } from "../../FormatCurrency.js";
import { Autocomplete as n, Checkbox as r, Group as i, Loader as a, MultiSelect as o, NumberInput as s, Radio as c, Select as l, Switch as u, TextInput as d, Textarea as f, Tooltip as p } from "@mantine/core";
import { StoreFactoryContext as m } from "@palmyralabs/rt-forms";
import { useContext as h, useEffect as g, useRef as _, useState as v } from "react";
import { jsx as y, jsxs as b } from "react/jsx-runtime";
import { DatePickerInput as x, TimeInput as S } from "@mantine/dates";
import C from "dayjs";
//#region src/palmyra/mantine/grid/base/EditableCell.tsx
var w = (e, t) => {
	if (e != null) return t.indexOf(".") < 0 ? e[t] : t.split(".").reduce((e, t) => e?.[t], e);
}, T = (e) => e ? Array.isArray(e) ? e.map((e) => ({
	value: String(e.value),
	label: String(e.label)
})) : Object.entries(e).map(([e, t]) => ({
	value: String(e),
	label: String(t)
})) : [], E = ({ cfg: e, value: t, valueLabel: n, onCommit: r, onCancel: i }) => {
	let a = h(m), o = e.idAttribute || "id", s = e.labelAttribute || "name", c = e.queryAttribute || s, [u, d] = v([]), f = (t) => {
		let n = a?.getLookupStore?.({}, e.endPoint, s);
		if (!n?.query) return;
		let r = {
			offset: 0,
			limit: e.fetchLimit || 15
		};
		t && (r.filter = { [c]: "*" + t + "*" }), n.query(r).then((e) => {
			let t = Array.isArray(e) ? e : e?.result || e?.data || [];
			d(t.map((e) => ({
				value: String(e[o]),
				label: String(e[s])
			})));
		}).catch(() => {});
	};
	g(() => {
		f("");
	}, []);
	let p = t != null && t !== "" ? String(t) : null, _ = p && !u.some((e) => e.value === p) ? [{
		value: p,
		label: String(n ?? t)
	}, ...u] : u;
	return /* @__PURE__ */ y(l, {
		size: "xs",
		variant: "unstyled",
		data: _,
		searchable: !0,
		value: p,
		onSearchChange: f,
		filter: ({ options: e }) => e,
		onChange: (e) => {
			r(e, _.find((t) => t.value === e)?.label);
		},
		onBlur: i,
		comboboxProps: { withinPortal: !0 },
		autoFocus: !0
	});
}, D = ({ ctx: m, attribute: h }) => {
	let { row: D, table: O } = m, k = O.options.meta || {}, A = k.getEditedValue ? k.getEditedValue(D, h) : w(D.original, h), j = !k.isCellEditable || k.isCellEditable(D.original, h), M = k.getEditor ? k.getEditor(h) : void 0, N = M?.type || (k.getEditorType ? k.getEditorType(h) : "text") || "text", P = !!k.rowEditEnabled, F = k.isRowEditing ? k.isRowEditing(D) : !1, [I, L] = v(!1), [R, z] = v(A), B = _(null), V = P ? F : I;
	g(() => {
		V || z(A);
	}, [A, V]), g(() => {
		!P && V && (N === "text" || N === "number") && B.current?.focus();
	}, [V]);
	let H = (e) => {
		L(!1), e !== A && k.updateData?.(D, h, e);
	}, U = () => {
		z(A), L(!1);
	}, W = () => {
		if (M?.renderDisplay) return M.renderDisplay(A, D.original);
		if (N === "select" || N === "radio") {
			let e = T(M?.options).find((e) => e.value === String(A));
			return e ? e.label : A;
		}
		if (N === "amount") return A == null || A === "" ? null : "₹" + t(A, 2);
		if (N === "date") return A ? C(A).format(M?.displayPattern || M?.valueFormat || "DD-MM-YYYY") : null;
		if (N === "lookup") return k.getLookupLabel?.(h, A) || (M?.displayAttribute && w(D.original, M.displayAttribute) ? w(D.original, M.displayAttribute) : A);
		if (N === "multiselect") {
			let e = Array.isArray(A) ? A : A != null && A !== "" ? [A] : [], t = T(M?.options);
			return e.map((e) => {
				let n = t.find((t) => t.value === String(e));
				return n ? n.label : e;
			}).join(", ");
		}
		return A;
	}, G = k.getCellStatus ? k.getCellStatus(D, h) : void 0, K = k.isCellDirty ? k.isCellDirty(D, h) : !1, q = k.getCellError ? k.getCellError(D, h) : void 0, J = "py-grid-editable-cell" + (G === "error" ? " py-grid-cell-error" : "") + (K && G !== "error" ? " py-grid-cell-dirty" : ""), Y = G === "error" && q ? /* @__PURE__ */ y(p, {
		label: q,
		color: "red",
		withArrow: !0,
		position: "top",
		w: 220,
		events: {
			hover: !0,
			focus: !0,
			touch: !0
		},
		children: /* @__PURE__ */ y("span", {
			className: "py-grid-cell-erricon",
			onClick: (e) => e.stopPropagation(),
			children: /* @__PURE__ */ y(e, { size: 14 })
		})
	}) : null;
	if (!j) {
		let e = W();
		return /* @__PURE__ */ y("span", {
			className: "py-grid-cell-locked",
			children: e != null && e !== "" ? e : ""
		});
	}
	if (N === "checkbox" || N === "switch") return /* @__PURE__ */ b("div", {
		className: J,
		onClick: (e) => e.stopPropagation(),
		children: [y(N === "switch" ? u : r, {
			size: "xs",
			checked: A === !0 || A === "true" || A === 1 || A === "1",
			onChange: (e) => k.updateData?.(D, h, e.currentTarget.checked),
			readOnly: !(!P || F)
		}), Y]
	});
	if (!V) {
		let e = W();
		return /* @__PURE__ */ b("div", {
			className: P ? "py-grid-rowedit-display" : J,
			onClick: P ? void 0 : (e) => {
				e.stopPropagation(), L(!0);
			},
			children: [
				/* @__PURE__ */ y("span", { children: e != null && e !== "" ? e : /* @__PURE__ */ y("span", {
					className: "py-grid-editable-placeholder",
					children: "—"
				}) }),
				G === "saving" && /* @__PURE__ */ y(a, { size: 12 }),
				Y
			]
		});
	}
	return ((e) => G === "error" && q ? /* @__PURE__ */ b("div", {
		className: "py-grid-editor-wrap py-grid-cell-error",
		children: [e, Y]
	}) : e)((() => {
		if (M?.render) return M.render({
			value: A,
			row: D.original,
			attribute: h,
			commit: (e, t) => {
				t != null && k.setLookupLabel && k.setLookupLabel(h, e, t), H(e);
			},
			cancel: U
		});
		if (N === "number" || N === "amount") {
			let e = () => H(R === "" || R == null ? null : Number(R));
			return /* @__PURE__ */ y(s, {
				size: "xs",
				variant: "unstyled",
				value: R ?? "",
				autoFocus: !0,
				...N === "amount" ? {
					prefix: "₹",
					thousandSeparator: ",",
					thousandsGroupStyle: "lakh",
					styles: { input: { textAlign: "right" } }
				} : {},
				onChange: (e) => z(e),
				onBlur: e,
				onKeyDown: (t) => {
					t.key === "Enter" ? e() : t.key === "Escape" && U();
				}
			});
		}
		if (N === "date") return /* @__PURE__ */ y(x, {
			size: "xs",
			variant: "unstyled",
			autoFocus: !0,
			valueFormat: M?.displayPattern || M?.valueFormat || "DD-MM-YYYY",
			value: A ? new Date(A) : null,
			onChange: (e) => {
				let t = e ? C(e).format(M?.serverPattern || "YYYY-MM-DD") : null;
				H(t);
			},
			popoverProps: { withinPortal: !0 }
		});
		if (N === "select") return /* @__PURE__ */ y(l, {
			size: "xs",
			variant: "unstyled",
			data: T(M?.options),
			searchable: !0,
			value: A == null ? null : String(A),
			onChange: (e) => H(e),
			onBlur: U,
			comboboxProps: { withinPortal: !0 },
			autoFocus: !0
		});
		if (N === "radio") return /* @__PURE__ */ y(c.Group, {
			value: A == null ? "" : String(A),
			onChange: (e) => H(e),
			children: /* @__PURE__ */ y(i, {
				gap: "xs",
				children: T(M?.options).map((e) => /* @__PURE__ */ y(c, {
					size: "xs",
					value: e.value,
					label: e.label
				}, e.value))
			})
		});
		if (N === "lookup") return /* @__PURE__ */ y(E, {
			cfg: M,
			value: A,
			valueLabel: W(),
			onCommit: (e, t) => {
				t != null && k.setLookupLabel?.(h, e, t), H(e);
			},
			onCancel: U
		});
		if (N === "multiselect") {
			let e = Array.isArray(R) ? R.map(String) : Array.isArray(A) ? A.map(String) : [];
			return /* @__PURE__ */ y(o, {
				size: "xs",
				variant: "unstyled",
				data: T(M?.options),
				searchable: !0,
				value: e,
				onChange: (e) => z(e),
				onBlur: () => H(R),
				comboboxProps: { withinPortal: !0 },
				autoFocus: !0
			});
		}
		if (N === "textarea") return /* @__PURE__ */ y(f, {
			size: "xs",
			variant: "unstyled",
			autosize: !0,
			minRows: 1,
			maxRows: 6,
			value: R ?? "",
			autoFocus: !0,
			onChange: (e) => z(e.currentTarget.value),
			onBlur: () => H(R),
			onKeyDown: (e) => {
				e.key === "Escape" && U();
			}
		});
		if (N === "time") return /* @__PURE__ */ y(S, {
			size: "xs",
			variant: "unstyled",
			value: R ?? "",
			autoFocus: !0,
			onChange: (e) => z(e.currentTarget.value),
			onBlur: () => H(R),
			onKeyDown: (e) => {
				e.key === "Enter" ? H(R) : e.key === "Escape" && U();
			}
		});
		if (N === "autocomplete") {
			let e = Array.isArray(M?.options) ? M.options.map((e) => typeof e == "string" ? e : String(e.label ?? e.value)) : T(M?.options).map((e) => e.label);
			return /* @__PURE__ */ y(n, {
				size: "xs",
				variant: "unstyled",
				data: e,
				value: R ?? "",
				autoFocus: !0,
				onChange: (e) => z(e),
				onBlur: () => H(R),
				onKeyDown: (e) => {
					e.key === "Enter" ? H(R) : e.key === "Escape" && U();
				},
				comboboxProps: { withinPortal: !0 }
			});
		}
		return /* @__PURE__ */ y(d, {
			ref: B,
			size: "xs",
			variant: "unstyled",
			value: R ?? "",
			onChange: (e) => z(e.currentTarget.value),
			onBlur: () => H(R),
			onKeyDown: (e) => {
				e.key === "Enter" ? H(R) : e.key === "Escape" && U();
			}
		});
	})());
};
//#endregion
export { D as EditableCell };
