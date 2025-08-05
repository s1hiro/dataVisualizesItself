let cardbody1 = document.getElementById("cardBody")
let peopleCards = document.getElementById("peoplecards")

for(let i = 0; i < data.results.length; i++) {

    let newDiv = document.createElement("div")
    let newDivS = newDiv.style
    newDiv.classList.add("card")
    newDivS.textAlign = "CENTER"
    newDivS.backgroundColor = "black"
    newDivS.color = "rgba(255, 10, 10, .9)"
    newDivS.fontFamily = "sans-serif"
    newDivS.fontSize = "20px"
    newDivS.fontWeight = 700

    let newImg = document.createElement("img")
    newImg.src = data.results[i].picture.large

    let name = document.createElement("p")
    let nameData = data.results[i].name
    name.innerText = `${i + 1}. ${nameData.title} ${nameData.first} ${nameData.last}`
    name.style.textDecoration = "underline"

    let coords = document.createElement("p")
    let coord = `Longitude: ${data.results[i].location.coordinates.longitude}, Latitude: ${data.results[i].location.    coordinates.latitude}`
    coords.innerText = coord
    coords.style.color = "rgba(50, 50, 240, .85)"

    let age = document.createElement("p")
    let ageData = data.results[i].dob.age
    age.style.color = "white"
    age.innerText = `Is ${ageData} years old.`

    peopleCards.appendChild(newDiv)
    newDiv.appendChild(name)
    newDiv.appendChild(newImg)
    newDiv.appendChild(coords)
    newDiv.appendChild(age)
}
