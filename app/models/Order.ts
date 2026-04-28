import { Topping } from "./Topping";

export class Order {
  customerName: string;
  size: string;
  toppings: Topping[];
  extraCheese: boolean;

  constructor(
    customerName: string,
    size: string,
    toppings: Topping[],
    extraCheese: boolean,
  ) {
    this.customerName = customerName;
    this.size = size;
    this.toppings = toppings;
    this.extraCheese = extraCheese;
  }
}
