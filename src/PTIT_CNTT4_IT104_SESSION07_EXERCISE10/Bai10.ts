class MenuItem {
    public id: number;
    public name: string;
    public price: number;

    constructor(id: number, name: string, price: number) {
        this.id = id;
        this.name = name;
        this.price = price;
    }
}

class Table {
    public id: number;
    public capacity: number;
    public available: boolean;

    constructor(id: number, capacity: number) {
        this.id = id;
        this.capacity = capacity;
        this.available = true;
    }
}

class Reservation {
    public id: number;
    public customerName: string;
    public tableId: number;

    constructor(id: number, customerName: string, tableId: number) {
        this.id = id;
        this.customerName = customerName;
        this.tableId = tableId;
    }
}

class Order {
    public id: number;
    public tableId: number;
    public items: MenuItem[];

    constructor(id: number, tableId: number, items: MenuItem[]) {
        this.id = id;
        this.tableId = tableId;
        this.items = items;
    }

    public getTotal(): number {
        return this.items.reduce((total, item) => total + item.price, 0);
    }
}

class Restaurant {
    public menu: MenuItem[];
    public tables: Table[];
    public reservations: Reservation[];
    public orders: Order[];

    constructor() {
        this.menu = [];
        this.tables = [];
        this.reservations = [];
        this.orders = [];
    }

    public addMenuItem(item: MenuItem): void {
        this.menu.push(item);
        console.log(`Added menu item: ${item.name} (${item.price} VND)`);
    }

    public addTable(table: Table): void {
        this.tables.push(table);
        console.log(`Added table: ID ${table.id} - Capacity ${table.capacity}`);
    }

    public makeReservation(customerName: string, tableId: number): void {
        const table = this.tables.find(t => t.id === tableId);
        if (!table) {
            console.log(`Table ID ${tableId} not found`);
            return;
        }
        if (!table.available) {
            console.log(`Table ID ${tableId} is already reserved`);
            return;
        }
        table.available = false;
        const reservation = new Reservation(this.reservations.length + 1, customerName, tableId);
        this.reservations.push(reservation);
        console.log(`Reservation made for ${customerName} at table ${tableId}`);
    }

    public placeOrder(tableId: number, items: MenuItem[]): void {
        const table = this.tables.find(t => t.id === tableId);
        if (!table || table.available) {
            console.log(`Cannot place order: Table ${tableId} is not reserved`);
            return;
        }
        const order = new Order(this.orders.length + 1, tableId, items);
        this.orders.push(order);
        console.log(`Order placed for table ${tableId}`);
    }

    public generateBill(tableId: number): void {
        const tableOrders = this.orders.filter(o => o.tableId === tableId);
        if (tableOrders.length === 0) {
            console.log(`No orders found for table ${tableId}`);
            return;
        }
        const total = tableOrders.reduce((sum, order) => sum + order.getTotal(), 0);
        console.log(`Bill for table ${tableId}: ${total} VND`);
        const table = this.tables.find(t => t.id === tableId);
        if (table) table.available = true;
        this.orders = this.orders.filter(o => o.tableId !== tableId);
    }
}
const restaurant = new Restaurant();

const pizza = new MenuItem(1, "Pizza", 120000);
const pasta = new MenuItem(2, "Pasta", 90000);
restaurant.addMenuItem(pizza);
restaurant.addMenuItem(pasta);

restaurant.addTable(new Table(1, 4));
restaurant.addTable(new Table(2, 2));

restaurant.makeReservation("Nguyen Van A", 1);
restaurant.makeReservation("Tran Thi B", 2);

restaurant.placeOrder(1, [pizza, pasta, pasta]);
restaurant.placeOrder(2, [pizza]);

restaurant.generateBill(1);
restaurant.generateBill(2);
