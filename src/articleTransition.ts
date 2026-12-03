type ArticleDestination = {
  view: HTMLElement;
  thumbnail: HTMLElement;
  focus: HTMLElement;
  scrollTop: number;
  copy?: HTMLElement;
};

const easeOut = "cubic-bezier(.22, 1, .36, 1)";

function scrollToArticlePosition(top: number, smooth: boolean) {
  const start = window.scrollY;
  const bottom = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
  const end = Math.max(0, Math.min(top, bottom));
  const distance = end - start;

  if (!smooth || Math.abs(distance) < 2) {
    window.scrollTo({ top: end, behavior: "instant" });
    return Promise.resolve();
  }

  const duration = Math.min(480, 160 + Math.abs(distance) * 0.12);
  const startedAt = performance.now();
  return new Promise<void>((resolve) => {
    function frame(time: number) {
      const progress = Math.min(1, (time - startedAt) / duration);
      const eased = progress * progress * (3 - 2 * progress);
      window.scrollTo({ top: start + distance * eased, behavior: "instant" });
      if (progress < 1) requestAnimationFrame(frame);
      else resolve();
    }

    requestAnimationFrame(frame);
  });
}

export async function transitionArticle(
  direction: "open" | "return",
  stage: HTMLElement,
  from: HTMLElement,
  source: HTMLElement,
  showDestination: () => ArticleDestination,
  flightContent = source,
) {
  const opening = direction === "open";
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const bounds = source.getBoundingClientRect();
  const shouldMoveThumbnail =
    !reducedMotion && bounds.width > 0 && bounds.height > 0 &&
    bounds.bottom > 0 && bounds.top < window.innerHeight;
  const flight = shouldMoveThumbnail ? flightContent.cloneNode(true) as HTMLElement : null;
  let destination: ArticleDestination | undefined;
  const animations: Animation[] = [];
  let transitionScrollTop = window.scrollY;
  let returnInterrupted = false;

  function handleReturnScroll() {
    if (returnInterrupted || window.scrollY === transitionScrollTop) return;

    returnInterrupted = true;
    for (const animation of animations) {
      if (animation.playState === "running") animation.finish();
    }
  }

  stage.style.minHeight = `${from.offsetHeight}px`;
  from.inert = true;
  if (!opening) window.addEventListener("scroll", handleReturnScroll, { passive: true });

  if (flight) {
    flight.classList.add("article-thumbnail-flight");
    flight.setAttribute("aria-hidden", "true");
    Object.assign(flight.style, {
      top: `${bounds.top}px`,
      left: `${bounds.left}px`,
      width: `${bounds.width}px`,
      height: `${bounds.height}px`,
    });
    stage.after(flight);
    if (opening) source.style.visibility = "hidden";
  }

  try {
    const fadeOut = from.animate([{ opacity: 1 }, { opacity: 0 }], {
      duration: reducedMotion ? 90 : 130,
      fill: "forwards",
    });
    animations.push(fadeOut);
    if (flight && !opening) {
      animations.push(flight.animate([{ opacity: 0 }, { opacity: 1 }], {
        duration: 130,
        fill: "both",
      }));
    }
    await fadeOut.finished;

    if (!opening) handleReturnScroll();
    destination = showDestination();
    if (!opening) stage.style.removeProperty("min-height");
    if (returnInterrupted) return;

    destination.view.inert = true;
    destination.view.style.opacity = "0";
    const scrolling = scrollToArticlePosition(destination.scrollTop, opening && !reducedMotion);
    transitionScrollTop = window.scrollY;
    await scrolling;

    if (flight) {
      const target = destination.thumbnail.getBoundingClientRect();
      if (!opening) destination.thumbnail.style.visibility = "hidden";
      const thumbnailMotion = flight.animate([
        { transform: "none" },
        {
          transform: `translate(${target.left - bounds.left}px, ${target.top - bounds.top}px) scale(${target.width / bounds.width}, ${target.height / bounds.height})`,
        },
      ], { duration: 340, easing: easeOut, fill: "forwards" });
      animations.push(thumbnailMotion);
      if (opening) {
        animations.push(flight.animate([{ opacity: 1 }, { opacity: 0 }], {
          delay: 170,
          duration: 170,
          fill: "forwards",
        }));
      } else {
        await thumbnailMotion.finished;
      }
    }

    if (returnInterrupted) return;
    animations.push(destination.view.animate([{ opacity: 0 }, { opacity: 1 }], {
      duration: reducedMotion ? 120 : 280,
      easing: easeOut,
      fill: "both",
    }));

    if (destination.copy && !reducedMotion) {
      animations.push(destination.copy.animate([
        { opacity: 0, transform: "translateY(12px)" },
        { opacity: 1, transform: "translateY(0)" },
      ], { duration: 260, delay: 65, easing: easeOut, fill: "both" }));
    }

    await Promise.all(animations.map((animation) => animation.finished));
  } finally {
    if (!opening) window.removeEventListener("scroll", handleReturnScroll);
    destination?.view.style.removeProperty("opacity");
    destination?.thumbnail.style.removeProperty("visibility");
    source.style.removeProperty("visibility");
    stage.style.removeProperty("min-height");
    flight?.remove();
    animations.forEach((animation) => animation.cancel());
    from.inert = false;

    if (destination) {
      destination.view.inert = false;
      destination.focus.focus({ preventScroll: true });
    }
  }
}
