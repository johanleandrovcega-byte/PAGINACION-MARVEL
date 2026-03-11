import { getCharacters } from "./service.js";
import { state, totalPages, getCurrentCharacters } from "./state.js";
import { renderCharacters, renderPage, showLoader } from "./ui.js";

async function loadCharacters(){

try{

showLoader(true);

state.characters = await getCharacters();
state.filtered = state.characters;

showLoader(false);

renderCharacters(getCurrentCharacters());
renderPage();

}catch(error){

console.error(error);

}

}

document.getElementById("nextBtn").onclick=()=>{

if(state.page < totalPages()){
state.page++;
renderCharacters(getCurrentCharacters());
renderPage();
}

};

document.getElementById("prevBtn").onclick=()=>{

if(state.page > 1){
state.page--;
renderCharacters(getCurrentCharacters());
renderPage();
}

};

document.getElementById("firstBtn").onclick=()=>{

state.page = 1;
renderCharacters(getCurrentCharacters());
renderPage();

};

document.getElementById("lastBtn").onclick=()=>{

state.page = totalPages();
renderCharacters(getCurrentCharacters());
renderPage();

};

document.getElementById("limitSelect").onchange=(e)=>{

state.limit = parseInt(e.target.value);
state.page = 1;

renderCharacters(getCurrentCharacters());
renderPage();

};

document.getElementById("searchInput").oninput=(e)=>{

const text = e.target.value.toLowerCase();

state.filtered = state.characters.filter(hero =>
hero.name.toLowerCase().includes(text)
);

state.page = 1;

renderCharacters(getCurrentCharacters());
renderPage();

};

loadCharacters();
