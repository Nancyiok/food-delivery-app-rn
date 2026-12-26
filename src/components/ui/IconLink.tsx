import { Href, Link } from 'expo-router'
import { Pressable } from 'react-native'

import { TypeFeatherIconNames } from '@/components/layout/icon.interface'
import { FeatherIcon } from '@/components/ui/FeatherIcon'

interface IIconLink {
	href: Href
	icon: TypeFeatherIconNames
	size?: number
	className?: string
	iconClassName?: string
}

export const IconLink = ({
	href,
	icon,
	size = 26,
	className,
	iconClassName = 'text-muted'
}: IIconLink) => (
	<Link href={href} asChild>
		<Pressable className={className}>
			<FeatherIcon name={icon} size={size} className={iconClassName} />
		</Pressable>
	</Link>
)
