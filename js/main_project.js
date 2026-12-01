import { createCards } from "./project.js";

document.addEventListener("DOMContentLoaded", async () => {

    const card_res = await fetch("/data/project.json");
    const card_data = await card_res.json();

    document.getElementById("card").innerHTML = createCards({ cards: card_data }); // ✅

});