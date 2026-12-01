import { createSideBar } from "./newsest_icon.js";
import { createPost } from "./block_post.js";
import { createHelpfulMonth } from "./helpful_month.js";
import { createTopics } from "./topics.js";
import { createPopup, initPopup } from "./popup.js";

document.addEventListener("DOMContentLoaded", async () => {

    const res = await fetch("/data/newsest_icon.json");
    const data = await res.json();

    const post_res = await fetch("/data/block_post.json");
    const post_data = await post_res.json();

    const helpful_month_res = await fetch("/data/helpful_month.json");
    const helpful_month_data = await helpful_month_res.json();

    const topics_res = await fetch("/data/topics.json");
    const topics_data = await topics_res.json();

    const popup_res = await fetch("/data/new_popup.json");
    const popup_data = await popup_res.json();

    const container = document.getElementById("sidebar_icons");
    const post = document.getElementById("post");
    const helpfulMonth = document.getElementById("helpful_month");
    const topics = document.getElementById("topics");
    const popup = document.getElementById("popup");

    if (container) container.innerHTML = createSideBar(data);
    if (post) post.innerHTML = createPost(post_data);
    if (helpfulMonth) helpfulMonth.innerHTML = createHelpfulMonth(helpful_month_data);
    if (topics) topics.innerHTML = createTopics(topics_data);
    if (popup) popup.innerHTML = createPopup(popup_data);

    initPopup();

});