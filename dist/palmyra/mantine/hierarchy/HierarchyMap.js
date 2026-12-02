import { b as e, g as t, i as n, l as r, m as i, o as a, p as o, r as s, y as c } from "../../../chunks/fi.js";
import { childrenOf as l, collectIds as u, findNode as d, findParent as f, indexOfChild as ee, insertNode as p, isDescendant as m, removeNode as te, setChildren as ne, toId as re, updateNode as ie } from "./treeUtils.js";
import { ActionIcon as h, Button as ae, Checkbox as oe, Loader as se, Text as ce, TextInput as g } from "@mantine/core";
import { useEffect as le, useImperativeHandle as ue, useMemo as de, useRef as fe, useState as _ } from "react";
import { Fragment as pe, jsx as v, jsxs as y } from "react/jsx-runtime";
import '../../../assets/HierarchyMap.css';//#region src/palmyra/mantine/hierarchy/HierarchyMap.tsx
var b = (b) => {
	let x = b.idKey || "id", S = b.labelKey || "label", C = b.childrenKey || "children", w = b.selectable ?? !1, T = !!b.editable, E = T && b.allowAdd !== !1, me = T && b.allowRename !== !1, he = T && b.allowDelete !== !1, D = T && b.allowDrag !== !1, O = (e) => re(e, x), k = (e) => l(e, C), A = (e) => String(e?.[S] ?? e?.name ?? e?.title ?? e?.[x] ?? ""), [j, M] = _(b.data || []), ge = fe(b.data);
	le(() => {
		b.data !== ge.current && (ge.current = b.data, M(b.data || []));
	}, [b.data]);
	let _e = b.expandedIds !== void 0, [ve, ye] = _(() => b.defaultExpandAll ? new Set(u(b.data || [], x, C, !0)) : new Set((b.defaultExpandedIds || []).map(String))), N = _e ? new Set((b.expandedIds || []).map(String)) : ve, P = (e) => {
		_e || ye(e), b.onExpandedChange && b.onExpandedChange([...e]);
	}, be = b.selectedIds !== void 0, [xe, Se] = _(() => new Set((b.defaultSelectedIds || []).map(String))), F = be ? new Set((b.selectedIds || []).map(String)) : xe, I = (e) => {
		if (be || Se(e), b.onSelectionChange) {
			let t = [...e].map((e) => d(j, e, x, C)).filter(Boolean);
			b.onSelectionChange([...e], t);
		}
	}, [Ce, L] = _(/* @__PURE__ */ new Set()), [we, Te] = _(/* @__PURE__ */ new Set()), [R, Ee] = _(""), [z, B] = _(null), [De, V] = _(""), [H, U] = _(null), [W, Oe] = _(""), [G, K] = _(null), [q, J] = _(null), ke = fe(0), Y = (e) => {
		M(e), b.onChange && b.onChange(e);
	}, Ae = (e) => k(e).length ? !0 : b.loadChildren && !we.has(O(e)) ? b.hasChildren ? b.hasChildren(e) : e.hasChildren !== !1 : !1, je = (e) => {
		let t = O(e);
		return !b.loadChildren || we.has(t) || Ce.has(t) || k(e).length ? Promise.resolve() : (L((e) => new Set(e).add(t)), Promise.resolve().then(() => b.loadChildren(e)).then((e) => {
			M((n) => ne(n, t, x, C, e || [])), Te((e) => new Set(e).add(t));
		}).catch(() => Te((e) => new Set(e).add(t))).finally(() => L((e) => {
			let n = new Set(e);
			return n.delete(t), n;
		})));
	}, Me = (e) => {
		let t = O(e);
		if (N.has(t)) {
			let e = new Set(N);
			e.delete(t), P(e);
		} else je(e).then(() => P(new Set(N).add(t)));
	}, X = R.trim().toLowerCase(), Z = !!X && !!b.searchable, Ne = (e) => b.filterNode ? b.filterNode(e, R) : A(e).toLowerCase().includes(X), { visibleSet: Pe, matchSet: Q, forceExpand: Fe } = de(() => {
		let e = /* @__PURE__ */ new Set(), t = /* @__PURE__ */ new Set(), n = /* @__PURE__ */ new Set();
		if (!Z) return {
			visibleSet: e,
			matchSet: t,
			forceExpand: n
		};
		let r = (i) => {
			let a = !1;
			for (let o of i) {
				let i = O(o), s = Ne(o);
				s && t.add(i);
				let c = r(k(o));
				(s || c) && (e.add(i), c && n.add(i), a = !0);
			}
			return a;
		};
		return r(j), {
			visibleSet: e,
			matchSet: t,
			forceExpand: n
		};
	}, [
		j,
		X,
		Z
	]), Ie = (e) => Z && Fe.has(e) || N.has(e);
	ue(b.mapRef, () => ({
		expand: (e) => P(new Set(N).add(String(e))),
		collapse: (e) => {
			let t = new Set(N);
			t.delete(String(e)), P(t);
		},
		toggle: (e) => {
			let t = new Set(N), n = String(e);
			t.has(n) ? t.delete(n) : t.add(n), P(t);
		},
		expandAll: () => P(new Set(u(j, x, C, !0))),
		collapseAll: () => P(/* @__PURE__ */ new Set()),
		isExpanded: (e) => N.has(String(e)),
		getSelected: () => [...F].map((e) => d(j, e, x, C)).filter(Boolean),
		setSelected: (e) => I(new Set((e || []).map(String))),
		clearSelection: () => I(/* @__PURE__ */ new Set()),
		getData: () => j
	}), [
		j,
		N,
		F
	]);
	let Le = (e) => {
		if (b.onNodeClick && b.onNodeClick(e), !w) return;
		let t = O(e);
		if (w === "single") {
			I(/* @__PURE__ */ new Set([t]));
			return;
		}
		let n = new Set(F);
		n.has(t) ? n.delete(t) : n.add(t), I(n);
	}, Re = (e) => {
		B(O(e)), V(A(e));
	}, ze = () => {
		if (z == null) return;
		let e = z, t = De.trim();
		if (B(null), !t) return;
		let n = ie(j, e, x, C, (e) => ({
			...e,
			[S]: t
		}));
		Y(n);
		let r = d(n, e, x, C);
		r && b.onRename && b.onRename(r, t);
	}, Be = (e) => {
		e != null && je(d(j, e, x, C) || {}).then(() => P(new Set(N).add(e))), U({ parentId: e }), Oe(b.newNodeLabel || "");
	}, $ = () => {
		if (!H) return;
		let e = W.trim(), t = H.parentId;
		if (U(null), !e) return;
		ke.current += 1;
		let n = `py-node-${Date.now()}-${ke.current}`, r = {
			[x]: n,
			[S]: e
		}, i = t == null ? null : d(j, t, x, C), a = t == null ? j.length : k(i || {}).length, o = p(j, t, r, a, x, C);
		Y(o), b.onAdd && b.onAdd(i, r);
	}, Ve = (e) => {
		let { tree: t } = te(j, O(e), x, C);
		Y(t), b.onDelete && b.onDelete(e);
	}, He = (e, t, n) => {
		if (e === t) return;
		let r = d(j, e, x, C);
		if (!r || m(r, t, x, C)) return;
		let { tree: i, removed: a } = te(j, e, x, C);
		if (!a) return;
		let o, s, c;
		if (n === "inside") {
			o = t;
			let e = d(i, t, x, C);
			s = k(e || {}).length, c = p(i, t, a, s, x, C), P(new Set(N).add(t));
		} else {
			let e = f(i, t, x, C);
			o = e ? O(e) : null;
			let r = ee(i, o, t, x, C);
			s = n === "before" ? r : r + 1, c = p(i, o, a, s, x, C);
		}
		Y(c), b.onMove && b.onMove(a, o ? d(c, o, x, C) : null, s);
	}, Ue = (e, t) => {
		if (!D || G == null || G === t) return;
		e.preventDefault();
		let n = e.currentTarget.getBoundingClientRect(), r = e.clientX - n.left, i = n.width / 3, a = r < i ? "before" : r > n.width - i ? "after" : "inside", o = d(j, G, x, C);
		o && m(o, t, x, C) || J({
			id: t,
			pos: a
		});
	}, We = (e) => {
		if (!Z) return e;
		let t = e.toLowerCase().indexOf(X);
		return t < 0 ? e : /* @__PURE__ */ y(pe, { children: [
			e.slice(0, t),
			/* @__PURE__ */ v("span", {
				className: "py-hmap-hit",
				children: e.slice(t, t + X.length)
			}),
			e.slice(t + X.length)
		] });
	}, Ge = (e) => /* @__PURE__ */ v(g, {
		size: "xs",
		autoFocus: !0,
		value: W,
		placeholder: "New node",
		onChange: (e) => Oe(e.currentTarget.value),
		onKeyDown: (e) => {
			e.key === "Enter" && $(), e.key === "Escape" && U(null);
		},
		onBlur: $,
		rightSection: /* @__PURE__ */ v(h, {
			size: "xs",
			variant: "subtle",
			color: "teal",
			onMouseDown: (e) => e.preventDefault(),
			onClick: $,
			children: /* @__PURE__ */ v(s, { size: 12 })
		}),
		"data-parent": e ?? "root"
	}), Ke = (i, o) => {
		let s = O(i), c = Ae(i), l = Ie(s), u = F.has(s), d = Ce.has(s), f = z === s, ee = {
			id: s,
			depth: o,
			expanded: l,
			selected: u,
			hasChildren: c,
			loading: d
		}, p = ["py-hmap-node"];
		u && p.push("py-hmap-node-selected"), G === s && p.push("py-hmap-node-dragging"), Z && Q.size && !Q.has(s) && p.push("py-hmap-node-dim"), q && q.id === s && p.push("py-hmap-drop-" + q.pos);
		let m = f ? /* @__PURE__ */ v(g, {
			size: "xs",
			autoFocus: !0,
			value: De,
			onChange: (e) => V(e.currentTarget.value),
			onKeyDown: (e) => {
				e.key === "Enter" && ze(), e.key === "Escape" && B(null);
			},
			onBlur: ze,
			onClick: (e) => e.stopPropagation()
		}) : b.renderNode ? b.renderNode(i, ee) : /* @__PURE__ */ v("span", {
			className: "py-hmap-node-label",
			children: We(A(i))
		});
		return /* @__PURE__ */ y("div", {
			className: p.join(" "),
			draggable: D && !f,
			onDragStart: () => D && K(s),
			onDragEnd: () => {
				K(null), J(null);
			},
			onDragOver: (e) => Ue(e, s),
			onDragLeave: () => J((e) => e && e.id === s ? null : e),
			onDrop: (e) => {
				e.preventDefault(), G && q && q.id === s && He(G, s, q.pos), K(null), J(null);
			},
			onClick: () => !f && Le(i),
			children: [
				c && (d ? /* @__PURE__ */ v(se, { size: 13 }) : /* @__PURE__ */ v(h, {
					variant: "subtle",
					color: "gray",
					size: "xs",
					onClick: (e) => {
						e.stopPropagation(), Me(i);
					},
					"aria-label": l ? "Collapse" : "Expand",
					children: v(l ? n : a, { size: 13 })
				})),
				w === "multiple" && !f && !b.renderNode && /* @__PURE__ */ v(oe, {
					size: "xs",
					checked: u,
					readOnly: !0,
					tabIndex: -1,
					onClick: (e) => {
						e.stopPropagation(), Le(i);
					}
				}),
				m,
				T && !f && /* @__PURE__ */ y("span", {
					className: "py-hmap-actions",
					children: [
						E && /* @__PURE__ */ v(h, {
							variant: "subtle",
							color: "blue",
							size: "xs",
							"aria-label": "Add child",
							onClick: (e) => {
								e.stopPropagation(), Be(s);
							},
							children: /* @__PURE__ */ v(t, { size: 12 })
						}),
						me && /* @__PURE__ */ v(h, {
							variant: "subtle",
							color: "gray",
							size: "xs",
							"aria-label": "Rename",
							onClick: (e) => {
								e.stopPropagation(), Re(i);
							},
							children: /* @__PURE__ */ v(r, { size: 12 })
						}),
						he && /* @__PURE__ */ v(h, {
							variant: "subtle",
							color: "red",
							size: "xs",
							"aria-label": "Delete",
							onClick: (e) => {
								e.stopPropagation(), Ve(i);
							},
							children: /* @__PURE__ */ v(e, { size: 12 })
						})
					]
				})
			]
		});
	}, qe = (e, t) => (Z ? e.filter((e) => Pe.has(O(e))) : e).map((e) => {
		let n = O(e), r = Ie(n), i = k(e), a = r && i.length > 0, o = H && H.parentId === n;
		return /* @__PURE__ */ y("li", { children: [Ke(e, t), (a || o) && /* @__PURE__ */ y("ul", { children: [a && Je(i, t + 1), o && /* @__PURE__ */ v("li", { children: /* @__PURE__ */ v("div", {
			className: "py-hmap-node",
			children: Ge(n)
		}) })] })] }, n);
	}), Je = (e, t) => qe(e, t), Ye = Z ? j.filter((e) => Pe.has(O(e))) : j, Xe = H && H.parentId === null, Ze = Ye.length === 0 && !Xe, Qe = b.toolbar !== !1 && (b.searchable || T);
	return /* @__PURE__ */ y("div", {
		className: "py-hmap" + (b.className ? " " + b.className : ""),
		children: [Qe && /* @__PURE__ */ y("div", {
			className: "py-hmap-toolbar",
			children: [
				b.searchable && /* @__PURE__ */ v(g, {
					size: "xs",
					value: R,
					leftSection: /* @__PURE__ */ v(c, { size: 14 }),
					placeholder: b.searchPlaceholder || "Search…",
					w: 220,
					onChange: (e) => Ee(e.currentTarget.value)
				}),
				/* @__PURE__ */ v(h, {
					variant: "default",
					size: "sm",
					"aria-label": "Expand all",
					onClick: () => P(new Set(u(j, x, C, !0))),
					children: /* @__PURE__ */ v(o, { size: 14 })
				}),
				/* @__PURE__ */ v(h, {
					variant: "default",
					size: "sm",
					"aria-label": "Collapse all",
					onClick: () => P(/* @__PURE__ */ new Set()),
					children: /* @__PURE__ */ v(i, { size: 14 })
				}),
				/* @__PURE__ */ v("div", { className: "py-hmap-toolbar-spacer" }),
				E && /* @__PURE__ */ v(ae, {
					size: "xs",
					variant: "light",
					leftSection: /* @__PURE__ */ v(t, { size: 14 }),
					onClick: () => Be(null),
					children: "Add root"
				})
			]
		}), /* @__PURE__ */ v("div", {
			className: "py-hmap-scroll",
			children: Ze ? /* @__PURE__ */ v("div", {
				className: "py-hmap-empty",
				children: b.emptyMessage || /* @__PURE__ */ v(ce, {
					size: "sm",
					c: "dimmed",
					children: "No data"
				})
			}) : /* @__PURE__ */ y("ul", {
				className: "py-hmap-tree",
				children: [qe(Ye, 0), Xe && /* @__PURE__ */ v("li", { children: /* @__PURE__ */ v("div", {
					className: "py-hmap-node",
					children: Ge(null)
				}) })]
			})
		})]
	});
};
//#endregion
export { b as HierarchyMap };
