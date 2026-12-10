/* ============================================================
   독자 한마디 — realslowpencil.com 댓글창
   백엔드: Cloudflare Worker + KV (https://comments.realslowpencil.com)
   - 닉네임만으로 등록 (로그인 없음)
   - 느린연필 공식 답글 배지 표시
   ============================================================ */

(function () {
  const API = "https://comments.realslowpencil.com";
  const NICK_KEY = "rsp_comment_nick";
  const MAX_BODY = 800;

  const STR = {
    ko: {
      anon: "익명 독자",
      empty: "아직 남긴 한마디가 없습니다. 첫 번째로 남겨 보세요.",
      loading: "불러오는 중…",
      loadError: "댓글을 불러오지 못했습니다. 잠시 뒤 다시 열어 주세요.",
      more: "이전 한마디 더 보기",
      sending: "남기는 중…",
      thanks: "한마디 남겼습니다. 고맙습니다!",
      rate: "너무 빨리 남기셨습니다. 잠시 뒤 다시 시도해 주세요.",
      tooShort: "두 글자 이상 적어 주세요.",
      tooLong: "800자까지 남길 수 있습니다.",
      fail: "등록하지 못했습니다. 잠시 뒤 다시 시도해 주세요.",
      badge: "공식 답글",
      total: (n) => "한마디 " + n + "개",
      justNow: "방금",
      minutes: (n) => n + "분 전",
      hours: (n) => n + "시간 전",
      days: (n) => n + "일 전",
      adminReply: "느린연필 답글",
    },
    en: {
      anon: "Anonymous reader",
      empty: "No notes yet. Be the first to leave one.",
      loading: "Loading…",
      loadError: "Could not load comments. Please try again in a moment.",
      more: "Show earlier notes",
      sending: "Posting…",
      thanks: "Your note is up. Thank you!",
      rate: "You posted too quickly. Please try again shortly.",
      tooShort: "Please write at least two characters.",
      tooLong: "A note can be up to 800 characters.",
      fail: "Could not post your note. Please try again in a moment.",
      badge: "Official reply",
      total: (n) => n + (n === 1 ? " note" : " notes"),
      justNow: "just now",
      minutes: (n) => n + " min ago",
      hours: (n) => n + " hr ago",
      days: (n) => n + " d ago",
      adminReply: "Reply from SlowPencil",
    },
  };

  const t = (key, arg) => {
    const lang = document.documentElement.dataset.lang === "en" ? "en" : "ko";
    const value = STR[lang][key];
    return typeof value === "function" ? value(arg) : value;
  };

  const root = document.getElementById("comments");
  if (!root) return;

  const listEl = document.getElementById("commentItems");
  const stateEl = document.getElementById("commentState");
  const totalEl = document.getElementById("commentTotal");
  const moreEl = document.getElementById("commentMore");
  const form = document.getElementById("commentForm");
  const nickInput = document.getElementById("cmNick");
  const bodyInput = document.getElementById("cmBody");
  const honeypot = document.getElementById("cmWebsite");
  const submitBtn = document.getElementById("cmSubmit");
  const statusEl = document.getElementById("cmStatus");
  const countEl = document.getElementById("cmCount");

  let items = [];
  let hasMore = false;
  let nextBefore = null;
  let busy = false;

  /* ---------- 시간 표기 ---------- */

  function timeLabel(iso) {
    const d = new Date(iso);
    if (isNaN(d.getTime())) return "";
    const diff = Date.now() - d.getTime();
    const min = Math.floor(diff / 60000);
    if (min < 1) return t("justNow");
    if (min < 60) return t("minutes", min);
    const hour = Math.floor(min / 60);
    if (hour < 24) return t("hours", hour);
    const day = Math.floor(hour / 24);
    if (day < 7) return t("days", day);
    const lang = document.documentElement.dataset.lang === "en" ? "en-US" : "ko-KR";
    return new Intl.DateTimeFormat(lang, { year: "numeric", month: "short", day: "numeric" }).format(d);
  }

  /* ---------- 그리기 ---------- */

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text != null) node.textContent = text;
    return node;
  }

  function renderReply(reply) {
    const wrap = el("div", "comment-reply");
    const meta = el("div", "comment-meta");
    meta.appendChild(el("span", "comment-nick", reply.nickname || t("badge")));
    if (reply.isAdmin) {
      const badge = el("span", "comment-badge", t("badge"));
      meta.appendChild(badge);
    }
    meta.appendChild(el("time", "comment-time", timeLabel(reply.createdAt)));
    wrap.appendChild(meta);
    wrap.appendChild(el("p", "comment-body", reply.body));
    return wrap;
  }

  function renderItem(comment) {
    const article = el("article", "comment-item");
    article.dataset.id = comment.id;

    const meta = el("div", "comment-meta");
    meta.appendChild(el("span", "comment-nick", comment.nickname || t("anon")));
    const time = el("time", "comment-time", timeLabel(comment.createdAt));
    time.setAttribute("datetime", comment.createdAt || "");
    meta.appendChild(time);
    article.appendChild(meta);
    article.appendChild(el("p", "comment-body", comment.body));

    if (Array.isArray(comment.replies) && comment.replies.length) {
      const replies = el("div", "comment-replies");
      comment.replies.forEach((reply) => replies.appendChild(renderReply(reply)));
      article.appendChild(replies);
    }
    return article;
  }

  function render() {
    listEl.innerHTML = "";
    items.forEach((comment) => listEl.appendChild(renderItem(comment)));

    totalEl.textContent = items.length ? t("total", items.length) : "";
    moreEl.hidden = !hasMore;
    moreEl.textContent = t("more");

    if (!items.length) {
      stateEl.hidden = false;
      stateEl.classList.remove("is-error");
      stateEl.textContent = t("empty");
    } else {
      stateEl.hidden = true;
    }
  }

  /* ---------- 통신 ---------- */

  async function load(before) {
    try {
      const url = API + "/comments?limit=30" + (before ? "&before=" + encodeURIComponent(before) : "");
      const res = await fetch(url, { headers: { Accept: "application/json" } });
      if (!res.ok) throw new Error("http " + res.status);
      const data = await res.json();
      const incoming = Array.isArray(data.comments) ? data.comments : [];
      items = before ? items.concat(incoming) : incoming;
      hasMore = !!data.hasMore;
      nextBefore = data.nextBefore || null;
      render();
    } catch (err) {
      if (!items.length) {
        stateEl.hidden = false;
        stateEl.classList.add("is-error");
        stateEl.textContent = t("loadError");
      }
    }
  }

  function setStatus(message, isError) {
    statusEl.textContent = message || "";
    statusEl.classList.toggle("is-error", !!isError);
  }

  async function submit(event) {
    event.preventDefault();
    if (busy) return;

    const body = bodyInput.value.trim();
    const nickname = nickInput.value.trim();

    if (body.length < 2) {
      setStatus(t("tooShort"), true);
      bodyInput.focus();
      return;
    }
    if (body.length > MAX_BODY) {
      setStatus(t("tooLong"), true);
      return;
    }

    busy = true;
    submitBtn.disabled = true;
    setStatus(t("sending"), false);

    try {
      const res = await fetch(API + "/comments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ nickname, body, website: honeypot ? honeypot.value : "" }),
      });
      const data = await res.json().catch(() => ({}));

      if (res.status === 201 && data.comment) {
        items.unshift(data.comment);
        hasMore = false;
        render();
        bodyInput.value = "";
        updateCount();
        if (nickname) { try { localStorage.setItem(NICK_KEY, nickname); } catch (e) {} }
        setStatus(t("thanks"), false);
      } else if (res.status === 429) {
        setStatus(t("rate"), true);
      } else if (data && data.error === "body_too_short") {
        setStatus(t("tooShort"), true);
      } else if (data && data.error === "body_too_long") {
        setStatus(t("tooLong"), true);
      } else {
        setStatus(t("fail"), true);
      }
    } catch (err) {
      setStatus(t("fail"), true);
    } finally {
      busy = false;
      submitBtn.disabled = false;
    }
  }

  /* ---------- 입력 보조 ---------- */

  function updateCount() {
    if (!countEl) return;
    const len = bodyInput.value.length;
    countEl.textContent = len + " / " + MAX_BODY;
    countEl.classList.toggle("is-over", len > MAX_BODY);
  }

  if (nickInput) {
    try {
      const saved = localStorage.getItem(NICK_KEY);
      if (saved) nickInput.value = saved;
    } catch (e) {}
  }

  bodyInput.addEventListener("input", updateCount);
  form.addEventListener("submit", submit);
  moreEl.addEventListener("click", () => {
    if (hasMore && nextBefore) load(nextBefore);
  });

  updateCount();
  stateEl.hidden = false;
  stateEl.textContent = t("loading");

  /* ---------- 언어 전환 반영 ---------- */

  const observer = new MutationObserver(() => {
    setStatus("", false);
    render();
  });
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-lang"] });

  load();
})();
