import { createPost, toggleLike } from "./search_post.js";

document.addEventListener("DOMContentLoaded", async () => {

    const post_res = await fetch("/data/search_post.json");
    const post_data = await post_res.json();

    document.getElementById("post").innerHTML = createPost(post_data);

    window.toggleLike = toggleLike;

});