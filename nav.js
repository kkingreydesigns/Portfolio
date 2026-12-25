// Load the shared navbar and highlight the link for the current page.
fetch("navbar.html")
  .then((response) => response.text())
  .then((data) => {
    document.getElementById("navbar-container").innerHTML = data;

    // Project detail pages count as part of "Featured Projects".
    const page = document.querySelector(".project-page")
      ? "projects"
      : location.pathname.split("/").pop().replace(/\.html$/, "") || "index";

    document.querySelectorAll("#navbar-container .nav-link").forEach((link) => {
      const active = link.getAttribute("href") === page;
      link.classList.toggle("active", active);
      if (active) link.setAttribute("aria-current", "page");
      else link.removeAttribute("aria-current");
    });
  });
