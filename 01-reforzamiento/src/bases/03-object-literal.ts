interface Person {
    firstName: string;
    lastName: string;
    age: number;
    address?: {
        postalCode: number;
        city: string;
    };
}

const ironman: Person ={
    firstName: 'Tony',
    lastName: 'Montana',
    age: 45,
    address:{
        postalCode:12123,
        city: 'New York',
    },
};

ironman.firstName = 'Juan';

const spiderman = {...ironman};
spiderman.firstName = 'Peter';
spiderman.lastName = 'Parker';
spiderman.age = 22;

console.log(spiderman);

console.log(ironman);