<script setup lang="ts">
import type { FormError, FormInputEvents, FormSubmitEvent } from '@nuxt/ui'

const contactEndpoint = '/api/contact'
const verifiesHuman = !import.meta.dev

const state = reactive<ContactMessage>({
	name: '',
	email: '',
	message: '',
})

const website = ref('')
const token = ref('')
const isSending = ref(false)
const hasSubmitted = ref(false)

const validateOn = computed<FormInputEvents[]>(() => hasSubmitted.value ? ['input', 'change', 'blur'] : [])
const fieldUi = { label: 'after:text-dimmed' }

const form = useTemplateRef<{ clear: () => void, setErrors: (errors: FormError[]) => void }>('form')
const turnstile = useTemplateRef<{ reset: () => void }>('turnstile')
const toast = useToast()

function validate(values: Partial<ContactMessage>): FormError[] {
	return validateContactMessage(normalizeContactMessage(values))
}

function resetFields() {
	state.name = ''
	state.email = ''
	state.message = ''
	form.value?.clear()
	hasSubmitted.value = false
}

function refreshVerification() {
	token.value = ''
	turnstile.value?.reset()
}

function serverErrors(error: unknown): ContactFieldError[] {
	const data = (error as { data?: { errors?: ContactFieldError[] } }).data
	return Array.isArray(data?.errors) ? data.errors : []
}

function onInvalid() {
	hasSubmitted.value = true
}

async function onSubmit(event: FormSubmitEvent<ContactMessage>) {
	if (isSending.value) return

	hasSubmitted.value = true

	if (verifiesHuman && !token.value) {
		toast.add({
			title: 'Almost ready',
			description: 'Still checking that you are human. Please try again in a moment.',
			icon: 'i-ph-hourglass-medium',
			color: 'warning',
		})
		return
	}

	isSending.value = true

	try {
		await $fetch(contactEndpoint, {
			method: 'POST',
			body: {
				...normalizeContactMessage(event.data),
				website: website.value,
				token: token.value,
			},
		})
		resetFields()
		toast.add({
			title: 'Message sent',
			description: 'Thanks for reaching out. I will get back to you soon.',
			icon: 'i-ph-check-circle',
			color: 'success',
		})
	}
	catch (error) {
		const fieldErrors = serverErrors(error)
		if (fieldErrors.length) {
			form.value?.setErrors(fieldErrors)
		}
		toast.add({
			title: 'Message not sent',
			description: 'Something went wrong. Please try again or email me directly.',
			icon: 'i-ph-warning-circle',
			color: 'error',
		})
	}
	finally {
		isSending.value = false
		refreshVerification()
	}
}
</script>

<template>
	<UForm
		ref="form"
		:state="state"
		:validate="validate"
		:validate-on="validateOn"
		novalidate
		class="relative space-y-5"
		@submit="onSubmit"
		@error="onInvalid"
	>
		<UFormField
			label="Your name"
			name="name"
			size="xl"
			required
			:eager-validation="hasSubmitted"
			:ui="fieldUi"
		>
			<UInput
				v-model="state.name"
				autocomplete="name"
				placeholder="Jane Doe"
				size="xl"
				class="w-full"
			/>
		</UFormField>

		<UFormField
			label="Your email"
			name="email"
			size="xl"
			required
			:eager-validation="hasSubmitted"
			:ui="fieldUi"
		>
			<UInput
				v-model="state.email"
				type="email"
				autocomplete="email"
				placeholder="jane@example.com"
				size="xl"
				class="w-full"
			/>
		</UFormField>

		<UFormField
			label="Your idea"
			name="message"
			size="xl"
			required
			:eager-validation="hasSubmitted"
			:ui="fieldUi"
		>
			<UTextarea
				v-model="state.message"
				:rows="5"
				autoresize
				placeholder="Tell me about your idea or what you need"
				size="xl"
				class="w-full"
			/>
		</UFormField>

		<div
			aria-hidden="true"
			class="absolute -left-[9999px] size-px overflow-hidden"
		>
			<label>
				Website
				<input
					v-model="website"
					type="text"
					name="website"
					tabindex="-1"
					autocomplete="off"
				>
			</label>
		</div>

		<NuxtTurnstile
			v-if="verifiesHuman"
			ref="turnstile"
			v-model="token"
			trigger="visible"
			:options="{ theme: 'dark', appearance: 'interaction-only' }"
		/>

		<UButton
			type="submit"
			color="primary"
			size="xl"
			block
			:disabled="isSending"
			class="text-base font-medium"
		>
			<template #leading>
				<LoadingSpinner
					v-if="isSending"
					label="Sending message"
				/>
			</template>
			Send message
		</UButton>
	</UForm>
</template>
