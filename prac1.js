const favouritesMovies = {
    Matrix: {
        imdbRating: 8.3,
        actors: ["Keanu Reeves", "Carrie-Anniee"],
        oscarNominations: 2,
        genre: ["sci-fi", "adventure"],
        totalEarnings: "$680M",
    },
    FightClub: {
        imdbRating: 8.8,
        actors: ["Edward Norton", "Brad Pitt"],
        oscarNominations: 6,
        genre: ["thriller", "drama"],
        totalEarnings: "$350M",
    },
    Inception: {
        imdbRating: 8.3,
        actors: ["Tom Hardy", "Leonardo Dicaprio"],
        oscarNominations: 12,
        genre: ["sci-fi", "adventure"],
        totalEarnings: "$870M",
    },
    "The Dark Knight": {
        imdbRating: 8.9,
        actors: ["Christian Bale", "Heath Ledger"],
        oscarNominations: 12,

        genre: ["thriller"],
        totalEarnings: "$744M",
    },
    "Pulp Fiction": {
        imdbRating: 8.3,

        actors: ["Sameul L. Jackson", "Bruce Willis"],
        oscarNominations: 7,
        genre: ["drama", "crime"],
        totalEarnings: "$455M",
    },
    Titanic: {
        imdbRating: 8.3,
        actors: ["Leonardo Dicaprio", "Kate Winslet"],
        oscarNominations: 13,
        genre: ["drama"],
        totalEarnings: "$800M",
    },
};

const entries=Object.entries(favouritesMovies)
const highestval=entries.reduce((best,curr)=>{
    return curr[1].imdbRating>best[1].imdbRating?curr:best;
});
console.log(highestval[0],highestval[1].imdbRating)


// const entries=Object.entries(favouritesMovies)
// const uniqueactor=entries.reduce((acc,[name,d])=>{
//     d.actors.forEach(actor=>{
//         if(!acc.includes(actor)){
//             acc.push(actor)
//         }
//     })
//     return acc
// },[]).length
// console.log(uniqueactor)

// const entries = Object.entries(favouritesMovies);

// const uniqueActorCount = entries.reduce((acc, [movieName, details]) => {
//   details.actors.forEach(actor => {
//     if (!acc.includes(actor)) {
//       acc.push(actor);
//     }
//   });
//   return acc;
// }, []).length;

// console.log("Unique actor count:", uniqueActorCount);



// Find all unique genres from favouritesMovies.

// Find all unique genres using higher order functions (reduce, forEach, etc.).

// Calculate total earnings of all movies (sum of totalEarnings).

// Find which movies have Leonardo Dicaprio in their actors list.

// Find which movies have Leonardo Dicaprio using higher order functions.

// Implement map() manually (multiply each number by 2 and return a new array).



// Find all unique genres from favouritesMovies.
// function finduniquegenere(data) {
//     let result = []
//     for(let user in data){
//         let genre=data[user].genre
//         for(let i=0;i<genre.length;i++){
//             let g=genre[i]
//             if(! result.includes(g)){
//                 result.push(g)
//             }
//         }
//     }
//     return result
// }
// console.log(finduniquegenere(favouritesMovies))


// Calculate total earnings of all movies (sum of totalEarnings).
// function totalenarning(data){
//     let total=0
//     for(let user in data){
//         let totalEarnings=data[user].totalEarnings
//         let res=totalEarnings.replace('$',"").replace('M',"")
//         total+=Number(res)
//     }
//     return total
// }
// console.log(totalenarning(favouritesMovies))

// Find which movies have Leonardo Dicaprio in their actors list.
// function findlernardo(data){
//   let result = []
//   for (let movie in data) {
//     let actors = data[movie].actors
//     for (let i = 0; i < actors.length; i++) {
//       if (actors[i] === "Leonardo Dicaprio") {
//         result.push(movie)
//         break
//       }
//     }
//   }
//   return result
// }
// console.log(findlernardo(favouritesMovies))

// Find which movies have Leonardo Dicaprio using higher order functions