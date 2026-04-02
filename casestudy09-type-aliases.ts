// Primitive Alias
type CustomerID = string;


// Union Alias
type OrderStatus = "pending" | "shipped" | "returned";


// Object Alias
type Customer = {
  id: CustomerID;
  name: string;
  email?: string;
};


// Function Type Alias (with callback)
type ProcessOrder = (
  orderId: number,
  callback: (status: OrderStatus) => void
) => void;


// Generic Alias
type Container<T> = {
  value: T;
  timestamp: Date;
};

