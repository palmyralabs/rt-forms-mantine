import { t as e } from "../../../chunks/TusDropZone.js";
import { Group as t, Input as n, Stack as r } from "@mantine/core";
import { jsx as i, jsxs as a } from "react/jsx-runtime";
//#region src/palmyra/mantine/upload/TusUploadField.tsx
var o = (o) => {
	let { label: s, required: c, uploadRef: l, ...u } = o;
	return /* @__PURE__ */ a(r, {
		gap: 4,
		children: [s && /* @__PURE__ */ i(t, {
			gap: 4,
			children: /* @__PURE__ */ i(n.Label, {
				required: c,
				children: s
			})
		}), /* @__PURE__ */ i(e, {
			ref: l,
			variant: "compact",
			withoutSubmitBtn: !0,
			...u
		})]
	});
};
//#endregion
export { o as TusUploadField };
