import { OrderDetail } from "./order-detail.model";
export interface Order {
    OrderId : number;
    PersonId : number;
    Person : string;
    number : number;
    CreatedBy : string;
    CreatedAt : string;
    UpdatedBy : string;
    UpdatedAt : string;
    OrderDetails : any [];
}

