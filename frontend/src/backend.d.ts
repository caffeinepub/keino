import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Investment {
    id: bigint;
    date: Time;
    notes: string;
    amountInvested: bigint;
    returnProfit: bigint;
}
export type Time = bigint;
export interface PickleSales {
    id: bigint;
    date: Time;
    productName: string;
    quantity: bigint;
    buyer: string;
    price: bigint;
}
export interface Order {
    id: bigint;
    total: number;
    createdAt: bigint;
    productId: bigint;
    productName: string;
    quantity: bigint;
    priceAtOrder: number;
}
export interface Product {
    id: bigint;
    name: string;
    price: number;
}
export interface backendInterface {
    calculateTotalInvested(): Promise<bigint>;
    calculateTotalPickleSalesRevenue(): Promise<bigint>;
    calculateTotalReturns(): Promise<bigint>;
    createInvestment(date: Time, amountInvested: bigint, returnProfit: bigint, notes: string): Promise<Investment>;
    createOrder(productId: bigint, productName: string, quantity: bigint, priceAtOrder: number, total: number, createdAt: bigint): Promise<Order>;
    createPickleSale(date: Time, productName: string, quantity: bigint, price: bigint, buyer: string): Promise<PickleSales>;
    createProduct(name: string, price: number): Promise<Product>;
    deleteInvestment(id: bigint): Promise<void>;
    deleteOrder(id: bigint): Promise<void>;
    deletePickleSale(id: bigint): Promise<void>;
    deleteProduct(id: bigint): Promise<void>;
    getAllInvestments(): Promise<Array<Investment>>;
    getAllOrders(): Promise<Array<Order>>;
    getAllPickleSales(): Promise<Array<PickleSales>>;
    getAllProducts(): Promise<Array<Product>>;
    getInvestment(id: bigint): Promise<Investment>;
    getOrder(id: bigint): Promise<Order>;
    getPickleSale(id: bigint): Promise<PickleSales>;
    getProduct(id: bigint): Promise<Product>;
    updateInvestment(id: bigint, date: Time, amountInvested: bigint, returnProfit: bigint, notes: string): Promise<void>;
    updateOrder(id: bigint, productId: bigint, productName: string, quantity: bigint, priceAtOrder: number, total: number, createdAt: bigint): Promise<void>;
    updatePickleSale(id: bigint, date: Time, productName: string, quantity: bigint, price: bigint, buyer: string): Promise<void>;
    updateProduct(id: bigint, name: string, price: number): Promise<void>;
}
