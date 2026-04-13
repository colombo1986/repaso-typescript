import { heroes, Owner, type Hero} from "../data/heroes.data"


const getHeroById = (id: number):Hero =>{

    const hero = heroes.find((hero)=>{
        return hero.id === id;
    });

    if(!hero){
        throw new Error (`No existe un heroe con id  ${id}`)
    }

    return hero;
};

console.log(getHeroById(1));

export const getHeroByOwner = (owner: Owner )=>{

    const heroesByOwner = heroes.filter(
        hero => hero.owner === owner
    )

    return heroesByOwner;

 };
