async function chamar() {
    const id = Math.floor(Math.random() * 7520) + 1
    const resposta = `https://api.disneyapi.dev/character/${id}`
    const resp = await fetch(resposta)
    const obj = await resp.json()
    const person = obj.data

    document.getElementById("personagem").innerHTML = `<img src="${person.imageUrl}">`
    document.getElementById("nome").innerHTML = `Nome do personagem: ${person.name}`
}