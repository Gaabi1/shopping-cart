//Creates items with correct subtotal
async function createItems(name, price, quantity) {
    return{
        name,
        price,
        quantity,
        subtotal: () => price * quantity,
    }
    
}


export default createItems