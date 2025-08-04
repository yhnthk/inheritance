// class animal {
//     constructor(name) {
//         this.name = name;
//     }
//     eat() {
//         console.log(`${this.name} sedang makan`);
//     }
// }
// class kuda extends animal {
//     constructor(name, mood) {
//         super(name);
//         this.mood = mood;
//     }
//     hachimi() {
//         console.log(`${this.name} si ${this.mood} makan`);
//     }
// }

// const tokai = new kuda("teio", "senang");
// tokai.eat();
// tokai.hachimi();

//laatihan 1
// class animal {
//     constructor(name) {
//         this.name = name;
//     }
//     aw() {
//         console.log(`${this.name} is barking`);
//     }
// }
// class dawg extends animal {
//     constructor(name) {
//         super(name);
//         // this.mood = mood;
//     }
//     bark() {
//         console.log(`${this.name} is bark`);
//     }
// }
// class bird extends animal {
//     constructor(name) {
//         super(name);
//         // this.mood = mood;
//     }
//     fly() {
//         console.log(`${this.name} is flying`);
//     }
// }

// const watde = new dawg("dog");
// watde.aw();
// const fried = new bird("bob");
// fried.fly();

//latihan 2
class employee {
    constructor(name, position, salary) {
        this.name = name;
        this.position = position;
        this.salary = salary;
    }
    employee() {
        console.log(`${this.name}, position in ${this.position}, salary is at ${this.salary} cool`);
    }
}

class manager extends employee {
    constructor(name, position, salary, department) {
        super(name, position, salary); 
        this.department = department;
    }
    lead() {
        console.log(`${this.name} is the leader of the ${this.department} department with a salary of ${this.salary}`);
    }
}

const work = new manager("Peter", "Team Lead", 10.99, "Engineering");
work.lead(); 
