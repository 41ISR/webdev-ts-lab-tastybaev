type OrderStatus = "new" | "cooking" | "delivering" | "done" | "cancelled";

interface IMenuItem {
    readonly id: string;
    title: string;
    price: number;
    tags?: string[];
    label(): string;
}

const menu: IMenuItem[] =[
    {
        id: "m1",
        title: "Капучино",
        price: 250,
        label() {
            return `${this.title} - ${this.price} ₽`
        },
    },
    
    {
        id: "m2",
        title: "Круассан",
        price: 180,
        label() {
            return `${this.title} - ${this.price} ₽`
        },
    },

    {
        id: "m3",
        title: "Чизкейк",
        price: 320,
        label(){
            return `${this.title} - ${this.price} ₽`
        },
    },
];

for (const item of menu){
    console.log(item.label());
}

interface IOrderItem {
    menuItemId: string;
    title: string;
    price: number;
    quantity: number;
    comment?:string;
}

function itemTotal(item: IOrderItem): number{
    return item.price * item.quantity;
}

const sampleItem: IOrderItem ={
    menuItemId: "m1",
    title: "Капучино",
    price:250,
    quantity:2,
};

console.log("Стоимость позиции:", itemTotal(sampleItem));

interface ICustomer{
    name: string;
    phone: string;
}

interface IOrder{
    id:string;
    customer:ICustomer;
    items:IOrderItem[];
    status:OrderStatus;
    createdAt:string;
}

function orderTotal(order: IOrder): number {
    let total =0;
    for (const item of order.items) {
        total += item.price * item.quantity
    }
    return total;
}

const order: IOrder = {
    id: "o101",
    customer: {
        name: "Елена",
        phone: "+7 900 123-45-67",
    },
    items: [
        {menuItemId: "m1", title: "Капучино", price: 250, quantity: 2},
        {menuItemId: "m2", title: "Чизкейк", price: 320, quantity: 1, comment: "Без мяты"},
    ],
    status: "new",
    createdAt: "2026-12-07T14:00:00",
};
console.log("Итого по заказу:" , orderTotal(order));

const{
    id,
    status,
    customer: {name: customerName},
} = order

const {title: firstItemTitle, comment ="без комментария"} = order.items[0];

console.log({id, status, customerName, firstItemTitle,comment});

function canAfford(wallet: {balance:number}, price: number): boolean{
    return wallet.balance >= price;
}

const wallet = {balance: 500, currency: "RUB"};
console.log("Хватает средств:", canAfford(wallet, 300) );