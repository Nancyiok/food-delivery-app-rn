import { Href, Link } from 'expo-router'
import { Text } from 'react-native'

interface IAuthFooterLink {
	text: string
	linkText: string
	href: Href
}

export const AuthFooterLink = ({ text, linkText, href }: IAuthFooterLink) => {
	return (
		<Text className='mt-4 text-center text-sm'>
			{text}
			<Link href={href} replace asChild>
				<Text className='font-medium text-primary underline'>
					{linkText}
				</Text>
			</Link>
		</Text>
	)
}
