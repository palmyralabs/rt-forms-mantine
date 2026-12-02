//#region src/palmyra/mantine/grid/util/buildFetchFailureHook.ts
var e = (e, t) => {
	let n = t?.axiosCustomizer;
	return !e && !n ? t : {
		...t || {},
		axiosCustomizer: (t) => {
			n && n(t), e && t.interceptors.response.use(void 0, (t) => {
				try {
					e(t);
				} catch {}
				return Promise.reject(t);
			});
		}
	};
};
//#endregion
export { e as buildFetchFailureStoreOptions };
