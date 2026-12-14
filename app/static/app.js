/* Small page-wide behaviours. */

// Planned-item rings: [data-plan-action] posts to /plan/<id>/done|undo, then
// reloads. Listens in the capture phase so it runs before the day cell's link
// (and a hangboard item's go-to-capture click) can act on the same click.
function planAction(e) {
    const el = e.target.closest("[data-plan-action]");
    if (!el) return;
    if (e.type === "keydown" && e.key !== "Enter" && e.key !== " ") return;
    e.preventDefault();
    e.stopPropagation();
    if (el.dataset.confirm && !confirm(el.dataset.confirm)) return;
    el.classList.add("busy");
    const body = new URLSearchParams({ next: location.pathname + location.search });
    fetch(el.dataset.planAction, { method: "POST", body })
        .then(res => {
            if (!res.ok) return res.json().then(err => { throw new Error(err.detail || res.status); });
            location.reload();
        })
        .catch(err => { el.classList.remove("busy"); alert(`Couldn't update the plan: ${err.message}`); });
}
document.addEventListener("click", planAction, true);
document.addEventListener("keydown", planAction, true);
