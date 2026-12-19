const clickSoundUrl = '/sounds/click.mp3'
const clickVolume = 0.165
const clickableSelector = 'button, a[href], [role="button"]'

export default defineNuxtPlugin(() => {
	let audioContext: AudioContext | undefined
	let clickBuffer: Promise<AudioBuffer | null> | undefined
	const soundBytes = fetch(clickSoundUrl).then(response => response.arrayBuffer())

	function getAudioContext() {
		audioContext ??= new AudioContext()
		return audioContext
	}

	function loadClickBuffer(context: AudioContext) {
		clickBuffer ??= soundBytes
			.then(bytes => context.decodeAudioData(bytes.slice(0)))
			.catch(() => null)
		return clickBuffer
	}

	async function playClick() {
		const context = getAudioContext()
		if (context.state !== 'running') {
			await context.resume().catch(() => {})
		}

		const buffer = await loadClickBuffer(context)
		if (!buffer) return

		const source = context.createBufferSource()
		const gain = context.createGain()
		source.buffer = buffer
		gain.gain.value = clickVolume
		source.connect(gain)
		gain.connect(context.destination)
		source.start()
	}

	function isClickable(target: EventTarget | null) {
		return target instanceof Element && target.closest(clickableSelector) !== null
	}

	document.addEventListener('click', (event) => {
		if (isClickable(event.target)) playClick()
	}, { capture: true, passive: true })

	document.addEventListener('auxclick', (event) => {
		if (event.button === 1 && isClickable(event.target)) playClick()
	}, { capture: true, passive: true })
})
