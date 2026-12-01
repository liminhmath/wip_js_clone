
import { createPosts } from "./post_unanswered.js";
import { createHelpfulMonth } from "./helpful_month.js";
import { createTopics } from "./topics.js";

document.addEventListener("DOMContentLoaded", async () => {


    const post_res = await fetch("/data/post_unanswered.json");
    const post_data = await post_res.json();

    const helpful_month_res = await fetch("/data/helpful_month.json");
    const helpful_month_data = await helpful_month_res.json();

    const topics_res = await fetch("/data/topics.json");
    const topics_data = await topics_res.json();

    document.getElementById("post").innerHTML = createPosts(post_data.posts);
    document.getElementById("helpful_month").innerHTML = createHelpfulMonth(helpful_month_data);
    document.getElementById("topics").innerHTML = createTopics(topics_data);

});