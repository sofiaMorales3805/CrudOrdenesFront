export interface Person {
    personId? : number;
    firstName : string;
    lastName : string;
    email : string;
    createdAt: string;    
    updatedAt?: string;   
    orders?: any[]; 
}
