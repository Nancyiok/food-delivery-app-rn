import { Href } from 'expo-router'

import { TypeFeatherIconNames } from '../icon.interface'

export interface IMenuItem {
	icon: TypeFeatherIconNames
	path: Href
}
