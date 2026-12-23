(() => {
  const browser = document.querySelector(".post-browser");
  const filter = browser.querySelector(".post-filter");
  const buttons = [...filter.querySelectorAll("button")];
  const posts = [...browser.querySelectorAll("[data-post-section]")];
  const featured = browser.querySelector("[data-home-featured]");
  const status = browser.querySelector("[role=status]");
  const pagination = browser.querySelector("[data-home-pagination]");
  const loadMore = pagination.querySelector("button");
  const pageSize = Number(browser.dataset.pageSize);
  let section = "";
  let limit = pageSize;

  function render() {
    let matches = 0;

    for (const post of posts) {
      const belongs = !section || post.dataset.postSection === section;
      if (belongs) matches += 1;
      post.hidden = !belongs || matches > limit;
    }

    featured.hidden = Boolean(section);
    browser.classList.toggle("is-filtered", Boolean(section));
    status.textContent = matches ? "" : "No posts in this section yet.";
    pagination.hidden = matches <= limit;
  }

  for (const button of buttons) {
    button.addEventListener("click", () => {
      if (button.dataset.section === section) return;

      for (const option of buttons) {
        option.setAttribute("aria-pressed", String(option === button));
      }

      section = button.dataset.section;
      limit = pageSize;
      render();
    });
  }

  loadMore.addEventListener("click", () => {
    const nextPost = posts.filter(post => !section || post.dataset.postSection === section)[limit];
    limit += pageSize;
    render();
    nextPost?.querySelector("a")?.focus();
  });

  render();
  filter.hidden = false;
})();
