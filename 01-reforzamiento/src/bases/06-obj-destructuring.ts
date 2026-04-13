const person = {
    name: 'Tony',
    age: 40,
    key: 'InronMan',
};


const {age,name, key} = person;

console.log({name, age, key});

interface Hero {
    name: string;
    age: number;
    key: string;
    rank?: string;
}

const useContext = ({name, age , key, rank}:Hero)=>{
 
    return {
        keyName: key, 
        user: {
            name, 
            age,

        },
        rank: rank,
    };
};

const context = useContext(person);

console.log(context);

const {rank, keyName, user:{name:superName ,}} = useContext(person);

console.log({rank , keyName, superName})

