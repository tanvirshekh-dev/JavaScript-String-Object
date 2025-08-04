const mobile = {
    brand: "oppo",
    price: '30000',
    color: "blue",
    processor: "snapdragon",
    isNew: true
}
console.log(mobile);

// for in method in object
for (const key in mobile) {
    console.log(key, ":", mobile[key]);
    
}


// for of loop in a array in object
const keys = Object.keys(mobile);
console.log(keys);


for (const key of keys) {
    console.log(key, ":", mobile[key]);
    
}