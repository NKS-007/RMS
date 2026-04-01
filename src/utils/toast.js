export function showToast(message) {
  const el = document.createElement("div");
  el.className = "toast";
  el.innerText = message;

  document.body.appendChild(el);

  setTimeout(() => {
    el.remove();
  }, 2200);
}
