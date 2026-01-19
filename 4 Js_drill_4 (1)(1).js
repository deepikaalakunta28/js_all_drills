const users = {
    "John": {
        age: 24,
        desgination: "Senior Golang Developer",
        interests: ["Chess, Reading Comics, Playing Video Games"],
        qualification: "Masters",
        nationality: "Greenland"
    },
    "Ron": {
        age: 19,
        desgination: "Intern - Golang",
        interests: ["Video Games"],
        qualification: "Bachelor",
        nationality: "UK"
    },
    "Wanda": {
        age: 24,
        desgination: "Intern - Javascript",
        interests: ["Piano"],
        qualification: "Bachaelor",
        nationality: "Germany"
    },
    "Rob": {
        age: 34,
        desgination: "Senior Javascript Developer",
        interests: ["Walking his dog, Cooking"],
        qualification: "Masters",
        nationality: "USA"
    },
    "Pike": {
        age: 23,
        desgination: "Python Developer",
        interests: ["Listing Songs, Watching Movies"],
        qualification: "Bachaelor's Degree",
        nationality: "Germany"
    }
}



// Q1 Find all users who are interested in playing video games.

function playingvideogames(data) {
  let result = [];

  for (let user in data) {
    let interests = data[user].interests;

    for (let i = 0; i < interests.length; i++) {
      if (interests[i].toLowerCase().includes("video games")) {
        result.push(user);
      }
    }
  }

  return result;
}
console.log(playingvideogames(users));



function playingvideogames(data) {
  let result = [];

  for (let user in data) {
    let interests = data[user].interests;

    for (let i = 0; i < interests.length; i++) {
      if (interests[i] === "Playing Video Games") {
        result.push(user); // push user name
      }
    }
  }

  return result;"Germany"
}

console.log(playingvideogames(users));

// Q2 Find all users staying in Germany.
function statingingermany(data){
    let result=[]
    for(let user in data){
        if(data[user].nationality==="Germany"){
            result.push(user)
        }
    }
    return result
}
console.log(statingingermany(users))

// Q3 Find all users with masters Degree.

function findmasters(data){
    let result=[]
    for(let user in data){
        if(data[user]. qualification==="Masters"){
            result.push(user)
        }
    }
    return result
}
console.log(findmasters(users))

// Q4 Group users based on their Programming language mentioned in their designation.
function findmasters(data){
    let result={}
    for(let user in data){
        let desginattion=data[user].desgination
        if(result[desginattion]===undefined){
            result[desginattion]=[]
        }
        result[desginattion].push(user);
    }
    return result
}
console.log(findmasters(users))


