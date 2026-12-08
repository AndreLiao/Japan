import { backupPlaces, categories, dailyTransport, flights, initialState, initialWeatherForecast, lodging, runningRoutes, tripBudget, tripDays } from "./data.js";
import { loadState, saveState } from "./storage.js";

const state = loadState(initialState);
const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
const weatherStorageKey = "tokyo-sansaku-weather-v1";
const escapeHTML = (value) => String(value).replace(/[&<>"']/g, (char) => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
}[char]));
let activeView = "overview";
let toastTimer;
let weatherByDate = new Map();
let weatherUpdatedAt = null;
let weatherLoading = false;
let weatherError = false;
let weatherSaveError = false;

function persist() {
  try {
    saveState(state);
    $("#save-status").textContent = "變更自動儲存於此裝置";
  } catch (error) {
    console.error("Could not save trip data:", error);
    $("#save-status").textContent = "儲存失敗，請檢查裝置空間或瀏覽器設定";
    showToast("資料無法儲存，請確認瀏覽器儲存空間。");
  }
}

function showToast(message) {
  const toast = $("#toast");
  toast.textContent = message;
  toast.classList.add("visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("visible"), 2600);
}

function formatYen(amount) {
  return `¥${new Intl.NumberFormat("ja-JP").format(amount)}`;
}

function weatherDescription(code) {
  if (code === 0) return { icon: "☀️", label: "晴朗" };
  if (code === 1) return { icon: "🌤️", label: "大致晴朗" };
  if (code === 2) return { icon: "⛅", label: "局部多雲" };
  if (code === 3) return { icon: "☁️", label: "陰天" };
  if ([45, 48].includes(code)) return { icon: "🌫️", label: "有霧" };
  if ([51, 53, 55, 56, 57].includes(code)) return { icon: "🌦️", label: "毛毛雨" };
  if ([61, 63, 65, 66, 67, 80, 81, 82].includes(code)) return { icon: "🌧️", label: "雨／陣雨" };
  if ([71, 73, 75, 77, 85, 86].includes(code)) return { icon: "❄️", label: "降雪" };
  if ([95, 96, 99].includes(code)) return { icon: "⛈️", label: "雷雨" };
  return { icon: "🌡️", label: "天氣資訊" };
}

const spotIllustrations = new Map([
  ["plane", `<svg viewBox="0 0 64 48" aria-hidden="true"><rect width="64" height="48" rx="8" fill="#edf3f4"/><circle cx="49" cy="12" r="5" fill="#f1d9a8"/><path d="m12 29 18-4 9-12 4 1-4 12 13 5-1 3-15-2-8 8-3-1 3-8-15 1z" fill="#7796a2"/></svg>`],
  ["temple", `<svg viewBox="0 0 64 48" aria-hidden="true"><rect width="64" height="48" rx="8" fill="#f4f1e9"/><circle cx="49" cy="10" r="4" fill="#e9c987"/><path d="M10 19 32 9l22 10H10Z" fill="#738d77"/><path d="M14 20h36v4H14z" fill="#b96f5e"/><rect x="18" y="24" width="28" height="18" rx="2" fill="#e8dcc5"/><rect x="29" y="29" width="6" height="13" fill="#a57454"/><path d="M22 27v15m20-15v15" stroke="#ad805e" stroke-width="2"/></svg>`],
  ["castle", `<svg viewBox="0 0 64 48" aria-hidden="true"><rect width="64" height="48" rx="8" fill="#eef0f6"/><path d="m12 19 5-8 5 8v22H12zm30 0 5-8 5 8v22H42z" fill="#7181a1"/><path d="M18 20h28v21H18z" fill="#a6aec4"/><path d="m15 19 2-4 2 4m26 0 2-4 2 4" fill="#d5b976"/><path d="M28 29h8v12h-8z" fill="#e7d8b8"/><path d="m31 8 1-3 1 3 3 1-3 1-1 3-1-3-3-1zm17 3 1-2 1 2 2 1-2 1-1 2-1-2-2-1z" fill="#e8c879"/></svg>`],
  ["tower", `<svg viewBox="0 0 64 48" aria-hidden="true"><rect width="64" height="48" rx="8" fill="#edf4f5"/><circle cx="49" cy="10" r="5" fill="#f1d9a8"/><path d="m32 5 3 12 5 25H24l5-25z" fill="#7093a1"/><path d="m27 21 5 3 5-3m-9 10 4 3 5-3M22 42h20" fill="none" stroke="#f4eee1" stroke-width="2"/><path d="M12 42h40" stroke="#a8bdba" stroke-width="2"/></svg>`],
  ["city", `<svg viewBox="0 0 64 48" aria-hidden="true"><rect width="64" height="48" rx="8" fill="#edf1f1"/><path d="M8 24h12v18H8zm15-11h13v29H23zm16 7h17v22H39z" fill="#829a91"/><path d="M12 28h4m-4 6h4m11-16h4m-4 6h4m-4 6h4m10-4h5m-5 6h5m-5 6h5" stroke="#eadcba" stroke-width="2"/><path d="M5 42h54" stroke="#b3c0b9" stroke-width="2"/></svg>`],
  ["lights", `<svg viewBox="0 0 64 48" aria-hidden="true"><rect width="64" height="48" rx="8" fill="#25394b"/><path d="M9 42V27h10v15m4 0V17h12v25m5 0V24h15v18" fill="#647f85"/><path d="M12 31h3m-3 5h3m11-15h3m4 0h1m-8 5h3m4 0h1m5 5h3m4 0h3m-10 5h3m4 0h3" stroke="#edce86" stroke-width="2"/><circle cx="13" cy="12" r="2" fill="#f1d57e"/><circle cx="50" cy="12" r="2" fill="#f1d57e"/><circle cx="39" cy="8" r="1.5" fill="#f1d57e"/></svg>`],
  ["market", `<svg viewBox="0 0 64 48" aria-hidden="true"><rect width="64" height="48" rx="8" fill="#f5f0e8"/><path d="M12 20h40l-4-9H16z" fill="#d3846b"/><path d="M12 20h8v5a4 4 0 0 1-8 0zm16 0h8v5a4 4 0 0 1-8 0zm16 0h8v5a4 4 0 0 1-8 0z" fill="#f0d7ae"/><path d="M16 28h32v14H16z" fill="#e8ddc8"/><path d="M21 32h7v10h-7zm12 0h10v5H33z" fill="#84977f"/></svg>`],
  ["shopping", `<svg viewBox="0 0 64 48" aria-hidden="true"><rect width="64" height="48" rx="8" fill="#f2f1e9"/><path d="M13 18h19l-2 23H15z" fill="#d99a77"/><path d="M18 19a4.5 4.5 0 0 1 9 0" fill="none" stroke="#9e684e" stroke-width="2"/><path d="M35 22h17l-2 19H37z" fill="#789482"/><path d="M39 23a4 4 0 0 1 8 0" fill="none" stroke="#557461" stroke-width="2"/><path d="M19 27h7m14 1h7" stroke="#f7ead8" stroke-width="2"/></svg>`],
  ["station", `<svg viewBox="0 0 64 48" aria-hidden="true"><rect width="64" height="48" rx="8" fill="#eef1ef"/><path d="M16 15q0-5 5-5h22q5 0 5 5v21q0 4-5 4H21q-5 0-5-4z" fill="#789283"/><path d="M21 15h22v13H21z" fill="#e8eee8"/><path d="M23 18h7v7h-7zm11 0h7v7h-7z" fill="#91b2b7"/><path d="M22 32h20m-16 8-4 4m16-4 4 4" stroke="#e8d5b3" stroke-width="2"/><circle cx="24" cy="34" r="2" fill="#f5d992"/><circle cx="40" cy="34" r="2" fill="#f5d992"/></svg>`]
]);

function renderSpotIllustration(type) {
  return spotIllustrations.get(type) || "";
}

function normalizeForecast(forecast) {
  if (!tripDays.some((day) => day.id === forecast.date)
    || !Number.isFinite(forecast.code)
    || !Number.isFinite(forecast.high)
    || !Number.isFinite(forecast.low)
    || (forecast.rain !== null && !Number.isFinite(forecast.rain))) return null;
  return { date: forecast.date, code: forecast.code, high: forecast.high, low: forecast.low, rain: forecast.rain };
}

function loadCachedWeather() {
  weatherByDate = new Map(initialWeatherForecast.forecasts.map(normalizeForecast).filter(Boolean).map((forecast) => [forecast.date, forecast]));
  weatherUpdatedAt = Date.parse(initialWeatherForecast.updatedAt);
  try {
    const cached = JSON.parse(localStorage.getItem(weatherStorageKey) || "null");
    if (!cached || !Number.isFinite(cached.updatedAt) || !Array.isArray(cached.forecasts)) return;
    const forecasts = cached.forecasts.map(normalizeForecast).filter(Boolean);
    if (!forecasts.length || cached.updatedAt <= weatherUpdatedAt) return;
    weatherByDate = new Map(forecasts.map((forecast) => [forecast.date, forecast]));
    weatherUpdatedAt = cached.updatedAt;
  } catch (error) {
    console.error("Could not read cached weather forecast:", error);
  }
}

function renderWeather() {
  const firstDayForecast = weatherByDate.get(tripDays[0].id);
  if (firstDayForecast) {
    const firstDayWeather = weatherDescription(firstDayForecast.code);
    $("#weather-summary").textContent = `${firstDayWeather.icon} 高 ${Math.round(firstDayForecast.high)}° / 低 ${Math.round(firstDayForecast.low)}°`;
    $("#weather-note").textContent = `${firstDayWeather.label}・降雨機率 ${firstDayForecast.rain === null ? "—" : `${firstDayForecast.rain}%`}`;
  } else {
    $("#weather-summary").textContent = "預報載入中…";
    $("#weather-note").textContent = "查詢 12/9–12/13 每日預報";
  }

  const selectedForecast = weatherByDate.get(state.selectedDay);
  if (selectedForecast) {
    const selectedWeather = weatherDescription(selectedForecast.code);
    $("#selected-day-weather").textContent = `${selectedWeather.icon} ${selectedWeather.label}・${Math.round(selectedForecast.high)}° / ${Math.round(selectedForecast.low)}°・雨 ${selectedForecast.rain === null ? "—" : `${selectedForecast.rain}%`}`;
  } else {
    $("#selected-day-weather").textContent = weatherLoading ? "正在載入天氣…" : "此日期暫無預報";
  }

  $("#weather-forecast-list").innerHTML = tripDays.map((day) => {
    const forecast = weatherByDate.get(day.id);
    const description = forecast ? weatherDescription(forecast.code) : null;
    return `<article class="forecast-day">
      <div class="forecast-date"><strong>12/${day.short}</strong><small>${escapeHTML(day.weekday)}</small></div>
      <span class="forecast-icon" aria-hidden="true">${description ? description.icon : "—"}</span>
      <span class="forecast-condition">${description ? description.label : weatherLoading ? "查詢中" : "暫無預報"}</span>
      <div class="forecast-temperatures">${forecast
        ? `<span>高 ${Math.round(forecast.high)}°</span><span>低 ${Math.round(forecast.low)}°</span>`
        : "<span>高 —</span><span>低 —</span>"}</div>
      <small class="forecast-rain">降雨 ${forecast && forecast.rain !== null ? `${forecast.rain}%` : "—"}</small>
    </article>`;
  }).join("");

  let status = "正在取得預報…";
  if (weatherLoading && weatherUpdatedAt) status = "正在更新預報…";
  else if (weatherLoading) status = "正在取得預報…";
  else if (weatherError && weatherUpdatedAt) status = "更新失敗，顯示先前可用預報";
  else if (weatherError) status = "無法取得預報，請確認網路後重試";
  else if (weatherSaveError) status = "預報已更新；離線快取儲存失敗";
  else if (weatherUpdatedAt) {
    const updatedAt = new Intl.DateTimeFormat("zh-TW", { month: "numeric", day: "numeric", hour: "2-digit", minute: "2-digit" }).format(new Date(weatherUpdatedAt));
    status = `更新於 ${updatedAt}`;
  }
  $("#weather-status").textContent = status;
}

async function updateWeatherForecast() {
  weatherLoading = true;
  weatherError = false;
  weatherSaveError = false;
  renderWeather();
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 12000);
  try {
    const parameters = new URLSearchParams({
      latitude: "35.7118",
      longitude: "139.7967",
      daily: "weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max",
      timezone: "Asia/Tokyo",
      forecast_days: "16"
    });
    const response = await fetch(`https://api.open-meteo.com/v1/forecast?${parameters}`, { signal: controller.signal });
    if (!response.ok) throw new Error(`Weather service returned HTTP ${response.status}`);
    const payload = await response.json();
    const daily = payload.daily;
    if (!daily || !Array.isArray(daily.time) || !Array.isArray(daily.weather_code)
      || !Array.isArray(daily.temperature_2m_max) || !Array.isArray(daily.temperature_2m_min)
      || !Array.isArray(daily.precipitation_probability_max)) {
      throw new Error("Weather service response is missing daily forecast data");
    }
    const forecasts = tripDays.map((day) => {
      const index = daily.time.indexOf(day.id);
      if (index < 0) return null;
      return normalizeForecast({
        date: day.id,
        code: daily.weather_code[index],
        high: daily.temperature_2m_max[index],
        low: daily.temperature_2m_min[index],
        rain: daily.precipitation_probability_max[index] ?? null
      });
    }).filter(Boolean);
    if (!forecasts.length) throw new Error("No forecast is available for the trip dates");
    weatherByDate = new Map(forecasts.map((forecast) => [forecast.date, forecast]));
    weatherUpdatedAt = Date.now();
    try {
      localStorage.setItem(weatherStorageKey, JSON.stringify({ updatedAt: weatherUpdatedAt, forecasts }));
    } catch (error) {
      weatherSaveError = true;
      console.error("Could not cache weather forecast for offline use:", error);
    }
  } catch (error) {
    weatherError = true;
    console.error("Could not update Tokyo weather forecast:", error);
  } finally {
    clearTimeout(timeout);
    weatherLoading = false;
    renderWeather();
  }
}

function compareActivities(a, b) {
  const dayPartMinutes = { 上午: 9 * 60, 下午: 14 * 60, 晚上: 19 * 60 };
  const minutes = (time) => {
    const match = /^(\d{1,2}):(\d{2})/.exec(time);
    return match ? Number(match[1]) * 60 + Number(match[2]) : dayPartMinutes[time] ?? 24 * 60;
  };
  return minutes(a.time) - minutes(b.time) || a.time.localeCompare(b.time);
}

function renderOverview() {
  $("#stay-name").textContent = lodging.name;
  $("#stay-address").textContent = lodging.address;
  $("#stay-directions").innerHTML = lodging.directions.map((direction) => `
    <li class="stay-direction">
      <span class="stay-direction-line">${escapeHTML(direction.line)}</span>
      <strong>${escapeHTML(direction.destination)}</strong>
      <span class="stay-direction-duration">${escapeHTML(direction.duration)}</span>
    </li>`).join("");
  $("#stay-map-link").href = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${lodging.name} ${lodging.address}`)}`;
  $("#flight-list").innerHTML = flights.map((flight) => {
    const details = [
      ["成田航廈", flight.naritaTerminal],
      ["建議抵達機場", flight.airportArriveBy],
      ["網路報到截止", flight.checkInDeadline],
      ["登機門到達建議", flight.gateArrivalBy]
    ].filter(([, value]) => value);
    const infoLinks = [
      ["成田航廈資訊", flight.terminalInfoUrl],
      ["華航報到資訊", flight.checkInInfoUrl],
      ["登機規定", flight.boardingInfoUrl],
      ["托運額度", flight.baggageInfoUrl]
    ].filter(([, url]) => url);
    return `
      <article class="flight-card">
        <div class="flight-card-heading">
          <span class="day-tag">${escapeHTML(flight.direction)}</span>
          <strong>${escapeHTML(flight.flightNumber)}</strong>
          <small>${escapeHTML(flight.date)}</small>
        </div>
        <div class="flight-route">
          <div class="flight-point"><strong>${escapeHTML(flight.departureTime)}</strong><span>${escapeHTML(flight.departureAirport)}</span><small>起飛</small></div>
          <span class="flight-route-arrow" aria-hidden="true"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M21 16v-2l-8-5V3.5a1.5 1.5 0 0 0-3 0V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5Z"/></svg></span>
          <div class="flight-point"><strong>${escapeHTML(flight.arrivalTime)}</strong><span>${escapeHTML(flight.arrivalAirport)}</span><small>抵達</small></div>
        </div>
        ${details.length ? `<div class="flight-card-details">${details.map(([label, value]) => `
          <div><small>${escapeHTML(label)}</small><strong>${escapeHTML(value)}</strong></div>`).join("")}</div>` : ""}
        ${flight.baggageAllowance ? `<p class="flight-baggage-note">${escapeHTML(flight.baggageAllowance)}</p>` : ""}
        ${flight.gateArrivalBy ? '<p class="flight-card-note">華航要求至少起飛前 40 分鐘抵達登機門；實際關門時間與櫃檯截止依登機證及現場公告。</p>' : ""}
        ${infoLinks.length ? `<div class="flight-info-links">${infoLinks.map(([label, url]) => `
          <a href="${escapeHTML(url)}" target="_blank" rel="noopener noreferrer">${escapeHTML(label)} ↗</a>`).join("")}</div>` : ""}
      </article>`;
  }).join("");

  const todayActivities = state.activities
    .filter((activity) => activity.day === tripDays[0].id)
    .sort(compareActivities);
  $("#overview-schedule").innerHTML = todayActivities.slice(0, 4).map((activity) => `
    <div class="mini-schedule-item">
      <span class="mini-time">${escapeHTML(activity.time)}</span><i></i>
      <div><strong>${escapeHTML(activity.title)}</strong><small>${escapeHTML(activity.place || activity.kind)}</small></div>
    </div>`).join("") || '<p class="empty-note">還沒有安排，新增一個喜歡的地方吧。</p>';
  const checked = state.packing.filter((item) => item.checked).length;
  const percentage = state.packing.length ? Math.round(checked / state.packing.length * 100) : 0;
  $("#check-ring-label").textContent = `${percentage}%`;
  const checkRing = $("#check-ring");
  if (checkRing) checkRing.style.setProperty("--ring-pct", `${percentage}%`);
  $("#check-summary-title").textContent = percentage === 100 ? "全部準備好了" : checked ? `已完成 ${checked} 項` : "準備中";
  $("#check-summary-copy").textContent = state.packing.length ? `還有 ${state.packing.length - checked} 項待確認。` : "新增第一項行李物品。";

  const totalShopping = state.shopping.length;
  const boughtShopping = state.shopping.filter((item) => item.checked).length;
  const shoppingPercent = totalShopping ? Math.round(boughtShopping / totalShopping * 100) : 0;
  const shoppingCount = $("#overview-shopping-count");
  if (shoppingCount) shoppingCount.innerHTML = `${boughtShopping} <small>/ ${totalShopping} 項已買</small>`;
  const shoppingBar = $("#overview-shopping-bar");
  if (shoppingBar) shoppingBar.style.width = `${shoppingPercent}%`;
  const shoppingRemaining = $("#overview-shopping-remaining");
  if (shoppingRemaining) {
    shoppingRemaining.textContent = boughtShopping === totalShopping && totalShopping
      ? "全部採買完成！"
      : `還有 ${totalShopping - boughtShopping} 項待買`;
  }
}

function updateCurrencyConverter() {
  const input = $("#jpy-input");
  const output = $("#twd-output");
  if (!input || !output) return;
  const jpy = Number(input.value);
  const twd = Number.isFinite(jpy) && jpy > 0 ? Math.round(jpy * 0.22) : 0;
  output.textContent = `NT$${new Intl.NumberFormat("zh-TW").format(twd)}`;
}

function renderDayTabs() {
  $("#day-tabs").innerHTML = tripDays.map((day, index) => `
    <button class="day-tab ${state.selectedDay === day.id ? "selected" : ""}" role="tab"
      aria-selected="${state.selectedDay === day.id}" data-day="${day.id}">
      <span>DAY 0${index + 1}</span><strong>${day.short}</strong><small>${day.weekday}</small>
    </button>`).join("");
}

function renderBackupPlaces() {
  const optionCount = backupPlaces.reduce((total, place) => total + place.options.length, 0);
  $("#backup-places-count").textContent = `${backupPlaces.length} 個景點・${optionCount} 間分店`;
  $("#backup-place-list").innerHTML = backupPlaces.map((place, placeIndex) => `
    <article class="backup-place-card">
      <div class="backup-place-card-heading">
        <div><span class="backup-place-number">備選 ${String(placeIndex + 1).padStart(2, "0")}</span><h3>${escapeHTML(place.name)}</h3></div>
        <p>${escapeHTML(place.note)}</p>
      </div>
      <div class="backup-place-options">${place.options.map((option, optionIndex) => {
        const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(option.address)}`;
          const facts = option.facts || [];
        return `
          <article class="backup-place-option">
            <div class="backup-place-option-heading">
              <span>分店 ${String(optionIndex + 1).padStart(2, "0")}</span>
              <a href="${mapUrl}" target="_blank" rel="noopener noreferrer">查看地圖 ↗</a>
            </div>
            <h4>${escapeHTML(option.name)}</h4>
            <p class="backup-place-address">${escapeHTML(option.address)}</p>
            ${option.landmark || facts.length ? `<dl class="backup-place-facts">
              ${option.landmark ? `<div><dt>位置</dt><dd>${escapeHTML(option.landmark)}</dd></div>` : ""}
              ${facts.map((fact) => `<div><dt>${escapeHTML(fact.label)}</dt><dd>${escapeHTML(fact.value)}</dd></div>`).join("")}
            </dl>` : ""}
            ${option.entry ? `<p class="backup-place-entry"><strong>進店方式</strong>${escapeHTML(option.entry)}</p>` : ""}
            <div class="backup-place-access"><strong>交通方式</strong><ul>${option.access.map((route) => `<li>${escapeHTML(route)}</li>`).join("")}</ul></div>
          </article>`;
      }).join("")}</div>
    </article>`).join("");
}

function renderDailyTransport(dayId) {
    const legs = dailyTransport[dayId] || [];
    $("#daily-transport-list").innerHTML = legs.map((leg, index) => {
      const mapUrl = `https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent(leg.origin)}&destination=${encodeURIComponent(leg.destination)}&travelmode=${leg.mode || "transit"}`;
      const fare = leg.fare === 0 ? "步行免費" : typeof leg.fare === "number" ? `約 ${formatYen(leg.fare)}` : escapeHTML(leg.fare);
      return `<article class="transport-leg">
        <div class="transport-leg-route"><span class="transport-index">0${index + 1}</span><div><h3>${escapeHTML(leg.from)}</h3><p>${escapeHTML(leg.line)}</p></div></div>
        <div class="transport-leg-facts"><span>車程 ${escapeHTML(leg.duration)}</span><strong>${fare}</strong></div>
        <a href="${mapUrl}" target="_blank" rel="noopener noreferrer">查即時路線 <span aria-hidden="true">↗</span></a>
      </article>`;
    }).join("") || '<p class="empty-note">這天沒有預先安排交通路線。</p>';
}

function renderShoppingList(dayId) {
    const items = state.shopping.filter((item) => item.day === dayId);
    const checked = items.filter((item) => item.checked).length;
    $("#shopping-progress").textContent = `${checked} / ${items.length} 已買`;
    const stores = [...new Set(items.map((item) => item.store))];
    $("#shopping-items").innerHTML = stores.map((store) => `
      <section class="shopping-store">
        <h3>${escapeHTML(store)}</h3>
        ${items.filter((item) => item.store === store).map((item) => `
          <label class="shopping-item ${item.checked ? "checked" : ""}">
            <input type="checkbox" data-shopping-id="${escapeHTML(item.id)}" ${item.checked ? "checked" : ""}>
            <span class="shopping-checkbox" aria-hidden="true">✓</span><span>${escapeHTML(item.title)}</span>
          </label>`).join("")}
      </section>`).join("") || '<p class="empty-note">這天沒有預先安排採買項目。</p>';
}

function wrapJapaneseMapSvg(dayTitle, watermark, innerSvg) {
  return `<svg viewBox="0 0 760 350" role="img" aria-label="${escapeHTML(dayTitle)}日式手繪地理位置圖">
    <title>${escapeHTML(dayTitle)}日式手繪地理位置圖</title>
    <defs>
      <linearGradient id="jp-map-bg" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#f8f3e8"/>
        <stop offset="100%" stop-color="#f1eadb"/>
      </linearGradient>
      <linearGradient id="jp-river" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#cbe0e3"/>
        <stop offset="100%" stop-color="#aecbd1"/>
      </linearGradient>
      <pattern id="jp-washi" width="32" height="32" patternUnits="userSpaceOnUse">
        <path d="M0 31.5H32M31.5 0V32" stroke="#d8ceb9" stroke-opacity="0.22" stroke-width="0.7"/>
      </pattern>
      <marker id="jp-arrow-out" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M1 1.5 8.5 5 1 8.5Z" fill="#3f5189"/>
      </marker>
      <marker id="jp-arrow-back" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M1 1.5 8.5 5 1 8.5Z" fill="#c8624a"/>
      </marker>
    </defs>
    <rect width="760" height="350" fill="url(#jp-map-bg)"/>
    <rect width="760" height="350" fill="url(#jp-washi)"/>
    <rect x="10" y="10" width="740" height="330" rx="10" fill="none" stroke="#ded4c1" stroke-width="1"/>
    ${innerSvg}
    <g transform="translate(40, 42)" opacity="0.82">
      <circle r="14" fill="#ffffff" fill-opacity="0.7" stroke="#c8beab" stroke-width="1"/>
      <path d="M0 -9 L3.5 2 L0 -0.5 L-3.5 2 Z" fill="#c8624a"/>
      <path d="M0 9 L3.5 2 L0 4.5 L-3.5 2 Z" fill="#9a9182"/>
      <text y="-17" text-anchor="middle" fill="#7a7265" font-size="9" font-weight="700" letter-spacing="1">北</text>
    </g>
    <text x="728" y="34" text-anchor="end" fill="#9c9383" font-size="10" font-weight="700" letter-spacing="2.2">${watermark}</text>
  </svg>`;
}

function createDayRouteMapSvg(day) {
  if (day.id === "2026-12-09") {
    return wrapJapaneseMapSvg(day.title, "DAY 01 · NARITA TO ASAKUSA", `
      <!-- Tokyo Bay & Sumida River -->
      <path d="M298 340 C340 282, 438 258, 558 286 C642 306, 706 318, 750 310 L750 340 Z" fill="url(#jp-river)" opacity="0.78"/>
      <path d="M276 10 C268 92, 294 156, 272 224 C260 264, 266 304, 254 340 L282 340 C294 300, 290 262, 302 222 C322 152, 298 92, 306 10 Z" fill="url(#jp-river)" opacity="0.82"/>
      <text x="290" y="72" fill="#5e8792" font-size="10" font-weight="600" letter-spacing="2" writing-mode="tb">隅田川</text>
      <text x="530" y="324" text-anchor="middle" fill="#5e8792" font-size="10.5" font-weight="600" letter-spacing="4">東京灣</text>
      <ellipse cx="195" cy="186" rx="76" ry="52" fill="#dfe9dc" opacity="0.75"/>
      <ellipse cx="628" cy="166" rx="54" ry="34" fill="#e5ebdf" opacity="0.75"/>
      <!-- Access Express Route: NRT -> Asakusa -->
      <path d="M610 166 C504 120, 386 122, 250 174" fill="none" stroke="#ffffff" stroke-width="8" stroke-linecap="round"/>
      <path d="M610 166 C504 120, 386 122, 250 174" fill="none" stroke="#3f5189" stroke-width="3.2" stroke-dasharray="7 6" stroke-linecap="round" marker-end="url(#jp-arrow-out)"/>
      <!-- Local Asakusa Walk -->
      <path d="M214 198 C192 216, 174 222, 152 214" fill="none" stroke="#ffffff" stroke-width="7" stroke-linecap="round"/>
      <path d="M214 198 C192 216, 174 222, 152 214" fill="none" stroke="#c8624a" stroke-width="3" stroke-linecap="round" marker-end="url(#jp-arrow-back)"/>
      <!-- Duration Pills -->
      <rect x="352" y="102" width="166" height="24" rx="12" fill="#edf0f9" stroke="#3f5189" stroke-width="1"/>
      <text x="435" y="118" text-anchor="middle" fill="#303f6e" font-size="10.5" font-weight="700">京成 Access 特快・約 60 分</text>
      <rect x="132" y="232" width="96" height="20" rx="10" fill="#fdf0eb" stroke="#c8624a" stroke-width="1"/>
      <text x="180" y="246" text-anchor="middle" fill="#a34d38" font-size="10" font-weight="700">步行約 1–5 分</text>
      <!-- STOP 01: Narita Airport T2 -->
      <g transform="translate(626, 166)">
        <g transform="translate(-16, -48)">
          <path d="M4 22 L18 18 L24 6 L28 7 L25 18 L36 22 L35 25 L22 23 L16 30 L13 29 L16 22 L4 24 Z" fill="#3f5189"/>
        </g>
        <circle r="15" fill="#ffffff" stroke="#3f5189" stroke-width="3.5"/>
        <text y="4.5" text-anchor="middle" fill="#3f5189" font-size="12" font-weight="700">01</text>
        <rect x="-66" y="22" width="132" height="40" rx="10" fill="rgba(255,255,255,0.95)" stroke="#3f5189" stroke-width="1.2"/>
        <text y="39" text-anchor="middle" fill="#1f2421" font-size="12.5" font-weight="700">成田機場 T2</text>
        <text y="54" text-anchor="middle" fill="#6b746d" font-size="10">13:30 降落・CI0100</text>
      </g>
      <!-- STOP 02: OMO3 Asakusa -->
      <g transform="translate(232, 182)">
        <g transform="translate(-22, -52)">
          <path d="M2 18 L22 8 L42 18 Z" fill="#3c6e59"/>
          <rect x="6" y="18" width="32" height="4" fill="#c8624a"/>
          <rect x="10" y="22" width="4" height="14" fill="#c8624a"/>
          <rect x="30" y="22" width="4" height="14" fill="#c8624a"/>
          <ellipse cx="22" cy="27" rx="5" ry="6" fill="#d85b43"/>
        </g>
        <circle r="15" fill="#ffffff" stroke="#3c6e59" stroke-width="3.5"/>
        <text y="4.5" text-anchor="middle" fill="#3c6e59" font-size="12" font-weight="700">02</text>
        <rect x="-64" y="-92" width="128" height="38" rx="10" fill="rgba(255,255,255,0.95)" stroke="#3c6e59" stroke-width="1.2"/>
        <text y="-76" text-anchor="middle" fill="#1f2421" font-size="12.5" font-weight="700">星野 OMO3 淺草</text>
        <text y="-61" text-anchor="middle" fill="#6b746d" font-size="10">約 16:30 Check-in</text>
      </g>
      <!-- STOP 03: Sensoji & Don Quijote -->
      <g transform="translate(132, 206)">
        <circle r="15" fill="#ffffff" stroke="#c8624a" stroke-width="3.5"/>
        <text y="4.5" text-anchor="middle" fill="#c8624a" font-size="12" font-weight="700">03</text>
        <rect x="-74" y="54" width="148" height="40" rx="10" fill="rgba(255,255,255,0.95)" stroke="#c8624a" stroke-width="1.2"/>
        <text y="71" text-anchor="middle" fill="#1f2421" font-size="12" font-weight="700">淺草寺・松本清</text>
        <text y="86" text-anchor="middle" fill="#6b746d" font-size="10">傍晚散步・晚上藥妝</text>
      </g>
    `);
  }

  if (day.id === "2026-12-10") {
    return wrapJapaneseMapSvg(day.title, "DAY 02 · TOKYO WESTBOUND", `
      <path d="M686 10 C678 88, 704 148, 678 218 C664 256, 672 300, 656 340 L692 340 C708 296, 702 252, 714 212 C736 144, 714 86, 722 10 Z" fill="url(#jp-river)" opacity="0.85"/>
      <path d="M695 45 q6 18 0 36 m-4 35 q6 18 0 36 m-6 40 q6 18 0 36 m-4 40 q6 18 0 36" fill="none" stroke="#ffffff" stroke-opacity="0.55" stroke-width="1.6" stroke-linecap="round"/>
      <text x="706" y="302" fill="#5e8792" font-size="10" font-weight="600" letter-spacing="2" writing-mode="tb">隅田川</text>
      <ellipse cx="136" cy="116" rx="54" ry="30" fill="#dfe9dc" opacity="0.85"/>
      <ellipse cx="412" cy="186" rx="44" ry="26" fill="#dfe9dc" opacity="0.8"/>
      <ellipse cx="556" cy="158" rx="34" ry="22" fill="#e2ebde" opacity="0.75"/>
      <path d="M624 198 Q574 166 550 164 Q492 162 414 176 Q348 190 326 254 Q420 288 538 258 Q592 240 624 198" fill="none" stroke="#cfc5b2" stroke-width="1.4" stroke-dasharray="3 4"/>
      <path d="M414 176 Q314 152 242 138 Q190 128 138 118" fill="none" stroke="#d4cab8" stroke-width="1.6"/>
      <g fill="#8c8475" font-size="10" font-weight="600">
        <circle cx="552" cy="164" r="3.5" fill="#f8f3e8" stroke="#9e9585" stroke-width="1.6"/>
        <text x="552" y="152" text-anchor="middle">上野</text>
        <circle cx="332" cy="252" r="3.5" fill="#f8f3e8" stroke="#9e9585" stroke-width="1.6"/>
        <text x="332" y="270" text-anchor="middle">新宿（轉乘）</text>
        <circle cx="242" cy="138" r="3.5" fill="#f8f3e8" stroke="#9e9585" stroke-width="1.6"/>
        <text x="242" y="126" text-anchor="middle">練馬</text>
      </g>
      <path d="M618 206 C560 248, 442 276, 336 252 C248 232, 184 188, 148 134" fill="none" stroke="#ffffff" stroke-width="7.5" stroke-linecap="round"/>
      <path d="M618 206 C560 248, 442 276, 336 252 C248 232, 184 188, 148 134" fill="none" stroke="#3f5189" stroke-width="3" stroke-dasharray="7 6" stroke-linecap="round" marker-end="url(#jp-arrow-out)"/>
      <path d="M156 116 C236 124, 326 142, 396 168" fill="none" stroke="#ffffff" stroke-width="7.5" stroke-linecap="round"/>
      <path d="M156 116 C236 124, 326 142, 396 168" fill="none" stroke="#c8624a" stroke-width="3.2" stroke-linecap="round" marker-end="url(#jp-arrow-back)"/>
      <path d="M430 176 C496 172, 558 176, 610 194" fill="none" stroke="#ffffff" stroke-width="7.5" stroke-linecap="round"/>
      <path d="M430 176 C496 172, 558 176, 610 194" fill="none" stroke="#c8624a" stroke-width="3.2" stroke-linecap="round" marker-end="url(#jp-arrow-back)"/>
      <g font-size="10.5" font-weight="700">
        <rect x="378" y="248" width="114" height="22" rx="11" fill="#edf0f9" stroke="#3f5189" stroke-width="1"/>
        <text x="435" y="263" text-anchor="middle" fill="#303f6e">去程 約 50–55 分</text>
        <rect x="236" y="148" width="76" height="22" rx="11" fill="#fdf0eb" stroke="#c8624a" stroke-width="1"/>
        <text x="274" y="163" text-anchor="middle" fill="#a34d38">約 17 分</text>
        <rect x="488" y="176" width="90" height="22" rx="11" fill="#fdf0eb" stroke="#c8624a" stroke-width="1"/>
        <text x="533" y="191" text-anchor="middle" fill="#a34d38">約 30–35 分</text>
      </g>
      <g transform="translate(136, 114)">
        <g transform="translate(-26, -54)">
          <path d="M6 34 L12 18 L18 34 Z M34 34 L40 18 L46 34 Z" fill="#4f629c"/>
          <rect x="13" y="22" width="26" height="16" rx="2" fill="#7787b8"/>
          <path d="M21 22 L26 8 L31 22 Z" fill="#3f5189"/>
          <circle cx="42" cy="10" r="2.2" fill="#d9a84e"/>
          <circle cx="8" cy="12" r="1.6" fill="#d9a84e"/>
        </g>
        <circle r="15" fill="#ffffff" stroke="#3f5189" stroke-width="3.5"/>
        <text y="4.5" text-anchor="middle" fill="#3f5189" font-size="12" font-weight="700">02</text>
        <rect x="-68" y="22" width="136" height="40" rx="10" fill="rgba(255,255,255,0.95)" stroke="#3f5189" stroke-width="1.2"/>
        <text y="39" text-anchor="middle" fill="#1f2421" font-size="12.5" font-weight="700">哈利波特影城</text>
        <text y="54" text-anchor="middle" fill="#6b746d" font-size="10">豐島園・09:00 入場</text>
      </g>
      <g transform="translate(412, 174)">
        <g transform="translate(-14, -44)">
          <rect x="4" y="10" width="18" height="17" rx="3" fill="#c8624a"/>
          <path d="M22 14 h4 a3 3 0 0 1 0 6 h-4" fill="none" stroke="#c8624a" stroke-width="2.2"/>
          <path d="M9 6 q2-4 0-7 M15 6 q2-4 0-7" fill="none" stroke="#9e8e78" stroke-width="1.5" stroke-linecap="round"/>
        </g>
        <circle r="15" fill="#ffffff" stroke="#c8624a" stroke-width="3.5"/>
        <text y="4.5" text-anchor="middle" fill="#c8624a" font-size="12" font-weight="700">03</text>
        <rect x="-76" y="-88" width="152" height="40" rx="10" fill="rgba(255,255,255,0.95)" stroke="#c8624a" stroke-width="1.2"/>
        <text y="-71" text-anchor="middle" fill="#1f2421" font-size="12.5" font-weight="700">池袋・藍瓶／Tabio</text>
        <text y="-56" text-anchor="middle" fill="#6b746d" font-size="10">南池袋公園・東武百貨</text>
      </g>
      <g transform="translate(626, 200)">
        <g transform="translate(-22, -52)">
          <path d="M2 18 L22 8 L42 18 Z" fill="#3c6e59"/>
          <rect x="6" y="18" width="32" height="4" fill="#c8624a"/>
          <rect x="10" y="22" width="4" height="14" fill="#c8624a"/>
          <rect x="30" y="22" width="4" height="14" fill="#c8624a"/>
          <ellipse cx="22" cy="27" rx="5" ry="6" fill="#d85b43"/>
        </g>
        <circle r="15" fill="#ffffff" stroke="#3c6e59" stroke-width="3.5"/>
        <text y="4.5" text-anchor="middle" fill="#3c6e59" font-size="12" font-weight="700">01</text>
        <rect x="-64" y="22" width="128" height="40" rx="10" fill="rgba(255,255,255,0.95)" stroke="#3c6e59" stroke-width="1.2"/>
        <text y="39" text-anchor="middle" fill="#1f2421" font-size="12.5" font-weight="700">淺草・OMO3</text>
        <text y="54" text-anchor="middle" fill="#6b746d" font-size="10">07:35 出發／回程</text>
      </g>
    `);
  }

  if (day.id === "2026-12-11") {
    return wrapJapaneseMapSvg(day.title, "DAY 03 · SHINJUKU ONE-STOP & SHIBUYA", `
      <!-- Sumida River -->
      <path d="M652 10 C644 86, 666 148, 642 218 C628 258, 636 300, 622 340 L656 340 C670 298, 664 256, 676 216 C698 148, 678 86, 686 10 Z" fill="url(#jp-river)" opacity="0.82"/>
      <text x="664" y="286" fill="#5e8792" font-size="10" font-weight="600" letter-spacing="2" writing-mode="tb">隅田川</text>
      <!-- Parks (Meiji Jingu / Shinjuku Gyoen) -->
      <ellipse cx="326" cy="186" rx="54" ry="32" fill="#e9e4c5" opacity="0.8"/>
      <ellipse cx="186" cy="116" rx="48" ry="28" fill="#dfe9dc" opacity="0.8"/>
      <!-- Transfer dot: Akasaka-Mitsuke -->
      <circle cx="468" cy="186" r="4" fill="#f8f3e8" stroke="#8c8475" stroke-width="1.8"/>
      <text x="468" y="204" text-anchor="middle" fill="#7a7265" font-size="10" font-weight="600">赤坂見附（同月台轉乘）</text>
      <!-- Route 1: Asakusa -> Gaien/Harajuku (Indigo Dashed) -->
      <path d="M582 118 C524 146, 444 176, 352 184" fill="none" stroke="#ffffff" stroke-width="7.5" stroke-linecap="round"/>
      <path d="M582 118 C524 146, 444 176, 352 184" fill="none" stroke="#3f5189" stroke-width="3" stroke-dasharray="7 6" stroke-linecap="round" marker-end="url(#jp-arrow-out)"/>
      <!-- Route 2: Harajuku -> Shinjuku -> Shibuya (Coral Solid) -->
      <path d="M312 174 C272 154, 232 134, 206 122" fill="none" stroke="#ffffff" stroke-width="7.5" stroke-linecap="round"/>
      <path d="M312 174 C272 154, 232 134, 206 122" fill="none" stroke="#c8624a" stroke-width="3.2" stroke-linecap="round" marker-end="url(#jp-arrow-back)"/>
      <path d="M180 134 C168 176, 174 214, 198 242" fill="none" stroke="#ffffff" stroke-width="7.5" stroke-linecap="round"/>
      <path d="M180 134 C168 176, 174 214, 198 242" fill="none" stroke="#c8624a" stroke-width="3.2" stroke-linecap="round" marker-end="url(#jp-arrow-back)"/>
      <!-- Return hint: Shibuya -> Asakusa -->
      <path d="M230 258 C380 264, 514 216, 588 134" fill="none" stroke="#c8624a" stroke-opacity="0.45" stroke-width="2.2" stroke-dasharray="4 5" stroke-linecap="round"/>
      <!-- Duration Pills -->
      <rect x="408" y="132" width="114" height="22" rx="11" fill="#edf0f9" stroke="#3f5189" stroke-width="1"/>
      <text x="465" y="147" text-anchor="middle" fill="#303f6e" font-size="10.5" font-weight="700">銀座線 約 30–35 分</text>
      <rect x="220" y="128" width="66" height="20" rx="10" fill="#fdf0eb" stroke="#c8624a" stroke-width="1"/>
      <text x="253" y="142" text-anchor="middle" fill="#a34d38" font-size="10" font-weight="700">約 5 分</text>
      <rect x="372" y="236" width="118" height="22" rx="11" fill="#fdf0eb" stroke="#c8624a" stroke-width="1"/>
      <text x="431" y="251" text-anchor="middle" fill="#a34d38" font-size="10" font-weight="700">銀座線直達回淺草</text>
      <!-- STOP 01: Asakusa OMO3 -->
      <g transform="translate(598, 114)">
        <circle r="15" fill="#ffffff" stroke="#3c6e59" stroke-width="3.5"/>
        <text y="4.5" text-anchor="middle" fill="#3c6e59" font-size="12" font-weight="700">01</text>
        <rect x="-56" y="-58" width="112" height="36" rx="10" fill="rgba(255,255,255,0.95)" stroke="#3c6e59" stroke-width="1.2"/>
        <text y="-42" text-anchor="middle" fill="#1f2421" font-size="12" font-weight="700">淺草・OMO3</text>
        <text y="-28" text-anchor="middle" fill="#6b746d" font-size="9.5">09:00 出發／回程</text>
      </g>
      <!-- STOP 02: Gaien & Harajuku -->
      <g transform="translate(332, 184)">
        <g transform="translate(-14, -46)">
          <path d="M14 28 C4 20, 4 6, 14 2 C24 6, 24 20, 14 28 Z" fill="#d9a84e"/>
          <path d="M14 28 L14 34" stroke="#8f6c27" stroke-width="2" stroke-linecap="round"/>
        </g>
        <circle r="15" fill="#ffffff" stroke="#b08135" stroke-width="3.5"/>
        <text y="4.5" text-anchor="middle" fill="#b08135" font-size="12" font-weight="700">02</text>
        <rect x="-66" y="20" width="132" height="38" rx="10" fill="rgba(255,255,255,0.95)" stroke="#b08135" stroke-width="1.2"/>
        <text y="36" text-anchor="middle" fill="#1f2421" font-size="12" font-weight="700">外苑銀杏・原宿</text>
        <text y="50" text-anchor="middle" fill="#6b746d" font-size="9.5">09:30 銀杏・表參道</text>
      </g>
      <!-- STOP 03: Shinjuku One-Stop Shopping -->
      <g transform="translate(186, 114)">
        <circle r="15" fill="#ffffff" stroke="#c8624a" stroke-width="3.5"/>
        <text y="4.5" text-anchor="middle" fill="#c8624a" font-size="12" font-weight="700">03</text>
        <rect x="-94" y="-60" width="188" height="40" rx="10" fill="rgba(255,255,255,0.95)" stroke="#c8624a" stroke-width="1.2"/>
        <text y="-43" text-anchor="middle" fill="#1f2421" font-size="12" font-weight="700">新宿一站式（南口→東口）</text>
        <text y="-28" text-anchor="middle" fill="#6b746d" font-size="9.5">藍瓶・mont-bell・Tabio・Alpen</text>
      </g>
      <!-- STOP 04: Shibuya Blue Cave -->
      <g transform="translate(212, 256)">
        <circle r="15" fill="#ffffff" stroke="#3f5189" stroke-width="3.5"/>
        <text y="4.5" text-anchor="middle" fill="#3f5189" font-size="12" font-weight="700">04</text>
        <rect x="-72" y="20" width="144" height="38" rx="10" fill="rgba(255,255,255,0.95)" stroke="#3f5189" stroke-width="1.2"/>
        <text y="36" text-anchor="middle" fill="#1f2421" font-size="12" font-weight="700">澀谷青之洞窟</text>
        <text y="50" text-anchor="middle" fill="#6b746d" font-size="9.5">17:00 點燈・銀座線回淺草</text>
      </g>
    `);
  }

  if (day.id === "2026-12-12") {
    return wrapJapaneseMapSvg(day.title, "DAY 04 · CENTRAL TOKYO ILLUMINATION", `
      <!-- Sumida River & Tokyo Bay -->
      <path d="M642 10 C634 86, 654 152, 628 216 C614 252, 578 300, 526 340 L750 340 L750 264 C702 266, 668 232, 670 180 C674 122, 666 64, 674 10 Z" fill="url(#jp-river)" opacity="0.8"/>
      <text x="688" y="318" text-anchor="middle" fill="#5e8792" font-size="10.5" font-weight="600" letter-spacing="4">東京灣</text>
      <ellipse cx="446" cy="96" rx="44" ry="26" fill="#e9e4c5" opacity="0.8"/>
      <!-- Daytime Route (Asakusa -> UTokyo -> Koami -> Ginza -> Marunouchi -> Roppongi) -->
      <path d="M582 78 C538 78, 502 82, 466 94" fill="none" stroke="#ffffff" stroke-width="7" stroke-linecap="round"/>
      <path d="M582 78 C538 78, 502 82, 466 94" fill="none" stroke="#3f5189" stroke-width="3" stroke-dasharray="7 6" stroke-linecap="round" marker-end="url(#jp-arrow-out)"/>
      <path d="M460 110 C492 128, 520 144, 542 162" fill="none" stroke="#ffffff" stroke-width="7" stroke-linecap="round"/>
      <path d="M460 110 C492 128, 520 144, 542 162" fill="none" stroke="#3f5189" stroke-width="3" stroke-dasharray="7 6" stroke-linecap="round" marker-end="url(#jp-arrow-out)"/>
      <path d="M550 188 C544 208, 538 222, 532 234" fill="none" stroke="#ffffff" stroke-width="7" stroke-linecap="round"/>
      <path d="M550 188 C544 208, 538 222, 532 234" fill="none" stroke="#3f5189" stroke-width="3" stroke-dasharray="7 6" stroke-linecap="round" marker-end="url(#jp-arrow-out)"/>
      <path d="M510 242 C456 226, 408 206, 368 188" fill="none" stroke="#ffffff" stroke-width="7" stroke-linecap="round"/>
      <path d="M510 242 C456 226, 408 206, 368 188" fill="none" stroke="#3f5189" stroke-width="3" stroke-dasharray="7 6" stroke-linecap="round" marker-end="url(#jp-arrow-out)"/>
      <path d="M332 190 C282 212, 240 232, 206 248" fill="none" stroke="#ffffff" stroke-width="7" stroke-linecap="round"/>
      <path d="M332 190 C282 212, 240 232, 206 248" fill="none" stroke="#3f5189" stroke-width="3" stroke-dasharray="7 6" stroke-linecap="round" marker-end="url(#jp-arrow-out)"/>
      <!-- Return to Asakusa (Coral Solid) -->
      <path d="M204 236 C318 142, 464 102, 578 86" fill="none" stroke="#ffffff" stroke-width="7" stroke-linecap="round"/>
      <path d="M204 236 C318 142, 464 102, 578 86" fill="none" stroke="#c8624a" stroke-width="2.8" stroke-linecap="round" marker-end="url(#jp-arrow-back)"/>
      <!-- Asakusa Home Pin -->
      <g transform="translate(596, 80)">
        <circle r="10" fill="#3c6e59"/>
        <text x="16" y="4" fill="#3c6e59" font-size="11" font-weight="700">淺草 OMO3</text>
      </g>
      <!-- STOP 01: UTokyo Hongo -->
      <g transform="translate(446, 98)">
        <circle r="15" fill="#ffffff" stroke="#b08135" stroke-width="3.5"/>
        <text y="4.5" text-anchor="middle" fill="#b08135" font-size="12" font-weight="700">01</text>
        <rect x="-70" y="-56" width="140" height="36" rx="10" fill="rgba(255,255,255,0.95)" stroke="#b08135" stroke-width="1.2"/>
        <text y="-40" text-anchor="middle" fill="#1f2421" font-size="12" font-weight="700">東大本鄉銀杏</text>
        <text y="-26" text-anchor="middle" fill="#6b746d" font-size="9.5">07:30 晨間散步</text>
      </g>
      <!-- STOP 02: Koami Shrine -->
      <g transform="translate(556, 174)">
        <circle r="15" fill="#ffffff" stroke="#3c6e59" stroke-width="3.5"/>
        <text y="4.5" text-anchor="middle" fill="#3c6e59" font-size="12" font-weight="700">02</text>
        <rect x="20" y="-18" width="124" height="36" rx="10" fill="rgba(255,255,255,0.95)" stroke="#3c6e59" stroke-width="1.2"/>
        <text x="82" y="-2" text-anchor="middle" fill="#1f2421" font-size="12" font-weight="700">小網神社</text>
        <text x="82" y="12" text-anchor="middle" fill="#6b746d" font-size="9.5">09:00 人形町參拜</text>
      </g>
      <!-- STOP 03: Ginza -->
      <g transform="translate(528, 250)">
        <circle r="15" fill="#ffffff" stroke="#c8624a" stroke-width="3.5"/>
        <text y="4.5" text-anchor="middle" fill="#c8624a" font-size="12" font-weight="700">03</text>
        <rect x="-70" y="20" width="140" height="40" rx="10" fill="rgba(255,255,255,0.95)" stroke="#c8624a" stroke-width="1.2"/>
        <text y="37" text-anchor="middle" fill="#1f2421" font-size="12" font-weight="700">銀座（Polène）</text>
        <text y="52" text-anchor="middle" fill="#6b746d" font-size="9.5">GINZA SIX・銀座三越</text>
      </g>
      <!-- STOP 04: Marunouchi & Tokyo Station -->
      <g transform="translate(350, 182)">
        <circle r="15" fill="#ffffff" stroke="#417b98" stroke-width="3.5"/>
        <text y="4.5" text-anchor="middle" fill="#417b98" font-size="12" font-weight="700">04</text>
        <rect x="-72" y="20" width="144" height="40" rx="10" fill="rgba(255,255,255,0.95)" stroke="#417b98" stroke-width="1.2"/>
        <text y="37" text-anchor="middle" fill="#1f2421" font-size="12" font-weight="700">丸之內・東京車站</text>
        <text y="52" text-anchor="middle" fill="#6b746d" font-size="9.5">16:00 燈飾・一番街伴手禮</text>
      </g>
      <!-- STOP 05: Roppongi Hills -->
      <g transform="translate(188, 256)">
        <g transform="translate(-14, -52)">
          <path d="M14 2 L19 36 L9 36 Z" fill="#c8624a"/>
          <rect x="10" y="16" width="8" height="3" fill="#ffffff"/>
          <rect x="9" y="26" width="10" height="3" fill="#ffffff"/>
        </g>
        <circle r="15" fill="#ffffff" stroke="#3f5189" stroke-width="3.5"/>
        <text y="4.5" text-anchor="middle" fill="#3f5189" font-size="12" font-weight="700">05</text>
        <rect x="-72" y="20" width="144" height="40" rx="10" fill="rgba(255,255,255,0.95)" stroke="#3f5189" stroke-width="1.2"/>
        <text y="37" text-anchor="middle" fill="#1f2421" font-size="12" font-weight="700">六本木櫸坂點燈</text>
        <text y="52" text-anchor="middle" fill="#6b746d" font-size="9.5">18:30 燈海・日比谷轉銀座線</text>
      </g>
    `);
  }

  return wrapJapaneseMapSvg(day.title, "DAY 05 · ASAKUSA TO NARITA", `
    <!-- Tokyo Bay & Sumida River -->
    <path d="M298 340 C340 282, 438 258, 558 286 C642 306, 706 318, 750 310 L750 340 Z" fill="url(#jp-river)" opacity="0.78"/>
    <path d="M276 10 C268 92, 294 156, 272 224 C260 264, 266 304, 254 340 L282 340 C294 300, 290 262, 302 222 C322 152, 298 92, 306 10 Z" fill="url(#jp-river)" opacity="0.82"/>
    <text x="290" y="72" fill="#5e8792" font-size="10" font-weight="600" letter-spacing="2" writing-mode="tb">隅田川</text>
    <text x="530" y="324" text-anchor="middle" fill="#5e8792" font-size="10.5" font-weight="600" letter-spacing="4">東京灣</text>
    <ellipse cx="195" cy="186" rx="76" ry="52" fill="#dfe9dc" opacity="0.75"/>
    <ellipse cx="628" cy="166" rx="54" ry="34" fill="#e5ebdf" opacity="0.75"/>
    <!-- Morning Nakamise Walk -->
    <path d="M214 196 C192 214, 174 220, 152 212" fill="none" stroke="#ffffff" stroke-width="7" stroke-linecap="round"/>
    <path d="M214 196 C192 214, 174 220, 152 212" fill="none" stroke="#3f5189" stroke-width="3" stroke-dasharray="6 5" stroke-linecap="round" marker-end="url(#jp-arrow-out)"/>
    <!-- Access Express: Asakusa -> NRT T2 -->
    <path d="M250 174 C386 122, 504 120, 608 164" fill="none" stroke="#ffffff" stroke-width="8" stroke-linecap="round"/>
    <path d="M250 174 C386 122, 504 120, 608 164" fill="none" stroke="#c8624a" stroke-width="3.2" stroke-linecap="round" marker-end="url(#jp-arrow-back)"/>
    <!-- Duration Pill -->
    <rect x="346" y="102" width="178" height="24" rx="12" fill="#fdf0eb" stroke="#c8624a" stroke-width="1"/>
    <text x="435" y="118" text-anchor="middle" fill="#a34d38" font-size="10.5" font-weight="700">10:00 Access 特快・約 60 分</text>
    <!-- STOP 01: OMO3 Asakusa -->
    <g transform="translate(232, 182)">
      <g transform="translate(-22, -52)">
        <path d="M2 18 L22 8 L42 18 Z" fill="#3c6e59"/>
        <rect x="6" y="18" width="32" height="4" fill="#c8624a"/>
        <rect x="10" y="22" width="4" height="14" fill="#c8624a"/>
        <rect x="30" y="22" width="4" height="14" fill="#c8624a"/>
        <ellipse cx="22" cy="27" rx="5" ry="6" fill="#d85b43"/>
      </g>
      <circle r="15" fill="#ffffff" stroke="#3c6e59" stroke-width="3.5"/>
      <text y="4.5" text-anchor="middle" fill="#3c6e59" font-size="12" font-weight="700">01</text>
      <rect x="-66" y="-92" width="132" height="38" rx="10" fill="rgba(255,255,255,0.95)" stroke="#3c6e59" stroke-width="1.2"/>
      <text y="-76" text-anchor="middle" fill="#1f2421" font-size="12.5" font-weight="700">星野 OMO3 淺草</text>
      <text y="-61" text-anchor="middle" fill="#6b746d" font-size="10">09:00 早餐・09:45 退房</text>
    </g>
    <!-- STOP 02: Nakamise -->
    <g transform="translate(132, 206)">
      <circle r="15" fill="#ffffff" stroke="#c8624a" stroke-width="3.5"/>
      <text y="4.5" text-anchor="middle" fill="#c8624a" font-size="12" font-weight="700">02</text>
      <rect x="-68" y="24" width="136" height="40" rx="10" fill="rgba(255,255,255,0.95)" stroke="#c8624a" stroke-width="1.2"/>
      <text y="41" text-anchor="middle" fill="#1f2421" font-size="12" font-weight="700">仲見世通最後採買</text>
      <text y="56" text-anchor="middle" fill="#6b746d" font-size="10">09:30–09:45 步行 1 分</text>
    </g>
    <!-- STOP 03: Narita Airport T2 -->
    <g transform="translate(626, 166)">
      <g transform="translate(-16, -48)">
        <path d="M4 22 L18 18 L24 6 L28 7 L25 18 L36 22 L35 25 L22 23 L16 30 L13 29 L16 22 L4 24 Z" fill="#3f5189"/>
      </g>
      <circle r="15" fill="#ffffff" stroke="#3f5189" stroke-width="3.5"/>
      <text y="4.5" text-anchor="middle" fill="#3f5189" font-size="12" font-weight="700">03</text>
      <rect x="-68" y="22" width="136" height="40" rx="10" fill="rgba(255,255,255,0.95)" stroke="#3f5189" stroke-width="1.2"/>
      <text y="39" text-anchor="middle" fill="#1f2421" font-size="12.5" font-weight="700">成田機場 T2</text>
      <text y="54" text-anchor="middle" fill="#6b746d" font-size="10">12:00 前抵達・14:35 起飛</text>
    </g>
  `);
}

function renderItinerary() {
  const day = tripDays.find((item) => item.id === state.selectedDay) || tripDays[0];
  state.selectedDay = day.id;
  const dayNumber = String(tripDays.indexOf(day) + 1).padStart(2, "0");
  $("#selected-day-label").textContent = `DAY ${dayNumber} · ${day.english}`;
  $("#selected-day-title").textContent = day.title;
  $("#day-note-title").textContent = day.noteTitle;
  $("#day-note-copy").textContent = day.note;
  const rainPlan = $("#rain-plan");
  rainPlan.hidden = !day.rainPlan;
  rainPlan.innerHTML = day.rainPlan ? `
    <summary><span>☂ 雨天版行程</span><small>展開備案・不取代原行程</small></summary>
    <p class="rain-plan-note">${escapeHTML(day.rainPlan.note)}</p>
    <div class="rain-plan-list">${day.rainPlan.activities.map((activity) => `
      <article class="rain-plan-item">
        <time>${escapeHTML(activity.time)}</time>
        <div><h3>${escapeHTML(activity.title)}</h3><p>${escapeHTML(activity.place)}</p>
          ${activity.note ? `<p class="rain-plan-item-note">${escapeHTML(activity.note)}</p>` : ""}
        </div>
      </article>`).join("")}</div>` : "";
  const dayMapWrap = $("#day-map-wrap");
  if (dayMapWrap) {
    if (Array.isArray(day.mapStops) && day.mapStops.length) {
      dayMapWrap.hidden = false;
      dayMapWrap.innerHTML = `
        <div class="day-map-header">
          <div><span class="eyebrow">ROUTE MAP</span><strong>今日地理位置與動線</strong></div>
          <span class="day-map-legend"><i class="legend-out"></i>${escapeHTML((day.mapLegend && day.mapLegend[0]) || "去程")}<i class="legend-back"></i>${escapeHTML((day.mapLegend && day.mapLegend[1]) || "回程")}</span>
        </div>
        <div class="day-map-frame">${createDayRouteMapSvg(day)}</div>
        <div class="day-map-stops">${day.mapStops.map((stop, index) => `
          <div class="day-map-stop"><span class="stop-badge" style="background:${stop.color}">0${index + 1}</span><div><strong>${escapeHTML(stop.label)}</strong><small>${escapeHTML(stop.sub)}</small></div></div>`).join("")}
        </div>
        <p class="gpx-map-caption"><span>${escapeHTML(day.mapCaption || "日式手繪動線示意圖")}</span><span>離線亦可瀏覽</span></p>`;
    } else {
      dayMapWrap.hidden = true;
      dayMapWrap.innerHTML = "";
    }
  }
  $("#timeline").innerHTML = state.activities
    .filter((activity) => activity.day === day.id)
    .sort(compareActivities)
    .map((activity) => `
      <article class="timeline-item">
        <time>${escapeHTML(activity.time)}</time><div class="timeline-marker"><i></i></div>
        <div class="timeline-content"><span class="activity-kind">${escapeHTML(activity.kind)}</span>
          <div class="timeline-title-row"><h3>${escapeHTML(activity.title)}</h3>${activity.illustration ? `<span class="spot-illustration">${renderSpotIllustration(activity.illustration)}</span>` : ""}</div>
          <p>${escapeHTML(activity.place || "地點待補")}</p>
          ${activity.note ? `<p class="activity-note">${escapeHTML(activity.note)}</p>` : ""}</div>
        ${activity.id.startsWith("custom-") ? `<button class="delete-button" data-delete-activity="${escapeHTML(activity.id)}" aria-label="刪除${escapeHTML(activity.title)}">×</button>` : ""}
      </article>`).join("") || '<div class="empty-state"><span>✳</span><h3>這天還沒有安排</h3><p>留一點空白，或新增一個想去的地方。</p><button class="button button-dark" data-open-dialog="activity-dialog">＋ 新增行程</button></div>';
  renderDayTabs();
  renderWeather();
  renderDailyTransport(day.id);
  renderShoppingList(day.id);
}

function renderExpenses() {
  const spent = state.expenses.reduce((total, expense) => total + Number(expense.amount), 0);
  const percent = Math.min(100, Math.round(spent / tripBudget * 100));
  const currency = $("#currency-select").value;
  $("#expense-total").textContent = currency === "TWD"
    ? `NT$${new Intl.NumberFormat("zh-TW").format(Math.round(spent * 0.22))}`
    : formatYen(spent);
  $("#expense-progress").style.width = `${percent}%`;
  $("#expense-progress").classList.toggle("over-budget", spent > tripBudget);
  $("#expense-hint-copy").textContent = spent > tripBudget
    ? "已超過 ¥80,000 旅費預算，可調整分類或行程安排。"
    : spent ? `已使用預算 ${percent}%，還有 ${formatYen(Math.max(0, tripBudget - spent))}。`
      : "開始記帳後，就能看到你的預算使用狀況。";
  const sorted = [...state.expenses].sort((a, b) => b.createdAt - a.createdAt);
  $("#expense-list").innerHTML = sorted.length ? sorted.map((expense) => `
    <article class="expense-item"><span class="expense-category-icon">${categoryIcon(expense.category)}</span>
      <div class="expense-name"><strong>${escapeHTML(expense.title)}</strong><small>${escapeHTML(expense.category)}・${escapeHTML(expense.date)}</small></div>
      <strong class="expense-amount">${formatYen(Number(expense.amount))}</strong>
      <button class="delete-button" data-delete-expense="${escapeHTML(expense.id)}" aria-label="刪除${escapeHTML(expense.title)}">×</button>
    </article>`).join("") : '<div class="empty-state expense-empty"><span>￥</span><h3>還沒有消費紀錄</h3><p>記下第一筆花費，旅費狀況一目了然。</p><button class="button button-dark" data-open-dialog="expense-dialog">＋ 記一筆</button></div>';
}

function categoryIcon(category) {
  return ({ 餐飲: "☕", 交通: "↗", 購物: "◇", 門票: "▣", 住宿: "⌂", 其他: "✳" })[category] || "✳";
}

function renderChecklist() {
  const checked = state.packing.filter((item) => item.checked).length;
  const percent = state.packing.length ? Math.round(checked / state.packing.length * 100) : 0;
  $("#checklist-count").textContent = `${checked} / ${state.packing.length}`;
  $("#checklist-percent").textContent = `${percent}%`;
  $("#checklist-progress-bar").style.width = `${percent}%`;
  $("#packing-columns").innerHTML = categories.map((category) => {
    const items = state.packing.filter((item) => item.category === category);
    if (!items.length) return "";
    return `<section class="packing-group"><h2>${escapeHTML(category)}<span>${items.filter((item) => item.checked).length}/${items.length}</span></h2>
      ${items.map((item) => `<label class="packing-item ${item.checked ? "checked" : ""}">
        <input type="checkbox" data-packing-id="${escapeHTML(item.id)}" ${item.checked ? "checked" : ""}>
        <span class="custom-checkbox" aria-hidden="true">✓</span><span class="packing-title">${escapeHTML(item.title)}</span>
        ${item.id.startsWith("custom-") ? `<button type="button" class="packing-delete" data-delete-packing="${escapeHTML(item.id)}" aria-label="刪除${escapeHTML(item.title)}">×</button>` : ""}
      </label>`).join("")}</section>`;
  }).join("") || '<p class="empty-note">清單是空的，新增要帶的物品吧。</p>';
}

function createGpxRouteSvg(points, routeName) {
  const width = 720;
  const height = 440;
  const padding = 48;
  const zoom = 13;
  const tileSize = 256;
  const worldSize = tileSize * 2 ** zoom;
  const projected = points.map((point) => {
    const latitude = Math.max(-85.05112878, Math.min(85.05112878, point.lat)) * Math.PI / 180;
    return {
      x: (point.lon + 180) / 360 * worldSize,
      y: (1 - Math.asinh(Math.tan(latitude)) / Math.PI) / 2 * worldSize
    };
  });
  const minX = Math.min(...projected.map((point) => point.x));
  const maxX = Math.max(...projected.map((point) => point.x));
  const minY = Math.min(...projected.map((point) => point.y));
  const maxY = Math.max(...projected.map((point) => point.y));
  const spanX = maxX - minX;
  const spanY = maxY - minY;
  if (spanX === 0 || spanY === 0) throw new Error("GPX track has no usable geographic span.");

  const scale = Math.min((width - padding * 2) / spanX, (height - padding * 2) / spanY);
  const offsetX = (width - spanX * scale) / 2;
  const offsetY = (height - spanY * scale) / 2;
  const plotted = projected.map((point) => ({
    x: offsetX + (point.x - minX) * scale,
    y: offsetY + (point.y - minY) * scale
  }));
  const formatPoint = (point) => `${point.x.toFixed(2)},${point.y.toFixed(2)}`;
  const path = plotted.map((point, index) => `${index === 0 ? "M" : "L"}${formatPoint(point)}`).join(" ");
  const start = plotted[0];
  const directionStart = plotted[Math.floor(plotted.length / 2) - 1];
  const directionEnd = plotted[Math.floor(plotted.length / 2)];
  const labelOnLeft = start.x > width * 0.62;
  const labelX = start.x + (labelOnLeft ? -14 : 14);
  const labelY = start.y < height * 0.25 ? start.y + 24 : start.y - 14;
  const labelAnchor = labelOnLeft ? "end" : "start";
  const tileMinX = Math.floor((minX - offsetX / scale) / tileSize);
  const tileMaxX = Math.floor((minX + (width - offsetX) / scale) / tileSize);
  const tileMinY = Math.max(0, Math.floor((minY - offsetY / scale) / tileSize));
  const tileMaxY = Math.min(2 ** zoom - 1, Math.floor((minY + (height - offsetY) / scale) / tileSize));
  const tiles = [];
  for (let tileX = tileMinX; tileX <= tileMaxX; tileX += 1) {
    for (let tileY = tileMinY; tileY <= tileMaxY; tileY += 1) {
      tiles.push(`<image href="https://tile.openstreetmap.org/${zoom}/${tileX}/${tileY}.png" x="${(offsetX + (tileX * tileSize - minX) * scale).toFixed(2)}" y="${(offsetY + (tileY * tileSize - minY) * scale).toFixed(2)}" width="${(tileSize * scale).toFixed(2)}" height="${(tileSize * scale).toFixed(2)}" preserveAspectRatio="none"/>`);
    }
  }

  return `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="${escapeHTML(routeName)} GPX 路線全覽">
    <title>${escapeHTML(routeName)}完整 GPS 線跡</title>
    <defs>
      <marker id="route-direction" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
        <path d="M 0 0 L 10 5 L 0 10 z" fill="#c96f59"/>
      </marker>
    </defs>
    <rect width="${width}" height="${height}" fill="#edf2e8"/>
    ${tiles.join("")}
    <path d="${path}" fill="none" stroke="#ffffff" stroke-width="14" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="${path}" fill="none" stroke="#5865a6" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M ${formatPoint(directionStart)} L ${formatPoint(directionEnd)}" fill="none" stroke="#c96f59" stroke-width="3" marker-end="url(#route-direction)"/>
    <circle cx="${start.x.toFixed(2)}" cy="${start.y.toFixed(2)}" r="10" fill="#fff" stroke="#477a64" stroke-width="4"/>
    <circle cx="${start.x.toFixed(2)}" cy="${start.y.toFixed(2)}" r="4" fill="#c96f59"/>
    <text x="${labelX.toFixed(2)}" y="${labelY.toFixed(2)}" text-anchor="${labelAnchor}" fill="#46524a" font-size="14" font-weight="700">起點／終點</text>
  </svg>`;
}

async function loadGpxRouteMap(route, container) {
  try {
    const response = await fetch(route.gpxFile);
    if (!response.ok) throw new Error(`GPX request failed with status ${response.status}.`);
    const xml = new DOMParser().parseFromString(await response.text(), "application/xml");
    if (xml.querySelector("parsererror")) throw new Error("GPX file is not valid XML.");
    const points = [...xml.getElementsByTagNameNS("*", "trkpt")].map((point) => ({
      lat: Number(point.getAttribute("lat")),
      lon: Number(point.getAttribute("lon"))
    }));
    if (points.length < 2 || points.some((point) =>
      !Number.isFinite(point.lat) || !Number.isFinite(point.lon) ||
      Math.abs(point.lat) > 90 || Math.abs(point.lon) > 180
    )) {
      throw new Error("GPX file does not contain a valid track.");
    }

    container.innerHTML = `${createGpxRouteSvg(points, route.name)}
      <p class="gpx-map-caption"><span>完整 GPS 線跡・${points.length} 個定位點</span><a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">© OpenStreetMap</a></p>`;
    container.classList.remove("gpx-route-loading");
  } catch (error) {
    console.error("Could not display GPX route:", error);
    container.textContent = "GPX 路線載入失敗，請下載路線檔查看。";
    container.classList.add("gpx-route-error");
  }
}

function renderRunningRoutes() {
  $("#running-route-list").innerHTML = runningRoutes.map((route) => `
    <article class="running-route-card">
      <div class="route-card-top"><span class="day-tag">${escapeHTML(route.accessLabel)}</span><span class="route-distance">${escapeHTML(route.distance)}</span></div>
      <h2>${escapeHTML(route.name)}</h2>
      <p class="route-area">${escapeHTML(route.area)}</p>
      ${route.gpxFile ? `<div class="gpx-route-map gpx-route-loading" id="gpx-map-${escapeHTML(route.id)}" role="status" aria-live="polite">正在載入完整 GPX 路線…</div>` : ""}
      <ol>${route.steps.map((step) => `<li>${escapeHTML(step)}</li>`).join("")}</ol>
      <p class="route-note">${escapeHTML(route.note)}</p>
      <div class="route-action-row">
        <a class="text-button" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(route.mapQuery)}" target="_blank" rel="noopener noreferrer">在地圖上查看 <span>↗</span></a>
        ${route.gpxFile ? `<a class="text-button" href="${escapeHTML(route.gpxFile)}" download>下載完整 GPX <span>↓</span></a>` : ""}
      </div>
    </article>`).join("");
  runningRoutes.filter((route) => route.gpxFile).forEach((route) => {
    const container = document.getElementById(`gpx-map-${route.id}`);
    if (container) void loadGpxRouteMap(route, container);
  });
}

function renderAll() {
  renderOverview();
  renderItinerary();
  renderBackupPlaces();
  renderRunningRoutes();
  renderExpenses();
  renderChecklist();
}

function switchView(view) {
  activeView = view;
  $$(".view").forEach((section) => section.classList.toggle("active", section.id === `view-${view}`));
  $$(".nav-link").forEach((button) => button.classList.toggle("active", button.dataset.view === view));
  $("#page-title").textContent = ({ overview: "旅程總覽", itinerary: "每日行程", backup: "備選地點", running: "跑步路線", expenses: "旅費記帳", checklist: "行李清單" })[view];
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function openDialog(id) {
  const dialog = $(`#${id}`);
  if (id === "activity-dialog") {
    $("#activity-day").innerHTML = tripDays.map((day, index) =>
      `<option value="${day.id}" ${day.id === state.selectedDay ? "selected" : ""}>Day 0${index + 1}・12月${day.short}（${day.weekday}）</option>`).join("");
  }
  dialog.showModal();
}

function updateConnection() {
  const online = navigator.onLine;
  $("#connection-label").textContent = online ? "已連線" : "離線模式";
  $("#connection-dot").classList.toggle("offline", !online);
}

document.addEventListener("click", (event) => {
  const viewButton = event.target.closest("[data-view], [data-view-link]");
  if (viewButton) {
    switchView(viewButton.dataset.view || viewButton.dataset.viewLink);
    return;
  }
  const openButton = event.target.closest("[data-open-dialog]");
  if (openButton) {
    openDialog(openButton.dataset.openDialog);
    return;
  }
  const dayTab = event.target.closest("[data-day]");
  if (dayTab) {
    state.selectedDay = dayTab.dataset.day;
    persist();
    renderItinerary();
    return;
  }
  const deleteActivity = event.target.closest("[data-delete-activity]");
  if (deleteActivity) {
    state.activities = state.activities.filter((item) => item.id !== deleteActivity.dataset.deleteActivity);
    persist();
    renderAll();
    showToast("已刪除行程。");
    return;
  }
  const deleteExpense = event.target.closest("[data-delete-expense]");
  if (deleteExpense) {
    state.expenses = state.expenses.filter((item) => item.id !== deleteExpense.dataset.deleteExpense);
    persist();
    renderAll();
    showToast("已刪除消費紀錄。");
    return;
  }
  const deletePacking = event.target.closest("[data-delete-packing]");
  if (deletePacking) {
    state.packing = state.packing.filter((item) => item.id !== deletePacking.dataset.deletePacking);
    persist();
    renderAll();
    showToast("已從清單移除。");
  }
  const closeButton = event.target.closest(".close-dialog");
  if (closeButton) closeButton.closest("dialog").close();
});

document.addEventListener("change", (event) => {
  if (event.target.matches("[data-shopping-id]")) {
    const item = state.shopping.find((shoppingItem) => shoppingItem.id === event.target.dataset.shoppingId);
    if (item) {
      item.checked = event.target.checked;
      persist();
      renderShoppingList(state.selectedDay);
      renderOverview();
    }
    return;
  }
  if (event.target.matches("[data-packing-id]")) {
    const item = state.packing.find((packing) => packing.id === event.target.dataset.packingId);
    if (item) item.checked = event.target.checked;
    persist();
    renderAll();
  }
  if (event.target.matches("#currency-select")) renderExpenses();
});

$("#activity-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const form = new FormData(event.currentTarget);
  const title = String(form.get("title")).trim();
  if (!title) return;
  state.activities.push({
    id: `custom-${crypto.randomUUID()}`, day: String(form.get("day")), time: String(form.get("time")),
    title, place: String(form.get("place")).trim(), kind: "自訂"
  });
  state.selectedDay = String(form.get("day"));
  persist();
  event.currentTarget.reset();
  $("#activity-dialog").close();
  renderAll();
  switchView("itinerary");
  showToast("行程已加入。");
});

$("#expense-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const form = new FormData(event.currentTarget);
  const amount = Number(form.get("amount"));
  if (!Number.isFinite(amount) || amount <= 0) {
    showToast("請輸入大於 0 的金額。");
    return;
  }
  state.expenses.push({
    id: `custom-${crypto.randomUUID()}`, title: String(form.get("title")).trim(),
    amount, category: String(form.get("category")),
    date: new Intl.DateTimeFormat("zh-TW", { month: "2-digit", day: "2-digit" }).format(new Date()),
    createdAt: Date.now()
  });
  persist();
  event.currentTarget.reset();
  $("#expense-dialog").close();
  renderAll();
  showToast("消費紀錄已儲存。");
});

$("#packing-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const input = $("#packing-input");
  const title = input.value.trim();
  if (!title) return;
  state.packing.push({ id: `custom-${crypto.randomUUID()}`, category: "其他", title, checked: false });
  persist();
  input.value = "";
  renderAll();
  showToast("物品已加入清單。");
});

$("#currency-select").addEventListener("change", renderExpenses);
const jpyInput = $("#jpy-input");
if (jpyInput) {
  jpyInput.addEventListener("input", updateCurrencyConverter);
  updateCurrencyConverter();
}
window.addEventListener("online", updateConnection);
window.addEventListener("offline", updateConnection);

let installPrompt;
window.addEventListener("beforeinstallprompt", (event) => {
  event.preventDefault();
  installPrompt = event;
  $("#install-button").hidden = false;
});
$("#install-button").addEventListener("click", async () => {
  if (!installPrompt) return;
  installPrompt.prompt();
  await installPrompt.userChoice;
  installPrompt = null;
  $("#install-button").hidden = true;
});

renderAll();
updateConnection();
loadCachedWeather();
renderWeather();
updateWeatherForecast();
if ("serviceWorker" in navigator && location.protocol !== "file:") {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js").catch((error) => {
      console.error("Service worker registration failed:", error);
      showToast("離線快取啟用失敗，請確認使用 localhost 或 HTTPS。");
    });
  });
}
