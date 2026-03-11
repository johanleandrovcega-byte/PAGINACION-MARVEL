export const state = {
page:1,
limit:10,
characters:[],
filtered:[]
};

export function totalPages(){
return Math.ceil(state.filtered.length / state.limit);
}

export function getCurrentCharacters(){

const start = (state.page - 1) * state.limit;
const end = start + state.limit;

return state.filtered.slice(start,end);

}
