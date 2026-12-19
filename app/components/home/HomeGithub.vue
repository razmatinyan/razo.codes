<script setup lang="ts">
const startMonthIndex = 3
const startMonthLabel = 'April'
const tooltipGap = 6

const { data: contributions } = await useGithubContributions()

const levelClasses = [
	'bg-elevated',
	'bg-primary/30',
	'bg-primary/55',
	'bg-primary/80',
	'bg-primary',
]

function getStartDate(today: string) {
	const now = new Date(today)
	const year = now.getUTCMonth() >= startMonthIndex ? now.getUTCFullYear() : now.getUTCFullYear() - 1
	return new Date(Date.UTC(year, startMonthIndex, 1)).toISOString().slice(0, 10)
}

const startDate = computed(() => {
	const lastDay = contributions.value?.weeks.at(-1)?.at(-1)
	return lastDay ? getStartDate(lastDay.date) : ''
})

const weeks = computed(() => (contributions.value?.weeks ?? [])
	.filter(week => week.some(day => day.date >= startDate.value))
	.map(week => week.map(day => ({ ...day, visible: day.date >= startDate.value }))))

const total = computed(() => weeks.value
	.flat()
	.filter(day => day.visible)
	.reduce((sum, day) => sum + day.count, 0))

const containerRef = useTemplateRef<HTMLElement>('container')
const tooltipRef = useTemplateRef<HTMLElement>('tooltip')
const hoveredDay = ref<GithubContributionDay | null>(null)
const tooltipPosition = ref({ left: 0, top: 0 })

function formatDay(day: GithubContributionDay) {
	return new Date(day.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', timeZone: 'UTC' })
}

function formatCount(day: GithubContributionDay) {
	const noun = day.count === 1 ? 'contribution' : 'contributions'
	return `${day.count} ${noun}`
}

async function showTooltip(day: GithubContributionDay, event: MouseEvent) {
	const cell = event.currentTarget as HTMLElement
	hoveredDay.value = day
	await nextTick()

	const container = containerRef.value
	const tooltip = tooltipRef.value
	if (!container || !tooltip || hoveredDay.value?.date !== day.date) return

	const centeredLeft = cell.offsetLeft + cell.offsetWidth / 2 - tooltip.offsetWidth / 2
	const maxLeft = container.clientWidth - tooltip.offsetWidth
	const aboveTop = cell.offsetTop - tooltip.offsetHeight - tooltipGap
	const fitsAbove = cell.getBoundingClientRect().top - tooltip.offsetHeight - tooltipGap > headerOffset

	tooltipPosition.value = {
		left: Math.min(Math.max(centeredLeft, 0), Math.max(maxLeft, 0)),
		top: fitsAbove ? aboveTop : cell.offsetTop + cell.offsetHeight + tooltipGap,
	}
}

function hideTooltip() {
	hoveredDay.value = null
}
</script>

<template>
	<PageSection
		v-if="contributions"
		label="GitHub"
	>
		<div
			ref="container"
			class="relative flex justify-center"
			@mouseleave="hideTooltip"
		>
			<div class="flex gap-0.5 lg:gap-0.75">
				<div
					v-for="week in weeks"
					:key="week[0]?.date"
					class="flex flex-col gap-0.5 lg:gap-0.75"
				>
					<template
						v-for="day in week"
						:key="day.date"
					>
						<span
							v-if="day.visible"
							:aria-label="`${formatCount(day)} on ${formatDay(day)}`"
							class="size-1.5 shrink-0 rounded-[1px] min-[480px]:size-2 min-[480px]:rounded-[2px] lg:size-3.5 lg:rounded-[3px]"
							:class="levelClasses[day.level]"
							@mouseenter="showTooltip(day, $event)"
						/>
						<span
							v-else
							aria-hidden="true"
							class="size-1.5 shrink-0 min-[480px]:size-2 lg:size-3.5"
						/>
					</template>
				</div>
			</div>

			<div
				v-if="hoveredDay"
				ref="tooltip"
				role="tooltip"
				class="pointer-events-none absolute top-0 left-0 z-10 rounded-sm border border-default bg-elevated px-2.5 py-1.5 text-sm whitespace-nowrap shadow-lg"
				:style="{ transform: `translate(${tooltipPosition.left}px, ${tooltipPosition.top}px)` }"
			>
				<p class="font-medium text-highlighted">
					{{ formatDay(hoveredDay) }}
				</p>
				<p class="text-muted">
					{{ formatCount(hoveredDay) }}
				</p>
			</div>
		</div>

		<p class="mt-4 text-center text-muted">
			<span class="font-medium text-highlighted">{{ total.toLocaleString('en-US') }}</span>
			contributions since {{ startMonthLabel }}
		</p>
	</PageSection>
</template>
