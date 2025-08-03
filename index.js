import createItems from "./services/item.js"
import * as cartService from "./services/cart.js"

const mycart = []
const myWishList = []


console.log("Welcome to your Shopee Cart! 🛒")

const item1 = await createItems("Brinco", 30.00, 1)
const item2 = await createItems("Cropped", 45.00, 2)

//Added items to my cart
await cartService.addItem(mycart, item1)
await cartService.addItem(mycart, item2)

//Deleted items to my cars
//await cartService.deleteItem(mycart, item1.name)
//await cartService.deleteItem(mycart, item2.name)

await cartService.removeItem(mycart, item2)


await cartService.displayCart(mycart)

console.log("\nShopee Cart Total is: ")

await cartService.calculateTotal(mycart)

