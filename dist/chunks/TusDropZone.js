import { t as e } from "./tusUploadService.js";
import { S as t, d as n, f as r, g as i, x as a } from "./fi.js";
import { n as o, t as s } from "./bi.js";
import { n as c } from "./io.js";
import { ActionIcon as l, Badge as u, Box as d, Button as f, Group as p, LoadingOverlay as m, Modal as h, OptionalPortal as ee, Progress as te, Stack as g, Text as _, ThemeIcon as v, Tooltip as ne, createSafeContext as y, createVarsResolver as b, factory as x, getDefaultZIndex as S, getRadius as C, isElement as w, rem as re, useProps as ie, useResolvedStylesApi as ae, useStyles as oe } from "@mantine/core";
import { cloneElement as se, forwardRef as T, useCallback as E, useEffect as D, useImperativeHandle as O, useMemo as k, useReducer as ce, useRef as A, useState as j } from "react";
import { Fragment as M, jsx as N, jsxs as P } from "react/jsx-runtime";
import { assignRef as F, upperFirst as I, useDisclosure as L } from "@mantine/hooks";
import '../assets/TusDropZone.css';//#region node_modules/@mantine/dropzone/esm/Dropzone.context.mjs
var [R, le] = y("Dropzone component was not found in tree");
//#endregion
//#region node_modules/@mantine/dropzone/esm/DropzoneStatus.mjs
function z(e) {
	let t = (t) => {
		let { children: n, ...r } = ie(`Dropzone${I(e)}`, {}, t), i = le(), a = w(n) ? n : /* @__PURE__ */ N("span", { children: n });
		return i[e] ? se(a, r) : null;
	};
	return t.displayName = `@mantine/dropzone/${I(e)}`, t;
}
var B = z("accept"), V = z("reject"), ue = z("idle"), H = {
	root: "m_d46a4834",
	inner: "m_b85f7144",
	fullScreen: "m_96f6e9ad",
	dropzone: "m_7946116d"
}, de = /* @__PURE__ */ new Map([
	["avif", "image/avif"],
	["bmp", "image/bmp"],
	["css", "text/css"],
	["csv", "text/csv"],
	["doc", "application/msword"],
	["docx", "application/vnd.openxmlformats-officedocument.wordprocessingml.document"],
	["gif", "image/gif"],
	["gz", "application/gzip"],
	["htm", "text/html"],
	["html", "text/html"],
	["ico", "image/x-icon"],
	["jpeg", "image/jpeg"],
	["jpg", "image/jpeg"],
	["js", "application/javascript"],
	["json", "application/json"],
	["md", "text/markdown"],
	["mjs", "application/javascript"],
	["mp3", "audio/mpeg"],
	["mp4", "video/mp4"],
	["ogg", "audio/ogg"],
	["pdf", "application/pdf"],
	["png", "image/png"],
	["ppt", "application/powerpoint"],
	["pptx", "application/vnd.openxmlformats-officedocument.presentationml.presentation"],
	["svg", "image/svg+xml"],
	["tif", "image/tiff"],
	["tiff", "image/tiff"],
	["txt", "text/plain"],
	["wasm", "application/wasm"],
	["wav", "audio/x-wav"],
	["weba", "audio/webm"],
	["webm", "video/webm"],
	["webp", "image/webp"],
	["xls", "application/vnd.ms-excel"],
	["xlsx", "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"],
	["xml", "application/xml"],
	["zip", "application/zip"]
]), fe = class extends Error {
	constructor(e) {
		super("DataTransferItem is not a file"), this.item = e, this.name = "UnexpectedObjectError";
	}
};
function U(e, t, n) {
	let r = e, { webkitRelativePath: i } = e, a = typeof t == "string" ? t : typeof i == "string" && i.length > 0 ? i : `./${e.name}`;
	return typeof r.path != "string" && G(r, "path", a), n !== void 0 && Object.defineProperty(r, "handle", {
		value: n,
		writable: !1,
		configurable: !1,
		enumerable: !0
	}), G(r, "relativePath", a), r;
}
function W(e, t = de) {
	let { name: n } = e;
	if (n && n.lastIndexOf(".") !== -1 && !e.type) {
		let r = n.split(".").pop().toLowerCase(), i = t.get(r);
		i && Object.defineProperty(e, "type", {
			value: i,
			writable: !1,
			configurable: !1,
			enumerable: !0
		});
	}
	return e;
}
function G(e, t, n) {
	Object.defineProperty(e, t, {
		value: n,
		writable: !1,
		configurable: !1,
		enumerable: !0
	});
}
var pe = [".DS_Store", "Thumbs.db"];
async function me(e, { mimeTypes: t = de } = {}) {
	return (await K(e)).map((e) => e instanceof File ? W(e, t) : e);
}
async function K(e) {
	return J(e) && q(e.dataTransfer) ? ve(e.dataTransfer, e.type) : he(e) ? ye(e.clipboardData) : ge(e) ? Y(e) : Array.isArray(e) && e.every((e) => "getFile" in e && typeof e.getFile == "function") ? _e(e) : [];
}
function q(e) {
	return J(e);
}
function he(e) {
	return J(e) && q(e.clipboardData);
}
function ge(e) {
	return J(e) && J(e.target);
}
function J(e) {
	return typeof e == "object" && !!e;
}
function Y(e) {
	return xe(e.target.files).map((e) => U(e));
}
async function _e(e) {
	return (await Promise.all(e.map((e) => e.getFile()))).map((e) => U(e));
}
async function ve(e, t) {
	let n = xe(e.items).filter((e) => e.kind === "file");
	return t === "drop" ? be(Ce(await Promise.all(n.map(Se)))) : n;
}
function ye(e) {
	let t = xe(e.items).filter((e) => e.kind === "file").map((e) => e.getAsFile()).filter((e) => e !== null);
	return be((t.length > 0 ? t : xe(e.files)).map((e) => U(e)));
}
function be(e) {
	return e.filter((e) => pe.indexOf(e.name) === -1);
}
function xe(e) {
	return e === null ? [] : Array.from(e);
}
async function Se(e) {
	if (typeof e.webkitGetAsEntry != "function") return we(e);
	let t = e.webkitGetAsEntry();
	if (t?.isDirectory) {
		let n = await Te(e);
		return n?.kind === "directory" ? Ee(n, `/${n.name}`) : Oe(t);
	}
	return we(e, t);
}
function Ce(e) {
	let t = [];
	for (let n of e) Array.isArray(n) ? t.push(...Ce(n)) : t.push(n);
	return t;
}
async function we(e, t) {
	let n = e.getAsFile(), r = await Te(e);
	if (r != null) {
		let e = n ?? await r.getFile();
		return e.handle = r, U(e);
	}
	if (!n) throw new fe(e);
	return U(n, t?.fullPath ?? void 0);
}
async function Te(e) {
	if (globalThis.isSecureContext && typeof e.getAsFileSystemHandle == "function") return e.getAsFileSystemHandle();
}
async function Ee(e, t) {
	let n = [];
	for await (let r of e.values()) {
		let e = `${t}/${r.name}`;
		if (r.kind === "directory") n.push(...await Ee(r, e));
		else {
			let t = await r.getFile();
			n.push(U(t, e, r));
		}
	}
	return n;
}
async function De(e) {
	return e.isDirectory ? Oe(e) : ke(e);
}
function Oe(e) {
	let t = e.createReader();
	return new Promise((e, n) => {
		let r = [];
		function i() {
			t.readEntries(async (t) => {
				if (t.length) {
					let e = Promise.all(t.map(De));
					r.push(e), i();
				} else try {
					e(await Promise.all(r));
				} catch (e) {
					n(e);
				}
			}, (e) => {
				n(e);
			});
		}
		i();
	});
}
async function ke(e) {
	return new Promise((t, n) => {
		e.file((n) => {
			t(U(n, e.fullPath));
		}, (e) => {
			n(e);
		});
	});
}
//#endregion
//#region node_modules/attr-accept/dist/index.js
function Ae(e, t) {
	if (e && t) {
		let n = Array.isArray(t) ? t : t.split(",");
		if (n.length === 0) return !0;
		let r = e.name || "", i = (e.type || "").toLowerCase(), a = i.replace(/\/.*$/, "");
		return n.some((e) => {
			let t = e.trim().toLowerCase();
			return t.charAt(0) === "." ? r.toLowerCase().endsWith(t) : t.endsWith("/*") ? a === t.replace(/\/.*$/, "") : i === t;
		});
	}
	return !0;
}
//#endregion
//#region node_modules/react-dropzone/dist/index.js
var je = typeof Ae == "function" ? Ae : Ae.default, Me = "file-invalid-type", Ne = "file-too-large", Pe = "file-too-small", Fe = "too-many-files";
function Ie(e = "") {
	let t = e.split(",");
	return {
		code: Me,
		message: `File type must be ${t.length > 1 ? `one of ${t.join(", ")}` : t[0]}`
	};
}
var Le = [
	"KB",
	"MB",
	"GB",
	"TB",
	"PB"
];
function Re(e) {
	if (e < 1024) return `${e} ${e === 1 ? "byte" : "bytes"}`;
	let t = e / 1024, n = 0;
	for (; t >= 1024 && n < Le.length - 1;) t /= 1024, n++;
	return `${Number(t.toFixed(2))} ${Le[n]}`;
}
function ze(e) {
	return {
		code: Ne,
		message: `File is larger than ${Re(e)}`
	};
}
function Be(e) {
	return {
		code: Pe,
		message: `File is smaller than ${Re(e)}`
	};
}
var Ve = {
	code: Fe,
	message: "Too many files"
};
function He(e) {
	return e.type === "" && typeof e.getAsFile == "function";
}
function Ue(e, t) {
	let n = e.type === "application/x-moz-file" || je(e, t ?? "") || He(e);
	return [n, n ? null : Ie(t)];
}
function We(e, t, n) {
	if (X(e.size)) {
		if (X(t) && X(n)) {
			if (e.size > n) return [!1, ze(n)];
			if (e.size < t) return [!1, Be(t)];
		} else if (X(t) && e.size < t) return [!1, Be(t)];
		else if (X(n) && e.size > n) return [!1, ze(n)];
	}
	return [!0, null];
}
function X(e) {
	return e != null;
}
function Ge(e) {
	return e != null && typeof e.then == "function";
}
function Ke({ files: e, accept: t, minSize: n, maxSize: r, multiple: i, maxFiles: a = 0, validator: o, getErrorMessage: s }) {
	let c = [], l = [], u = (e, t) => s && typeof File < "u" && t instanceof File ? {
		...e,
		message: s(e, t)
	} : e;
	e.forEach((e) => {
		let [i, a] = Ue(e, t), [o, s] = We(e, n, r);
		i && o ? c.push(e) : l.push({
			file: e,
			errors: [a, s].filter((e) => e != null).map((t) => u(t, e))
		});
	});
	let d = i ? a >= 1 ? a : Infinity : 1;
	return c.length > d && c.slice(d).forEach((e) => {
		l.push({
			file: e,
			errors: [u(Ve, e)]
		});
	}), l.length > 0 ? {
		verdict: "reject",
		rejections: l
	} : {
		verdict: o ? "unknown" : "accept",
		rejections: l
	};
}
function qe(e) {
	return typeof e.isPropagationStopped == "function" ? e.isPropagationStopped() : e.cancelBubble !== void 0 && e.cancelBubble;
}
function Je(e) {
	let t = e.dataTransfer ?? e.clipboardData;
	return t ? Array.prototype.some.call(t.types, (e) => e === "Files" || e === "application/x-moz-file") || Array.prototype.some.call(t.items ?? [], Ye) : !!e.target && !!e.target.files;
}
function Ye(e) {
	return typeof e == "object" && !!e && e.kind === "file";
}
function Xe(e) {
	e.preventDefault();
}
function Ze(e) {
	return e.indexOf("MSIE") !== -1 || e.indexOf("Trident/") !== -1;
}
function Qe(e) {
	return e.indexOf("Edge/") !== -1;
}
function $e(e = window.navigator.userAgent) {
	return Ze(e) || Qe(e);
}
function Z(...e) {
	return (t, ...n) => e.some((e) => (!qe(t) && e && e(t, ...n), qe(t)));
}
function et() {
	return "showOpenFilePicker" in window;
}
function tt(e) {
	return Array.isArray(e) ? e : typeof e == "string" ? [e] : [];
}
function nt(e) {
	if (X(e)) return Array.isArray(e) ? e.filter((e) => X(e) && X(e.accept)) : [{ accept: e }];
}
function rt(e) {
	let t = [], n = Object.keys(e);
	for (let n of Object.values(e)) for (let e of tt(n)) t.includes(e) || t.push(e);
	return t.length > 0 ? t.join(", ") : n.length > 0 ? n.join(", ") : "Files";
}
function it(e) {
	let t = nt(e);
	if (!X(t)) return;
	let n = {};
	for (let e of t) for (let [t, r] of Object.entries(e.accept)) {
		let e = n[t] ?? (n[t] = []);
		for (let t of tt(r)) e.includes(t) || e.push(t);
	}
	return n;
}
function at(e) {
	let t = nt(e);
	if (!X(t)) return;
	let n = t.map((e) => {
		let t = Object.entries(e.accept).filter(([e, t]) => {
			let n = !0;
			return ut(e) || (console.warn(`Skipped "${e}" because it is not a valid MIME type. Check https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types/Common_types for a list of valid MIME types.`), n = !1), (!(Array.isArray(t) || typeof t == "string") || !tt(t).every(ft)) && (console.warn(`Skipped "${e}" because an invalid file extension was provided.`), n = !1), n;
		}).reduce((e, [t, n]) => (e[t] = tt(n), e), {});
		return {
			description: X(e.description) && e.description !== "" ? e.description : rt(t),
			accept: t
		};
	}).filter((e) => Object.keys(e.accept).length > 0);
	return n.length > 0 ? n : void 0;
}
function ot(e, { omitWildcardMimeTypesWithExtensions: t = !1 } = {}) {
	if (X(e)) return Object.entries(e).reduce((e, [n, r]) => {
		let i = tt(r);
		return t && dt(n) && i.some(ft) ? e.push(...i) : e.push(n, ...i), e;
	}, []).filter((e) => ut(e) || ft(e)).join(",");
}
function st(e) {
	return e instanceof DOMException && (e.name === "AbortError" || e.code === e.ABORT_ERR);
}
function ct(e) {
	return e instanceof DOMException && (e.name === "SecurityError" || e.code === e.SECURITY_ERR);
}
function lt(e) {
	return e instanceof DOMException && e.name === "NotAllowedError";
}
function ut(e) {
	return e === "audio/*" || e === "video/*" || e === "image/*" || e === "text/*" || e === "application/*" || /\w+\/[-+.\w]+/g.test(e);
}
function dt(e) {
	return e.endsWith("/*");
}
function ft(e) {
	return /^.*\.[\w]+$/.test(e);
}
var pt = T(({ children: e, ...t }, n) => {
	let { open: r, ...i } = ht(t);
	return O(n, () => ({ open: r }), [r]), /* @__PURE__ */ N(M, { children: e?.({
		...i,
		open: r
	}) });
});
pt.displayName = "Dropzone";
var mt = {
	isFocused: !1,
	isFileDialogActive: !1,
	isDragActive: !1,
	isDragAccept: !1,
	isDragReject: !1,
	isDragUnknown: !1,
	isDragGlobal: !1,
	isProcessing: !1,
	acceptedFiles: [],
	fileRejections: [],
	dragFileRejections: []
};
function ht(e = {}) {
	let { accept: t, disabled: n = !1, getFilesFromEvent: r = me, maxSize: i = Infinity, minSize: a = 0, multiple: o = !0, maxFiles: s = 0, onDragEnter: c, onDragLeave: l, onDragOver: u, onDrop: d, onDropAccepted: f, onDropRejected: p, onFileDialogCancel: m, onFileDialogOpen: h, useFsAccessApi: ee = !1, autoFocus: te = !1, preventDropOnDocument: g = !0, noClick: _ = !1, noKeyboard: v = !1, noDrag: ne = !1, noDragEventsBubbling: y = !1, noPaste: b = !1, onError: x, validator: S, getErrorMessage: C } = e, w = k(() => it(t), [t]), re = k(() => ot(w), [w]), ie = k(() => ot(w, { omitWildcardMimeTypesWithExtensions: !0 }), [w]), ae = k(() => at(t), [t]), oe = k(() => typeof h == "function" ? h : _t, [h]), se = k(() => typeof m == "function" ? m : _t, [m]), T = A(null), O = A(null), [j, M] = ce(gt, mt), { isFocused: N, isFileDialogActive: P } = j, F = A(P);
	F.current = P;
	let I = A(null), L = E(() => {
		I.current?.abort();
		let e = new AbortController();
		return I.current = e, M({
			type: "setProcessing",
			isProcessing: !0
		}), e.signal;
	}, []), R = E((e) => {
		e.aborted || M({
			type: "setProcessing",
			isProcessing: !1
		});
	}, []), le = A(typeof window < "u" && window.isSecureContext && ee && et()), z = () => {
		!le.current && P && setTimeout(() => {
			if (O.current) {
				let { files: e } = O.current;
				e?.length || (M({ type: "closeDialog" }), se());
			}
		}, 300);
	};
	D(() => (window.addEventListener("focus", z, !1), () => {
		window.removeEventListener("focus", z, !1);
	}), [
		O,
		P,
		se,
		le
	]);
	let B = A([]), V = A([]), ue = (e) => {
		T.current && e.target && T.current.contains(e.target) && e.defaultPrevented || (e.preventDefault(), B.current = []);
	};
	D(() => (g && (document.addEventListener("dragover", Xe, !1), document.addEventListener("drop", ue, !1)), () => {
		g && (document.removeEventListener("dragover", Xe), document.removeEventListener("drop", ue));
	}), [T, g]), D(() => {
		let e = (e) => {
			e.target && (V.current = [...V.current, e.target]), Je(e) && M({
				isDragGlobal: !0,
				type: "setDragGlobal"
			});
		}, t = (e) => {
			V.current = V.current.filter((t) => t !== e.target && t !== null), !(V.current.length > 0) && M({
				isDragGlobal: !1,
				type: "setDragGlobal"
			});
		}, n = () => {
			V.current = [], M({
				isDragGlobal: !1,
				type: "setDragGlobal"
			});
		}, r = () => {
			V.current = [], M({
				isDragGlobal: !1,
				type: "setDragGlobal"
			});
		};
		return document.addEventListener("dragenter", e, !1), document.addEventListener("dragleave", t, !1), document.addEventListener("dragend", n, !1), document.addEventListener("drop", r, !1), () => {
			document.removeEventListener("dragenter", e), document.removeEventListener("dragleave", t), document.removeEventListener("dragend", n), document.removeEventListener("drop", r);
		};
	}, [T]), D(() => (!n && te && T.current && T.current.focus(), () => {}), [
		T,
		te,
		n
	]);
	let H = E((e) => {
		x ? x(e) : console.error(e);
	}, [x]), de = E((e) => {
		e.preventDefault(), e.persist?.(), be(e), !F.current && (B.current = [...B.current, e.target], Je(e) && Promise.resolve(r(e)).then((t) => {
			if (qe(e) && !y) return;
			let n = t.length > 0 ? Ke({
				files: t,
				accept: re,
				minSize: a,
				maxSize: i,
				multiple: o,
				maxFiles: s,
				validator: S,
				getErrorMessage: C
			}) : null;
			M({
				isDragAccept: n?.verdict === "accept",
				isDragReject: n?.verdict === "reject",
				isDragUnknown: n?.verdict === "unknown",
				isDragActive: !0,
				dragFileRejections: n?.rejections ?? [],
				type: "setDraggedFiles"
			}), c && c(e);
		}).catch((e) => H(e)));
	}, [
		r,
		c,
		H,
		y,
		re,
		a,
		i,
		o,
		s,
		S,
		C
	]), fe = E((e) => {
		if (e.preventDefault(), e.persist?.(), be(e), F.current) return !1;
		let t = Je(e);
		if (t && e.dataTransfer) try {
			e.dataTransfer.dropEffect = "copy";
		} catch {}
		return t && u && u(e), !1;
	}, [u, y]), U = E((e) => {
		e.preventDefault(), e.persist?.(), be(e);
		let t = B.current.filter((e) => T.current?.contains(e)), n = t.indexOf(e.target);
		n !== -1 && t.splice(n, 1), B.current = t, !(t.length > 0) && (M({
			type: "setDraggedFiles",
			isDragActive: !1,
			isDragAccept: !1,
			isDragReject: !1,
			isDragUnknown: !1,
			dragFileRejections: []
		}), Je(e) && l && l(e));
	}, [
		T,
		l,
		y
	]), W = E(async (e, t, n) => {
		let r = (e, t) => C ? {
			...e,
			message: C(e, t)
		} : e, c = (e) => {
			let n = [], i = [];
			e.forEach(({ file: e, accepted: t, acceptError: a, sizeMatch: o, sizeError: s, customErrors: c }) => {
				let l = !c || Array.isArray(c) && c.length === 0;
				if (t && o && l) n.push(e);
				else {
					let t = [a, s];
					c && (t = t.concat(c)), i.push({
						file: e,
						errors: t.filter((e) => e != null).map((t) => r(t, e))
					});
				}
			});
			let a = o ? s >= 1 ? s : Infinity : 1;
			n.length > a && n.splice(a).forEach((e) => {
				i.push({
					file: e,
					errors: [r(Ve, e)]
				});
			}), M({
				acceptedFiles: n,
				fileRejections: i,
				type: "setFiles"
			}), d && d(n, i, t), i.length > 0 && p && p(i, t), n.length > 0 && f && f(n, t);
		}, l = e.map((e) => {
			let [t, n] = Ue(e, ie), [r, o] = We(e, a, i);
			return {
				file: e,
				accepted: t,
				acceptError: n,
				sizeMatch: r,
				sizeError: o,
				customErrors: S ? S(e) : null
			};
		});
		if (!l.some(({ customErrors: e }) => Ge(e))) {
			c(l);
			return;
		}
		let u;
		try {
			u = await Promise.all(l.map(async ({ customErrors: e, ...t }) => ({
				...t,
				customErrors: await e
			})));
		} catch (e) {
			n.aborted || (R(n), H(e));
			return;
		}
		n.aborted || c(u);
	}, [
		M,
		o,
		ie,
		a,
		i,
		s,
		d,
		f,
		p,
		S,
		C,
		H,
		R
	]), G = E((e) => {
		if (e.preventDefault(), e.persist?.(), be(e), B.current = [], !(F.current && e.dataTransfer) && (M({ type: "reset" }), Je(e))) {
			let t = L();
			Promise.resolve(r(e)).then((n) => {
				if (!t.aborted) {
					if (qe(e) && !y) {
						R(t);
						return;
					}
					return W(n, e, t);
				}
			}).catch((e) => {
				t.aborted || (R(t), H(e));
			});
		}
	}, [
		r,
		W,
		H,
		y,
		L,
		R
	]), pe = E((e) => {
		if (!Je(e)) return;
		e.preventDefault(), e.persist?.(), be(e);
		let t = L();
		Promise.resolve(r(e)).then((n) => {
			if (!t.aborted) {
				if (qe(e) && !y) {
					R(t);
					return;
				}
				return W(n, e, t);
			}
		}).catch((e) => {
			t.aborted || (R(t), H(e));
		});
	}, [
		r,
		W,
		H,
		y,
		L,
		R
	]), K = E(() => {
		if (le.current) {
			M({ type: "openDialog" }), oe();
			let e = {
				multiple: o,
				types: ae
			}, t;
			window.showOpenFilePicker(e).then((e) => (t = L(), r(e))).then((e) => {
				if (M({ type: "closeDialog" }), !t.aborted) return W(e, null, t);
			}).catch((e) => {
				t && R(t), st(e) ? (se(e), M({ type: "closeDialog" })) : ct(e) || lt(e) ? (le.current = !1, O.current ? (O.current.value = "", O.current.click()) : H(/* @__PURE__ */ Error("Cannot open the file picker because the https://developer.mozilla.org/en-US/docs/Web/API/File_System_Access_API is not supported and no <input> was provided."))) : H(e);
			});
			return;
		}
		O.current && (M({ type: "openDialog" }), oe(), O.current.value = "", O.current.click());
	}, [
		M,
		oe,
		se,
		ee,
		W,
		H,
		ae,
		o,
		L,
		R
	]), q = E((e) => {
		T.current?.isEqualNode(e.target) && (e.key === " " || e.key === "Enter" || e.keyCode === 32 || e.keyCode === 13) && (e.preventDefault(), K());
	}, [T, K]), he = E(() => {
		M({ type: "focus" });
	}, []), ge = E(() => {
		M({ type: "blur" });
	}, []), J = E(() => {
		_ || ($e() ? setTimeout(K, 0) : K());
	}, [_, K]), Y = (e) => n ? null : e, _e = (e) => v ? null : Y(e), ve = (e) => ne ? null : Y(e), ye = (e) => b ? null : Y(e), be = (e) => {
		y && e.stopPropagation();
	}, xe = k(() => ({ refKey: e = "ref", role: t, onKeyDown: r, onFocus: i, onBlur: a, onClick: o, onDragEnter: s, onDragOver: c, onDragLeave: l, onDrop: u, onPaste: d, ...f } = {}) => ({
		onKeyDown: _e(Z(r, q)),
		onFocus: _e(Z(i, he)),
		onBlur: _e(Z(a, ge)),
		onClick: Y(Z(o, J)),
		onDragEnter: ve(Z(s, de)),
		onDragOver: ve(Z(c, fe)),
		onDragLeave: ve(Z(l, U)),
		onDrop: ve(Z(u, G)),
		onPaste: ye(Z(d, pe)),
		role: typeof t == "string" && t !== "" ? t : "presentation",
		[e]: T,
		...!n && !v ? { tabIndex: 0 } : {},
		...n ? { "aria-disabled": !0 } : {},
		...f
	}), [
		T,
		q,
		he,
		ge,
		J,
		de,
		fe,
		U,
		G,
		pe,
		v,
		ne,
		b,
		n
	]), Se = E((e) => {
		e.stopPropagation();
	}, []), Ce = k(() => ({ refKey: e = "ref", onChange: t, onClick: n, ...r } = {}) => ({
		accept: ie,
		multiple: o,
		type: "file",
		"aria-label": "file upload",
		style: {
			border: 0,
			display: "block",
			height: 0,
			margin: 0,
			opacity: 0,
			overflow: "hidden",
			padding: 0,
			width: 0
		},
		onChange: Y(Z(t, G)),
		onClick: Y(Z(n, Se)),
		tabIndex: -1,
		[e]: O,
		...r
	}), [
		O,
		t,
		o,
		G,
		n
	]);
	return {
		...j,
		isFocused: N && !n,
		getRootProps: xe,
		getInputProps: Ce,
		rootRef: T,
		inputRef: O,
		open: Y(K)
	};
}
function gt(e, t) {
	switch (t.type) {
		case "focus": return {
			...e,
			isFocused: !0
		};
		case "blur": return {
			...e,
			isFocused: !1
		};
		case "openDialog": return {
			...mt,
			isFileDialogActive: !0
		};
		case "closeDialog": return {
			...e,
			isFileDialogActive: !1
		};
		case "setDraggedFiles": return {
			...e,
			isDragActive: t.isDragActive,
			isDragAccept: t.isDragAccept,
			isDragReject: t.isDragReject,
			isDragUnknown: t.isDragUnknown,
			dragFileRejections: t.dragFileRejections
		};
		case "setProcessing": return {
			...e,
			isProcessing: t.isProcessing
		};
		case "setFiles": return {
			...e,
			acceptedFiles: t.acceptedFiles,
			fileRejections: t.fileRejections,
			dragFileRejections: [],
			isProcessing: !1,
			isDragReject: !1,
			isDragUnknown: !1
		};
		case "setDragGlobal": return {
			...e,
			isDragGlobal: t.isDragGlobal
		};
		case "reset": return { ...mt };
		default: return e;
	}
}
function _t() {}
//#endregion
//#region node_modules/@mantine/dropzone/esm/Dropzone.mjs
function vt(e) {
	let t = e, { webkitRelativePath: n } = e, r = typeof n == "string" && n.length > 0 ? n : `./${e.name}`;
	return typeof t.path != "string" && Object.defineProperty(e, "path", {
		value: r,
		writable: !1,
		configurable: !0
	}), typeof t.relativePath != "string" && Object.defineProperty(e, "relativePath", {
		value: r,
		writable: !1,
		configurable: !0
	}), e;
}
function yt(e) {
	return async (t) => (await e(t)).map((e) => e instanceof File ? vt(e) : e);
}
var bt = {
	multiple: !0,
	maxSize: Infinity,
	activateOnClick: !0,
	activateOnDrag: !0,
	dragEventsBubbling: !0,
	activateOnKeyboard: !0,
	useFsAccessApi: !1,
	variant: "light",
	rejectColor: "red"
}, xt = b((e, { radius: t, variant: n, acceptColor: r, rejectColor: i }) => {
	let a = e.variantColorResolver({
		color: r || e.primaryColor,
		theme: e,
		variant: n
	}), o = e.variantColorResolver({
		color: i || "red",
		theme: e,
		variant: n
	});
	return { root: {
		"--dropzone-radius": C(t),
		"--dropzone-accept-color": a.color,
		"--dropzone-accept-bg": a.background,
		"--dropzone-reject-color": o.color,
		"--dropzone-reject-bg": o.background
	} };
}), Q = x((e) => {
	let t = ie("Dropzone", bt, e), { classNames: n, className: r, style: i, styles: a, unstyled: o, vars: s, radius: c, disabled: l, loading: u, multiple: f, maxSize: p, accept: h, children: ee, onDropAny: te, onDrop: g, onReject: _, openRef: v, name: ne, maxFiles: y, autoFocus: b, activateOnClick: x, activateOnDrag: S, dragEventsBubbling: C, activateOnKeyboard: w, onDragEnter: re, onDragLeave: ae, onDragOver: se, onFileDialogCancel: T, onFileDialogOpen: E, preventDropOnDocument: D, useFsAccessApi: O, getFilesFromEvent: k, validator: ce, rejectColor: A, acceptColor: j, enablePointerEvents: M, loaderProps: I, inputProps: L, mod: le, attributes: z, ...B } = t, V = oe({
		name: "Dropzone",
		classes: H,
		props: t,
		className: r,
		style: i,
		classNames: n,
		styles: a,
		unstyled: o,
		attributes: z,
		vars: s,
		varsResolver: xt
	}), { getRootProps: ue, getInputProps: de, isDragAccept: fe, isDragReject: U, isDragActive: W, open: G } = ht({
		onDrop: te,
		onDropAccepted: g,
		onDropRejected: _,
		disabled: l || u,
		accept: Array.isArray(h) ? h.reduce((e, t) => ({
			...e,
			[t]: []
		}), {}) : h,
		multiple: f,
		maxSize: p,
		maxFiles: y,
		autoFocus: b,
		noClick: !x,
		noDrag: !S,
		noDragEventsBubbling: !C,
		noKeyboard: !w,
		onDragEnter: re,
		onDragLeave: ae,
		onDragOver: se,
		onFileDialogCancel: T,
		onFileDialogOpen: E,
		preventDropOnDocument: D,
		useFsAccessApi: O,
		validator: ce,
		...k ? { getFilesFromEvent: yt(k) } : null
	});
	F(v, G);
	let pe = W && fe, me = W && U, K = !pe && !me;
	return /* @__PURE__ */ N(R, {
		value: {
			accept: pe,
			reject: me,
			idle: K
		},
		children: /* @__PURE__ */ P(d, {
			...ue(),
			...V("root", { focusable: !0 }),
			...B,
			mod: [{
				accept: pe,
				reject: me,
				idle: K,
				disabled: l,
				loading: u,
				"activate-on-click": x
			}, le],
			children: [
				/* @__PURE__ */ N(m, {
					visible: u,
					overlayProps: { radius: c },
					unstyled: o,
					loaderProps: I
				}),
				/* @__PURE__ */ N("input", {
					...de(L),
					name: ne
				}),
				/* @__PURE__ */ N("div", {
					...V("inner"),
					"data-enable-pointer-events": M || void 0,
					children: ee
				})
			]
		})
	});
});
Q.classes = H, Q.varsResolver = xt, Q.displayName = "@mantine/dropzone/Dropzone", Q.Accept = B, Q.Idle = ue, Q.Reject = V;
//#endregion
//#region node_modules/@mantine/dropzone/esm/DropzoneFullScreen.mjs
var St = {
	maxSize: Infinity,
	activateOnDrag: !0,
	dragEventsBubbling: !0,
	activateOnKeyboard: !0,
	active: !0,
	zIndex: S("max"),
	withinPortal: !0
}, Ct = x((e) => {
	let t = ie("DropzoneFullScreen", St, e), { classNames: n, className: r, style: i, styles: a, unstyled: o, vars: s, active: c, onDrop: l, onReject: u, zIndex: f, withinPortal: p, portalProps: m, attributes: h, mod: te, ...g } = t, _ = oe({
		name: "DropzoneFullScreen",
		classes: H,
		props: t,
		className: r,
		style: i,
		classNames: n,
		styles: a,
		unstyled: o,
		attributes: h,
		rootSelector: "fullScreen"
	}), { resolvedClassNames: v, resolvedStyles: ne } = ae({
		classNames: n,
		styles: a,
		props: t
	}), [y, b] = j(0), [x, { open: S, close: C }] = L(!1), w = (e) => {
		e.dataTransfer?.types.includes("Files") && (b((e) => e + 1), S());
	}, re = () => {
		b((e) => e - 1);
	};
	return D(() => {
		y === 0 && C();
	}, [y]), D(() => {
		if (c) return document.addEventListener("dragenter", w, !1), document.addEventListener("dragleave", re, !1), () => {
			document.removeEventListener("dragenter", w, !1), document.removeEventListener("dragleave", re, !1);
		};
	}, [c]), /* @__PURE__ */ N(ee, {
		...m,
		withinPortal: p,
		children: /* @__PURE__ */ N(d, {
			..._("fullScreen", { style: {
				opacity: +!!x,
				pointerEvents: x ? "all" : "none",
				zIndex: f
			} }),
			children: /* @__PURE__ */ N(Q, {
				activateOnClick: !1,
				...g,
				classNames: v,
				styles: ne,
				unstyled: o,
				className: H.dropzone,
				onDrop: (e) => {
					l?.(e), C(), b(0);
				},
				onReject: (e) => {
					u?.(e), C(), b(0);
				}
			})
		})
	});
});
Ct.classes = H, Ct.displayName = "@mantine/dropzone/DropzoneFullScreen";
//#endregion
//#region node_modules/@mantine/dropzone/esm/mime-types.mjs
var $ = {
	png: "image/png",
	gif: "image/gif",
	jpeg: "image/jpeg",
	svg: "image/svg+xml",
	webp: "image/webp",
	avif: "image/avif",
	heic: "image/heic",
	heif: "image/heif",
	mp4: "video/mp4",
	zip: "application/zip",
	rar: "application/x-rar",
	"7z": "application/x-7z-compressed",
	csv: "text/csv",
	pdf: "application/pdf",
	doc: "application/msword",
	docx: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
	xls: "application/vnd.ms-excel",
	xlsx: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
	ppt: "application/vnd.ms-powerpoint",
	pptx: "application/vnd.openxmlformats-officedocument.presentationml.presentation",
	exe: "application/vnd.microsoft.portable-executable"
};
//#endregion
//#region node_modules/@mantine/dropzone/esm/index.mjs
$.png, $.gif, $.jpeg, $.svg, $.webp, $.avif, $.heic, $.heif, $.pdf, $.doc, $.docx, $.xls, $.xlsx, $.ppt, $.pptx, $.exe, Q.FullScreen = Ct;
var wt = Q, Tt = [
	$.pdf,
	$.docx,
	$.png,
	$.jpeg
], Et = [$.pdf], Dt = (e) => {
	if (!e) return "0 B";
	let t = [
		"B",
		"KB",
		"MB",
		"GB"
	], n = Math.floor(Math.log(e) / Math.log(1024));
	return `${(e / 1024 ** n).toFixed(n === 0 ? 0 : 1)} ${t[n]}`;
}, Ot = (e, t = 20) => {
	let i = e.split(".").pop()?.toLowerCase() ?? "";
	return i === "pdf" ? /* @__PURE__ */ N(n, {
		size: t,
		color: "var(--mantine-color-red-6)"
	}) : i === "docx" || i === "doc" ? /* @__PURE__ */ N(r, {
		size: t,
		color: "var(--mantine-color-blue-6)"
	}) : [
		"jpg",
		"jpeg",
		"png",
		"gif"
	].includes(i) ? /* @__PURE__ */ N(o, {
		size: t,
		color: "var(--mantine-color-green-6)"
	}) : /* @__PURE__ */ N(n, {
		size: t,
		color: "var(--mantine-color-gray-6)"
	});
}, kt = {
	pending: "yellow",
	uploading: "blue",
	completed: "green",
	failed: "red"
}, At = T((n, r) => {
	let { endpoint: o, allowSingleFile: d, variant: m = "normal", chunkSize: ee, retryDelays: y, headers: b, metadata: x, withoutSubmitBtn: S, autoUpload: C, uploadDelay: w = 0, hint: ie, onFilesChange: ae, onUploadFinish: oe, onSuccess: se, onError: T, onMessage: E, onClose: k, className: ce } = n, A = n.multiple == null ? !d : n.multiple, M = n.accept || (d ? Et : Tt), F = n.maxSize == null ? n.maxSizeMB == null ? 104857600 : n.maxSizeMB * 1024 * 1024 : n.maxSize, [I, L] = j([]), [R, le] = j(0), [z, B] = j(!1), [V, ue] = j(0), [H, de] = j(null), [fe, U] = j([]);
	D(() => {
		ae?.(I);
	}, [I]);
	let W = (e) => {
		L(e), le(e.reduce((e, t) => e + t.size, 0));
	}, G = (e) => {
		if (d) {
			W([e[0]]), C && q([e[0]]);
			return;
		}
		let t = new Set(I.map((e) => e.name + e.size)), n = [...I, ...e.filter((e) => !t.has(e.name + e.size))];
		if (n.reduce((e, t) => e + t.size, 0) > F) {
			E?.("error", `Total file size exceeds ${Dt(F)}.`);
			return;
		}
		W(n), C && q(n);
	}, pe = (e) => {
		E?.("error", `File too large. Max allowed size is ${Dt(F)}.`);
	}, me = (e) => {
		W(I.filter((t) => t.name !== e.name || t.size !== e.size)), B(!1);
	}, K = () => {
		W([]), B(!1);
	}, q = (t, n) => {
		if (!t.length) {
			n?.();
			return;
		}
		B(!0), U(t.map((e) => ({
			name: e.name,
			progress: 0,
			status: "pending"
		})));
		let r = () => e({
			endpoint: o,
			files: t,
			chunkSize: ee,
			retryDelays: y,
			headers: b,
			metadata: x,
			onMessage: E,
			onClose: k,
			setLoading: B,
			setFileList: (e) => W(e),
			onUploadFinish: () => {
				oe?.(t), n?.();
			},
			onProgress: (e, t, n) => {
				de(e), ue(Number((t / n * 100).toFixed(2)));
			},
			onError: (e, t) => {
				U((e) => e.map((e) => e.name === t.name ? {
					...e,
					status: "failed"
				} : e)), T?.(e, t);
			},
			onSuccess: (e) => {
				U((t) => t.map((t) => t.name === e.name ? {
					...t,
					progress: 100,
					status: "completed"
				} : t)), se?.(e);
			}
		});
		w > 0 ? setTimeout(r, w) : r();
	};
	O(r, () => ({
		hasFiles: () => I.length > 0,
		triggerUpload: (e) => q(I, e),
		clear: K
	}));
	let he = I.length > 0, ge = ie || (d ? "PDF" : "PDF, DOCX, PNG, JPG"), J = Math.round(F / 1048576), Y = () => he ? m === "compact" ? /* @__PURE__ */ N("div", {
		className: "py-tus-chip-row",
		children: I.map((e, t) => {
			let n = fe.find((t) => t.name === e.name);
			return /* @__PURE__ */ N(u, {
				variant: "light",
				color: n ? kt[n.status] : "gray",
				size: "lg",
				radius: "sm",
				pr: 3,
				leftSection: Ot(e.name, 12),
				rightSection: /* @__PURE__ */ N(l, {
					size: "xs",
					variant: "subtle",
					color: "gray",
					onClick: () => me(e),
					"aria-label": "Remove file",
					children: /* @__PURE__ */ N(c, { size: 12 })
				}),
				children: /* @__PURE__ */ N(ne, {
					label: e.name,
					disabled: e.name.length <= 22,
					children: /* @__PURE__ */ N("span", { children: e.name.length > 22 ? `${e.name.slice(0, 22)}…` : e.name })
				})
			}, t);
		})
	}) : /* @__PURE__ */ P(g, {
		gap: "xs",
		children: [/* @__PURE__ */ P(p, {
			justify: "space-between",
			children: [/* @__PURE__ */ P(_, {
				size: "sm",
				fw: 600,
				children: [
					I.length,
					" file",
					I.length === 1 ? "" : "s",
					" selected"
				]
			}), !d && /* @__PURE__ */ P(_, {
				size: "xs",
				c: "dimmed",
				children: ["Total: ", /* @__PURE__ */ N("b", { children: Dt(R) })]
			})]
		}), /* @__PURE__ */ N("div", {
			className: "py-tus-file-grid",
			children: I.map((e, t) => {
				let n = fe.find((t) => t.name === e.name);
				return /* @__PURE__ */ P("div", {
					className: "py-tus-file-card",
					children: [
						Ot(e.name),
						/* @__PURE__ */ P("div", {
							style: {
								flex: 1,
								minWidth: 0
							},
							children: [/* @__PURE__ */ N(ne, {
								label: e.name,
								disabled: e.name.length <= 24,
								children: /* @__PURE__ */ N("div", {
									className: "py-tus-file-name",
									children: e.name
								})
							}), /* @__PURE__ */ P("div", {
								className: "py-tus-file-meta",
								children: [/* @__PURE__ */ N(_, {
									size: "xs",
									c: "dimmed",
									children: Dt(e.size)
								}), n && /* @__PURE__ */ N(u, {
									size: "xs",
									variant: "light",
									color: kt[n.status],
									children: n.status
								})]
							})]
						}),
						/* @__PURE__ */ N(l, {
							className: "py-tus-file-remove",
							variant: "light",
							color: "red",
							size: "sm",
							radius: "xl",
							onClick: () => me(e),
							"aria-label": "Remove file",
							children: /* @__PURE__ */ N(c, { size: 12 })
						})
					]
				}, t);
			})
		})]
	}) : null, _e = m === "compact" ? /* @__PURE__ */ P("div", {
		className: "py-tus-dropzone-compact",
		children: [
			/* @__PURE__ */ N(i, {
				size: 14,
				color: "var(--mantine-color-dimmed)"
			}),
			/* @__PURE__ */ N(_, {
				size: "xs",
				c: "dimmed",
				children: he ? "Add more files…" : `Attach ${d ? "file" : "files"} or drop here`
			}),
			/* @__PURE__ */ P(_, {
				size: "xs",
				c: "dimmed",
				ml: "auto",
				children: [
					ge,
					" · Max ",
					J,
					" MB"
				]
			})
		]
	}) : /* @__PURE__ */ P("div", {
		className: "py-tus-dropzone-inner",
		children: [
			/* @__PURE__ */ N(v, {
				size: 48,
				radius: "xl",
				variant: "light",
				color: "blue",
				children: /* @__PURE__ */ N(s, { size: 26 })
			}),
			/* @__PURE__ */ P(_, {
				size: "sm",
				fw: 600,
				children: [
					"Drop ",
					d ? "file" : "files",
					" here, or ",
					/* @__PURE__ */ N(_, {
						span: !0,
						c: "blue",
						fw: 700,
						children: "browse"
					})
				]
			}),
			/* @__PURE__ */ P(_, {
				size: "xs",
				c: "dimmed",
				children: [
					"Max ",
					J,
					" MB · ",
					ge
				]
			})
		]
	});
	return /* @__PURE__ */ P(g, {
		gap: "sm",
		className: "py-tus-root" + (ce ? " " + ce : ""),
		children: [
			m === "normal" && Y(),
			/* @__PURE__ */ N(wt, {
				onDrop: G,
				onReject: pe,
				maxSize: F,
				accept: M,
				multiple: A,
				loading: !1,
				radius: "md",
				p: m === "compact" ? "xs" : "md",
				children: _e
			}),
			m === "compact" && Y(),
			!S && he && /* @__PURE__ */ P(p, {
				justify: m === "compact" ? "flex-end" : "center",
				gap: "sm",
				children: [/* @__PURE__ */ N(f, {
					variant: "default",
					size: m === "compact" ? "xs" : "sm",
					leftSection: /* @__PURE__ */ N(a, { size: 14 }),
					onClick: K,
					children: m === "compact" ? "Clear" : "Remove All"
				}), /* @__PURE__ */ N(f, {
					size: m === "compact" ? "xs" : "sm",
					loading: z,
					leftSection: /* @__PURE__ */ N(t, { size: 14 }),
					onClick: () => q(I),
					children: z ? "Uploading…" : "Upload"
				})]
			}),
			/* @__PURE__ */ N(h, {
				opened: z,
				onClose: () => {},
				centered: !0,
				withCloseButton: !1,
				overlayProps: {
					backgroundOpacity: .45,
					blur: 4
				},
				children: /* @__PURE__ */ P(g, {
					align: "center",
					gap: "md",
					p: "sm",
					children: [
						/* @__PURE__ */ N(v, {
							size: 56,
							radius: "xl",
							variant: "light",
							color: "blue",
							children: /* @__PURE__ */ N(s, { size: 30 })
						}),
						/* @__PURE__ */ N(_, {
							fw: 700,
							children: "Uploading your file…"
						}),
						/* @__PURE__ */ N(_, {
							size: "xs",
							c: "dimmed",
							children: "Please stay on this page. This may take a moment."
						}),
						H && /* @__PURE__ */ P(p, {
							gap: "xs",
							w: "100%",
							wrap: "nowrap",
							children: [
								Ot(H.name, 18),
								/* @__PURE__ */ N(_, {
									size: "xs",
									fw: 500,
									style: {
										flex: 1,
										overflow: "hidden",
										textOverflow: "ellipsis",
										whiteSpace: "nowrap"
									},
									children: H.name
								}),
								/* @__PURE__ */ N(_, {
									size: "sm",
									fw: 700,
									c: "blue",
									children: V > 0 ? `${Math.round(V)}%` : "—"
								})
							]
						}),
						/* @__PURE__ */ N(te, {
							value: V,
							w: "100%",
							radius: "xl",
							striped: !0,
							animated: V === 0,
							style: { height: re(10) }
						})
					]
				})
			})
		]
	});
});
At.displayName = "TusDropZone";
//#endregion
export { At as t };
