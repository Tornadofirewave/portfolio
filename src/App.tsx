import { useEffect, useEffectEvent, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { transitionArticle } from "./articleTransition";
import {
  disciplines,
  matchesDiscipline,
  sortedArticles,
  type ArticleSection,
  type ArticleTag,
  type Discipline,
  type PortfolioArticle,
} from "./articles";
import "./App.css";

const articleDateFormat = new Intl.DateTimeFormat("en-US", {
  dateStyle: "medium",
  timeZone: "UTC",
});

const articleHashPrefix = "#article/";

function articleFromLocation() {
  const { hash } = window.location;
  return hash.startsWith(articleHashPrefix)
    ? sortedArticles.find((article) => article.id === hash.slice(articleHashPrefix.length)) ?? null
    : null;
}

function articleStart(view: HTMLElement) {
  return window.scrollY + view.getBoundingClientRect().top - 16;
}

const shortcuts = [
  {
    label: "GitHub",
    icon: "github",
    url: "https://github.com/Tornadofirewave",
    action: "link",
  },
  {
    label: "Itch",
    icon: "itch",
    url: "https://tornadofirewave.itch.io",
    action: "link",
  },
  {
    label: "Email",
    icon: "mail",
    url: "lawrenceminle@gmail.com",
    action: "copy",
  },
  {
    label: "LinkedIn",
    icon: "linkedin",
    url: "https://www.linkedin.com/in/lawrence-le-2852a931b/",
    action: "link",
  },
];

function ShortcutIcon({ type }: { type: string }) {
  if (type === "github") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path
          d="M9 19c-4.3 1.4-4.3-2.4-6-3m12 6v-3.9a3.4 3.4 0 0 0-.9-2.6c3-.3 6.1-1.5 6.1-6.6a5.2 5.2 0 0 0-1.4-3.6 4.8 4.8 0 0 0-.1-3.6S17.5 1.4 14 4a13 13 0 0 0-7 0C3.5 1.4 2.3 1.7 2.3 1.7a4.8 4.8 0 0 0-.1 3.6A5.2 5.2 0 0 0 .8 8.9c0 5.1 3.1 6.3 6.1 6.6a3.4 3.4 0 0 0-.9 2.6V22"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
          transform="translate(2 0) scale(.85)"
        />
      </svg>
    );
  }

  if (type === "itch") {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="m3 8 2-5h14l2 5v3a2.25 2.25 0 0 1-4.5 0 2.25 2.25 0 0 1-4.5 0 2.25 2.25 0 0 1-4.5 0A2.25 2.25 0 0 1 3 11V8ZM5 14v7h14v-7M3 8h18" />
        <path d="M9 21v-5h6v5" />
      </svg>
    );
  }

  if (type === "linkedin") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path
          d="M5 8v11M5 5v.1M10 19v-6a3 3 0 0 1 6 0v6M10 9v10"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <circle cx="5" cy="5" r="1.2" fill="currentColor" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <rect
        x="3"
        y="5"
        width="18"
        height="14"
        rx="1"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
      />
      <path
        d="m4 7 8 6 8-6"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ThemeIcon({ theme }: { theme: "light" | "dark" }) {
  if (theme === "light") {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M20.2 15.4A8.5 8.5 0 0 1 8.6 3.8 8.6 8.6 0 1 0 20.2 15.4Z" />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.93 4.93l1.42 1.42M17.65 17.65l1.42 1.42M2 12h2M20 12h2M4.93 19.07l1.42-1.42M17.65 6.35l1.42-1.42" />
    </svg>
  );
}

function ArticleThumbnail({ source, detail = false }: { source: string; detail?: boolean }) {
  return (
    <div className={detail ? "article-thumbnail article-detail-thumbnail" : "article-thumbnail"}>
      <img
        src={source}
        alt=""
        decoding="async"
        onError={(event) => {
          event.currentTarget.hidden = true;
        }}
      />
    </div>
  );
}

function ArticleTags({ tags }: { tags: readonly ArticleTag[] }) {
  return (
    <ul className="article-tags" aria-label="Disciplines">
      {tags.map((tag) => <li key={tag}>{tag}</li>)}
    </ul>
  );
}

function ArticleText({ text }: { text: string }) {
  return (
    <>
      {text.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/g).map((part, index) => {
        if (index % 2 === 0) return part;
        if (part.startsWith("**")) {
          return <strong key={index}>{part.slice(2, -2)}</strong>;
        }

        return <em key={index}>{part.slice(1, -1)}</em>;
      })}
    </>
  );
}

function FeaturedArticleMedia({ article }: { article: PortfolioArticle }) {
  const [playing, setPlaying] = useState(false);
  const [previewFailed, setPreviewFailed] = useState(false);
  const playerRef = useRef<HTMLIFrameElement>(null);
  const { kind, sectionIndex } = article.featuredMedia;
  const section = article.sections[sectionIndex];
  const videoId = kind === "video" ? section?.videoId : undefined;
  const image = kind === "image" ? section?.images?.[0] : undefined;
  const videoTitle = `${article.product} — ${section?.heading}`;

  useEffect(() => {
    if (playing) playerRef.current?.focus({ preventScroll: true });
  }, [playing]);

  return (
    <div className="article-featured-media">
      {videoId && (playing ? (
        <iframe
          ref={playerRef}
          className="article-featured-player"
          src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1`}
          title={videoTitle}
          referrerPolicy="strict-origin-when-cross-origin"
          allow="autoplay; encrypted-media; picture-in-picture"
          allowFullScreen
        />
      ) : (
        <button
          type="button"
          className="article-featured-play"
          aria-label={`Play ${videoTitle}`}
          onClick={() => setPlaying(true)}
        >
          <img
            src={previewFailed ? article.thumbnail : `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`}
            alt=""
            onError={() => setPreviewFailed(true)}
          />
          <span className="article-play-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="24" height="24">
              <path fill="currentColor" d="M8 5v14l11-7z" />
            </svg>
          </span>
        </button>
      ))}
      {image && (
        <a className="article-featured-image" href={image.src} target="_blank" rel="noreferrer">
          <img src={image.src} alt={image.alt} width={image.width} height={image.height} />
          <span>View full-size image</span>
        </a>
      )}
    </div>
  );
}

function ArticleSections({ sections }: { sections: readonly ArticleSection[] }) {
  return (
    <div className="article-detail-sections">
      {sections.map((section) => (
        <section className="article-section" key={section.heading}>
          <div className="article-section-copy">
            <h4>{section.heading}</h4>
            {section.passages.map((passage, index) => {
              if (typeof passage === "string") {
                return <p key={index}><ArticleText text={passage} /></p>;
              }

              if ("subheading" in passage) {
                return <h5 key={index}>{passage.subheading}</h5>;
              }

              if ("headers" in passage) {
                return (
                  <div className="article-section-table-scroll" key={index}>
                    <table className="article-section-table">
                      <thead>
                        <tr>
                          {passage.headers.map((header) => <th key={header} scope="col">{header}</th>)}
                        </tr>
                      </thead>
                      <tbody>
                        {passage.rows.map(([label, ...cells]) => (
                          <tr key={label}>
                            <th scope="row">{label}</th>
                            {cells.map((cell, column) => <td key={column}>{cell}</td>)}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                );
              }

              return (
                <ul key={index}>
                  {passage.map((item) =>
                    typeof item === "string" ? (
                      <li key={item}><ArticleText text={item} /></li>
                    ) : (
                      <li key={item.label}>
                        <strong>{item.label}:</strong>{" "}{item.text}
                      </li>
                    ),
                  )}
                </ul>
              );
            })}
          </div>
          {section.videoId && (
            <iframe
              className="article-section-media article-section-video"
              src={`https://www.youtube-nocookie.com/embed/${section.videoId}`}
              title={`${section.heading} gameplay video`}
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
              allow="encrypted-media; picture-in-picture"
              allowFullScreen
            />
          )}
          {section.images && (
            <div className={`article-section-media article-section-gallery${section.imageLayout === "wide" ? " article-section-gallery-wide" : ""}`}>
              {section.images.map((image) => {
                const picture = (
                  <img
                    className="article-section-image"
                    key={image.src}
                    {...image}
                    loading="lazy"
                    decoding="async"
                  />
                );

                return section.imageLayout === "wide" ? (
                  <a
                    key={image.src}
                    href={image.src}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`Open full-size image. ${image.alt}`}
                  >
                    {picture}
                  </a>
                ) : picture;
              })}
            </div>
          )}
        </section>
      ))}
    </div>
  );
}

export default function Portfolio() {
  const [query, setQuery] = useState("");
  const [tagQuery, setTagQuery] = useState("");
  const [isTagPickerOpen, setIsTagPickerOpen] = useState(false);
  const [selectedTags, setSelectedTags] = useState<Discipline[]>([]);
  const [theme, setTheme] = useState<"light" | "dark">("dark");
  const [notice, setNotice] = useState("");
  const [activeArticle, setActiveArticle] = useState(articleFromLocation);
  const tagSearchRef = useRef<HTMLInputElement>(null);
  const articleStageRef = useRef<HTMLDivElement>(null);
  const gridViewRef = useRef<HTMLDivElement>(null);
  const detailViewRef = useRef<HTMLDivElement>(null);
  const articleTransitioning = useRef(false);
  const historyBackPending = useRef(false);
  const gridScrollTop = useRef(0);
  const gridOrigin = useRef<{
    button: HTMLButtonElement;
    thumbnail: HTMLElement;
    viewportTop: number;
  } | null>(null);

  const searchTerm = query.trim().toLowerCase();
  const tagSearchTerm = tagQuery.trim().toLowerCase();
  const matchingTags = disciplines.filter((tag) =>
    tag.toLowerCase().includes(tagSearchTerm),
  );
  const visibleArticles = sortedArticles.filter(
    (article) =>
      article.title.toLowerCase().includes(searchTerm) &&
      selectedTags.every((tag) => matchesDiscipline(article.tags, tag)),
  );
  const hasVisibleArticles = visibleArticles.length > 0;

  function toggleTag(tag: Discipline) {
    setSelectedTags((current) =>
      current.includes(tag)
        ? current.filter((selected) => selected !== tag)
        : [...current, tag],
    );
  }

  function closeTagPicker() {
    setIsTagPickerOpen(false);
    setTagQuery("");
  }

  function returnToTagSearch() {
    tagSearchRef.current?.focus();
    closeTagPicker();
  }

  function showArticleDirectly(article: PortfolioArticle) {
    gridOrigin.current = null;
    flushSync(() => setActiveArticle(article));
    const view = detailViewRef.current;
    if (view) {
      window.scrollTo({ top: articleStart(view), behavior: "instant" });
      view.querySelector<HTMLElement>(".article-detail-title")?.focus({ preventScroll: true });
    }
  }

  async function openArticle(article: PortfolioArticle) {
    const stage = articleStageRef.current;
    const from = gridViewRef.current;
    const button = from?.querySelector<HTMLButtonElement>(
      `[aria-labelledby="article-${article.id}-title"]`,
    );
    const thumbnail = button?.parentElement?.querySelector<HTMLElement>(".article-thumbnail");

    gridScrollTop.current = window.scrollY;
    closeTagPicker();
    if (!stage || !from || !button || !thumbnail) {
      showArticleDirectly(article);
      return;
    }

    gridOrigin.current = { button, thumbnail, viewportTop: button.getBoundingClientRect().top };
    await transitionArticle("open", stage, from, thumbnail, () => {
      flushSync(() => setActiveArticle(article));
      const view = detailViewRef.current!;
      return {
        view,
        thumbnail: view.querySelector<HTMLElement>(".article-detail-thumbnail")!,
        focus: view.querySelector<HTMLElement>(".article-detail-title")!,
        scrollTop: articleStart(view),
        copy: view.querySelector<HTMLElement>(".article-detail-copy")!,
      };
    });
  }

  async function closeArticle() {
    const stage = articleStageRef.current;
    const from = detailViewRef.current;
    const view = gridViewRef.current;
    const origin = gridOrigin.current;
    const thumbnail = from?.querySelector<HTMLElement>(".article-detail-thumbnail");
    gridOrigin.current = null;
    if (!stage || !from || !view || !origin?.button.isConnected || !thumbnail) {
      flushSync(() => setActiveArticle(null));
      window.scrollTo({ top: gridScrollTop.current, behavior: "instant" });
      view?.querySelector<HTMLElement>(".article-search")?.focus({ preventScroll: true });
      return;
    }

    await transitionArticle("return", stage, from, thumbnail, () => {
      flushSync(() => setActiveArticle(null));
      return {
        view,
        thumbnail: origin.thumbnail,
        focus: origin.button,
        scrollTop: window.scrollY + origin.button.getBoundingClientRect().top - origin.viewportTop,
      };
    });
  }

  async function syncArticleLocation() {
    if (articleTransitioning.current) return;
    articleTransitioning.current = true;
    try {
      while (true) {
        const article = articleFromLocation();
        const currentId = detailViewRef.current?.dataset.articleId;
        if (article?.id === currentId) return;

        if (!article) await closeArticle();
        else if (currentId) showArticleDirectly(article);
        else await openArticle(article);
      }
    } finally {
      articleTransitioning.current = false;
    }
  }

  const onArticleHistoryChange = useEffectEvent(() => {
    historyBackPending.current = false;
    void syncArticleLocation();
  });

  useEffect(() => {
    const previousRestoration = window.history.scrollRestoration;
    window.history.scrollRestoration = "manual";
    window.addEventListener("popstate", onArticleHistoryChange);
    const article = detailViewRef.current;
    if (article) window.scrollTo({ top: articleStart(article), behavior: "instant" });

    return () => {
      window.removeEventListener("popstate", onArticleHistoryChange);
      window.history.scrollRestoration = previousRestoration;
    };
  }, []);

  function navigateToArticle(article: PortfolioArticle) {
    if (articleTransitioning.current || detailViewRef.current) return;
    window.history.pushState({ portfolioArticle: article.id }, "", articleHashPrefix + article.id);
    void syncArticleLocation();
  }

  function navigateToGrid() {
    if (articleTransitioning.current || historyBackPending.current || !activeArticle) return;
    if (window.history.state?.portfolioArticle === activeArticle.id) {
      historyBackPending.current = true;
      window.history.back();
    } else {
      window.history.replaceState(null, "", window.location.pathname + window.location.search);
      void syncArticleLocation();
    }
  }

  async function handleShortcut(
    shortcut: (typeof shortcuts)[number],
  ) {
    if (shortcut.action !== "copy") return;

    try {
      await navigator.clipboard.writeText(shortcut.url);
      setNotice("Email copied!");
    } catch {
      setNotice("Copy unavailable. Email: " + shortcut.url);
    }

    window.setTimeout(() => setNotice(""), 2500);
  }

  return (
    <div className="portfolio-root" data-theme={theme}>
      <header className="site-header">
        <div className="site-header-inner">
          <span className="site-name">Lawrence Le</span>
          <nav aria-label="Main navigation">
            <a href={import.meta.env.BASE_URL} aria-current="page">
              Home
            </a>
          </nav>
        </div>
      </header>

      <main>
        <section className="hero" aria-labelledby="hero-name">
          <button
            type="button"
            className="theme-toggle"
            onClick={() =>
              setTheme((current) =>
                current === "light" ? "dark" : "light",
              )
            }
            aria-label={
              theme === "light"
                ? "Switch to dark mode"
                : "Switch to light mode"
            }
            title={
              theme === "light"
                ? "Switch to dark mode"
                : "Switch to light mode"
            }
          >
            <ThemeIcon theme={theme} />
          </button>

          <h1 className="hero-name" id="hero-name">
            Lawrence Le
          </h1>
          <p className="hero-blurb">
            Waiting for something to happen?
          </p>

          <nav className="shortcuts" aria-label="Social links">
            {shortcuts.map((shortcut) =>
              shortcut.action === "copy" ? (
                <button
                  key={shortcut.label}
                  type="button"
                  className="shortcut"
                  onClick={() => handleShortcut(shortcut)}
                  aria-label="Copy email address"
                >
                  <ShortcutIcon type={shortcut.icon} />
                  <span>{shortcut.label}</span>
                </button>
              ) : (
                <a
                  key={shortcut.label}
                  className="shortcut"
                  href={shortcut.url}
                  target="_blank"
                  rel="noreferrer"
                >
                  <ShortcutIcon type={shortcut.icon} />
                  <span>{shortcut.label}</span>
                </a>
              ),
            )}
          </nav>

          <div
            className="copy-notice"
            role="status"
            aria-live="polite"
          >
            {notice}
          </div>
        </section>

        <section className="articles-section" aria-label="Portfolio articles">
          <div className="article-stage" ref={articleStageRef}>
            <div className="article-grid-view" ref={gridViewRef} hidden={activeArticle !== null}>
              <div className="article-controls">
                <label className="article-search-field">
                  <svg className="field-icon" viewBox="0 0 24 24" aria-hidden="true">
                    <circle cx="10.5" cy="10.5" r="6" />
                    <path d="m15 15 5 5" />
                  </svg>
                  <input
                    className="article-search"
                    type="search"
                    aria-label="Search articles"
                    placeholder="Search articles..."
                    value={query}
                    onChange={(event) => setQuery(event.target.value)}
                  />
                </label>

                <div
                  className="tag-picker"
                  onBlur={(event) => {
                    if (!event.currentTarget.contains(event.relatedTarget)) {
                      closeTagPicker();
                    }
                  }}
                  onKeyDown={(event) => {
                    if (event.key === "Escape" && isTagPickerOpen) {
                      event.preventDefault();
                      returnToTagSearch();
                    }
                  }}
                >
                  <div
                    className="tag-field"
                    onClick={(event) => {
                      if (event.target === event.currentTarget) {
                        tagSearchRef.current?.focus();
                        setIsTagPickerOpen(true);
                      }
                    }}
                  >
                    <svg className="field-icon" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M4 5h16l-6 7v5l-4 2v-7z" />
                    </svg>
                    {selectedTags.map((tag) => (
                      <button
                        key={tag}
                        type="button"
                        className="selected-tag"
                        aria-label={`Remove ${tag} filter`}
                        onClick={() => {
                          toggleTag(tag);
                          returnToTagSearch();
                        }}
                      >
                        {tag}
                        <span aria-hidden="true">×</span>
                      </button>
                    ))}
                    <input
                      className="tag-search"
                      type="search"
                      aria-label="Search discipline tags"
                      aria-controls="discipline-options"
                      placeholder="Filter..."
                      ref={tagSearchRef}
                      value={tagQuery}
                      onFocus={() => setIsTagPickerOpen(true)}
                      onClick={() => setIsTagPickerOpen(true)}
                      onChange={(event) => {
                        setTagQuery(event.target.value);
                        setIsTagPickerOpen(true);
                      }}
                      onKeyDown={(event) => {
                        if (
                          event.key === "Backspace" &&
                          !tagQuery &&
                          selectedTags.length > 0 &&
                          !event.nativeEvent.isComposing
                        ) {
                          event.preventDefault();
                          if (!event.repeat) {
                            setSelectedTags((current) => current.slice(0, -1));
                          }
                        }
                      }}
                    />
                  </div>
                  <div
                    className="tag-options"
                    id="discipline-options"
                    role="group"
                    aria-label="Discipline tags"
                    hidden={!isTagPickerOpen}
                  >
                    {matchingTags.map((tag) => (
                      <button
                        key={tag}
                        type="button"
                        className="tag-option"
                        aria-pressed={selectedTags.includes(tag)}
                        onClick={() => {
                          toggleTag(tag);
                          setTagQuery("");
                          tagSearchRef.current?.focus();
                        }}
                      >
                        <span className="tag-check" aria-hidden="true">✓</span>
                        {tag}
                      </button>
                    ))}
                    {matchingTags.length === 0 && (
                      <p className="tag-empty" role="status">No matching tags.</p>
                    )}
                    {selectedTags.length > 0 && (
                      <button
                        type="button"
                        className="tag-option clear-filters"
                        onClick={() => {
                          setSelectedTags([]);
                          returnToTagSearch();
                        }}
                      >
                        Clear filters
                      </button>
                    )}
                  </div>
                </div>
              </div>

              <div className="article-grid">
                <p className="article-status" data-empty={!hasVisibleArticles} role="status">
                  {hasVisibleArticles
                    ? `${visibleArticles.length} ${visibleArticles.length === 1 ? "article" : "articles"} found.`
                    : "No articles match your search or filters."}
                </p>

                {!hasVisibleArticles && (
                  <div className="article-card article-grid-spacer" aria-hidden="true">
                    <div className="article-thumbnail" />
                    <div className="article-copy">
                      <div className="article-tags" />
                      <div className="article-summary">
                        <div className="article-title" />
                        <div className="article-description" />
                      </div>
                      <div className="article-meta" />
                    </div>
                  </div>
                )}

                {visibleArticles.map((article) => (
                  <article className="article-card" key={article.id}>
                    <ArticleThumbnail source={article.thumbnail} />
                    <div className="article-copy">
                      <ArticleTags tags={article.tags} />
                      <div className="article-summary">
                        <h2 className="article-title" id={`article-${article.id}-title`}>
                          {article.title}
                        </h2>
                        <p className="article-description"><ArticleText text={article.description} /></p>
                      </div>
                      <p className="article-meta">
                        {article.featured && <span className="article-featured">Featured</span>}
                        <time dateTime={article.date}>
                          {articleDateFormat.format(new Date(article.date))}
                        </time>
                      </p>
                    </div>
                    <button
                      className="article-open"
                      type="button"
                      aria-labelledby={`article-${article.id}-title`}
                      onClick={() => navigateToArticle(article)}
                    />
                  </article>
                ))}
              </div>
            </div>

            {activeArticle && (
              <div
                className="article-detail-view"
                data-article-id={activeArticle.id}
                ref={detailViewRef}
                onKeyDown={(event) => {
                  if (event.key === "Escape") navigateToGrid();
                }}
              >
                <button
                  className="article-back"
                  type="button"
                  aria-label="Back to articles"
                  onClick={navigateToGrid}
                >
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M20 12H4m7-7-7 7 7 7" />
                  </svg>
                </button>
                <article className="article-detail" aria-labelledby="article-detail-title">
                  <div className="article-detail-copy">
                    <ArticleTags tags={activeArticle.tags} />
                    <h2 className="article-detail-title" id="article-detail-title" tabIndex={-1}>
                      {activeArticle.title}
                    </h2>
                    <p className="article-detail-meta">
                      {activeArticle.product}{" | "}
                      {activeArticle.projectContext && `${activeArticle.projectContext} | `}
                      <time dateTime={activeArticle.date}>
                        {articleDateFormat.format(new Date(activeArticle.date))}
                      </time>
                    </p>
                    {activeArticle.award && (
                      <p className="article-detail-award"><strong>{activeArticle.award}</strong></p>
                    )}
                    {activeArticle.collaborators && (
                      <p className="article-detail-meta">
                        <strong>Collaborators:</strong>{" "}{activeArticle.collaborators.join(", ")}
                      </p>
                    )}
                    <p className="article-detail-description">{activeArticle.overview}</p>
                    <h3 className="article-contributions-heading">My contributions</h3>
                    <ul className="article-contributions">
                      {activeArticle.contributions.map((contribution) => (
                        <li key={contribution}>{contribution}</li>
                      ))}
                    </ul>
                    <button
                      className="article-process-jump"
                      type="button"
                      onClick={() => {
                        const heading = detailViewRef.current?.querySelector<HTMLElement>(".article-process-heading");
                        heading?.focus({ preventScroll: true });
                        heading?.scrollIntoView({ block: "start", behavior: "instant" });
                      }}
                    >
                      Read the process <span aria-hidden="true">↓</span>
                    </button>
                  </div>
                  <div className="article-showcase">
                    <ArticleThumbnail source={activeArticle.thumbnail} detail />
                    <FeaturedArticleMedia key={activeArticle.id} article={activeArticle} />
                  </div>
                  <section className="article-process" aria-labelledby="article-process-heading">
                    <h3 className="article-process-heading" id="article-process-heading" tabIndex={-1}>
                      The process
                    </h3>
                    <div className="article-process-intro">
                      {activeArticle.introLead && (
                        <p className="article-detail-description"><em>{activeArticle.introLead}</em></p>
                      )}
                      <p className="article-detail-description">
                        <ArticleText text={activeArticle.description} />
                      </p>
                      {activeArticle.intro?.map((paragraph) => (
                        <p className="article-detail-description" key={paragraph}>
                          <ArticleText text={paragraph} />
                        </p>
                      ))}
                      {activeArticle.quote && (
                        <figure className="article-detail-quote">
                          <blockquote>{activeArticle.quote.text}</blockquote>
                          <figcaption>
                            {activeArticle.quote.speaker}{" | "}
                            <cite>{activeArticle.quote.source}</cite>
                          </figcaption>
                        </figure>
                      )}
                    </div>
                    <ArticleSections sections={activeArticle.sections} />
                  </section>
                </article>
              </div>
            )}
          </div>
        </section>
      </main>
    </div>
  );
}
