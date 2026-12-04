import { discordUrl, discordLabel, removalUrl, removalLabel } from "../data/community";

const $ = <T extends HTMLElement = HTMLElement>(selector: string) =>
  document.querySelector<T>(selector)!;
const all = <T extends HTMLElement = HTMLElement>(selector: string) => [
...document.querySelectorAll<T>(selector),
];
// Storage can be unavailable in private/restricted browser contexts.
const read = (key: string) => {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
};
const write = (key: string, value: string) => {
  try {
    localStorage.setItem(key, value);
  } catch {
    /* Keep this visit functional. */
  }
};
let toastTimeout: ReturnType<typeof setTimeout>;
function toast(message: string) {
  const el = $("#toast");
  el.textContent = message;
  el.hidden = false;
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => {
    el.hidden = true;
  }, 5000);
}
let favorites: string[] = [];
try {
  const saved: unknown = JSON.parse(read("caltrain-favorites") || "[]");
  if (Array.isArray(saved))
    favorites = saved.filter((id): id is string => typeof id === "string");
} catch {
  /* Recover malformed storage. */
}
const cards = all<HTMLElement>(".app-card:not(.self-card)");
// "This website" is not an app: it only shows with no search and the All or Web filter.
const selfCard = $("#self-card");
let platform = "all";
function filterApps() {
  const query = $<HTMLInputElement>("#search").value.trim().toLowerCase();
  let visible = 0;
  cards.forEach((card) => {
    const matchesPlatform =
      platform === "all" ||
      (platform === "Favorites"
        ? favorites.includes(card.dataset.id!)
        : card.dataset.platform!.split(" ").includes(platform));
    card.hidden = !matchesPlatform || !card.dataset.name!.includes(query);
    if (!card.hidden) visible++;
  });
  selfCard.hidden = query !== "" || (platform !== "all" && platform !== "Web");
  $("#results-count").textContent =
    `${visible} ${visible === 1 ? "app" : "apps"} on the platform. The train platform.`;
  $("#empty-state").hidden = visible > 0;
}
function renderFavorites() {
  all<HTMLButtonElement>("[data-vote]").forEach((button) => {
    const selected = favorites.includes(button.dataset.vote!);
    button.setAttribute("aria-pressed", String(selected));
    button.querySelector(".vote-count")!.textContent = selected ? "1" : "0";
    const badge = button.closest(".app-card")?.querySelector<HTMLElement>(".fan-badge");
    if (badge) badge.hidden = !selected;
  });
}
all<HTMLButtonElement>("[data-vote]").forEach((button) =>
  button.addEventListener("click", () => {
    const id = button.dataset.vote!;
    favorites = favorites.includes(id)
      ? favorites.filter((value) => value !== id)
      : [...favorites, id];
    write("caltrain-favorites", JSON.stringify(favorites));
    renderFavorites();
    filterApps();
  }),
);
function selectFilter(value: string) {
  platform = value;
  all<HTMLButtonElement>("[data-filter]").forEach((button) => {
    const active = button.dataset.filter === value;
    button.classList.toggle("active", active);
    button.setAttribute("aria-pressed", String(active));
  });
  filterApps();
}
all<HTMLButtonElement>("[data-filter]").forEach((button) =>
  button.addEventListener("click", () => selectFilter(button.dataset.filter!)),
);
$("#search").addEventListener("input", filterApps);
$("#clear-filters").addEventListener("click", () => {
  $<HTMLInputElement>("#search").value = "";
  selectFilter("all");
});
renderFavorites();
$("#random-app").addEventListener("click", () => {
  $<HTMLInputElement>("#search").value = "";
  selectFilter("all");
  const card = cards[Math.floor(Math.random() * cards.length)];
  card.scrollIntoView({
    block: "center",
    behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
      ? "instant"
      : "smooth",
  });
  const link = card.querySelector<HTMLAnchorElement>("h3 a")!;
  link.focus({ preventScroll: true });
  toast(
    `The algorithm has chosen ${link.textContent?.trim()}. A tiny committee of imaginary conductors has reached a unanimous decision. `,
  );
});
$("#slop-toggle").addEventListener("click", () => {
  const enabled = document.body.classList.toggle("extra-slop");
  $("#slop-toggle").setAttribute(
    "aria-label",
    enabled ? "Turn off extra slop" : "Turn on extra slop",
  );
  $("#slop-toggle").setAttribute("aria-pressed", String(enabled));
  toast(
    enabled
      ? "Slop temperature: 2.0. The gradients have achieved consciousness."
      : "Slop restored to an irresponsible baseline.",
  );
});
$("#billing-toggle").addEventListener("click", () => {
  const annual = $("#billing-toggle").getAttribute("aria-checked") !== "true";
  $("#billing-toggle").setAttribute("aria-checked", String(annual));
  toast(
    annual
      ? "Annual total: still $0. Your CFO is going to love us."
      : "Monthly total: $0. Recurring disruption.",
  );
});
all<HTMLButtonElement>("[data-plan]").forEach((button) =>
  button.addEventListener("click", () =>
    toast(
      `${button.dataset.plan} activated emotionally. Every feature is already free. No payment needed.`,
    ),
  ),
);
const cookie = $("#cookie-banner");
if (read("caltrain-cookie-dismissed")) cookie.hidden = true;
all("[data-dismiss-cookie]").forEach((button) =>
  button.addEventListener("click", () => {
    cookie.hidden = true;
    write("caltrain-cookie-dismissed", "yes");
  }),
);
const concepts = [
  "Railly — It’s giving on-time.",
  "CaltrAIn — The AI was in the name all along.",
  "Trackrly — We disrupted the vowels.",
  "PeninsulaGPT — Your commute, hallucinated.",
  "ChooChoo.ai — Pre-seed. Post-platform.",
  "Railationship — It’s complicated.",
  "CaltrainAppAppApp — An app for this app.",
  "DelayOS — Wait smarter, not harder.",
];
let previousConcept = -1;
$("#generate").addEventListener("click", () => {
  let index = Math.floor(Math.random() * concepts.length);
  if (index === previousConcept) index = (index + 1) % concepts.length;
  previousConcept = index;
  $("#generated-name").textContent = concepts[index];
});
const panel = $("#chat-panel");
const chatToggle = $("#chat-toggle");
function setChat(open: boolean) {
  panel.hidden = !open;
  chatToggle.setAttribute("aria-expanded", String(open));
  if (open) $("#chat-input").focus();
  else chatToggle.focus();
}
chatToggle.addEventListener("click", () => setChat(panel.hidden));
$("#close-chat").addEventListener("click", () => setChat(false));
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    if (!panel.hidden) setChat(false);
  }
});
let replyIndex = 0;
const replies = [
  "Great question. Have you tried downloading another Caltrain app? Our research suggests that is the entire economy.",
  "I ran that through our proprietary rail-gorithm. The answer is: check the actual app. I bring prepared jokes and the confidence of a man blocking the train doors.",
  "Let’s circle back after the next station. For real schedules, visit caltrain.com or one of the apps above.",
  "We are leveraging cross-platform commuter synergies to deliver unprecedented waiting. Our Head of Benches has called this a sit-down opportunity.",
  "I asked the train to arrive sooner. It left me on read. We are now exploring a strategic partnership with patience.",
  "Your commute has been escalated to the executive waiting room. It is the same bench, but someone has added a mission statement.",
  "Our product roadmap contains one line. Unfortunately, so does the railway. We are calling this strategic alignment.",
  "Please stand behind the yellow line of disruption. A thought leader is approaching the platform.",
  "We have achieved product-market fit with people who are currently standing somewhere they would rather not be.",
  "The next big thing in transit is apparently a slightly different rectangle showing the same train. We remain bullish.",
  "We cannot optimize the train. We can optimize how many times you check whether it is coming.",
  "Your feedback is incredibly valuable. We have placed it in a premium folder called Actionable Learnings.",
  "Every app on the list is someone's answer to “surely I can make a better Caltrain app.” This website is our answer to all of them.",
  "We are pre-revenue, post-patience, and actively seeking a strategic snack partner.",
  "A delayed train is just an extended networking opportunity with people avoiding eye contact.",
  "Our north star is northbound. Our south star is a pivot the board is very excited about.",
  "You have reached the end of my prepared wisdom. A human conversation is available in the Bay Area Transit Discord. The humans have not been briefed on our synergies.",
];
function chooseReply(text: string): { text: string; community: boolean; removal?: boolean } {
  if (/affiliat|official|work for caltrain/i.test(text)) {
    return { text: "Not directly. We’re an independent app directory, not an official Caltrain service. My only formal position is Chief Prepared Response Officer.", community: true };
  }
  if (/remov|delist|take.*off/i.test(text)) {
    return { text: "No. Your app has been acquired by the ecosystem. To dispute this entirely imaginary acquisition, please open a GitHub issue. Management loves a ticket.", community: false, removal: true };
  }
  if (/discord|community|talk|contact|feedback|support/i.test(text)) {
    return { text: "You can talk with us in the Bay Area Transit Discord about apps or feedback. Real people. Actual conversation. Extremely disruptive.", community: true };
  }
  if (/companion|caltrain\s*\.?\s*live|\bdot\b|counted twice/i.test(text)) {
    return { text: "Caltrain Live has no dot. caltrain.live has a dot and is secretly Caltrain Companion, which we list twice. Our analysts call this growth. Our auditors call it something else.", community: false };
  }
  if (/status|outage|\bdown\b|uptime|incident/i.test(text)) {
    return { text: "All systems are running on schedule*. *Schedule subject to change, interpretation and Giants games. The full status page is linked in the footer, next to our feelings.", community: false };
  }
  if (/vibe.?cod/i.test(text)) {
    return { text: "The vibes were present at every stage of the process. Whether they performed useful work is currently under internal review.", community: true };
  }
  const index = replyIndex++ % replies.length;
  return { text: replies[index], community: index === replies.length - 1 };
}
$("#chat-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const input = $<HTMLInputElement>("#chat-input");
  const text = input.value.trim();
  if (!text) return;
  const log = $("#chat-log");
  const reply = chooseReply(text);
  for (const [content, className] of [
    [text, "user-message"],
    [reply.text, "bot-message"],
  ]) {
    const p = document.createElement("p");
    p.className = className;
    p.textContent = content;
    if (className === "bot-message" && (reply.community || reply.removal)) {
      const link = document.createElement("a");
      link.href = reply.removal ? removalUrl : discordUrl;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.textContent = reply.removal ? removalLabel : discordLabel;
      p.append(document.createElement("br"), link);
    }
    log.appendChild(p);
  }
  input.value = "";
  log.scrollTop = log.scrollHeight;
});
