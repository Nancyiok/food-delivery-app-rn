import { PayloadAction, createSlice } from '@reduxjs/toolkit'

import {
	IAddToCartPayload,
	ICartInitialState,
	IChangeQuantityPayload
} from './cart.types'
import { MIN_QUANTITY } from '@/constants/shop'

const initialState: ICartInitialState = {
	items: []
}

export const cartSlice = createSlice({
	name: 'cart',
	initialState,
	reducers: {
		addToCart: (state, action: PayloadAction<IAddToCartPayload>) => {
			const { product, quantity } = action.payload
			const isInCart = state.items.some(item => item.id === product.id)

			if (!isInCart) {
				state.items.push({ id: product.id, product, quantity })
			}
		},
		removeFromCart: (state, action: PayloadAction<string>) => {
			state.items = state.items.filter(item => item.id !== action.payload)
		},
		changeQuantity: (
			state,
			action: PayloadAction<IChangeQuantityPayload>
		) => {
			const { id, type } = action.payload
			const item = state.items.find(item => item.id === id)

			if (!item) return

			if (type === 'plus') item.quantity++
			else if (item.quantity > MIN_QUANTITY) item.quantity--
		},
		reset: state => {
			state.items = []
		}
	}
})
