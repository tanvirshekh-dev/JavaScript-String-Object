const collage = {
    name: "uttara rajuk collage",
    class: ["11", "12"],
    events: ["science fair", "bijoy dibos", "21 feb"],
    unique: {
        dressColor: "white",
        result: {
            gpa: 5,
            merit: "mid level"
        }
    }
}

// console.log(collage);
console.log(collage.events);
collage.events[1] = "16 december"
console.log(collage);
console.log(collage.unique.dressColor);
console.log(collage.unique.result);
collage.unique.result.merit = "top most level"
console.log(collage.unique.result.merit);


delete collage.class;
console.log(collage);




