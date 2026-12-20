import { Href, Link } from 'expo-router'
import { Text } from 'react-native'

interface IAuthFooterLink {
	text: string
	linkText: string
	href: Href
}

export const AuthFooterLink = ({ text, linkText, href }: IAuthFooterLink) => {
	return (
		<Text className='mt-4 text-center text-sm text-gray-700'>
			{text}{' '}
			<Link href={href} replace className='font-medium text-primary'>
				{linkText}
			</Link>
		</Text>
	)
}
