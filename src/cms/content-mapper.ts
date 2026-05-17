import { fallbackSiteContent } from "./fallback-data";
import type {
  CataloguePage,
  Category,
  CategoryFamily,
  PageCopy,
  Product,
  SiteContent,
  SiteContentQueryResult,
} from "./types";

const knownFamilies: CategoryFamily[] = [
  "hardware",
  "electrical",
  "structure",
  "materials",
  "accessories",
];

function asString(value: unknown, fallback = "") {
  if (typeof value === "string") return value.trim() || fallback;
  if (typeof value === "number") return String(value);
  return fallback;
}

function asStringArray(value: unknown, fallback: string[] = []) {
  if (!Array.isArray(value)) return fallback;
  return value.map((item) => asString(item)).filter(Boolean);
}

function asRecord(value: unknown) {
  return typeof value === "object" && value ? value as Record<string, unknown> : {};
}

function resolveCataloguePageMap(cataloguePages: CataloguePage[]) {
  return new Map(cataloguePages.map((page) => [page.id, page.image]));
}

function mapCategories(
  rawCategories: Array<Record<string, unknown>>,
  fallbackCategories: Category[],
  pageImageMap: Map<string, string>,
) {
  if (!Array.isArray(rawCategories) || rawCategories.length === 0) return fallbackCategories;

  return rawCategories.map((entry, index) => {
    const fallback = fallbackCategories[index % fallbackCategories.length];
    const family = asString(entry.family, fallback.family) as CategoryFamily;
    const safeFamily = knownFamilies.includes(family) ? family : fallback.family;
    const cataloguePageIds = asStringArray(entry.cataloguePageIds, fallback.cataloguePageIds);

    return {
      id: asString(entry.id, fallback.id),
      slug: asString(entry.slug, fallback.slug),
      code: asString(entry.code, fallback.code),
      title: asString(entry.title, fallback.title),
      subtitle: asString(entry.subtitle, fallback.subtitle),
      summary: asString(entry.summary, fallback.summary),
      badge: asString(entry.badge, fallback.badge),
      accent: asString(entry.accent, fallback.accent),
      tone: asString(entry.tone, fallback.tone),
      family: safeFamily,
      items: asStringArray(entry.items, fallback.items),
      cataloguePageIds,
      images: cataloguePageIds.map((pageId) => pageImageMap.get(pageId) || fallback.images[0]),
    } satisfies Category;
  });
}

function mapProducts(rawProducts: Array<Record<string, unknown>>, fallbackProducts: Product[]) {
  if (!Array.isArray(rawProducts) || rawProducts.length === 0) return fallbackProducts;

  return rawProducts.map((entry, index) => {
    const fallback = fallbackProducts[index % fallbackProducts.length];
    const family = asString(entry.family, fallback.family) as CategoryFamily;
    const safeFamily = knownFamilies.includes(family) ? family : fallback.family;
    const specs = Array.isArray(entry.specs)
      ? entry.specs
          .map((item) => {
            const row = asRecord(item);
            return { label: asString(row.label), value: asString(row.value) };
          })
          .filter((item) => item.label && item.value)
      : fallback.specs;

    return {
      id: asString(entry.id, fallback.id),
      slug: asString(entry.slug, fallback.slug),
      name: asString(entry.name, fallback.name),
      brand: asString(entry.brand, fallback.brand),
      badge: asString(entry.badge, fallback.badge),
      categoryId: asString(entry.categoryId, fallback.categoryId),
      categoryTitle: asString(entry.categoryTitle, fallback.categoryTitle),
      family: safeFamily,
      type: asString(entry.type, fallback.type),
      summary: asString(entry.summary, fallback.summary),
      description: asString(entry.description, fallback.description),
      features: asStringArray(entry.features, fallback.features),
      specs,
      tags: asStringArray(entry.tags, fallback.tags),
      images: asStringArray(entry.images, fallback.images),
      referencePageIds: asStringArray(entry.referencePageIds, fallback.referencePageIds),
    } satisfies Product;
  });
}

type CuratorCopy = { eyebrow: string; title: string; description: string };

function mapCopy(
  rawSiteSettings: Record<string, unknown>,
  fallbackCopy: PageCopy,
  featuredRanges: CuratorCopy,
  featuredProducts: CuratorCopy,
): PageCopy {
  const merged = { ...fallbackCopy };
  const from = (key: string, fallback: string) => asString(rawSiteSettings[key], fallback);

  return {
    ...merged,
    headerNavItems: Array.isArray(rawSiteSettings.navItems)
      ? (rawSiteSettings.navItems as Array<Record<string, unknown>>)
          .map((item) => ({ href: asString(item.href), label: asString(item.label) }))
          .filter((item) => item.href && item.label)
      : merged.headerNavItems,
    headerCtaLabel: from("headerCtaLabel", merged.headerCtaLabel),
    home: {
      ...merged.home,
      featuredRangesEyebrow: featuredRanges.eyebrow,
      featuredRangesTitle: featuredRanges.title,
      featuredRangesDescription: featuredRanges.description,
      featuredProductsEyebrow: featuredProducts.eyebrow,
      featuredProductsTitle: featuredProducts.title,
      featuredProductsDescription: featuredProducts.description,
      whyEyebrow: from("homeWhyEyebrow", merged.home.whyEyebrow),
      whyTitle: from("homeWhyTitle", merged.home.whyTitle),
      whyDescription: from("homeWhyDescription", merged.home.whyDescription),
      brandsEyebrow: from("homeBrandsEyebrow", merged.home.brandsEyebrow),
      brandsTitle: from("homeBrandsTitle", merged.home.brandsTitle),
      brandsDescription: from("homeBrandsDescription", merged.home.brandsDescription),
    },
    products: {
      ...merged.products,
      heroEyebrow: from("productsHeroEyebrow", merged.products.heroEyebrow),
      heroTitle: from("productsHeroTitle", merged.products.heroTitle),
      heroDescription: from("productsHeroSubtitle", merged.products.heroDescription),
      summaryTitle: from("productsSummaryTitle", merged.products.summaryTitle),
      summaryDescription: from("productsSummaryDescription", merged.products.summaryDescription),
      noResultEyebrow: from("productsNoResultEyebrow", merged.products.noResultEyebrow),
      noResultTitle: from("productsNoResultTitle", merged.products.noResultTitle),
      noResultDescription: from("productsNoResultDescription", merged.products.noResultDescription),
      noResultResetLabel: from("productsNoResultResetLabel", merged.products.noResultResetLabel),
      filterFamilyLabel: from("productsFilterFamilyLabel", merged.products.filterFamilyLabel),
      filterRangeLabel: from("productsFilterRangeLabel", merged.products.filterRangeLabel),
      filterBrandLabel: from("productsFilterBrandLabel", merged.products.filterBrandLabel),
    },
    catalogue: {
      ...merged.catalogue,
      heroEyebrow: from("catalogueHeroEyebrow", merged.catalogue.heroEyebrow),
      heroTitle: from("catalogueHeroTitle", merged.catalogue.heroTitle),
      heroDescription: from("catalogueHeroDescription", merged.catalogue.heroDescription),
      focusEyebrow: from("catalogueFocusEyebrow", merged.catalogue.focusEyebrow),
      browseEyebrow: from("catalogueBrowseEyebrow", merged.catalogue.browseEyebrow),
      downloadLabel: from("catalogueDownloadLabel", merged.catalogue.downloadLabel),
      callLabel: from("catalogueCallLabel", merged.catalogue.callLabel),
      emailLabel: from("catalogueEmailLabel", merged.catalogue.emailLabel),
    },
    about: {
      ...merged.about,
      heroEyebrow: from("aboutHeroEyebrow", merged.about.heroEyebrow),
      heroTitle: from("aboutHeroTitle", merged.about.heroTitle),
      heroDescription: from("aboutHeroSubtitle", merged.about.heroDescription),
      primaryCtaLabel: from("aboutPrimaryCtaLabel", merged.about.primaryCtaLabel),
      secondaryCtaLabel: from("aboutSecondaryCtaLabel", merged.about.secondaryCtaLabel),
      modelEyebrow: from("aboutModelEyebrow", merged.about.modelEyebrow),
      modelTitle: from("aboutModelTitle", merged.about.modelTitle),
      modelDescription: from("aboutModelDescription", merged.about.modelDescription),
      brandsEyebrow: from("aboutBrandsEyebrow", merged.about.brandsEyebrow),
      brandsTitle: from("aboutBrandsTitle", merged.about.brandsTitle),
      brandsDescription: from("aboutBrandsDescription", merged.about.brandsDescription),
    },
    contact: {
      ...merged.contact,
      heroEyebrow: from("contactHeroEyebrow", merged.contact.heroEyebrow),
      heroTitle: from("contactHeroTitle", merged.contact.heroTitle),
      heroDescription: from("contactHeroSubtitle", merged.contact.heroDescription),
      quickContactEyebrow: from("contactQuickContactEyebrow", merged.contact.quickContactEyebrow),
      whatsappTitle: from("contactWhatsappTitle", merged.contact.whatsappTitle),
      whatsappDescription: from("contactWhatsappDescription", merged.contact.whatsappDescription),
      enquiryEyebrow: from("contactEnquiryEyebrow", merged.contact.enquiryEyebrow),
      enquiryTitle: from("contactEnquiryTitle", merged.contact.enquiryTitle),
      enquiryDescription: from("contactEnquiryDescription", merged.contact.enquiryDescription),
      enquirySentTitle: from("contactEnquirySentTitle", merged.contact.enquirySentTitle),
      enquirySentDescription: from("contactEnquirySentDescription", merged.contact.enquirySentDescription),
      enquirySubmitLabel: from("contactEnquirySubmitLabel", merged.contact.enquirySubmitLabel),
      businessHoursWeekday: from("contactBusinessHoursWeekday", merged.contact.businessHoursWeekday),
      businessHoursSunday: from("contactBusinessHoursSunday", merged.contact.businessHoursSunday),
    },
    footer: {
      ...merged.footer,
      navigateTitle: from("footerNavigateTitle", merged.footer.navigateTitle),
      storesTitle: from("footerStoresTitle", merged.footer.storesTitle),
      contactTitle: from("footerContactTitle", merged.footer.contactTitle),
      bottomCaption: from("footerBottomCaption", merged.footer.bottomCaption),
    },
  };
}

export function mapSiteContent(queryResult?: SiteContentQueryResult | null): SiteContent {
  if (!queryResult) return fallbackSiteContent;

  const rawSiteSettings = asRecord(queryResult.siteSettings);
  const rawFeaturedRanges = asRecord(queryResult.featuredRanges);
  const rawFeaturedProducts = asRecord(queryResult.featuredProducts);
  const fallback = fallbackSiteContent;

  const cataloguePages = Array.isArray(rawSiteSettings.cataloguePages)
    ? (rawSiteSettings.cataloguePages as Array<Record<string, unknown>>).map((item, index) => {
        const rowFallback = fallback.cataloguePages[index % fallback.cataloguePages.length];
        return {
          id: asString(item.id, rowFallback.id),
          title: asString(item.title, rowFallback.title),
          section: asString(item.section, rowFallback.section),
          image: asString(item.image, rowFallback.image),
        } satisfies CataloguePage;
      })
    : fallback.cataloguePages;

  const pageImageMap = resolveCataloguePageMap(cataloguePages);
  const categories = mapCategories(queryResult.categories || [], fallback.categories, pageImageMap);
  const products = mapProducts(queryResult.products || [], fallback.products);

  const familyOverview = { ...fallback.familyOverview, ...asRecord(rawSiteSettings.familyOverview) };

  // Featured IDs: siteSettings reference pickers → curator docs → hardcoded fallback
  const ssFeaturedCats = Array.isArray(rawSiteSettings.ssFeaturedCategories)
    ? (rawSiteSettings.ssFeaturedCategories as Array<Record<string, unknown>>).map((i) => asString(i.id)).filter(Boolean)
    : [];
  const ssFeaturedProds = Array.isArray(rawSiteSettings.ssFeaturedProducts)
    ? (rawSiteSettings.ssFeaturedProducts as Array<Record<string, unknown>>).map((i) => asString(i.id)).filter(Boolean)
    : [];

  const featuredCategoryIds = ssFeaturedCats.length > 0
    ? ssFeaturedCats
    : Array.isArray(rawFeaturedRanges.categoryIds)
      ? (rawFeaturedRanges.categoryIds as Array<Record<string, unknown>>).map((i) => asString(i.id)).filter(Boolean)
      : fallback.featuredCategoryIds;

  const featuredProductIds = ssFeaturedProds.length > 0
    ? ssFeaturedProds
    : Array.isArray(rawFeaturedProducts.productIds)
      ? (rawFeaturedProducts.productIds as Array<Record<string, unknown>>).map((i) => asString(i.id)).filter(Boolean)
      : fallback.featuredProductIds;

  const featuredRangesCopy: CuratorCopy = {
    eyebrow: asString(rawFeaturedRanges.eyebrow, fallback.copy.home.featuredRangesEyebrow),
    title: asString(rawFeaturedRanges.title, fallback.copy.home.featuredRangesTitle),
    description: asString(rawFeaturedRanges.description, fallback.copy.home.featuredRangesDescription),
  };
  const featuredProductsCopy: CuratorCopy = {
    eyebrow: asString(rawFeaturedProducts.eyebrow, fallback.copy.home.featuredProductsEyebrow),
    title: asString(rawFeaturedProducts.title, fallback.copy.home.featuredProductsTitle),
    description: asString(rawFeaturedProducts.description, fallback.copy.home.featuredProductsDescription),
  };

  return {
    brand: {
      ...fallback.brand,
      name: asString(rawSiteSettings.brandName, fallback.brand.name),
      shortName: asString(rawSiteSettings.brandShortName, fallback.brand.shortName),
      supportLabel: asString(rawSiteSettings.brandSupportLabel, fallback.brand.supportLabel),
      phone: asString(rawSiteSettings.phoneDisplay, fallback.brand.phone),
      phoneRaw: asString(rawSiteSettings.phoneRaw, fallback.brand.phoneRaw),
      phoneHref: asString(rawSiteSettings.phoneHref, fallback.brand.phoneHref),
      email: asString(rawSiteSettings.email, fallback.brand.email),
      emailHref: asString(rawSiteSettings.emailHref, fallback.brand.emailHref),
      whatsappHref: asString(rawSiteSettings.whatsappHref, fallback.brand.whatsappHref),
      city: asString(rawSiteSettings.city, fallback.brand.city),
      intro: asString(rawSiteSettings.intro, fallback.brand.intro),
    },
    stats: Array.isArray(rawSiteSettings.stats)
      ? (rawSiteSettings.stats as Array<Record<string, unknown>>)
          .map((item) => ({ value: asString(item.value), label: asString(item.label) }))
          .filter((item) => item.value && item.label)
      : fallback.stats,
    stores: Array.isArray(rawSiteSettings.stores)
      ? (rawSiteSettings.stores as Array<Record<string, unknown>>)
          .map((item) => ({
            name: asString(item.name),
            type: asString(item.type),
            address: asString(item.address),
            city: asString(item.city),
            mapsUrl: asString(item.mapsUrl),
          }))
          .filter((item) => item.name && item.mapsUrl)
      : fallback.stores,
    brands: asStringArray(rawSiteSettings.brands, fallback.brands),
    specializations: Array.isArray(rawSiteSettings.specializations)
      ? (rawSiteSettings.specializations as Array<Record<string, unknown>>).map((item, index) => {
          const rowFallback = fallback.specializations[index % fallback.specializations.length];
          return {
            title: asString(item.title, rowFallback.title),
            summary: asString(item.summary, rowFallback.summary),
            items: asStringArray(item.items, rowFallback.items),
          };
        })
      : fallback.specializations,
    heroMedia: Array.isArray(rawSiteSettings.heroMedia)
      ? (rawSiteSettings.heroMedia as Array<Record<string, unknown>>).map((item, index) => {
          const rowFallback = fallback.heroMedia[index % fallback.heroMedia.length];
          return {
            eyebrow: asString(item.eyebrow, rowFallback.eyebrow),
            title: asString(item.title, rowFallback.title),
            description: asString(item.description, rowFallback.description),
            image: asString(item.image, rowFallback.image),
          };
        })
      : fallback.heroMedia,
    categories,
    products,
    cataloguePages,
    catalogueFile: asString(rawSiteSettings.catalogueFile, fallback.catalogueFile),
    featuredCategoryIds,
    featuredProductIds,
    familyOverview,
    copy: mapCopy(rawSiteSettings, fallback.copy, featuredRangesCopy, featuredProductsCopy),
  };
}
