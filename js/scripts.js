
import { createSideBar } from "./sidebar.js";
import { createPosts, LikeButtons, TagPopups } from "./post.js";
import { createSearch } from "./btn_search.js";
import { createProjects } from "./box_project.js";
import { createStreaks } from "./box_streak.js";
import { createPopup, initPopup } from "./popup.js";

document.addEventListener("DOMContentLoaded", async () => {

  const res = await fetch("/data/icons.json");
  const data = await res.json();

  const post_res = await fetch("/data/post.json");
  const post_data = await post_res.json();

  const search_btn_res = await fetch("/data/btn_search.json");
  const search_btn_data = await search_btn_res.json();

  const project_res = await fetch("/data/box_project.json");
  const project_data = await project_res.json();

  const streak_res = await fetch("/data/box_streak.json");
  const streak_data = await streak_res.json();

  const popup_res = await fetch("/data/popup.json");
  const popup_data = await popup_res.json();



  const container = document.getElementById("sidebar_icons");

  if (container) {
    container.innerHTML = createSideBar(data);
  }

  document.getElementById("post").innerHTML = createPosts(post_data);
  document.getElementById("btn_search").innerHTML = createSearch(search_btn_data);
  document.getElementById("project").innerHTML = createProjects(project_data);
  document.getElementById("streak").innerHTML = createStreaks(streak_data);
  document.getElementById("popup").innerHTML = createPopup(popup_data);




    console.log(data);
    LikeButtons();
    TagPopups();
    initPopup();
});
