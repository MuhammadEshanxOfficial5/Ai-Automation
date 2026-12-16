const cars = [
    {
        id: "porsche-macan",
        make: "Porsche",
        name: "Macan S",
        year: 2022,
        price: 58900,
        category: "suv",
        fuel: "Petrol",
        mileage: "18,200 mi",
        transmission: "Automatic",
        color: "Gentian Blue",
        location: "Portland, OR",
        badge: "Just arrived",
        image: "https://images.unsplash.com/photo-1617814076367-b759c7d7e738?auto=format&fit=crop&w=1000&q=82",
        description: "A sports car in an SUV's clothes. This Macan S brings spirited performance, beautifully finished details, and plenty of room for the everyday."
    },
    {
        id: "bmw-330e",
        make: "BMW",
        name: "330e xDrive",
        year: 2023,
        price: 42900,
        category: "sedan",
        fuel: "Plug-in hybrid",
        mileage: "12,640 mi",
        transmission: "Automatic",
        color: "Alpine White",
        location: "Seattle, WA",
        badge: "A little bit electric",
        image: "https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=1000&q=82",
        description: "Have your cake and charge it, too. The 330e pairs the familiar fun of a 3 Series with useful electric range and all-weather xDrive confidence."
    },
    {
        id: "suzuki-swift-sport",
        make: "Suzuki",
        name: "Swift Sport",
        year: 2023,
        price: 23900,
        category: "hatchback",
        fuel: "Petrol",
        mileage: "8,300 mi",
        transmission: "Manual",
        color: "Champion Yellow",
        location: "Portland, OR",
        badge: "Small car, big fun",
        image: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1000&q=82",
        description: "Light, lively, and easy to park, the Swift Sport brings playful handling and everyday practicality together in one compact hatchback."
    },
    {
        id: "suzuki-swift-glx-vvt",
        make: "Suzuki",
        name: "Swift GLX VVT",
        year: 2022,
        price: 18900,
        category: "hatchback",
        fuel: "Petrol",
        mileage: "14,600 mi",
        transmission: "Automatic",
        color: "Pure White",
        location: "Portland, OR",
        badge: "Smart city runabout",
        image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3d/Suzuki_Swift_%282024%29_hybrid_DSC_6076.jpg/960px-Suzuki_Swift_%282024%29_hybrid_DSC_6076.jpg",
        imageAlt: "Representative photo of a 2024 Suzuki Swift hybrid",
        imageCredit: "Alexander-93 / Wikimedia Commons",
        imageSource: "https://commons.wikimedia.org/wiki/File:Suzuki_Swift_(2024)_hybrid_DSC_6076.jpg",
        imageLicense: "CC BY-SA 4.0",
        imageLicenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
        description: "A compact and economical hatchback with a comfortable cabin, easy maneuverability, and practical features for everyday driving."
    },
    {
        id: "bmw-320i",
        make: "BMW",
        name: "320i Sport",
        year: 2022,
        price: 36900,
        category: "sedan",
        fuel: "Petrol",
        mileage: "17,800 mi",
        transmission: "Automatic",
        color: "Mineral Grey",
        location: "Seattle, WA",
        badge: "A classic sport sedan",
        image: "https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=1000&q=82",
        description: "A well-balanced sport sedan with responsive handling, a refined interior, and the everyday comfort of the BMW 3 Series."
    },
    {
        id: "suzuki-vitara",
        make: "Suzuki",
        name: "Vitara",
        year: 2022,
        price: 26900,
        category: "suv",
        fuel: "Petrol",
        mileage: "16,200 mi",
        transmission: "Automatic",
        color: "Sphere Blue",
        location: "Boulder, CO",
        badge: "Weekend ready",
        image: "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?auto=format&fit=crop&w=1000&q=82",
        description: "A compact, practical SUV with a comfortable cabin and versatile space for daily commutes, errands, and weekend trips."
    },
    {
        id: "suzuki-baleno",
        make: "Suzuki",
        name: "Baleno",
        year: 2023,
        price: 21400,
        category: "hatchback",
        fuel: "Petrol",
        mileage: "9,700 mi",
        transmission: "Automatic",
        color: "Nexa Blue",
        location: "Austin, TX",
        badge: "Easy everyday driving",
        image: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1000&q=82",
        description: "An efficient hatchback with a roomy interior, easy-to-use features, and a compact footprint that fits city life."
    },
    {
        id: "suzuki-jimny",
        make: "Suzuki",
        name: "Jimny",
        year: 2022,
        price: 28900,
        category: "suv",
        fuel: "Petrol",
        mileage: "13,100 mi",
        transmission: "Automatic",
        color: "Jungle Green",
        location: "Denver, CO",
        badge: "Little off-roader",
        image: "https://images.unsplash.com/photo-1542362567-b07e54358753?auto=format&fit=crop&w=1000&q=82",
        description: "A compact 4x4 with a distinctive shape and go-anywhere character, ready for trails as well as the everyday drive."
    },
    {
        id: "bmw-x5",
        make: "BMW",
        name: "X5 xDrive40i",
        year: 2022,
        price: 54900,
        category: "suv",
        fuel: "Petrol",
        mileage: "19,500 mi",
        transmission: "Automatic",
        color: "Phytonic Blue",
        location: "Seattle, WA",
        badge: "Room for the whole crew",
        image: "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?auto=format&fit=crop&w=1000&q=82",
        description: "A spacious, refined SUV with confident xDrive traction, a comfortable cabin, and plenty of room for weekday errands or weekend escapes."
    },
    {
        id: "tesla-model-3",
        make: "Tesla",
        name: "Model 3 Long Range",
        year: 2023,
        price: 36900,
        category: "electric",
        fuel: "Electric",
        mileage: "9,850 mi",
        transmission: "Automatic",
        color: "Pearl White",
        location: "San Francisco, CA",
        badge: "Easy on the planet",
        image: "https://images.unsplash.com/photo-1560958089-b8a1929cea89?auto=format&fit=crop&w=1000&q=82",
        description: "A clean, quiet and wonderfully easy way to make the switch. This Long Range Model 3 has space for five and the range to get out of town."
    },
    {
        id: "volvo-xc60",
        make: "Volvo",
        name: "XC60 Recharge",
        year: 2022,
        price: 47900,
        category: "suv",
        fuel: "Plug-in hybrid",
        mileage: "21,300 mi",
        transmission: "Automatic",
        color: "Denim Blue",
        location: "Boulder, CO",
        badge: "A fan favorite",
        image: "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?auto=format&fit=crop&w=1000&q=82",
        description: "Scandinavian calm, a proper plug-in hybrid powertrain, and the kind of seats you will want to sit in long after you have parked."
    },
    {
        id: "audi-a5",
        make: "Audi",
        name: "A5 Sportback",
        year: 2021,
        price: 38900,
        category: "coupe",
        fuel: "Petrol",
        mileage: "26,100 mi",
        transmission: "Automatic",
        color: "Mythos Black",
        location: "Los Angeles, CA",
        badge: "A little extra something",
        image: "https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?auto=format&fit=crop&w=1000&q=82",
        description: "A sleek coupe silhouette with the everyday usefulness of four doors. The A5 Sportback is a handsome, comfortable all-rounder."
    },
    {
        id: "ford-mustang-mach-e",
        make: "Ford",
        name: "Mustang Mach-E",
        year: 2023,
        price: 44900,
        category: "electric",
        fuel: "Electric",
        mileage: "7,400 mi",
        transmission: "Automatic",
        color: "Grabber Blue",
        location: "Austin, TX",
        badge: "Ready for the open road",
        image: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1000&q=82",
        description: "All-electric range with a little Mustang spirit. The Mach-E makes the school run and the scenic route feel like the best part of the day."
    },
    {
        id: "mercedes-c300",
        make: "Mercedes-Benz",
        name: "C 300",
        year: 2023,
        price: 46900,
        category: "sedan",
        fuel: "Petrol",
        mileage: "8,900 mi",
        transmission: "Automatic",
        color: "Obsidian Black",
        location: "Chicago, IL",
        badge: "Luxury, simplified",
        image: "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&w=1000&q=82",
        description: "A polished and comfortable executive sedan with a beautifully crafted interior and confident turbocharged performance."
    },
    {
        id: "land-rover-defender",
        make: "Land Rover",
        name: "Defender 110",
        year: 2022,
        price: 66900,
        category: "suv",
        fuel: "Petrol",
        mileage: "16,750 mi",
        transmission: "Automatic",
        color: "Pangea Green",
        location: "Denver, CO",
        badge: "Built for adventure",
        image: "https://images.unsplash.com/photo-1542362567-b07e54358753?auto=format&fit=crop&w=1000&q=82",
        description: "Iconic design meets genuine all-terrain capability. The Defender 110 is spacious, durable, and ready for wherever the road disappears."
    },
    {
        id: "chevrolet-camaro",
        make: "Chevrolet",
        name: "Camaro 2SS",
        year: 2022,
        price: 42900,
        category: "coupe",
        fuel: "Petrol",
        mileage: "11,300 mi",
        transmission: "Automatic",
        color: "Rapid Blue",
        location: "Dallas, TX",
        badge: "Pure American muscle",
        image: "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?auto=format&fit=crop&w=1000&q=82",
        description: "A V8-powered modern classic with a bold stance, responsive handling, and the unmistakable sound of American muscle."
    },
    {
        id: "hyundai-ioniq5",
        make: "Hyundai",
        name: "IONIQ 5 Limited",
        year: 2024,
        price: 41900,
        category: "electric",
        fuel: "Electric",
        mileage: "4,600 mi",
        transmission: "Automatic",
        color: "Digital Teal",
        location: "Atlanta, GA",
        badge: "Future forward",
        image: "https://images.unsplash.com/photo-1619767886558-efdc259cde1a?auto=format&fit=crop&w=1000&q=82",
        description: "Retro-futuristic style, rapid charging, and a calm, airy cabin make the IONIQ 5 an exceptionally easy electric SUV to live with."
    },
    {
        id: "lexus-es350",
        make: "Lexus",
        name: "ES 350",
        year: 2023,
        price: 39900,
        category: "sedan",
        fuel: "Petrol",
        mileage: "14,200 mi",
        transmission: "Automatic",
        color: "Caviar",
        location: "Phoenix, AZ",
        badge: "Quiet confidence",
        image: "https://images.unsplash.com/photo-1620891549027-942fdc95d3f5?auto=format&fit=crop&w=1000&q=82",
        description: "Smooth, serene, and beautifully finished, this ES 350 delivers effortless commuting and the long-distance comfort Lexus is known for."
    },
    {
        id: "mazda-cx50",
        make: "Mazda",
        name: "CX-50 Turbo",
        year: 2024,
        price: 37900,
        category: "suv",
        fuel: "Petrol",
        mileage: "6,120 mi",
        transmission: "Automatic",
        color: "Soul Red",
        location: "Boston, MA",
        badge: "Driver's choice",
        image: "https://images.unsplash.com/photo-1609521263047-f8f205293f24?auto=format&fit=crop&w=1000&q=82",
        description: "A compact SUV with genuinely engaging handling, upscale cabin details, and turbocharged power for roads beyond the commute."
    }
];

const grid = document.querySelector("#car-grid");
const searchForm = document.querySelector("#search-form");
const searchInput = document.querySelector("#search-input");
const sortSelect = document.querySelector("#sort-select");
const resultsCount = document.querySelector("#results-count");
const emptyState = document.querySelector("#empty-state");
const favoritesToggle = document.querySelector("#favorites-toggle");
const savedCount = document.querySelector("#saved-count");
const dialog = document.querySelector("#car-dialog");
const toast = document.querySelector("#toast");
const allCarsCount = document.querySelector("#all-cars-count");

let activeFilter = "all";
let showFavorites = false;
let searchTerm = "";
let toastTimeout;

function readSavedCars() {
    try {
        const saved = JSON.parse(localStorage.getItem("best-motors-saved-cars") || "[]");
        return new Set(Array.isArray(saved) ? saved.filter((id) => typeof id === "string") : []);
    } catch (error) {
        console.warn("Saved cars could not be read from this browser.", error);
        return new Set();
    }
}

const savedCars = readSavedCars();

function formatPrice(price) {
    return new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: "USD",
        maximumFractionDigits: 0
    }).format(price);
}

function makeImageCredit(car) {
    const credit = document.createElement("span");
    credit.className = "image-credit";

    const sourceLink = document.createElement("a");
    sourceLink.href = car.imageSource;
    sourceLink.target = "_blank";
    sourceLink.rel = "noopener noreferrer";
    sourceLink.textContent = `Photo: ${car.imageCredit}`;

    const licenseLink = document.createElement("a");
    licenseLink.href = car.imageLicenseUrl;
    licenseLink.target = "_blank";
    licenseLink.rel = "noopener noreferrer";
    licenseLink.textContent = car.imageLicense;

    credit.append(sourceLink, " · ", licenseLink);
    return credit;
}

function persistSavedCars() {
    try {
        localStorage.setItem("best-motors-saved-cars", JSON.stringify([...savedCars]));
    } catch (error) {
        console.warn("Saved cars could not be stored in this browser.", error);
        showToast("Your browser couldn't save this car. Check your storage settings.");
    }
}

function getVisibleCars() {
    const query = searchTerm.trim().toLowerCase();
    const filtered = cars.filter((car) => {
        const matchesType = activeFilter === "all" || car.category === activeFilter;
        const matchesSaved = !showFavorites || savedCars.has(car.id);
        const matchesSearch = !query || [
            car.make, car.name, car.year, car.category, car.fuel, car.color, car.location
        ].join(" ").toLowerCase().includes(query);
        return matchesType && matchesSaved && matchesSearch;
    });

    switch (sortSelect.value) {
        case "price-low":
            return filtered.sort((a, b) => a.price - b.price);
        case "price-high":
            return filtered.sort((a, b) => b.price - a.price);
        case "year-new":
            return filtered.sort((a, b) => b.year - a.year || a.price - b.price);
        default:
            return filtered;
    }
}

function makeCarCard(car, index) {
    const article = document.createElement("article");
    article.className = "car-card";
    article.style.animationDelay = `${Math.min(index, 5) * 45}ms`;

    const photo = document.createElement("div");
    photo.className = "car-photo";
    const image = document.createElement("img");
    image.src = car.image;
    image.alt = car.imageAlt || `${car.year} ${car.make} ${car.name}`;
    image.loading = "lazy";
    image.onerror = () => {
        image.onerror = null;
        image.src = "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1000&q=82";
    };

    const badge = document.createElement("span");
    badge.className = "car-badge";
    badge.textContent = car.badge;

    const favorite = document.createElement("button");
    favorite.className = "favorite-button";
    favorite.type = "button";
    favorite.setAttribute("aria-label", savedCars.has(car.id) ? `Remove ${car.make} ${car.name} from saved cars` : `Save ${car.make} ${car.name}`);
    favorite.setAttribute("aria-pressed", String(savedCars.has(car.id)));
    favorite.innerHTML = '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M20.8 8.8c0 4.4-8.8 10-8.8 10s-8.8-5.6-8.8-10a4.5 4.5 0 0 1 8.8-1.4 4.5 4.5 0 0 1 8.8 1.4Z" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/></svg>';
    favorite.addEventListener("click", () => toggleSavedCar(car));

    photo.append(image, badge, favorite);
    if (car.imageSource) photo.append(makeImageCredit(car));

    const info = document.createElement("div");
    info.className = "car-info";
    const make = document.createElement("p");
    make.className = "car-make";
    make.textContent = car.make;
    const title = document.createElement("h3");
    title.className = "car-title";
    title.textContent = `${car.year} ${car.name}`;
    const specs = document.createElement("div");
    specs.className = "car-specs";
    [car.mileage, car.transmission, car.fuel].forEach((value, specIndex) => {
        if (specIndex > 0) {
            const dot = document.createElement("span");
            dot.className = "spec-dot";
            dot.setAttribute("aria-hidden", "true");
            specs.append(dot);
        }
        const spec = document.createElement("span");
        spec.textContent = value;
        specs.append(spec);
    });

    const bottom = document.createElement("div");
    bottom.className = "car-card-bottom";
    const price = document.createElement("span");
    price.className = "car-price";
    price.textContent = formatPrice(car.price);
    const details = document.createElement("button");
    details.type = "button";
    details.className = "details-button";
    details.innerHTML = 'Take a look <span aria-hidden="true">→</span>';
    details.addEventListener("click", () => openCarDetails(car));
    bottom.append(price, details);
    info.append(make, title, specs, bottom);
    article.append(photo, info);
    return article;
}

function renderCars() {
    const visibleCars = getVisibleCars();
    grid.replaceChildren(...visibleCars.map(makeCarCard));
    resultsCount.textContent = String(visibleCars.length);
    allCarsCount.textContent = String(cars.length);
    emptyState.hidden = visibleCars.length !== 0;
    grid.hidden = visibleCars.length === 0;
    savedCount.textContent = String(savedCars.size);
    savedCount.classList.toggle("has-saved", savedCars.size > 0);
    favoritesToggle.setAttribute("aria-pressed", String(showFavorites));
}

function showToast(message) {
    toast.textContent = message;
    toast.classList.add("visible");
    window.clearTimeout(toastTimeout);
    toastTimeout = window.setTimeout(() => toast.classList.remove("visible"), 2600);
}

function toggleSavedCar(car) {
    if (savedCars.has(car.id)) {
        savedCars.delete(car.id);
        showToast(`${car.make} ${car.name} removed from saved cars.`);
    } else {
        savedCars.add(car.id);
        showToast(`${car.make} ${car.name} added to saved cars.`);
    }
    persistSavedCars();
    renderCars();
}

function openCarDetails(car) {
    document.querySelector("#dialog-image").src = car.image;
    document.querySelector("#dialog-image").alt = car.imageAlt || `${car.year} ${car.make} ${car.name}`;
    const imageCredit = document.querySelector("#dialog-image-credit");
    imageCredit.replaceChildren();
    imageCredit.hidden = !car.imageSource;
    if (car.imageSource) imageCredit.append(makeImageCredit(car));
    document.querySelector("#dialog-kicker").textContent = `${car.make} · ${car.location}`;
    document.querySelector("#dialog-title").textContent = `${car.year} ${car.name}`;
    document.querySelector("#dialog-price").textContent = formatPrice(car.price);
    document.querySelector("#dialog-description").textContent = car.description;
    const specs = document.querySelector("#dialog-specs");
    specs.replaceChildren(...[
        car.mileage,
        car.transmission,
        car.fuel,
        car.color
    ].map((value) => {
        const item = document.createElement("span");
        item.className = "dialog-spec";
        item.textContent = value;
        return item;
    }));
    document.querySelector("#dialog-contact").href =
        `mailto:hello@bestmotors.example?subject=${encodeURIComponent(`I'm interested in the ${car.year} ${car.make} ${car.name}`)}`;
    dialog.showModal();
}

searchForm.addEventListener("submit", (event) => {
    event.preventDefault();
    searchTerm = searchInput.value;
    renderCars();
    document.querySelector("#inventory").scrollIntoView({ behavior: "smooth", block: "start" });
});

searchInput.addEventListener("input", () => {
    searchTerm = searchInput.value;
    renderCars();
});

sortSelect.addEventListener("change", renderCars);

document.querySelectorAll(".filter-chip").forEach((button) => {
    button.addEventListener("click", () => {
        activeFilter = button.dataset.filter;
        document.querySelectorAll(".filter-chip").forEach((chip) => {
            const isSelected = chip === button;
            chip.classList.toggle("selected", isSelected);
            chip.setAttribute("aria-pressed", String(isSelected));
        });
        renderCars();
    });
});

favoritesToggle.addEventListener("click", () => {
    showFavorites = !showFavorites;
    renderCars();
});

document.querySelector("#reset-filters").addEventListener("click", () => {
    activeFilter = "all";
    showFavorites = false;
    searchTerm = "";
    searchInput.value = "";
    document.querySelectorAll(".filter-chip").forEach((chip) => {
        const isSelected = chip.dataset.filter === "all";
        chip.classList.toggle("selected", isSelected);
        chip.setAttribute("aria-pressed", String(isSelected));
    });
    renderCars();
});

document.querySelector("#dialog-close").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
});

renderCars();