//What actions can my cart do?

//Add items
async function addItem(userCart, item) {
    userCart.push(item)
}

//Calculate the total
async function calculateTotal(userCart) {
    const result = userCart.reduce((total, item) => total + item.subtotal(), 0)
    console.log(`\nTotal: ${result}`)
}

//Delete Item
async function deleteItem(userCart, name) {
    const index = userCart.findIndex((item) => item.name === name)

    if (index !== -1){
        userCart.splice(index, 1)
    }
}

async function displayCart(userCart) {
    console.log("\nShopee Cart List: ")
    userCart.forEach((item, index) => {
        console.log(`${index + 1}. ${item.name} - R$ ${item.price} | ${item.quantity}x | Subtotal = ${item.subtotal()}`)
    });
}

//Remove Item - decrease an item
async function removeItem(userCart, item) {
    
    const indexFound = userCart.findIndex((p) => p.name === item.name )

    if (indexFound == -1){
        console.log("Item not found!")
        return
    }

    if (userCart[indexFound].quantity > 1 ){
        userCart[indexFound].quantity -= 1
        return
    }

    if (userCart[indexFound].quantity == 1 ){
        userCart.splice(indexFound, 1)
        return
    }
}

export {
    addItem, 
    calculateTotal,
    deleteItem,
    removeItem,
    displayCart
}