//#region src/palmyra/mantine/hierarchy/treeUtils.ts
var e = (e, t) => String(e?.[t]), t = (e, t) => {
	let n = e?.[t];
	return Array.isArray(n) ? n : [];
}, n = (r, i, a, o) => {
	for (let s of r) {
		if (e(s, a) === i) return s;
		let r = n(t(s, o), i, a, o);
		if (r) return r;
	}
	return null;
}, r = (n, i, a, o, s = null) => {
	for (let c of n) {
		if (e(c, a) === i) return s;
		let n = r(t(c, o), i, a, o, c);
		if (n !== null) return n;
		if (t(c, o).some((t) => e(t, a) === i)) return c;
	}
	return null;
}, i = (n, r, i, a) => {
	let o = [], s = (n, c) => {
		for (let l of n) {
			let n = e(l, i);
			if (n === r) return o.push(...c), !0;
			if (s(t(l, a), [...c, n])) return !0;
		}
		return !1;
	};
	return s(n, []), o;
}, a = (n, r, i, a = !1) => {
	let o = [], s = (n) => {
		for (let c of n) {
			let n = t(c, i);
			(!a || n.length) && o.push(e(c, r)), s(n);
		}
	};
	return s(n), o;
}, o = (n, r, i, a) => {
	for (let s of t(n, a)) if (e(s, i) === r || o(s, r, i, a)) return !0;
	return !1;
}, s = (n, r, i, a, o) => n.map((n) => {
	if (e(n, i) === r) return o(n);
	let c = t(n, a);
	return c.length ? {
		...n,
		[a]: s(c, r, i, a, o)
	} : n;
}), c = (e, t, n, r, i) => s(e, t, n, r, (e) => ({
	...e,
	[r]: i
})), l = (n, r, i, a) => {
	let o = null, s = (n) => {
		let c = [];
		for (let l of n) {
			if (e(l, i) === r) {
				o = l;
				continue;
			}
			let n = t(l, a);
			n.length ? c.push({
				...l,
				[a]: s(n)
			}) : c.push(l);
		}
		return c;
	};
	return {
		tree: s(n),
		removed: o
	};
}, u = (e, n, r, i, a, o) => {
	if (n === null) {
		let t = [...e], n = i < 0 || i > t.length ? t.length : i;
		return t.splice(n, 0, r), t;
	}
	return s(e, n, a, o, (e) => {
		let n = [...t(e, o)], a = i < 0 || i > n.length ? n.length : i;
		return n.splice(a, 0, r), {
			...e,
			[o]: n
		};
	});
}, d = (r, i, a, o, s) => (i === null ? r : t(n(r, i, o, s) || {}, s)).findIndex((t) => e(t, o) === a);
//#endregion
export { t as childrenOf, a as collectIds, n as findNode, r as findParent, i as getAncestorIds, d as indexOfChild, u as insertNode, o as isDescendant, l as removeNode, c as setChildren, e as toId, s as updateNode };
