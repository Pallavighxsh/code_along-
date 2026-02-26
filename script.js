/* ================= WAIT FOR DOM ================= */
document.addEventListener("DOMContentLoaded", () => {

  /* ================= TERMINAL ================= */

  const terminal = document.getElementById("terminal");

  if (terminal) {
    const lines = [
      "def code_along():",
      "    come_as_you_are()",
      "    code_what_you_want()",
      "    leave_with_progress()",
      "    repeat()",
      "",
      "    community = True",
      "    distraction = False",
      "",
      "    if building and community:",
      "        grow_bolder()",
      "    else:",
      "        keep_learning()",
      "",
      "    for meet_up in range(i):",
      "        share_wins()",
      "        ship_tiny_things()",
      "        hype_each_other()",
      "",
      "    return 'online_coding_club'"
    ];

    let i = 0, j = 0;
    const totalDuration = 25000;
    const totalChars = lines.join("").length;
    const speed = totalDuration / totalChars;

    function type(){
      if(i < lines.length){
        if(j < lines[i].length){
          terminal.textContent += lines[i][j++];
          setTimeout(type, speed);
        } else {
          terminal.textContent += "\n";
          j = 0;
          i++;
          setTimeout(type, speed * 3);
        }
      }
    }

    type();
  }


  /* ================= PIE CHART ================= */

  const pieCanvas = document.getElementById("pieChart");

  if (pieCanvas && typeof Chart !== "undefined") {
    new Chart(pieCanvas,{
      type:"pie",
      data:{
        labels:["Together","Solo"],
        datasets:[{
          data:[80,20],
          backgroundColor:["#5efcff","#ff6ec7"]
        }]
      }
    });
  }


  /* ================= SECTION FADE-IN ================= */

  const sections = document.querySelectorAll("section");

  const observer = new IntersectionObserver(entries=>{
    entries.forEach(entry=>{
      if(entry.isIntersecting){
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  },{
    threshold:0.05,
    rootMargin: "0px 0px -80px 0px"
  });

  sections.forEach(section=>{
    observer.observe(section);
  });


  /* ================= MENU ================= */

  const menu = document.querySelector(".menu");

  if (menu) {
    menu.addEventListener("click", () => {
      menu.classList.toggle("open");
    });

    document.addEventListener("click", (e) => {
      if (!menu.contains(e.target)) {
        menu.classList.remove("open");
      }
    });
  }


  /* ================= CURSOR (UNCHANGED) ================= */

  const cursor = document.querySelector(".cursor");
  const trail = document.querySelector(".cursor-trail");

  if (cursor && trail) {

    document.addEventListener("mousemove", e => {
      cursor.style.left = e.clientX + "px";
      cursor.style.top  = e.clientY + "px";

      // Slight delay for trail
      setTimeout(() => {
        trail.style.left = e.clientX + "px";
        trail.style.top  = e.clientY + "px";
      }, 50);
    });

    const hoverables = document.querySelectorAll("a, button, .card");

    hoverables.forEach(el => {
      el.addEventListener("mouseenter", () => {
        cursor.classList.add("hover");
      });
      el.addEventListener("mouseleave", () => {
        cursor.classList.remove("hover");
      });
    });
  }

});