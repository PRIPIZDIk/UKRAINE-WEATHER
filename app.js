const searchForm = document.getElementById("searchForm");
const searchInput = document.getElementById("searchInput");
const searchResults = document.getElementById("searchResults");
const locationPicker = document.getElementById("locationPicker");
const searchGroup = document.getElementById("searchGroup");
let isLocationSelectionSearch = false;

const locations = [
  { region: "м. Київ", cities: ["Київ"] },
  { region: "Вінницька", cities: "Вінниця, Бар, Бершадь, Гайсин, Гнівань, Жмеринка, Іллінці, Калинівка, Козятин, Ладижин, Липовець, Могилів-Подільський, Немирів, Теплик, Тростянець, Тульчин, Хмільник, Шаргород".split(", ") },
  { region: "Волинська", cities: "Луцьк, Берестечко, Володимир, Горохів, Камінь-Каширський, Ківерці, Ковель, Любомль, Нововолинськ, Рожище".split(", ") },
  { region: "Дніпропетровська", cities: "Дніпро, Апостолове, Верхньодніпровськ, Вільногірськ, Жовті Води, Зеленодольськ, Кам'янське, Кривий Ріг, Марганець, Нікополь, Новомосковськ, Павлоград, Перещепине, Першотравенськ, Підгородне, Покров, Синельникове, Тернівка".split(", ") },
  { region: "Донецька", cities: "Донецьк, Авдіївка, Амвросіївка, Білицьке, Білозерське, Бахмут, Вугледар, Волноваха, Гірник, Горлівка, Дебальцеве, Добропілля, Докучаєвськ, Дружківка, Єнакієве, Жданівка, Зугрес, Іловайськ, Кіровське, Костянтинівка, Краматорськ, Курахове, Лиман, Макіївка, Мар'їнка, Маріуполь, Мирноград, Новогродівка, Новоазовськ, Покровськ, Світлодарськ, Селидове, Сіверськ, Слов'янськ, Снежне, Соледар, Торецьк, Торез, Українськ, Харцизьк, Хрестівка, Часів Яр, Шахтарськ, Ясинувата".split(", ") },
  { region: "Житомирська", cities: "Житомир, Андрушівка, Баранівка, Бердичів, Коростень, Коростишів, Малин, Новоград-Волинський, Овруч, Олевськ, Радомишль".split(", ") },
  { region: "Закарпатська", cities: "Ужгород, Берегове, Виноградів, Мукачево, Перечин, Рахів, Свалява, Тячів, Хуст, Чоп".split(", ") },
  { region: "Запорізька", cities: "Запоріжжя, Бердянськ, Василівка, Гуляйполе, Дніпрорудне, Енергодар, Кам'янка-Дніпровська, Мелітополь, Молочанськ, Оріхів, Пологи, Токмак".split(", ") },
  { region: "Івано-Франківська", cities: "Івано-Франківськ, Болехів, Бурштин, Галич, Городенка, Долина, Калуш, Коломия, Косів, Надвірна, Рогатин, Снятин, Тисмениця, Тлумач, Яремче".split(", ") },
  { region: "Київська", cities: "Біла Церква, Березань, Богуслав, Боярка, Бориспіль, Бровари, Буча, Васильків, Вишгород, Вишневе, Кагарлик, Миронівка, Обухів, Переяслав, Ржищів, Сквира, Славутич, Тараща, Тетіїв, Узин, Українка, Фастів, Ірпінь, Яготин".split(", ") },
  { region: "Кіровоградська", cities: "Кропивницький, Бобринець, Гайворон, Долинська, Знам'янка, Новоукраїнка, Олександрія, Світловодськ".split(", ") },
  { region: "Луганська", cities: "Луганськ, Алчевськ, Антрацит, Брянка, Гірське, Золоте, Кадіївка, Краснодон, Красний Луч, Кремінна, Лисичанськ, Лутугине, Молодогвардійськ, Новодружеськ, Первомайськ, Попасна, Ровеньки, Рубіжне, Сватове, Свердловськ, Сєвєродонецьк, Стаханов, Старобільськ".split(", ") },
  { region: "Львівська", cities: "Львів, Белз, Бібрка, Борислав, Броди, Буськ, Великі Мости, Винники, Глиняни, Городок, Дрогобич, Добромиль, Жидачів, Жовква, Золочів, Кам'янка-Бузька, Комарно, Моршин, Мостиська, Миколаїв, Новий Розділ, Новояворівськ, Пустомити, Рава-Руська, Радехів, Рудки, Самбір, Сокаль, Старий Самбір, Стрий, Судова Вишня, Трускавець, Турка, Угнів, Хирів, Ходорів, Червоноград, Яворів".split(", ") },
  { region: "Миколаївська", cities: "Миколаїв, Баштанка, Вознесенськ, Нова Одеса, Новий Буг, Очаків, Первомайськ, Снігурівка, Южноукраїнськ".split(", ") },
  { region: "Одеська", cities: "Одеса, Ананьїв, Арциз, Балта, Білгород-Дністровський, Березівка, Болград, Кілія, Подільськ, Рені, Роздільна, Татарбунари, Чорноморськ, Южне, Ізмаїл".split(", ") },
  { region: "Полтавська", cities: "Полтава, Гадяч, Глобине, Гребінка, Горішні Плавні, Зіньків, Карлівка, Кременчук, Лохвиця, Лубни, Миргород, Пирятин, Хорол".split(", ") },
  { region: "Рівненська", cities: "Рівне, Березне, Вараш, Дубно, Дубровиця, Здолбунів, Корець, Костопіль, Острог, Радивилів, Сарни".split(", ") },
  { region: "Сумська", cities: "Суми, Білопілля, Буринь, Глухів, Дружба, Конотоп, Кролевець, Лебедин, Охтирка, Путивль, Ромни, Тростянець, Шостка".split(", ") },
  { region: "Тернопільська", cities: "Тернопіль, Бережани, Борщів, Бучач, Заліщики, Збараж, Зборів, Кременець, Монастириська, Підгайці, Почаїв, Теребовля, Копичинці, Чортків, Шумськ".split(", ") },
  { region: "Харківська", cities: "Харків, Балаклія, Барвінкове, Богодухів, Валки, Вовчанськ, Дергачі, Зміїв, Ізюм, Красноград, Куп'янськ, Лозова, Люботин, Мерефа, Первомайський, Південне, Чугуїв".split(", ") },
  { region: "Херсонська", cities: "Херсон, Берислав, Гола Пристань, Генічеськ, Каховка, Нова Каховка, Олешки, Скадовськ, Таврійськ".split(", ") },
  { region: "Хмельницька", cities: "Хмельницький, Волочиськ, Деражня, Дунаївці, Ізяслав, Кам'янець-Подільський, Красилів, Нетішин, Полонне, Славута, Старокостянтинів, Шепетівка".split(", ") },
  { region: "Черкаська", cities: "Черкаси, Ватутіне, Городище, Звенигородка, Золотоноша, Кам'янка, Канів, Корсунь-Шевченківський, Монастирище, Сміла, Тальне, Умань, Шпола".split(", ") },
  { region: "Чернівецька", cities: "Чернівці, Вижниця, Заставна, Кіцмань, Новодністровськ, Новоселиця, Сторожинець, Хотин".split(", ") },
  { region: "Чернігівська", cities: "Чернігів, Батурин, Бахмач, Бобровиця, Борзна, Городня, Ічня, Корюківка, Мена, Ніжин, Новгород-Сіверський, Носівка, Остер, Прилуки, Семенівка, Сновськ".split(", ") }
];

function normalize(value) {
  return value
    .toLocaleLowerCase("uk-UA")
    .replace(/^м\.?\s*/, "")
    .replace(/област[іь]|обл\./gi, "")
    .replace(/ґ/g, "г")
    .replace(/ё/g, "е")
    .replace(/\s+/g, " ")
    .trim();
}

function searchLocations(query) {
  const normalizedQuery = normalize(query);
  if (!normalizedQuery) return [];

  const regionMatches = locations.filter((location) =>
    normalize(location.region).includes(normalizedQuery)
  );

  const cityMatches = [];
  locations.forEach((location) => {
    location.cities.forEach((city) => {
      if (normalize(city).includes(normalizedQuery)) {
        cityMatches.push({ city, region: location.region });
      }
    });
  });

  const exactRegion = locations.find(
    (location) => normalize(location.region) === normalizedQuery
  );

  if (exactRegion) {
    return exactRegion.cities.map((city) => ({
      city,
      region: exactRegion.region
    }));
  }

  if (normalizedQuery.length >= 3 && regionMatches.length && cityMatches.length === 0) {
    return regionMatches.flatMap((location) =>
      location.cities.map((city) => ({ city, region: location.region }))
    );
  }

  return cityMatches.slice(0, 20);
}

function showResults(query) {
  const matches = searchLocations(query);
  searchResults.innerHTML = "";

  if (!matches.length) {
    if (normalize(query).length >= 2) {
      const empty = document.createElement("button");
      empty.type = "button";
      empty.textContent = "Місто або область не знайдено";
      empty.disabled = true;
      searchResults.appendChild(empty);
    }
  } else {
    matches.slice(0, 12).forEach((match) => {
      const button = document.createElement("button");
      button.type = "button";
      button.textContent = match.region === "м. Київ"
        ? "м. Київ: Київ"
        : `${match.region} область: ${match.city}`;
      button.addEventListener("click", () => {
        searchInput.value = match.region === "м. Київ"
          ? "м. Київ: Київ"
          : `${match.region} область: ${match.city}`;
        searchResults.classList.remove("open");
        selectLocation(match.region, match.city);
      });
      searchResults.appendChild(button);
    });
  }

  searchResults.classList.toggle("open", normalize(query).length >= 2);
}

function selectLocation(region, city) {
  const fullLocation = region === "м. Київ"
    ? "м. Київ: Київ"
    : `${region} область: ${city}`;

  searchInput.value = fullLocation;
  searchResults.classList.remove("open");
  locationPicker.classList.remove("open");
  locationPicker.setAttribute("aria-expanded", "false");
  searchInput.focus();

  const detail = { region, city, fullLocation };
  window.dispatchEvent(new CustomEvent("locationselected", {
    detail
  }));
  window.dispatchEvent(new CustomEvent("locationsearch", {
    detail
  }));

  isLocationSelectionSearch = true;
  searchForm.dispatchEvent(new Event("submit", {
    bubbles: true,
    cancelable: true
  }));
}

function openRegionPicker() {
  searchResults.innerHTML = "";

  const title = document.createElement("button");
  title.type = "button";
  title.className = "picker-title";
  title.textContent = "1. Оберіть область";
  title.disabled = true;
  searchResults.appendChild(title);

  locations.forEach((location) => {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent =
      location.region === "м. Київ" ? "м. Київ" : `${location.region} область`;
    button.addEventListener("click", () => openCityPicker(location));
    searchResults.appendChild(button);
  });

  searchResults.classList.add("open");
  locationPicker.classList.add("open");
  locationPicker.setAttribute("aria-expanded", "true");
}

function openCityPicker(location) {
  searchResults.innerHTML = "";

  const back = document.createElement("button");
  back.type = "button";
  back.textContent = "← Назад до областей";
  back.addEventListener("click", openRegionPicker);
  searchResults.appendChild(back);

  const title = document.createElement("button");
  title.type = "button";
  title.className = "picker-title";
  title.textContent =
    location.region === "м. Київ"
      ? "2. Оберіть місто — м. Київ"
      : `2. Оберіть місто — ${location.region} область`;
  title.disabled = true;
  searchResults.appendChild(title);

  location.cities.forEach((city) => {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = city;
    button.addEventListener("click", () => {
      selectLocation(location.region, city);
    });
    searchResults.appendChild(button);
  });
}

function toggleLocationPicker() {
  const isOpen =
    searchResults.classList.contains("open") &&
    locationPicker.classList.contains("open");

  if (isOpen) {
    searchResults.classList.remove("open");
    locationPicker.classList.remove("open");
    locationPicker.setAttribute("aria-expanded", "false");
    return;
  }

  openRegionPicker();
}

locationPicker.onclick = toggleLocationPicker;

let searchTimer;
searchInput.addEventListener("input", () => {
  clearTimeout(searchTimer);
  searchTimer = setTimeout(() => showResults(searchInput.value), 120);
});

searchForm.addEventListener("submit", (event) => {
  event.preventDefault();
  if (isLocationSelectionSearch) {
    isLocationSelectionSearch = false;
    searchResults.classList.remove("open");
    return;
  }
  showResults(searchInput.value);
});

document.addEventListener("click", (event) => {
  if (!searchGroup.contains(event.target)) {
    searchResults.classList.remove("open");
    locationPicker.classList.remove("open");
    locationPicker.setAttribute("aria-expanded", "false");
  }
});
