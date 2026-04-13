const characterNames = ['Goku', 'Vegeta', 'Trunks'];
const [,,p3] = characterNames;
console.log({p3});

const returnsArrayFn = ()=>{
    return['ABC', 123] as const;
}

const [letras, numeros] = returnsArrayFn();

console.log(letras, numeros);

const useState = (value:string)=>{
    return ['Goku' , 
        (newValue:string)=>{
        console.log(newValue);
    }] as const;
};

const [name , setName] = useState('Goku');
console.log(name);
setName('Vegeta');





