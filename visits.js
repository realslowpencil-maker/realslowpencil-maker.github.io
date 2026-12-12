/* ============================================================
   방문자 카운터 — TODAY / TOTAL (싸이월드 미니홈피 감성)
   백엔드: Cloudflare Worker + Durable Object (https://comments.realslowpencil.com)
   - KST(Asia/Seoul) 날짜 기준. 날짜가 바뀌면 TODAY는 0부터.
   - 같은 사람은 서버가 IP+UA 해시로 하루 한 번만 센다.
   - 브라우저는 마지막으로 센 날짜만 localStorage에 남겨 불필요한 요청을 줄인다.
   ============================================================ */

(function () {
  var API = "https://comments.realslowpencil.com";
  var DAY_KEY = "rsp_visit_day";

  var box = document.getElementById("hitCounter");
  var todayEl = document.getElementById("hcToday");
  var totalEl = document.getElementById("hcTotal");
  if (!box || !todayEl || !totalEl) return;

  var STR = {
    ko: {
      title: "오늘 다녀간 사람 / 지금까지 다녀간 사람",
      label: "방문자 수 (한국 시간 기준)",
      error: "방문자 수를 불러오지 못했습니다.",
    },
    en: {
      title: "Visitors today / all-time",
      label: "Visitor counter (Korea Standard Time)",
      error: "Could not load the visitor count.",
    },
  };

  var lang = function () {
    return document.documentElement.dataset.lang === "en" ? "en" : "ko";
  };

  var pad = function (n, width) {
    var s = String(n);
    while (s.length < width) s = "0" + s;
    return s;
  };

  /* 한국 시간 날짜 YYYY-MM-DD */
  var kstDate = function () {
    var d = new Date(Date.now() + 9 * 3600000);
    return (
      d.getUTCFullYear() +
      "-" +
      ("0" + (d.getUTCMonth() + 1)).slice(-2) +
      "-" +
      ("0" + d.getUTCDate()).slice(-2)
    );
  };

  var applyLabels = function () {
    var s = STR[lang()];
    box.setAttribute("title", s.title);
    box.setAttribute("aria-label", s.label);
  };

  var render = function (data, previous) {
    if (!data || typeof data.today !== "number" || typeof data.total !== "number") return;
    box.dataset.state = "ready";
    var today = Math.max(0, Math.floor(data.today));
    var total = Math.max(0, Math.floor(data.total));
    todayEl.textContent = pad(today, 3);
    totalEl.textContent = pad(total, 4);
    if (previous && (previous.today !== today || previous.total !== total)) {
      [todayEl, totalEl].forEach(function (el) {
        el.classList.remove("is-bumped");
        void el.offsetWidth;
        el.classList.add("is-bumped");
      });
    }
  };

  var fail = function () {
    box.dataset.state = "error";
    if (todayEl.textContent === "---") todayEl.textContent = "???";
    if (totalEl.textContent === "----") totalEl.textContent = "????";
    box.setAttribute("title", STR[lang()].error);
  };

  var load = function () {
    var day = kstDate();
    var last = "";
    try {
      last = window.localStorage.getItem(DAY_KEY) || "";
    } catch (e) {
      last = "";
    }

    var counted = last === day;
    var url = API + (counted ? "/visits" : "/visits/hit");
    var options = counted
      ? { method: "GET", mode: "cors", cache: "no-store", credentials: "omit" }
      : {
          method: "POST",
          mode: "cors",
          cache: "no-store",
          credentials: "omit",
          headers: { "Content-Type": "application/json" },
          body: "{}",
        };

    fetch(url, options)
      .then(function (res) {
        if (!res.ok) throw new Error("http " + res.status);
        return res.json();
      })
      .then(function (data) {
        if (!data || !data.ok) throw new Error("bad payload");
        render(data, null);
        try {
          window.localStorage.setItem(DAY_KEY, data.date || day);
        } catch (e) {
          /* 저장이 막혀 있으면 다음에도 한 번 더 보낼 뿐, 서버가 중복을 막는다 */
        }
      })
      .catch(function () {
        fail();
      });
  };

  applyLabels();
  load();

  /* KO / EN 전환에 맞춰 설명 문구도 바꾼다 */
  if (window.MutationObserver) {
    new MutationObserver(applyLabels).observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-lang"],
    });
  }
})();
