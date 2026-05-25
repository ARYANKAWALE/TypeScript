let name: "aryan" | "Pratik" | "satyam" = "aryan";

let apiResponse: string | number | boolean = "Success";

let airlineSeat: "aisle" | "window" | "middle";

airlineSeat = "aisle";

const orders = ["23","54","63","92","12"];

let currentOrder:string |  number;

for(let order of orders){
    if(order === "54"){
        currentOrder = order;
        break;
    }
}
currentOrder = 54;
console.log(currentOrder);