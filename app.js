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

/* ===== weather loading, forecast and charts ===== */
function applyTime(){const h=new Date().getHours();document.documentElement.dataset.theme=(h>=6&&h<18)?"light":"dark"}
applyTime();setInterval(applyTime,60000);

const $w=document.getElementById("weatherCard"),$wd=document.getElementById("widgets");
function el(t,c,x){const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e}
const num=v=>typeof v==="number"?Math.round(v):"–";
const fm=v=>typeof v==="number"?Math.round(v)+"°":"–";
const HRS=["00","03","06","09","12","15","18","21"];

function detail(icon,label,val){const d=el("div","detail"),t=el("div");t.append(el("small",null,label),el("strong",null,val));d.append(el("div","detail-icon",icon),t);return d}
function block(title,arr){
  const b=el("div","fblock");b.append(el("h3",null,title));
  (Array.isArray(arr)?arr:[]).slice(0,7).forEach(x=>{const r=el("div","frow");
    r.append(el("span",null,String(x.d||"")),el("span",null,x.icon||"🌡️"),el("span","fc",String(x.cond||"")),el("b",null,fm(x.hi)+" / "+fm(x.lo)));b.append(r)});
  return b;
}
function chart(title,a,b,bar){
  const ok=x=>Array.isArray(x)&&x.length>=2&&x.every(v=>typeof v==="number");
  const card=el("div","wcard");card.append(el("h3",null,title));
  if(!ok(a)&&!ok(b)){card.append(el("div","none","Немає даних"));return card}
  const NS="http://www.w3.org/2000/svg",W=320,H=170,L=34,R=10,T=12,B=26,n=8;
  const all=[].concat(ok(a)?a:[],ok(b)?b:[]);
  let mn=bar?0:Math.min(...all),mx=Math.max(...all);
  if(bar)mx=Math.max(mx,10);
  if(mx===mn){mx+=1;mn-=1}
  const pad=bar?0:(mx-mn)*.1;mn-=pad;mx+=pad;
  const svg=document.createElementNS(NS,"svg");svg.setAttribute("viewBox","0 0 "+W+" "+H);svg.setAttribute("width","100%");
  const mk=(t,at,tx)=>{const e=document.createElementNS(NS,t);for(const k in at)e.setAttribute(k,at[k]);if(tx!=null)e.textContent=tx;svg.append(e);return e};
  const X=i=>L+(W-L-R)*i/(n-1),Y=v=>T+(H-T-B)*(1-(v-mn)/(mx-mn));
  for(let g=0;g<=3;g++){const v=mn+(mx-mn)*g/3,y=Y(v);mk("line",{x1:L,x2:W-R,y1:y,y2:y,stroke:"rgba(255,255,255,.15)"});mk("text",{x:L-4,y:y+4,"text-anchor":"end","font-size":10,fill:"rgba(238,246,255,.68)"},Math.round(v))}
  HRS.forEach((h,i)=>mk("text",{x:X(i),y:H-8,"text-anchor":"middle","font-size":10,fill:"rgba(238,246,255,.68)"},h));
  const C1="#86bfff",C2="#ffb84d";
  [[a,C1,0],[b,C2,1]].forEach(([d,col,k])=>{if(!ok(d))return;const p=d.slice(0,n);
    if(bar){const bw=9;p.forEach((v,i)=>{const y=Y(v);mk("rect",{x:X(i)+(k?1:-bw-1),y:y,width:bw,height:Math.max(0,Y(mn)-y),fill:col,rx:2})})}
    else{mk("polyline",{points:p.map((v,i)=>X(i)+","+Y(v)).join(" "),fill:"none",stroke:col,"stroke-width":2.5,"stroke-linejoin":"round"});p.forEach((v,i)=>mk("circle",{cx:X(i),cy:Y(v),r:3,fill:col}))}});
  card.append(svg);
  const lg=el("div","lg"),s1=el("span",null,"● Сьогодні"),s2=el("span",null,"● Завтра");s1.style.color=C1;s2.style.color=C2;lg.append(s1,s2);card.append(lg);
  return card;
}
function placeholder(t,err){$w.classList.remove("loading");$w.replaceChildren(el("p",err?"state err":"state",t));$wd.replaceChildren()}
function render(w,d){
  $w.classList.remove("loading");
  const top=el("div","card-top"),l=el("div");
  l.append(el("p","eyebrow","ПОГОДА ЗАРАЗ"),el("h1",null,d.city),el("p","date",(d.region==="м. Київ"?"м. Київ":d.region+" область")+" · "+new Date().toLocaleDateString("uk-UA",{weekday:"long",day:"numeric",month:"long"})));
  const mw=el("div","main-weather"),r=el("div"),tp=el("div","temperature",String(num(w.temp)));
  tp.append(el("sup",null,"°C"));r.append(tp,el("p",null,String(w.cond||"")));
  mw.append(el("div","weather-icon",w.icon||"🌡️"),r);top.append(l,mw);
  const ds=el("div","details");
  ds.append(detail("🌡️","Відчувається",num(w.feels)+"°C"),detail("💨","Вітер",num(w.wind)+" м/с"),detail("💧","Вологість",num(w.humidity)+"%"),detail("🌧️","Опади",num(w.precip)+"%"));
  const fc=el("div","forecast");fc.append(block("Останні 3 дні",w.past),block("Наступні 7 днів",w.forecast));
  $w.replaceChildren(top,ds,fc);
  const hr=w.hourly||{},td=hr.today||{},tm=hr.tomorrow||{};
  $wd.replaceChildren(chart("Температура, °C",td.t,tm.t,false),chart("Опади, %",td.p,tm.p,true),chart("Вологість, %",td.h,tm.h,false));
}
let reqId=0;
const WMO={0:["☀️","Ясно"],1:["🌤️","Переважно ясно"],2:["⛅","Мінлива хмарність"],3:["☁️","Хмарно"],45:["🌫️","Туман"],48:["🌫️","Паморозь"],51:["🌦️","Слабка мряка"],53:["🌦️","Мряка"],55:["🌦️","Сильна мряка"],56:["🌧️","Крижана мряка"],57:["🌧️","Крижана мряка"],61:["🌧️","Слабкий дощ"],63:["🌧️","Дощ"],65:["🌧️","Сильний дощ"],66:["🌧️","Крижаний дощ"],67:["🌧️","Крижаний дощ"],71:["🌨️","Слабкий сніг"],73:["🌨️","Сніг"],75:["❄️","Сильний сніг"],77:["🌨️","Снігові зерна"],80:["🌦️","Злива"],81:["🌦️","Злива"],82:["⛈️","Сильна злива"],85:["🌨️","Снігопад"],86:["❄️","Сильний снігопад"],95:["⛈️","Гроза"],96:["⛈️","Гроза з градом"],99:["⛈️","Гроза з градом"]};
const wmo=c=>WMO[c]||["🌡️","—"];
async function getJSON(u){const r=await fetch(u);if(!r.ok)throw new Error("http "+r.status);return r.json()}
async function geocode(d){
  for(const name of [d.city,d.city.replace(/'/g,"’")]){
    const g=await getJSON("https://geocoding-api.open-meteo.com/v1/search?count=10&language=uk&country_code=UA&name="+encodeURIComponent(name));
    const list=g.results||[];
    if(list.length)return list.find(r=>d.region!=="м. Київ"&&r.admin1&&r.admin1.includes(d.region))||list[0];
  }
  throw new Error("nocity");
}
const dayLabel=s=>new Date(s+"T12:00:00").toLocaleDateString("uk-UA",{weekday:"short",day:"2-digit",month:"2-digit"});
async function loadWeather(d){
  const id=++reqId;
  $w.classList.add("loading");$wd.replaceChildren();
  $w.replaceChildren(el("p","state","Шукаю погоду для "+d.city+"…"));
  try{
    const p=await geocode(d);
    const f=await getJSON("https://api.open-meteo.com/v1/forecast?latitude="+p.latitude+"&longitude="+p.longitude+
      "&current=temperature_2m,apparent_temperature,relative_humidity_2m,weather_code,wind_speed_10m"+
      "&hourly=temperature_2m,relative_humidity_2m,precipitation_probability"+
      "&daily=weather_code,temperature_2m_max,temperature_2m_min&past_days=3&forecast_days=8&timezone=auto&wind_speed_unit=ms");
    if(id!==reqId)return;
    const c=f.current,hr=f.hourly,dl=f.daily;
    const nowH=parseInt(c.time.slice(11,13),10);
    const day=i=>{const[ic,cd]=wmo(dl.weather_code[i]);return{d:dayLabel(dl.time[i]),hi:dl.temperature_2m_max[i],lo:dl.temperature_2m_min[i],icon:ic,cond:cd}};
    // hourly масиви починаються з першого з 3 минулих днів, тому сьогодні = зміщення 72
    const pick=(arr,k)=>[0,3,6,9,12,15,18,21].map(h=>arr[24*(3+k)+h]);
    const[ic,cd]=wmo(c.weather_code);
    render({temp:c.temperature_2m,cond:cd,icon:ic,feels:c.apparent_temperature,wind:c.wind_speed_10m,humidity:c.relative_humidity_2m,
      precip:hr.precipitation_probability[72+nowH],
      past:[0,1,2].map(i=>day(i)),forecast:[4,5,6,7,8,9,10].map(i=>day(i)),
      hourly:{today:{t:pick(hr.temperature_2m,0),p:pick(hr.precipitation_probability,0),h:pick(hr.relative_humidity_2m,0)},
              tomorrow:{t:pick(hr.temperature_2m,1),p:pick(hr.precipitation_probability,1),h:pick(hr.relative_humidity_2m,1)}}},d);
  }catch(e){
    if(id!==reqId)return;
    placeholder(e&&e.message==="nocity"?"Не вдалося знайти це місто. Спробуйте інше.":"Не вдалося отримати погоду. Перевірте інтернет і спробуйте ще раз.",true);
  }
}
window.addEventListener("locationselected",e=>loadWeather(e.detail));
placeholder("Оберіть область і місто, щоб побачити погоду.");
