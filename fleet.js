// Practice: Help a logistics company build a system to manage its fleet of vehicles
// 1. Create individual vehicles with properties like type, make, model, year, and mileage.
// 2. Add a method to update the mileage of a vehicle when it is used.
// 3. Add a method to display the details of the vehicle in a user-friendly format.
// 4. Instantiate multiple vehicles from the class and test your methods


//1 create individual vehicles with properties
class vehicle {
    constructor(type, make, model, year, mileage=0) {
        this.type = type;
        this.make = make;
        this.model = model;
        this.year = year;
        this.mileage = mileage;
    }



//2 method to update mileage
    drive(distance) {
        if (distance >0) {
            this.mileage += distance;
        } else {
            console.log("Distance must be a positive number.");
        }
    }

//3 method to display details in a user friendly way
    getDetails() {
        return `The ${this.type} in your fleet is a ${this.year} ${this.make} ${this.model} with ${this.mileage} miles.`;
    }
}


//4 testing getting vehicle details
let toyotaTacoma = new vehicle('truck', 'Toyota', 'Tacoma', 2020, 81500);
let hondaCivic = new vehicle('sedan', 'Honda', 'Civic', 2024, 17000);
let harleyRoadGlide = new vehicle('motorcycle', 'Harley Davidson', 'Road Glide', 2026, 1500);

console.log(toyotaTacoma.getDetails());
console.log(hondaCivic.getDetails());
console.log(harleyRoadGlide.getDetails());

//updating mileage
toyotaTacoma.drive(500);
console.log("Recent trip detected! Updated mileage for your vehicle:", toyotaTacoma.getDetails());
