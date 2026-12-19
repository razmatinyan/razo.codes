import type { ProfileCollectionItem, StackCollectionItem } from '@nuxt/content'

function contactValue(profile: ProfileCollectionItem, key: string, scheme: string) {
	return profile.contacts.find(contact => contact.key === key)?.to.replace(scheme, '')
}

function profileUrls(profile: ProfileCollectionItem) {
	return profile.contacts
		.map(contact => contact.to)
		.filter(to => to.startsWith('https://'))
}

function postalAddress(location: string) {
	const [addressLocality, addressCountry] = location.split(', ')
	return { '@type': 'PostalAddress', addressLocality, addressCountry }
}

function stackSkills(stack: StackCollectionItem | null | undefined) {
	const names = stack?.groups.flatMap(group => group.items.map(item => item.name)) ?? []
	return [...new Set(names)]
}

export function useIdentitySchema(
	profile: Ref<ProfileCollectionItem | null | undefined>,
	stack: Ref<StackCollectionItem | null | undefined>,
) {
	useSchemaOrg(computed(() => profile.value
		? [
				definePerson({
					name: profile.value.name,
					jobTitle: profile.value.role,
					description: profile.value.seo.description,
					image: profile.value.photo,
					email: contactValue(profile.value, 'email', 'mailto:'),
					telephone: contactValue(profile.value, 'phone', 'tel:'),
					address: postalAddress(profile.value.location),
					sameAs: profileUrls(profile.value),
					knowsAbout: stackSkills(stack.value),
				}),
			]
		: [],
	))
}
