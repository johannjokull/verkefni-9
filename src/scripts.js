import { el, empty, } from "./lib/elements.js"
import { sleep } from "./lib/helpers.js"
import { search } from "./lib/api.js"
// TODO leit í API
// TODO Sýna niðurstöður á síðunni
const artSearcher = document.querySelector(".art-searcher");

const statusElement = el('p', {}, "sláðu inn leitarorð til að byrja");
const resultsElement = el("ul");
const resultElement = el("div", {}, statusElement, resultsElement);

const inputElement = document.createElement
("input");
inputElement.setAttribute("name", "query");

/**
 * 
 * @param {Event} e Form submit event.
 */
async function onSubmitHandler(e) {
    e.preventDefault();
    empty(resultsElement);

    const query = inputElement.value;
    statusElement.textContent = `Leita að ${query}...`;

    await sleep(0.5);
    const results = await search(query);
    console.log('niðurstöður!', results)

    statusElement.textContent = `Leitarniðurstöður fyrir ${query}: `;

    if(!results) {
        statusElement.textContent = 'villa við leit!';
        return;
    }

    const data = results.data;

    for( const item of data) {
        const text = item.title;
        const id = item.id;

        const resultItem = el("li", {}, el("a", { href: "/?id=" + id }, text));

        resultsElement.appendChild(resultItem);
    }
}

const formElement = el(
    "form",
    { submit: onSubmitHandler },
    el("label", {}, "Leitarorð"),
    inputElement,
    el("button", { type: "submit" }, "Leita")

);


artSearcher?.appendChild(formElement);
artSearcher?.appendChild(resultElement);

const id = new URLSearchParams(window.location.search).get("id");

console.log("id er " + id)