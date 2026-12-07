type OrderStatus = "new" | "cooking" | "delivering" | "done" | "cancelled"

function statusLabel(status:OrderStatus): string {
    switch (status) {
        case "new":
            return "Новый";
        case "cooking":
            return "Готовится";
        case "delivering":
            return "В доставке";
        case "done":
            return "Завершён";
        case "cancelled":
            return "Отменён";                
    }
}
const allStatuses: OrderStatus[] = ["new", "cooking", "delivering","done", "cancelled"];
for (const status of allStatuses) {
    console.log(`${status}: ${statusLabel(status)}`);
}

function orderTotal(price: number, quality:number, deliveryFee: number = 0): number {
    return price *quality + deliveryFee;    
}
console.log("Без доставки:", orderTotal(500, 2));
console.log("С доставкой:", orderTotal(500, 2, 150));

function isFinalStatus(status: OrderStatus): boolean{
    return status === "done" || status ==="cancelled";
}

console.log("isFinalStatus('cooking'):", isFinalStatus("cooking"));
console.log("isFinalStatus('done'):", isFinalStatus("done"));

function parseQuantity(raw: unknown): number | null {
    if (typeof raw === "number") {
        return Number.isInteger(raw) && raw > 0 ? raw: null;
    }
    if (typeof raw === "string"){
        const trimmed = raw.trim();
        if (trimmed === "") return null;
        const parsed =Number(trimmed);
        return Number.isInteger(parsed) && parsed > 0 ? parsed : null;
    }

    return null;
}

console.log('parseQuantity("2"):', parseQuantity("2"));
console.log("parseQuantity(2):", parseQuantity(2));
console.log("parseQuantity(2.5):", parseQuantity(2.5));
console.log("parseQuantity(-1):", parseQuantity(-1));

type Discount = 0 | 5 | 10 | 15;

function applyDiscount(total: number, discount: Discount): number {
    return total - (total * discount) / 100;
}

console.log("Скидка 0%:", applyDiscount(1000, 0));
console.log("Скидка 10%:", applyDiscount(1000, 10));
console.log("Скидка 15%:", applyDiscount(1000, 15)); 

