import { createUpgrade } from "./box_upgrade.js";
import { createProMembers } from "./member.js";

document.addEventListener("DOMContentLoaded", async () => {


    const box_upgrade_res = await fetch("/data/box_upgrade.json");
    const box_upgrade_data = await box_upgrade_res.json();

    const member_res = await fetch("/data/member.json");
    const member_data = await member_res.json();


    document.getElementById("box_upgrade").innerHTML = createUpgrade(box_upgrade_data);
    document.getElementById("pro_member").innerHTML = createProMembers(member_data);

});