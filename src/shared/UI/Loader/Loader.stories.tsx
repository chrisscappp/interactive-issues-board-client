import type { Meta, StoryObj } from '@storybook/react'
import { Loader } from './Loader'

const meta: Meta<typeof Loader> = {
	title: 'UI/Loader',
  	component: Loader
} satisfies Meta<typeof Loader>

export default meta
type Story = StoryObj<typeof Loader>

export const LoaderDefault: Story = {
	args: {}
}

export const LoaderWhite: Story = {
	args: {
		theme: 'white'
	}
}

export const LoaderDefaultS: Story = {
	args: {
		size: 'size_s'
	}
}

export const LoaderDefaultM: Story = {
	args: {
		size: 'size_m'
	}
}


export const LoaderDefaultL: Story = {
	args: {
		size: 'size_l'
	}
}


export const LoaderDefaultXL: Story = {
	args: {
		size: 'size_xl'
	}
}

