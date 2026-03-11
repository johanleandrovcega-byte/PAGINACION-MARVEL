const URL = "https://akabab.github.io/superhero-api/api/all.json";

export async function getCharacters(){

const response = await fetch(URL);

if(!response.ok){
throw new Error("Error cargando héroes");
}

return await response.json();

}
