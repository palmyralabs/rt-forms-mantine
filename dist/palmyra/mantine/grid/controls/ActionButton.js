import { Button as e } from "@mantine/core";
import { Fragment as t, jsx as n } from "react/jsx-runtime";
import { topic as r } from "@palmyralabs/ts-utils";
//#region src/palmyra/mantine/grid/controls/ActionButton.tsx
var i = (e, t) => {
	r.publish(e + "/" + t, {});
}, a = (r) => {
	let a = r.visible != 0;
	return /* @__PURE__ */ n(t, { children: a && /* @__PURE__ */ n(e, {
		...r,
		onClick: () => i(r.topic, r.name),
		children: /* @__PURE__ */ n("span", { children: r.label })
	}) });
}, o = (r) => {
	let a = r.props.visible != 0;
	return /* @__PURE__ */ n(t, { children: a && /* @__PURE__ */ n(e, {
		...r.props,
		onClick: () => i(r.props.topic, r.name),
		className: "py-action-button",
		children: /* @__PURE__ */ n("span", { children: r.props.label })
	}) });
}, s = (e) => /* @__PURE__ */ n(o, {
	props: e,
	name: "new"
}), c = (e) => /* @__PURE__ */ n(o, {
	props: e,
	name: "edit"
}), l = (e) => /* @__PURE__ */ n(o, {
	props: e,
	name: "delete"
});
//#endregion
export { a as ActionButton, l as DeleteButton, c as EditButton, s as NewButton };
