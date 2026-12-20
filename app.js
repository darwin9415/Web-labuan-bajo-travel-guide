(() => {
  const data = window.BAJO_DATA;
  if (!data) return;

  const safe = (value) => String(value).replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]);
  const mapsUrl = (item) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${item.name} ${item.area} Labuan Bajo`)}`;

  const destinationGrid = document.querySelector("#destination-grid");
  destinationGrid.innerHTML = data.destinations.map((place, index) => `
    <article class="destination-card ${index === 0 ? "destination-card-feature" : ""}">
      <a class="destination-photo" href="${safe(place.photoSource)}" target="_blank" rel="noreferrer" aria-label="View photo source for ${safe(place.name)}">
        <img src="${safe(place.image)}" data-fallback="${safe(place.fallback)}" alt="${safe(place.alt)}" loading="lazy" width="1280" height="854">
        <span class="photo-tag">${safe(place.tag)}</span><span class="photo-arrow" aria-hidden="true">↗</span>
      </a>
      <div class="destination-body"><p class="eyebrow">${safe(place.region)}</p><h3>${safe(place.name)}</h3><p>${safe(place.description)}</p>
        <a class="credit-inline" href="${safe(place.photoSource)}" target="_blank" rel="noreferrer">Photo: ${safe(place.photoCredit)} <span aria-hidden="true">↗</span></a>
      </div>
    </article>`).join("");

  document.querySelector("#trip-grid").innerHTML = data.trips.map((trip) => `
    <article class="trip-card"><div class="trip-photo-wrap"><img class="trip-photo" src="${safe(trip.image)}" data-fallback="${safe(trip.fallback)}" alt="${safe(trip.imageAlt)}" loading="lazy" width="1280" height="853"><span class="trip-photo-credit"><a href="${safe(trip.photoSource)}" target="_blank" rel="noreferrer">${safe(trip.photoCredit)} ↗</a></span></div>
      <div class="trip-content"><div class="trip-top"><span class="trip-number">${safe(trip.number)}</span><span class="trip-duration">${safe(trip.duration)}</span></div>
      <p class="eyebrow">${safe(trip.mood)}</p><h3>${safe(trip.title)}</h3><p class="trip-desc">${safe(trip.description)}</p>
      <ul>${trip.stops.map((stop) => `<li>${safe(stop)}</li>`).join("")}</ul><p class="trip-note">${safe(trip.note)}</p></div>
    </article>`).join("");

  const photoGrid = document.querySelector("#directory-photo-grid");
  photoGrid.innerHTML = data.categoryPhotos.map((photo) => {
    const category = data.categories.find((entry) => entry.id === photo.category);
    return `<article class="category-photo-card"><img src="${safe(photo.image)}" data-fallback="${safe(photo.fallback)}" alt="${safe(photo.alt)}" loading="lazy" width="960" height="640"><div class="category-photo-copy"><p class="eyebrow">${safe(category?.label || "Guide")}</p><p class="category-photo-note">${safe(photo.note)}</p><a class="category-photo-credit" href="${safe(photo.source)}" target="_blank" rel="noreferrer">Photo: ${safe(photo.credit)} ↗</a><a class="category-photo-link" href="#businesses" data-filter-link="${safe(photo.category)}">Browse category <span aria-hidden="true">→</span></a></div></article>`;
  }).join("");

  const filtersRoot = document.querySelector("#category-filters");
  let activeCategory = "all";
  filtersRoot.innerHTML = data.categories.map((category) => `<button type="button" class="filter-button" data-category="${safe(category.id)}" aria-pressed="${category.id === "all"}">${safe(category.label)}<span>${category.id === "all" ? data.listings.length : data.listings.filter((item) => item.category === category.id).length}</span></button>`).join("");

  const listingGrid = document.querySelector("#listing-grid");
  const resultLine = document.querySelector("#result-line");
  const searchInput = document.querySelector("#directory-search");
  const renderListings = () => {
    const query = searchInput.value.trim().toLocaleLowerCase();
    const filtered = data.listings.filter((item) => {
      const categoryMatches = activeCategory === "all" || item.category === activeCategory;
      const queryMatches = !query || `${item.name} ${item.area} ${item.description}`.toLocaleLowerCase().includes(query);
      return categoryMatches && queryMatches;
    });
    resultLine.textContent = `${filtered.length} ${filtered.length === 1 ? "place" : "places"}${query ? ` matching “${searchInput.value.trim()}”` : " in this guide"}`;
    listingGrid.innerHTML = filtered.length ? filtered.map((item) => {
      const category = data.categories.find((entry) => entry.id === item.category);
      return `<article class="listing-card"><div class="listing-photo-wrap"><img class="listing-photo" src="${safe(item.image)}" alt="${safe(item.imageAlt || item.name)}" loading="lazy" decoding="async" width="1200" height="800"><a class="listing-photo-source" href="${safe(item.imageSearch)}" target="_blank" rel="noopener noreferrer" aria-label="Review image-search match for ${safe(item.name)}">Photo match ↗</a></div>
        <div class="listing-card-content"><div class="listing-card-top"><span class="listing-type">${safe(category?.label || "Guide")}</span><span class="listing-mark" aria-hidden="true">↗</span></div>
        <h3>${safe(item.name)}</h3><p class="listing-area">${safe(item.area)}</p><p class="listing-desc">${safe(item.description)}</p>
        <a class="text-link listing-map" href="${safe(mapsUrl(item))}" target="_blank" rel="noopener noreferrer">Find on map <span aria-hidden="true">↗</span></a></div></article>`;
    }).join("") : `<div class="empty-state"><p class="eyebrow">No match yet</p><p>Try a different name, neighbourhood or category.</p></div>`;
  };
  filtersRoot.addEventListener("click", (event) => {
    const button = event.target.closest("button[data-category]");
    if (!button) return;
    activeCategory = button.dataset.category;
    filtersRoot.querySelectorAll("button").forEach((item) => item.setAttribute("aria-pressed", String(item === button)));
    renderListings();
  });
  searchInput.addEventListener("input", renderListings);
  document.querySelectorAll("[data-filter-link]").forEach((link) => link.addEventListener("click", () => {
    activeCategory = link.dataset.filterLink;
    filtersRoot.querySelectorAll("button").forEach((button) => button.setAttribute("aria-pressed", String(button.dataset.category === activeCategory)));
    renderListings();
  }));
  renderListings();

  document.querySelector("#practical-list").innerHTML = data.practical.map((item, index) => `
    <article class="practical-item"><span class="practical-index">0${index + 1}</span><div><p class="eyebrow">${safe(item.eyebrow)}</p><h3>${safe(item.title)}</h3><p>${safe(item.text)}</p></div></article>`).join("");

  const licenseUrls = {
    "CC BY 2.0": "https://creativecommons.org/licenses/by/2.0/",
    "CC BY 4.0": "https://creativecommons.org/licenses/by/4.0/",
    "CC BY-SA 3.0": "https://creativecommons.org/licenses/by-sa/3.0/",
    "CC BY-SA 4.0": "https://creativecommons.org/licenses/by-sa/4.0/",
    "CC0 1.0": "https://creativecommons.org/publicdomain/zero/1.0/"
  };
  document.querySelector("#credit-list").innerHTML = data.photoCredits.map((item, index) => `
    <div class="credit-row"><span class="credit-number">${String(index + 1).padStart(2, "0")}</span><span class="credit-file">${safe(item.title)}</span><span class="credit-by">${safe(item.author)}</span><a href="${safe(item.source)}" target="_blank" rel="noreferrer">Source <span aria-hidden="true">↗</span></a><a href="${licenseUrls[item.license] || licenseUrls["CC BY 4.0"]}" target="_blank" rel="noreferrer">${safe(item.license)}</a></div>`).join("");

  const menuToggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector("#site-nav");
  menuToggle.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Open navigation" : "Close navigation");
    nav.classList.toggle("is-open", !isOpen);
  });
  nav.addEventListener("click", (event) => {
    if (event.target.closest("a")) {
      nav.classList.remove("is-open");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Open navigation");
    }
  });
  document.querySelector("#current-year").textContent = new Date().getFullYear();
})();
