export function useBlogPosts() {
	return useAsyncData('blog', () => {
		const query = queryCollection('blog')
			.order('date', 'DESC')
			.select('title', 'path', 'cover')

		return import.meta.dev ? query.all() : query.where('draft', '=', false).all()
	})
}
