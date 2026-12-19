<script setup lang="ts">
const { data: stack } = await useAsyncData('stack', () => queryCollection('stack').first())
</script>

<template>
	<PageSection
		v-if="stack"
		label="Stack"
	>
		<div class="grid gap-x-6 gap-y-8 sm:grid-cols-2">
			<div
				v-for="group in stack.groups"
				:key="group.label"
			>
				<h3 class="font-medium text-highlighted">
					{{ group.label }}
				</h3>
				<ul class="mt-3 flex flex-wrap gap-2">
					<li
						v-for="item in group.items"
						:key="item.name"
					>
						<UTooltip
							:text="item.name"
							:delay-duration="0"
						>
							<span
								tabindex="0"
								class="flex size-12 items-center justify-center rounded-sm border border-default bg-elevated/50 text-muted transition-colors hover:text-primary focus-visible:text-primary focus-visible:outline-2 focus-visible:outline-primary"
							>
								<UIcon
									:name="item.icon"
									class="size-6"
								/>
								<span class="sr-only">{{ item.name }}</span>
							</span>
						</UTooltip>
					</li>
				</ul>
			</div>
		</div>
	</PageSection>
</template>
