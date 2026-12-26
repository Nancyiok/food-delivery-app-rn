import { IProduct } from '@/types/product.interface'

import { getProductsUrl } from '@/config/api.config'

import { request } from './api/request.api'

export const ProductService = {
	async getByCategory(categorySlug: string) {
		return request<IProduct[]>({
			url: getProductsUrl(`/by-category/${categorySlug}`),
			method: 'GET'
		})
	}
}
