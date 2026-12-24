export function useWorks() {
	return useAsyncData(
		'works',
		() =>
			queryCollection('works')
				.order('order', 'ASC')
				.select('title', 'description', 'path', 'category', 'cover', 'body')
				.all(),
		{
			transform: works => works.map(({ body, ...work }) => ({
				...work,
				images: collectWorkImages(body).map(image => image.src),
			})),
		},
	)
}
