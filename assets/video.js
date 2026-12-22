// Replaces a video link with the YouTube player, only after a click.
// Without JavaScript, the link simply opens YouTube.
document.querySelectorAll("a.video").forEach((link) => {
  const id = new URL(link.href).searchParams.get("v") || "";

  // No valid YouTube ID yet: the panel is a placeholder, not a link.
  if (!/^[\w-]{11}$/.test(id)) {
    link.removeAttribute("href");
    return;
  }

  link.addEventListener("click", (event) => {
    if (event.ctrlKey || event.metaKey || event.shiftKey) return;
    event.preventDefault();
    const player = document.createElement("iframe");
    player.className = "video";
    player.src = `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`;
    player.title = link.dataset.title;
    player.allow = "autoplay; encrypted-media; fullscreen; picture-in-picture";
    player.allowFullscreen = true;
    player.referrerPolicy = "strict-origin-when-cross-origin";
    link.replaceWith(player);
    player.focus();
  });
});
