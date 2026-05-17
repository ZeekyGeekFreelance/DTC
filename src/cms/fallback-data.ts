import {
  BRAND,
  BRANDS,
  CATALOGUE_FILE,
  CATALOGUE_PAGES,
  CATEGORIES,
  FEATURED_CATEGORY_IDS,
  FEATURED_PRODUCT_IDS,
  FAMILY_OVERVIEW,
  HERO_MEDIA,
  PRODUCTS,
  SPECIALIZATIONS,
  STATS,
  STORES,
} from "../data/site";
import type { PageCopy, SiteContent } from "./types";

const fallbackCopy: PageCopy = {
  headerNavItems: [
    { href: "/", label: "Home" },
    { href: "/products", label: "Products" },
    { href: "/catalogue", label: "Catalogue" },
    { href: "/about", label: "About" },
    { href: "/contact", label: "Contact" },
  ],
  headerCtaLabel: "Get a quote",
  home: {
    featuredRangesEyebrow: "Featured ranges",
    featuredRangesTitle: "Core ranges buyers check first.",
    featuredRangesDescription:
      "Quick visual access to recliners, leg collections, trims, and workshop essentials.",
    featuredProductsEyebrow: "Featured products",
    featuredProductsTitle: "Selected stock highlights.",
    featuredProductsDescription:
      "Open key items for photos, features, and contact-ready product details.",
    whyEyebrow: "Why Dharamdas Trading Company",
    whyTitle: "A supply partner built around workshop demand.",
    whyDescription:
      "Dharamdas Trading Company supports repeat buying, replacement needs, and project-led sourcing across sofa hardware and upholstery supplies.",
    brandsEyebrow: "Brands and locations",
    brandsTitle: "Trusted lines with two Bengaluru touchpoints.",
    brandsDescription:
      "Dharamdas Trading Company serves walk-in buyers, workshop restocking, and project enquiries from its store and warehouse locations.",
  },
  products: {
    heroEyebrow: "Product catalogue",
    heroTitle: "Browse by range, brand, and application.",
    heroDescription:
      "Explore recliner hardware, legs, trims, tools, springs, and workshop supplies from Dharamdas Trading Company with photo-led product detail views.",
    summaryTitle: "Browse stock by family, range, and brand.",
    summaryDescription:
      "Review the live Dharamdas Trading Company range, narrow by application, and open any item for photos, features, and enquiry details.",
    noResultEyebrow: "No matches",
    noResultTitle: "Try a broader selection.",
    noResultDescription:
      "No products match this combination. Clear one or more filters to return to the wider stocked range.",
    noResultResetLabel: "Reset and view all",
    filterFamilyLabel: "Family",
    filterRangeLabel: "Range",
    filterBrandLabel: "Brand",
  },
  catalogue: {
    heroEyebrow: "Catalogue",
    heroTitle: "Browse the printed range from cover to contact details.",
    heroDescription:
      "Review recliners, trims, tools, legs, and workshop supplies from the Dharamdas Trading Company brochure before you download or enquire.",
    focusEyebrow: "Focus spread",
    browseEyebrow: "Browse spreads",
    downloadLabel: "Download brochure",
    callLabel: "Call for stock check",
    emailLabel: "Email enquiry",
  },
  about: {
    heroEyebrow: "About DTC",
    heroTitle: "A long-running Bengaluru source for sofa hardware and upholstery supplies.",
    heroDescription:
      "Dharamdas Trading Company serves workshops, furniture makers, and repeat buyers with stocked ranges, brand-backed products, and direct support.",
    primaryCtaLabel: "Explore products",
    secondaryCtaLabel: "Contact the team",
    modelEyebrow: "Business model",
    modelTitle: "Three supply roles that shape the business.",
    modelDescription:
      "These strengths define how Dharamdas Trading Company manages working inventory, stocked brands, and day-to-day service for repeat buyers.",
    brandsEyebrow: "Stocked brands",
    brandsTitle: "Trusted names already familiar to furniture workshops.",
    brandsDescription:
      "The Dharamdas Trading Company range covers everyday upholstery materials alongside specialist hardware, fittings, and support products.",
  },
  contact: {
    heroEyebrow: "Contact Us",
    heroTitle: "Speak with the team for stock checks, product guidance, and store visits.",
    heroDescription:
      "Reach Dharamdas Trading Company by Phone, WhatsApp, Email, or an enquiry message with the product range you need.",
    quickContactEyebrow: "Quick contact",
    whatsappTitle: "WhatsApp enquiries",
    whatsappDescription: "Quick checks for stock, brands, and product photos.",
    enquiryEyebrow: "WhatsApp enquiry",
    enquiryTitle: "Send an enquiry",
    enquiryDescription:
      "Share the product range, quantity, and any sizing or finish notes.",
    enquirySentTitle: "WhatsApp message ready",
    enquirySentDescription:
      "If WhatsApp did not open, you can still message the team directly.",
    enquirySubmitLabel: "Send WhatsApp enquiry",
    businessHoursWeekday: "Monday to Saturday: 9am to 8pm",
    businessHoursSunday: "Sunday: 10am to 5pm",
  },
  footer: {
    navigateTitle: "Navigate",
    storesTitle: "Stores",
    contactTitle: "Contact",
    bottomCaption: "Sofa hardware, trims, and workshop materials | Bengaluru.",
  },
};

export const fallbackSiteContent: SiteContent = {
  brand: BRAND,
  stats: STATS,
  stores: STORES,
  brands: BRANDS,
  specializations: SPECIALIZATIONS,
  heroMedia: HERO_MEDIA,
  categories: CATEGORIES,
  products: PRODUCTS,
  cataloguePages: CATALOGUE_PAGES,
  catalogueFile: CATALOGUE_FILE,
  featuredCategoryIds: FEATURED_CATEGORY_IDS,
  featuredProductIds: FEATURED_PRODUCT_IDS,
  familyOverview: FAMILY_OVERVIEW,
  copy: fallbackCopy,
};

