import { getGridStore as e } from "./gridPersistence.js";
//#region src/palmyra/mantine/grid/base/useLSQueryOptions.tsx
var t = (t) => {
	let n = t.pageSize ? t.pageSize : 15, r = n instanceof Array ? n[0] : n, i = e(t.mode), a = () => {
		i.write(t.lsKey, s);
	}, o = () => i.read(t.lsKey) || {}, s = o();
	return s.limit ??= r, {
		getLSOptions: () => s,
		setSortColumns: (e) => {
			e ? s.sort = e : delete s.sort, a();
		},
		setQuickSearch: (e) => {
			s.offset = 0, a();
		},
		setFilter: (e) => {
			e ? s.filter = e : delete s.filter, s.offset = 0, a();
		},
		setPage: (e) => {
			let t = o().limit || r || 15;
			s.offset = (e || 0) * t, a();
		},
		setPageSize: (e) => {
			let t = o().offset || 0, n = e > 0 || e == -1 ? e : 15, r = Math.floor(t / n) * n;
			s.limit = n, s.offset = r, a();
		},
		resetSortOptions: () => {},
		resetQuickSearch: () => {},
		resetFilter: () => {},
		resetPage: () => {},
		reset: () => {},
		resetPageSize: () => {}
	};
};
//#endregion
export { t as useLSQueryOptions };
