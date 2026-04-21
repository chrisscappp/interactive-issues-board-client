import type { Meta, StoryObj } from '@storybook/react'
import { Skeleton } from './Skeleton'

const meta: Meta<typeof Skeleton> = {
	title: 'UI/Skeleton',
  	component: Skeleton
} satisfies Meta<typeof Skeleton>

export default meta
type Story = StoryObj<typeof Skeleton>

export const SkeletonDefault: Story = {
	args: {
		width: '100%',
		height: '60px',
		border: '12px'
	}
}

export const SkeletonAvatar: Story = {
	args: {
		width: '60px',
		height: '60px',
		border: '50%'
	}
}
