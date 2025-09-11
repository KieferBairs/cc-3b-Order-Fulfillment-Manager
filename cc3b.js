// Coding Challenge 3b

let Inventory = [                                       //Created Arrray
    {sku:"sku-001",name:"Socks",price:15.99,stock:27},
    {sku:"sku-002",name:"Shirts",price:22.99,stock:36},
    {sku:"sku-003",name:"Pants",price:39.99,stock:12},
    {sku:"sku-004",name:"Shoes",price:60.99,stock:17},
];

//Summary of products
Inventory.forEach(obj => console.log(`${obj.sku}\t|\t${obj.name}\t|\t${obj.price}\t|\t${obj.stock}`))

//Addition/Removal of Hats

console.log(Inventory.push("Hats"))
console.log(Inventory)
console.log(Inventory.pop())

//Sale on Socks
let sockSale = Inventory.price (s => s * .90)












