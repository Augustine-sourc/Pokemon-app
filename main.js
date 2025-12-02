async function search(){
  try{
    const input = document.getElementById("input").value.toLowerCase()
    const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${input}`)
    const data = await response.json()
    const image = document.getElementById("image")

    if(!response.ok){
      throw new Error("Could not fetch resourse");
    }

    image.src = data.sprites.front_default
    image.style.display = "block"
  }catch (err) {
     console.log(err)
  }
}

search()














// async function pokimon() {
//   try {
//     
    


// }

// pokimon()