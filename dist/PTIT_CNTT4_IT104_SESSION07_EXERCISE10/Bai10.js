"use strict";
class MenuItem {
    constructor(id, name, price) {
        this.id = id;
        this.name = name;
        this.price = price;
    }
}
class Table {
    constructor(id, capacity) {
        this.id = id;
        this.capacity = capacity;
        this.available = true;
    }
}
class Reservation {
    constructor(id, customerName, tableId) {
        this.id = id;
        this.customerName = customerName;
        this.tableId = tableId;
    }
}
class Order {
    constructor(id, tableId, items) {
        this.id = id;
        this.tableId = tableId;
        this.items = items;
    }
    getTotal() {
        return this.items.reduce((total, item) => total + item.price, 0);
    }
}
class Restaurant {
    constructor() {
        this.menu = [];
        this.tables = [];
        this.reservations = [];
        this.orders = [];
    }
    addMenuItem(item) {
        this.menu.push(item);
        console.log(`Added menu item: ${item.name} (${item.price} VND)`);
    }
    addTable(table) {
        this.tables.push(table);
        console.log(`Added table: ID ${table.id} - Capacity ${table.capacity}`);
    }
    makeReservation(customerName, tableId) {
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
    placeOrder(tableId, items) {
        const table = this.tables.find(t => t.id === tableId);
        if (!table || table.available) {
            console.log(`Cannot place order: Table ${tableId} is not reserved`);
            return;
        }
        const order = new Order(this.orders.length + 1, tableId, items);
        this.orders.push(order);
        console.log(`Order placed for table ${tableId}`);
    }
    generateBill(tableId) {
        const tableOrders = this.orders.filter(o => o.tableId === tableId);
        if (tableOrders.length === 0) {
            console.log(`No orders found for table ${tableId}`);
            return;
        }
        const total = tableOrders.reduce((sum, order) => sum + order.getTotal(), 0);
        console.log(`Bill for table ${tableId}: ${total} VND`);
        const table = this.tables.find(t => t.id === tableId);
        if (table)
            table.available = true;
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
