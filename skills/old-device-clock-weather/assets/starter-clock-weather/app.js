(function () {
  var weatherUrl = "https://api.open-meteo.com/v1/forecast";
  var refreshMinutes = 15;
  var storageKey = "clockWeather:lastWeather";
  var defaultLocation = { latitude: 48.8566, longitude: 2.3522, label: "Position par défaut" };
  var weekdays = ["dimanche", "lundi", "mardi", "mercredi", "jeudi", "vendredi", "samedi"];
  var shortWeekdays = ["dim.", "lun.", "mar.", "mer.", "jeu.", "ven.", "sam."];
  var months = ["janvier", "février", "mars", "avril", "mai", "juin", "juillet", "août", "septembre", "octobre", "novembre", "décembre"];

  var els = {
    app: document.getElementById("app"),
    clockStage: document.getElementById("clockStage"),
    hourTensCard: document.getElementById("hourTensCard"),
    hourTens: document.getElementById("hourTens"),
    hourOnes: document.getElementById("hourOnes"),
    minuteTens: document.getElementById("minuteTens"),
    minuteOnes: document.getElementById("minuteOnes"),
    period: document.getElementById("period"),
    date: document.getElementById("date"),
    temperature: document.getElementById("temperature"),
    condition: document.getElementById("condition"),
    feelsLike: document.getElementById("feelsLike"),
    humidity: document.getElementById("humidity"),
    wind: document.getElementById("wind"),
    forecast: document.getElementById("forecast"),
    status: document.getElementById("status"),
    refreshButton: document.getElementById("refreshButton")
  };

  function pad(value) {
    return value < 10 ? "0" + value : String(value);
  }

  function formatFrenchDate(date) {
    return weekdays[date.getDay()] + " " + date.getDate() + " " + months[date.getMonth()] + " " + date.getFullYear();
  }

  function formatClockTime(date) {
    return pad(date.getHours()) + ":" + pad(date.getMinutes()) + ":" + pad(date.getSeconds());
  }

  function addClass(el, name) {
    if ((" " + el.className + " ").indexOf(" " + name + " ") === -1) {
      el.className += " " + name;
    }
  }

  function removeClass(el, name) {
    el.className = (" " + el.className + " ").replace(" " + name + " ", " ").replace(/^\s+|\s+$/g, "");
  }

  function setDigit(el, value) {
    var current = el.getAttribute("data-value");
    if (current === value) {
      return;
    }
    el.setAttribute("data-value", value);
    removeClass(el.parentNode, "is-flipping");
    el.parentNode.offsetWidth;
    el.innerHTML = value;
    addClass(el.parentNode, "is-flipping");
    window.setTimeout(function () {
      removeClass(el.parentNode, "is-flipping");
    }, 620);
  }

  function updateClock() {
    var now = new Date();
    var hours = now.getHours();
    var displayHour = hours % 12;
    var hourText;
    var minuteText;
    if (displayHour === 0) {
      displayHour = 12;
    }
    hourText = String(displayHour);
    minuteText = pad(now.getMinutes());
    if (hourText.length === 1) {
      addClass(els.hourTensCard, "is-empty");
      setDigit(els.hourTens, "");
      setDigit(els.hourOnes, hourText);
    } else {
      removeClass(els.hourTensCard, "is-empty");
      setDigit(els.hourTens, hourText.charAt(0));
      setDigit(els.hourOnes, hourText.charAt(1));
    }
    setDigit(els.minuteTens, minuteText.charAt(0));
    setDigit(els.minuteOnes, minuteText.charAt(1));
    if (hours < 6) {
      els.period.innerHTML = "NUIT";
    } else if (hours < 12) {
      els.period.innerHTML = "MATIN";
    } else if (hours < 18) {
      els.period.innerHTML = "MIDI";
    } else {
      els.period.innerHTML = "SOIR";
    }
    els.date.innerHTML = formatFrenchDate(now);
  }

  function setStatus(message) {
    els.status.innerHTML = message;
  }

  function getQueryLocation() {
    var query = window.location.search.substring(1).split("&");
    var lat = null;
    var lon = null;
    var i;
    var pair;
    for (i = 0; i < query.length; i += 1) {
      pair = query[i].split("=");
      if (pair[0] === "lat") {
        lat = parseFloat(pair[1]);
      }
      if (pair[0] === "lon") {
        lon = parseFloat(pair[1]);
      }
    }
    if (isFinite(lat) && isFinite(lon)) {
      return { latitude: lat, longitude: lon, label: "Position manuelle" };
    }
    return null;
  }

  function hasQueryFlag(name) {
    var query = window.location.search.substring(1).split("&");
    var i;
    var pair;
    for (i = 0; i < query.length; i += 1) {
      pair = query[i].split("=");
      if (pair[0] === name) {
        return true;
      }
    }
    return false;
  }

  function demoWeather() {
    return {
      current: {
        temperature_2m: 25,
        relative_humidity_2m: 58,
        apparent_temperature: 26,
        is_day: 1,
        precipitation: 0,
        weather_code: 2,
        wind_speed_10m: 12
      },
      daily: {
        time: ["2026-06-18", "2026-06-19", "2026-06-20"],
        weather_code: [2, 61, 0],
        temperature_2m_max: [28, 25, 30],
        temperature_2m_min: [19, 18, 21],
        sunrise: [],
        sunset: []
      }
    };
  }

  function weatherLabel(code) {
    var map = {
      0: ["Ciel dégagé", "Clair"],
      1: ["Plutôt dégagé", "Clair"],
      2: ["Partiellement nuageux", "Nuages"],
      3: ["Couvert", "Nuages"],
      45: ["Brouillard", "Brouillard"],
      48: ["Brouillard givrant", "Brouillard"],
      51: ["Bruine légère", "Bruine"],
      53: ["Bruine", "Bruine"],
      55: ["Forte bruine", "Bruine"],
      61: ["Pluie faible", "Pluie"],
      63: ["Pluie", "Pluie"],
      65: ["Forte pluie", "Pluie"],
      71: ["Neige faible", "Neige"],
      73: ["Neige", "Neige"],
      75: ["Forte neige", "Neige"],
      80: ["Averses", "Pluie"],
      81: ["Averses", "Pluie"],
      82: ["Fortes averses", "Pluie"],
      95: ["Orage", "Orage"],
      96: ["Orage avec grêle", "Orage"],
      99: ["Orage avec grêle", "Orage"]
    };
    return map[code] || ["Météo", "Météo"];
  }

  function iconFor(code, isDay) {
    if (code === 0 || code === 1) {
      return isDay === 0 ? "Lune" : "Soleil";
    }
    if (code === 2 || code === 3) {
      return "Nuages";
    }
    if (code === 45 || code === 48) {
      return "Brouillard";
    }
    if (code >= 71 && code <= 77) {
      return "Neige";
    }
    if (code >= 51 && code <= 82) {
      return "Pluie";
    }
    if (code >= 95) {
      return "Orage";
    }
    return "Météo";
  }

  function formatTemp(value) {
    if (typeof value !== "number") {
      return "--";
    }
    return Math.round(value) + " °C";
  }

  function renderWeather(data, stale) {
    var current = data.current || {};
    var daily = data.daily || {};
    var label = weatherLabel(current.weather_code || 0);
    var days = daily.time || [];
    var max = daily.temperature_2m_max || [];
    var min = daily.temperature_2m_min || [];
    var html = "";
    var i;
    var dayDate;

    els.temperature.innerHTML = formatTemp(current.temperature_2m);
    els.condition.innerHTML = iconFor(current.weather_code || 0, current.is_day) + " · " + label[0];
    els.feelsLike.innerHTML = "Ressenti " + formatTemp(current.apparent_temperature);
    els.humidity.innerHTML = "Humidité " + (current.relative_humidity_2m || "--") + "%";
    els.wind.innerHTML = "Vent " + Math.round(current.wind_speed_10m || 0) + " km/h";

    for (i = 0; i < days.length && i < 3; i += 1) {
      dayDate = new Date(days[i] + "T12:00:00");
      html += '<span class="forecast-day"><strong>' +
        shortWeekdays[dayDate.getDay()] +
        "</strong>" + formatTemp(min[i]) + " / " + formatTemp(max[i]) + "</span>";
    }
    els.forecast.innerHTML = html;
    setStatus(stale ? "Hors ligne : météo en cache" : "Météo actualisée à " + formatClockTime(new Date()));
  }

  function requestJson(url, onSuccess, onFailure) {
    var xhr = new XMLHttpRequest();
    xhr.open("GET", url, true);
    xhr.onreadystatechange = function () {
      if (xhr.readyState === 4) {
        if (xhr.status >= 200 && xhr.status < 300) {
          try {
            onSuccess(JSON.parse(xhr.responseText));
          } catch (error) {
            onFailure(error);
          }
        } else {
          onFailure(new Error("HTTP " + xhr.status));
        }
      }
    };
    xhr.onerror = function () {
      onFailure(new Error("Network error"));
    };
    xhr.send();
  }

  function loadCachedWeather() {
    try {
      var cached = localStorage.getItem(storageKey);
      if (cached) {
        renderWeather(JSON.parse(cached), true);
      }
    } catch (error) {
      setStatus("Météo indisponible");
    }
  }

  function fetchWeather(location) {
    if (hasQueryFlag("demo")) {
      renderWeather(demoWeather(), false);
      return;
    }

    var url = weatherUrl +
      "?latitude=" + encodeURIComponent(location.latitude) +
      "&longitude=" + encodeURIComponent(location.longitude) +
      "&current=temperature_2m,relative_humidity_2m,apparent_temperature,is_day,precipitation,weather_code,wind_speed_10m" +
      "&daily=weather_code,temperature_2m_max,temperature_2m_min,sunrise,sunset" +
      "&timezone=auto&forecast_days=3";

    setStatus("Actualisation de la météo...");
    requestJson(url, function (data) {
      try {
        localStorage.setItem(storageKey, JSON.stringify(data));
      } catch (error) {}
      renderWeather(data, false);
    }, function () {
      loadCachedWeather();
    });
  }

  function getLocation(callback) {
    var manual = getQueryLocation();
    if (manual) {
      callback(manual);
      return;
    }
    if (!navigator.geolocation) {
      callback(defaultLocation);
      return;
    }
    navigator.geolocation.getCurrentPosition(function (position) {
      callback({
        latitude: position.coords.latitude,
        longitude: position.coords.longitude,
        label: "Position de l'appareil"
      });
    }, function () {
      callback(defaultLocation);
    }, {
      enableHighAccuracy: false,
      maximumAge: 1000 * 60 * 60,
      timeout: 8000
    });
  }

  function applyBurnInShift() {
    var x = Math.round(Math.random() * 10) - 5;
    var y = Math.round(Math.random() * 10) - 5;
    els.clockStage.style.marginLeft = x + "px";
    els.clockStage.style.marginTop = y + "px";
  }

  function start() {
    updateClock();
    setInterval(updateClock, 1000);
    applyBurnInShift();
    setInterval(applyBurnInShift, 1000 * 60 * 10);
    getLocation(function (location) {
      fetchWeather(location);
      setInterval(function () {
        fetchWeather(location);
      }, 1000 * 60 * refreshMinutes);
    });
  }

  function registerServiceWorker() {
    if ("serviceWorker" in navigator) {
      navigator.serviceWorker.register("./service-worker.js").catch(function () {});
    }
  }

  els.refreshButton.onclick = function () {
    getLocation(fetchWeather);
  };

  registerServiceWorker();
  start();
}());
