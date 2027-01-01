import { IProduct } from "./product.interface"
import { IUser } from "./user.interface"

export interface IOrder {
	id: string
	createdAt: string
	items: IProduct[]
	user: IUser
	total: number
}
