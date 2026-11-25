const listingSearch = document.getElementById("listingSearch");

if (listingSearch) {
  const searchForm = listingSearch.closest("form");

  // Prevent page refresh when clicking Search
  if (searchForm) {
    searchForm.addEventListener("submit", (e) => {
      e.preventDefault();
    });
  }

  // Filter cards by title, location, or country
  listingSearch.addEventListener("input", () => {
    const query = listingSearch.value.toLowerCase().trim();
    const cards = document.querySelectorAll(".listing-link");

    cards.forEach((card) => {
      const title = card.innerText.toLowerCase();
      const location = (card.dataset.location || "").toLowerCase();
      const country = (card.dataset.country || "").toLowerCase();

      const isMatch =
        title.includes(query) ||
        location.includes(query) ||
        country.includes(query);

      card.style.display = isMatch ? "" : "none";
    });
  });
}
