import { Item } from "./item.model";

export interface OrderDetail {
    orderDetailId?: number;  // opcional porque lo genera el backend
    orderId?: number;
    itemId: number;
    quantity: number;
    item?: Item;  // relación para obtener info del producto
}
