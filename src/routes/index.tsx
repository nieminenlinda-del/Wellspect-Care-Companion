import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { ArrowLeft, BookOpen, Images, Play, Search, X } from "lucide-react";
import {
  categoryLabels,
  categoryOrder,
  isProductAvailable,
  products,
  type CategoryId,
} from "@/data/products";
import { contactInfo } from "@/data/contact";
import { uiStrings } from "@/data/ui-strings";
import { useLocale } from "@/lib/locale";
import { ContactDetails, EnglishContactSection } from "@/components/ContactSection";
import { DisclaimerCard } from "@/components/MedicalDisclaimer";
import { MarketSelector } from "@/components/MarketSelector";
import { EcolabelDialog, SwanMark } from "@/components/NordicEcolabel";
import { ArabicVideosDialog } from "@/components/ArabicVideos";
import { AnatomyDialog, BowelAnatomyDialog } from "@/components/AnatomyDialog";
import { anatomyStrings } from "@/data/anatomy";
import { bowelAnatomyStrings } from "@/data/bowel-anatomy";
import { arabicVideos, arabicVideosStrings } from "@/data/arabic-videos";
import { bladderFeature, categoryFeatures } from "@/data/category-features";
import { getIcHomeVideos } from "@/data/ic-home-videos";
import { bodyEducationHeading, getBodyEducationVideos } from "@/data/body-education-videos";
import { CategoryFeatureCard } from "@/components/CategoryFeatureCard";
import { HomeDeliveryBanner } from "@/components/HomeDeliveryBanner";
import { IcHomeVideoCard } from "@/components/IcHomeVideo";
import { navPillClassName } from "@/components/NavPill";
import { ProductImage, ProductTitle } from "@/components/ProductImage";
import { ecolabelContent } from "@/data/ecolabel";
import { publicUrl } from "@/lib/public-url";
import {
  guideCardsForHomeSearch,
  homeProductPurpose,
  showsHomeGuideCards,
  showsHomeStepCards,
  showsHomeVideoCards,
  stepGuidesForHomeSearch,
  videoCardsForHomeSearch,
  type HomeStepGuide,
} from "@/lib/home-search";
import { productMatchesQuery } from "@/lib/product-search";
import { guidePagesFor } from "@/data/guide-pages";
import { GuideViewer } from "@/components/GuideViewer";
import { ImageGuideDialog } from "@/components/ImageGuideDialog";
import coast from "@/assets/nordic-coast.webp.asset.json";
import wellspectLogo from "@/assets/wellspect-logo-white.png.asset.json";

export const Route = createFileRoute("/")({
  validateSearch: (search: Record<string, unknown>): { category?: string } => {
    const c = search["category"];
    return typeof c === "string" ? { category: c } : {};
  },
  head: () => ({
    meta: [
      { title: "Wellspect Care Companion — LoFric and Navina Guidance" },
      {
        name: "description",
        content:
          "Browse Wellspect LoFric bladder management and Navina bowel management products with step-by-step usage, safety notices and warning signs, in Nordic languages and English.",
      },
      { property: "og:title", content: "Wellspect Care Companion — LoFric and Navina Guidance" },
      {
        property: "og:description",
        content:
          "Touch-friendly product guidance for LoFric catheters and Navina bowel management, with market and language selection.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const { locale } = useLocale();
  const t = uiStrings[locale];
  const contact = contactInfo[locale];
  const eco = ecolabelContent[locale];
  const av = arabicVideosStrings[locale];
  const { category } = Route.useSearch();
  const [query, setQuery] = useState("");
  const [active, setActive] = useState<CategoryId | null>(() =>
    categoryOrder.includes(category as CategoryId) ? (category as CategoryId) : null,
  );
  const [returnTo, setReturnTo] = useState<CategoryId | null>(null);
  const [hub, setHub] = useState<null | "bladder">(null);

  useEffect(() => {
    if (categoryOrder.includes(category as CategoryId)) {
      setActive(category as CategoryId);
    }
  }, [category]);

  const availableProducts = useMemo(
    () => products.filter((product) => isProductAvailable(product, locale)),
    [locale],
  );

  const onHome = active === null && hub === null;
  const homeSearch = onHome && query.trim() !== "";

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    const matches = (product: (typeof products)[number]) => {
      if (q === "") return true;
      return productMatchesQuery(q, product.name, homeProductPurpose(product.category, locale));
    };
    return availableProducts.filter((product) => {
      if (homeSearch) return matches(product);
      if (product.category !== active) return false;
      return matches(product);
    });
  }, [query, active, locale, availableProducts, homeSearch]);

  const guideSearch = showsHomeGuideCards(query, onHome);
  const stepSearch = showsHomeStepCards(query, onHome);
  const videoSearch = showsHomeVideoCards(query, onHome);
  const guides = useMemo(
    () => guideCardsForHomeSearch(query, locale, onHome),
    [query, locale, onHome],
  );
  const stepGuides = useMemo(
    () => stepGuidesForHomeSearch(query, locale, onHome),
    [query, locale, onHome],
  );
  const searchVideos = useMemo(
    () => videoCardsForHomeSearch(query, locale, onHome),
    [query, locale, onHome],
  );

  const showHome = onHome && !homeSearch;
  const showBladderHub = active === null && hub === "bladder";
  const showContact = active === "contact";
  const showAnatomy = active === "women" || active === "men";
  const showBowelAnatomy = active === "bowel";
  const showAssortment = active === "women" || active === "men" || active === "bowel";
  const categoryIc =
    active === "women" || active === "men"
      ? getIcHomeVideos(locale).filter((video) => video.id === `ic-${active}`)
      : [];
  const bodyVideos =
    active === "women" || active === "men" ? getBodyEducationVideos(locale, active) : [];
  const bodyHeading = bodyEducationHeading[locale];

  const goBack = () => {
    if (active === "contact" && returnTo) {
      setActive(returnTo);
      setReturnTo(null);
      return;
    }
    if (active !== null && hub === "bladder") {
      setActive(null);
      setQuery("");
      return;
    }
    setActive(null);
    setHub(null);
    setReturnTo(null);
    setQuery("");
  };

  const openContact = () => {
    if (active === "women" || active === "men" || active === "bowel") {
      setReturnTo(active);
    }
    setActive("contact");
  };

  // The 1px border sits inside min-h-24, so the contact card's two lines
  // need 2px more. Both cards share that height.
  const secondaryCard =
    "border-border bg-card focus-visible:ring-primary flex min-h-[calc(6rem+2px)] w-full flex-col rounded-2xl border p-5 text-left shadow-soft transition-colors hover:bg-muted/40 focus-visible:ring-2 focus-visible:outline-none";
  const learnCard =
    "border-border bg-card focus-visible:ring-primary flex h-full w-full flex-col justify-between overflow-hidden rounded-2xl border p-5 text-left shadow-soft transition-colors hover:bg-muted/40 focus-visible:ring-2 focus-visible:outline-none";

  return (
    <div className="clinic-page bg-background">
      <header className="relative isolate z-20">
        <div className="absolute inset-0 -z-10 overflow-hidden">
          <img
            src={publicUrl(coast.url)}
            alt="Calm Swedish archipelago at twilight"
            className="absolute inset-0 size-full object-cover"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(165deg, oklch(0.22 0.06 258 / 0.92) 0%, oklch(0.3 0.09 254 / 0.82) 42%, oklch(0.42 0.09 285 / 0.62) 72%, oklch(0.62 0.09 40 / 0.42) 100%)",
            }}
            aria-hidden="true"
          />
        </div>

        <div
          className={`clinic-shell text-primary-foreground pt-4 ${
            onHome ? "pb-7 sm:pb-8 clinic-landscape:pb-6" : "pb-5"
          }`}
        >
          <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3">
            <div className="min-w-0">
              <img
                src={publicUrl(wellspectLogo.url)}
                alt="Wellspect — a real difference"
                className="h-10 w-auto object-contain sm:h-12 clinic-landscape:h-11"
              />
            </div>
            <MarketSelector variant="onDark" />
          </div>

          {onHome && (
            <div className="mt-5 max-w-2xl clinic-landscape:mt-4">
              <h1 className="text-[clamp(1.7rem,3.4vw,2.75rem)] leading-[1.08] font-semibold tracking-tight text-balance">
                {t.headline}
              </h1>
              <p className="text-primary-foreground/85 mt-2 max-w-xl text-[clamp(0.9rem,1.35vw,1.05rem)] leading-relaxed text-pretty">
                {t.intro}
              </p>
              <div className="relative mt-5 max-w-xl">
                <Search
                  className="text-muted-foreground pointer-events-none absolute top-1/2 left-5 size-5 -translate-y-1/2"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder={t.searchPlaceholder}
                  aria-label={t.searchLabel}
                  className="bg-card/95 text-foreground placeholder:text-muted-foreground focus:ring-primary-foreground/50 min-h-14 w-full rounded-full py-3 pr-12 pl-13 text-base shadow-lift backdrop-blur focus:ring-2 focus:outline-none"
                />
                {query !== "" && (
                  <button
                    type="button"
                    onClick={() => setQuery("")}
                    aria-label={t.clearSearch}
                    className="text-muted-foreground hover:text-foreground absolute top-1/2 right-3 grid size-11 -translate-y-1/2 place-items-center rounded-full"
                  >
                    <X className="size-4" />
                  </button>
                )}
              </div>
            </div>
          )}
        </div>
      </header>

      <main className="clinic-shell pt-8 clinic-landscape:pt-6">
        {showHome ? (
          <section aria-label={t.categoriesLabel}>
            <h2 className="sr-only">{t.browseTitle}</h2>
            <ul className="grid gap-4 md:grid-cols-2">
              <li>
                <CategoryFeatureCard
                  feature={bladderFeature}
                  headline={bladderFeature.headline[locale]}
                  subtitle={bladderFeature.subtitle[locale]}
                  onSelect={() => {
                    setQuery("");
                    setHub("bladder");
                  }}
                />
              </li>
              <li>
                <CategoryFeatureCard
                  feature={categoryFeatures.bowel}
                  headline={categoryFeatures.bowel.headline[locale]}
                  subtitle={categoryFeatures.bowel.subtitle[locale]}
                  onSelect={() => {
                    setQuery("");
                    setHub(null);
                    setActive("bowel");
                  }}
                />
              </li>
            </ul>
          </section>
        ) : homeSearch ? (
          <section aria-label={t.searchLabel}>
            {guideSearch ? (
              <>
                <h2 className="text-foreground text-xl font-semibold tracking-tight">
                  {t.downloadableGuides}
                </h2>
                <ul className="mt-4 grid gap-4 sm:grid-cols-2 clinic-landscape:grid-cols-3 lg:grid-cols-3">
                  {guides.map((guide) => {
                    const pages = guidePagesFor(locale, guide.id);
                    return (
                      <li key={guide.id}>
                        <GuideViewer
                          title={guide.detail ?? guide.label}
                          pages={pages}
                          trigger={
                            <button
                              type="button"
                              className="border-border bg-card hover:border-primary/40 focus-visible:ring-primary flex h-full w-full flex-col rounded-3xl border p-6 text-left shadow-soft transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lift focus-visible:ring-2 focus-visible:outline-none"
                            >
                              <span className="bg-secondary text-secondary-foreground inline-flex w-fit items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-medium">
                                <BookOpen className="size-3.5" aria-hidden="true" />
                                {t.readGuide}
                              </span>
                              <span className="mt-5 flex h-40 items-center justify-center">
                                <img
                                  src={publicUrl(guide.cover ?? guide.image)}
                                  alt=""
                                  className="max-h-full max-w-full object-contain"
                                />
                              </span>
                              <span className="text-card-foreground mt-5 text-xl font-semibold tracking-tight text-balance">
                                {guide.label}
                              </span>
                              {guide.detail && (
                                <span className="text-muted-foreground mt-2 text-sm leading-snug text-balance">
                                  {guide.detail}
                                </span>
                              )}
                            </button>
                          }
                        />
                      </li>
                    );
                  })}
                </ul>
              </>
            ) : stepSearch ? (
              <>
                <h2 className="text-foreground text-xl font-semibold tracking-tight">
                  {t.imageGuide}
                </h2>
                <ul className="mt-4 grid gap-4 sm:grid-cols-2 clinic-landscape:grid-cols-3 lg:grid-cols-3">
                  {stepGuides.map((guide) => (
                    <li key={guide.id}>
                      <SearchStepGuideCard guide={guide} badge={t.imageGuide} />
                    </li>
                  ))}
                </ul>
              </>
            ) : videoSearch ? (
              <>
                <h2 className="text-foreground text-xl font-semibold tracking-tight">
                  {t.watchVideo}
                </h2>
                <ul className="mt-4 grid gap-4 sm:grid-cols-2 clinic-landscape:grid-cols-3 lg:grid-cols-3">
                  {searchVideos.map((video) => (
                    <li key={video.id} className="flex">
                      <IcHomeVideoCard video={video} className={learnCard} uniform />
                    </li>
                  ))}
                </ul>
              </>
            ) : (
              <>
                <p className="text-muted-foreground text-xs tracking-wide" aria-live="polite">
                  {t.productCount(results.length)}
                </p>
                <ul className="mt-3 grid gap-4 sm:grid-cols-2 clinic-landscape:grid-cols-3 lg:grid-cols-3">
                  {results.map((p) => (
                    <li key={p.id}>
                      <Link
                        to="/product/$id"
                        params={{ id: p.id }}
                        className="group border-border bg-card hover:border-primary/40 focus-visible:ring-primary flex h-full flex-col rounded-3xl border p-6 shadow-soft transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lift focus-visible:ring-2 focus-visible:outline-none active:translate-y-0 active:scale-[0.99]"
                      >
                        <span className="bg-secondary text-secondary-foreground inline-flex w-fit items-center rounded-full px-3 py-1 text-[11px] font-medium">
                          {categoryLabels[p.category][locale]}
                        </span>
                        <ProductImage src={p.image} name={p.name} className="mt-5 aspect-[4/3]" />
                        <h3
                          className="text-card-foreground mt-5 flex-1 text-xl font-semibold tracking-tight"
                          aria-label={p.name}
                        >
                          <ProductTitle
                            name={p.name}
                            logo={p.logo}
                            logoSuffix={p.logoSuffix}
                            logoClassName="text-[1.75rem] sm:text-[2rem]"
                            loading="lazy"
                          />
                        </h3>
                        {p.nordicEcolabel && (
                          <span className="text-success-foreground bg-success/12 mt-5 inline-flex w-fit items-center rounded-full px-2.5 py-1 text-[11px] font-medium">
                            {eco.name}
                          </span>
                        )}
                      </Link>
                    </li>
                  ))}
                </ul>
                {results.length === 0 && (
                  <p className="text-muted-foreground border-border mt-6 rounded-3xl border border-dashed p-10 text-center text-sm">
                    {t.noResults}
                  </p>
                )}
              </>
            )}
          </section>
        ) : showBladderHub ? (
          <section>
            <button type="button" onClick={goBack} className={navPillClassName}>
              <ArrowLeft className="size-4 shrink-0" aria-hidden="true" />
              <span className="whitespace-nowrap">{t.home}</span>
            </button>
            <h2 className="text-foreground mt-6 text-xl font-semibold tracking-tight sm:text-2xl">
              {bladderFeature.headline[locale]}
            </h2>
            <ul className="mt-6 grid gap-4 md:grid-cols-2">
              {(["women", "men"] as const).map((c) => (
                <li key={c}>
                  <CategoryFeatureCard
                    feature={categoryFeatures[c]}
                    headline={categoryFeatures[c].headline[locale]}
                    subtitle={categoryFeatures[c].subtitle[locale]}
                    onSelect={() => {
                      setQuery("");
                      setActive(c);
                    }}
                  />
                </li>
              ))}
            </ul>
            <h3 className="text-foreground mt-8 text-base font-semibold tracking-tight">
              {t.icIntroHeading}
            </h3>
            <ul className="mt-3 grid gap-4 sm:grid-cols-2">
              {getIcHomeVideos(locale).map((video) => (
                <li key={video.id}>
                  <IcHomeVideoCard video={video} compact className={learnCard} />
                </li>
              ))}
            </ul>
          </section>
        ) : (
          <section>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <button type="button" onClick={goBack} className={navPillClassName}>
                <ArrowLeft className="size-4 shrink-0" aria-hidden="true" />
                <span className="whitespace-nowrap">
                  {active === "contact" && returnTo
                    ? categoryLabels[returnTo][locale]
                    : active !== null && hub === "bladder"
                      ? bladderFeature.headline[locale]
                      : t.home}
                </span>
              </button>
              {showAssortment && (
                <div className="relative min-w-0 flex-1 sm:max-w-sm sm:flex-none">
                  <Search
                    className="text-muted-foreground pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2"
                    aria-hidden="true"
                  />
                  <input
                    type="search"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder={t.searchPlaceholder}
                    aria-label={t.searchLabel}
                    className="border-border bg-card text-foreground placeholder:text-muted-foreground focus:ring-primary min-h-11 w-full rounded-full border py-2 pr-11 pl-10 text-sm shadow-soft focus:ring-2 focus:outline-none"
                  />
                  {query !== "" && (
                    <button
                      type="button"
                      onClick={() => setQuery("")}
                      aria-label={t.clearSearch}
                      className="text-muted-foreground hover:text-foreground absolute top-1/2 right-1 grid size-9 -translate-y-1/2 place-items-center rounded-full"
                    >
                      <X className="size-4" />
                    </button>
                  )}
                </div>
              )}
              {!showContact && (
                <p className="text-muted-foreground text-xs tracking-wide" aria-live="polite">
                  {t.productCount(results.length)}
                </p>
              )}
            </div>

            {active !== null && active !== "contact" && (
              <h2 className="text-foreground mt-6 text-xl font-semibold tracking-tight sm:text-2xl">
                {categoryLabels[active][locale]}
              </h2>
            )}

            {showContact ? (
              locale === "en" ? (
                <EnglishContactSection />
              ) : (
                <ContactDetails contact={contact} />
              )
            ) : (
              <>
                {showAssortment && (
                  <h3 className="text-foreground mt-6 text-base font-semibold tracking-tight">
                    {active === "bowel" ? t.assortmentNavina : t.assortmentLofric}
                  </h3>
                )}
                <ul className="mt-3 grid gap-4 sm:grid-cols-2 clinic-landscape:grid-cols-3 lg:grid-cols-3">
                  {results.map((p) => (
                    <li key={p.id}>
                      <Link
                        to="/product/$id"
                        params={{ id: p.id }}
                        className="group border-border bg-card hover:border-primary/40 focus-visible:ring-primary flex h-full flex-col rounded-3xl border p-6 shadow-soft transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lift focus-visible:ring-2 focus-visible:outline-none active:translate-y-0 active:scale-[0.99]"
                      >
                        <span className="bg-secondary text-secondary-foreground inline-flex w-fit items-center rounded-full px-3 py-1 text-[11px] font-medium">
                          {categoryLabels[p.category][locale]}
                        </span>

                        <ProductImage src={p.image} name={p.name} className="mt-5 aspect-[4/3]" />

                        <h3
                          className="text-card-foreground mt-5 flex-1 text-xl font-semibold tracking-tight"
                          aria-label={p.name}
                        >
                          <ProductTitle
                            name={p.name}
                            logo={p.logo}
                            logoSuffix={p.logoSuffix}
                            logoClassName="text-[1.75rem] sm:text-[2rem]"
                            loading="lazy"
                          />
                        </h3>

                        {p.nordicEcolabel && (
                          <span className="text-success-foreground bg-success/12 mt-5 inline-flex w-fit items-center rounded-full px-2.5 py-1 text-[11px] font-medium">
                            {eco.name}
                          </span>
                        )}
                      </Link>
                    </li>
                  ))}
                </ul>

                {results.length === 0 && (
                  <p className="text-muted-foreground border-border mt-6 rounded-3xl border border-dashed p-10 text-center text-sm">
                    {t.noResults}
                  </p>
                )}
                {(categoryIc.length > 0 || bodyVideos.length > 0 || showAnatomy) && (
                  <section
                    className="mt-8"
                    aria-labelledby={bodyHeading ? "body-education-heading" : undefined}
                  >
                    {bodyHeading && (
                      <h3
                        id="body-education-heading"
                        className="text-foreground text-base font-semibold tracking-tight"
                      >
                        {bodyHeading}
                      </h3>
                    )}
                    <ul className="mt-3 grid items-stretch gap-4 md:grid-cols-2">
                      {bodyVideos.map((video) => (
                        <li key={video.id} className="flex">
                          <IcHomeVideoCard video={video} className={learnCard} uniform />
                        </li>
                      ))}
                      {categoryIc.map((video) => (
                        <li key={video.id} className="flex">
                          <IcHomeVideoCard video={video} className={learnCard} uniform />
                        </li>
                      ))}
                      {showAnatomy && (active === "women" || active === "men") && (
                        <li className="flex">
                          <AnatomyDialog
                            sex={active === "women" ? "female" : "male"}
                            trigger={
                              <button type="button" className={learnCard}>
                                <span className="flex items-start gap-3">
                                  <span className="border-border bg-background text-foreground grid size-9 shrink-0 place-items-center rounded-full border text-sm font-semibold">
                                    {active === "women" ? "♀" : "♂"}
                                  </span>
                                  <span className="text-card-foreground block text-base font-semibold tracking-tight text-balance">
                                    {anatomyStrings[locale].button}
                                  </span>
                                </span>
                                <span className="bg-muted mt-4 flex h-28 w-full items-center justify-center overflow-hidden rounded-xl">
                                  <img
                                    src={publicUrl(
                                      active === "women"
                                        ? categoryFeatures.women.image
                                        : categoryFeatures.men.image,
                                    )}
                                    alt=""
                                    className="h-full w-full object-contain"
                                  />
                                </span>
                              </button>
                            }
                          />
                        </li>
                      )}
                    </ul>
                    {showAnatomy && (active === "women" || active === "men") && (
                      <ul className="mt-4 grid items-stretch gap-4 sm:grid-cols-2">
                        <li className="flex">
                          <ArabicVideosDialog
                            audience={active}
                            trigger={
                              <button type="button" className={learnCard}>
                                <span className="flex items-start gap-3">
                                  <span className="border-border bg-background text-foreground grid size-9 shrink-0 place-items-center rounded-full border">
                                    <Play className="size-4 translate-x-px" aria-hidden="true" />
                                  </span>
                                  <span className="min-w-0">
                                    <span className="text-card-foreground block text-base font-semibold tracking-tight text-balance">
                                      {active === "women" ? av.titles.women : av.titles.men}
                                    </span>
                                    <span
                                      className="text-muted-foreground mt-1 block text-sm"
                                      dir="rtl"
                                      lang="ar"
                                    >
                                      {av.cardSubtitle}
                                    </span>
                                  </span>
                                </span>
                                <span className="bg-muted mt-4 flex h-28 w-full items-center justify-center overflow-hidden rounded-xl">
                                  <img
                                    src={publicUrl(
                                      arabicVideos.find((video) => video.audience === active)
                                        ?.poster ?? "",
                                    )}
                                    alt=""
                                    className="h-full w-full object-contain"
                                  />
                                </span>
                              </button>
                            }
                          />
                        </li>
                      </ul>
                    )}
                  </section>
                )}
                {showAnatomy && (active === "women" || active === "men") && (
                  <section className="border-border mt-8 border-t pt-6">
                    <EcolabelDialog
                      trigger={
                        <button type="button" className={`${secondaryCard} justify-center`}>
                          <span className="flex items-center gap-3">
                            <SwanMark className="size-9 shrink-0" />
                            <span className="text-card-foreground min-w-0 text-lg font-semibold tracking-tight text-balance">
                              {eco.cardTitle}
                            </span>
                          </span>
                        </button>
                      }
                    />
                  </section>
                )}
                {showBowelAnatomy && (
                  <section
                    className="mt-8"
                    aria-labelledby={bodyHeading ? "body-education-heading" : undefined}
                  >
                    {bodyHeading && (
                      <h3
                        id="body-education-heading"
                        className="text-foreground text-base font-semibold tracking-tight"
                      >
                        {bodyHeading}
                      </h3>
                    )}
                    <div className="mt-3 grid items-stretch sm:grid-cols-2">
                      <BowelAnatomyDialog
                        trigger={
                          <button type="button" className={learnCard}>
                            <span className="text-card-foreground block text-base font-semibold tracking-tight text-balance">
                              {bowelAnatomyStrings[locale].button}
                            </span>
                            <span className="bg-muted mt-4 flex h-28 w-full items-center justify-center overflow-hidden rounded-xl">
                              <img
                                src={publicUrl(categoryFeatures.bowel.image)}
                                alt=""
                                className="h-full w-full object-contain"
                              />
                            </span>
                          </button>
                        }
                      />
                    </div>
                  </section>
                )}
                {showAssortment && (
                  <section className="border-border mt-10 border-t pt-6">
                    <button
                      type="button"
                      onClick={openContact}
                      className={`${secondaryCard} justify-between`}
                    >
                      <span className="text-card-foreground text-lg font-semibold tracking-tight text-balance">
                        {categoryLabels.contact[locale]}
                      </span>
                      <span className="text-muted-foreground mt-2 text-sm">{contact.company}</span>
                    </button>
                    <HomeDeliveryBanner />
                  </section>
                )}
              </>
            )}
          </section>
        )}

        <div className={showHome || showBladderHub || homeSearch ? "mt-8" : "mt-12"}>
          <DisclaimerCard />
        </div>
      </main>
    </div>
  );
}

function SearchStepGuideCard({ guide, badge }: { guide: HomeStepGuide; badge: string }) {
  const [done, setDone] = useState<Record<string, number[]>>({});
  const toggleStep = (guideId: string, idx: number) =>
    setDone((current) => {
      const checked = current[guideId] ?? [];
      const next = checked.includes(idx)
        ? checked.filter((item) => item !== idx)
        : [...checked, idx];
      return { ...current, [guideId]: next };
    });

  return (
    <ImageGuideDialog
      product={guide.product}
      done={done}
      onToggleStep={toggleStep}
      trigger={
        <button
          type="button"
          className="border-border bg-card hover:border-primary/40 focus-visible:ring-primary flex h-full w-full flex-col rounded-3xl border p-6 text-left shadow-soft transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lift focus-visible:ring-2 focus-visible:outline-none"
        >
          <span className="bg-secondary text-secondary-foreground inline-flex w-fit items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-medium">
            <Images className="size-3.5" aria-hidden="true" />
            {badge}
          </span>
          <span className="mt-5 flex h-40 items-center justify-center">
            <img
              src={publicUrl(guide.image)}
              alt=""
              className="max-h-full max-w-full object-contain"
            />
          </span>
          <span className="text-card-foreground mt-5 text-xl font-semibold tracking-tight text-balance">
            {guide.label}
          </span>
          <span className="text-muted-foreground mt-2 text-sm leading-snug text-balance">
            {guide.detail}
          </span>
        </button>
      }
    />
  );
}
