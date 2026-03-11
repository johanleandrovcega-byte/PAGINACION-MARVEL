import { state, totalPages } from "./state.js";

export function renderCharacters(characters){

const container = document.getElementById("characters");

container.innerHTML = "";

characters.forEach(hero => {

container.innerHTML += `
<div class="card">
<img src="${hero.images.lg}">
<h3>${hero.name}</h3>
</div>
`;

});

}

export function renderPage(){

document.getElementById("pageIndicator").textContent =
`Página ${state.page} de ${totalPages()}`;

}

export function showLoader(show){

document.getElementById("loader").style.display =
show ? "block" : "none";

}
