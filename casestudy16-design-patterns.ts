// 1. Observer interface
interface Observer {
  update(msg: string): void;
}


class Customer implements Observer {
  update(msg: string) {
    console.log("Customer:", msg);
  }
}

class Inventory implements Observer {
  update(msg: string) {
    console.log("Inventory: Stock updated after order.");
  }
}

class PromotionSystem implements Observer {
  update(msg: string) {
    console.log("Promotion: Buy 1 Get 1 Free on your next order!");
  }
}


class DrinkOrder {
  private observers: Observer[] = [];

  addObserver(obs: Observer) {
    this.observers.push(obs);
  }

  notifyAll(msg: string) {
    this.observers.forEach(obs => obs.update(msg));
  }

  completeOrder() {
    console.log("Order is completed. Notifying systems...\n");
    this.notifyAll("Order complete!");
  }
}


const order = new DrinkOrder();

order.addObserver(new Customer());
order.addObserver(new Inventory());
order.addObserver(new PromotionSystem());

order.completeOrder();