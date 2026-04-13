function greet(name:string):string{

    return `Hola ${ name}`; 

}

const greet2 = (name:string):string => {
        return `Hola ${ name}`; 

}

const message = greet('Goku');
const message2 = greet2('Vegeta');

console.log(message);
console.log(message2);

interface User{
    uid: string,
    username: string,
};

function getUser():User{
    return {
        uid: 'ABC-123',
        username: 'Juano211',
    };
}

const getUser2 = ():User=>{

    return {
        uid: 'ABC-199',
        username: 'Maria123',
    };
}


console.log(getUser);
console.log(getUser2);

const myArray:number[] = [1,2,3,4];

myArray.forEach(function(value){
    console.log({value});
});

myArray.forEach((value)=>{
console.log(value);
});

myArray.forEach(console.log);

