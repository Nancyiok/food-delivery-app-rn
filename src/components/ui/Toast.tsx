import RnToast, {
	BaseToast,
	BaseToastProps,
	ToastConfig
} from 'react-native-toast-message'

import colors from '@/constants/colors'

const options = (primaryColor: string): BaseToastProps => ({
	style: { backgroundColor: colors.toast, borderLeftColor: primaryColor },
	text1Style: {
		color: colors['on-primary'],
		fontSize: 16
	},
	text2Style: {
		fontSize: 14
	}
})

const toastConfig: ToastConfig = {
	success: props => <BaseToast {...props} {...options(colors.success)} />,
	info: props => <BaseToast {...props} {...options(colors.info)} />,
	error: props => <BaseToast {...props} {...options(colors.danger)} />
}

const Toast = () => <RnToast topOffset={50} config={toastConfig} />

export default Toast
