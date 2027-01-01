import { Pressable, Text, View } from 'react-native'
import RnToast, {
	BaseToastProps,
	ToastConfig
} from 'react-native-toast-message'

import { TypeFeatherIconNames } from '@/components/layout/icon.interface'
import { FeatherIcon } from '@/components/ui/FeatherIcon'

import { cn } from '@/utils/cn'

import { TOAST_TOP_OFFSET } from '@/constants/ui'

interface IToastCard extends Pick<
	BaseToastProps,
	'text1' | 'text2' | 'onPress'
> {
	icon: TypeFeatherIconNames
	iconClassName: string
}

const ToastCard = ({
	text1,
	text2,
	onPress,
	icon,
	iconClassName
}: IToastCard) => (
	<Pressable
		onPress={onPress}
		className='w-11/12 flex-row items-center gap-3 rounded-xl border border-line bg-surface px-4 py-3 shadow-sm'
	>
		<FeatherIcon name={icon} size={22} className={iconClassName} />

		<View className='flex-1'>
			{!!text1 && (
				<Text
					className='text-base font-medium text-foreground'
					numberOfLines={1}
				>
					{text1}
				</Text>
			)}
			{!!text2 && (
				<Text
					className={cn('text-sm text-muted', text1 && 'mt-0.5')}
					numberOfLines={3}
				>
					{text2}
				</Text>
			)}
		</View>
	</Pressable>
)

const toastConfig: ToastConfig = {
	success: ({ text1, text2, onPress }) => (
		<ToastCard
			text1={text1}
			text2={text2}
			onPress={onPress}
			icon='check-circle'
			iconClassName='text-success'
		/>
	),
	info: ({ text1, text2, onPress }) => (
		<ToastCard
			text1={text1}
			text2={text2}
			onPress={onPress}
			icon='info'
			iconClassName='text-info'
		/>
	),
	error: ({ text1, text2, onPress }) => (
		<ToastCard
			text1={text1}
			text2={text2}
			onPress={onPress}
			icon='alert-circle'
			iconClassName='text-danger'
		/>
	)
}

const Toast = () => (
	<RnToast topOffset={TOAST_TOP_OFFSET} config={toastConfig} />
)

export default Toast
