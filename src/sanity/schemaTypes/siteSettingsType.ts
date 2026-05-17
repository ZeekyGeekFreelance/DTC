import { defineArrayMember, defineField, defineType } from "sanity";

// ── Reusable array members ────────────────────────────────────────────────────

const statMember = defineArrayMember({
  name: "statItem",
  type: "object",
  fields: [
    defineField({ name: "value", title: "Value", type: "string", validation: (R) => R.required() }),
    defineField({ name: "label", title: "Label", type: "string", validation: (R) => R.required() }),
  ],
  preview: { select: { title: "value", subtitle: "label" } },
});

const storeMember = defineArrayMember({
  name: "storeItem",
  type: "object",
  fields: [
    defineField({ name: "name", title: "Name", type: "string", validation: (R) => R.required() }),
    defineField({ name: "type", title: "Type", type: "string", validation: (R) => R.required() }),
    defineField({ name: "address", title: "Address", type: "text", rows: 3, validation: (R) => R.required() }),
    defineField({ name: "city", title: "City", type: "string", validation: (R) => R.required() }),
    defineField({ name: "mapsUrl", title: "Google Maps URL", type: "url", validation: (R) => R.required() }),
  ],
  preview: { select: { title: "name", subtitle: "city" } },
});

const specializationMember = defineArrayMember({
  name: "specializationItem",
  type: "object",
  fields: [
    defineField({ name: "title", title: "Title", type: "string", validation: (R) => R.required() }),
    defineField({ name: "summary", title: "Summary", type: "text", rows: 3, validation: (R) => R.required() }),
    defineField({
      name: "items",
      title: "Bullet Points",
      type: "array",
      of: [defineArrayMember({ type: "string" })],
      validation: (R) => R.required().min(1),
    }),
  ],
  preview: { select: { title: "title" } },
});

const heroMediaMember = defineArrayMember({
  name: "heroMediaItem",
  type: "object",
  fields: [
    defineField({ name: "eyebrow", title: "Eyebrow Label", type: "string", validation: (R) => R.required() }),
    defineField({ name: "title", title: "Title", type: "string", validation: (R) => R.required() }),
    defineField({ name: "description", title: "Description", type: "text", rows: 3, validation: (R) => R.required() }),
    defineField({
      name: "image",
      title: "Image",
      type: "image",
      options: { hotspot: true },
      fields: [defineField({ name: "alt", title: "Alt Text", type: "string" })],
      validation: (R) => R.required(),
    }),
  ],
  preview: { select: { title: "title", subtitle: "eyebrow", media: "image" } },
});

const cataloguePageMember = defineArrayMember({
  name: "cataloguePageItem",
  type: "object",
  fields: [
    defineField({ name: "id", title: "Page ID", type: "string", validation: (R) => R.required() }),
    defineField({ name: "title", title: "Title", type: "string", validation: (R) => R.required() }),
    defineField({ name: "section", title: "Section Label", type: "string", validation: (R) => R.required() }),
    defineField({
      name: "image",
      title: "Image",
      type: "image",
      options: { hotspot: true },
      validation: (R) => R.required(),
    }),
  ],
  preview: { select: { title: "title", subtitle: "id", media: "image" } },
});

// ── Schema ────────────────────────────────────────────────────────────────────

export default defineType({
  name: "siteSettings",
  title: "Site Settings",
  type: "document",

  groups: [
    { name: "brand",     title: "Brand & Identity",  default: true },
    { name: "home",      title: "Home Page" },
    { name: "products",  title: "Products Page" },
    { name: "catalogue", title: "Catalogue Page" },
    { name: "about",     title: "About Page" },
    { name: "contact",   title: "Contact Page" },
    { name: "footer",    title: "Footer" },
  ],

  fieldsets: [
    { name: "brandCore",       title: "Core Brand Info",          options: { collapsible: true, collapsed: false } },
    { name: "brandContact",    title: "Contact & Links",          options: { collapsible: true, collapsed: false } },
    { name: "heroSection",     title: "Hero Carousel",            options: { collapsible: true, collapsed: false } },
    { name: "featuredRanges",  title: "Featured Ranges Section",  options: { collapsible: true, collapsed: false } },
    { name: "featuredProducts",title: "Featured Products Section", options: { collapsible: true, collapsed: false } },
    { name: "whySection",      title: "Why DTC Section",          options: { collapsible: true, collapsed: false } },
    { name: "brandsSection",   title: "Brands & Locations",       options: { collapsible: true, collapsed: false } },
  ],

  fields: [
    // ── Brand & Identity ──────────────────────────────────────────────────
    defineField({ name: "brandName",         title: "Brand Name",           type: "string", group: "brand", fieldset: "brandCore", validation: (R) => R.required() }),
    defineField({ name: "brandShortName",    title: "Short Name / Initials", type: "string", group: "brand", fieldset: "brandCore", validation: (R) => R.required() }),
    defineField({ name: "brandSupportLabel", title: "Support Label (sub-header)", type: "string", group: "brand", fieldset: "brandCore" }),
    defineField({ name: "city",              title: "City",                 type: "string", group: "brand", fieldset: "brandCore", validation: (R) => R.required() }),
    defineField({ name: "intro",             title: "Brand Intro (footer)", type: "text", rows: 3, group: "brand", fieldset: "brandCore", validation: (R) => R.required() }),

    defineField({ name: "phoneDisplay", title: "Phone (Display)",       type: "string", group: "brand", fieldset: "brandContact", validation: (R) => R.required() }),
    defineField({ name: "phoneRaw",     title: "Phone (Raw, no spaces)", type: "string", group: "brand", fieldset: "brandContact", validation: (R) => R.required() }),
    defineField({ name: "phoneHref",    title: "Phone Href (tel:…)",    type: "string", group: "brand", fieldset: "brandContact", validation: (R) => R.required() }),
    defineField({ name: "email",        title: "Email",                 type: "string", group: "brand", fieldset: "brandContact", validation: (R) => R.required().email() }),
    defineField({ name: "emailHref",    title: "Email Href (mailto:…)", type: "string", group: "brand", fieldset: "brandContact", validation: (R) => R.required() }),
    defineField({ name: "whatsappHref", title: "WhatsApp Href",         type: "url",    group: "brand", fieldset: "brandContact", validation: (R) => R.required() }),

    defineField({
      name: "navItems",
      title: "Navigation Items",
      type: "array",
      of: [
        defineArrayMember({
          type: "object",
          fields: [
            defineField({ name: "href",  title: "Path",  type: "string", validation: (R) => R.required() }),
            defineField({ name: "label", title: "Label", type: "string", validation: (R) => R.required() }),
          ],
          preview: { select: { title: "label", subtitle: "href" } },
        }),
      ],
      group: "brand",
      validation: (R) => R.required().min(1),
    }),
    defineField({ name: "brands",          title: "Stocked Brands",           type: "array", of: [defineArrayMember({ type: "string" })], group: "brand", validation: (R) => R.required().min(1) }),
    defineField({ name: "stats",           title: "Stats (hero numbers)",     type: "array", of: [statMember], group: "brand", validation: (R) => R.required().min(1) }),
    defineField({ name: "stores",          title: "Store Locations",          type: "array", of: [storeMember], group: "brand", validation: (R) => R.required().min(1) }),
    defineField({ name: "specializations", title: "Supply Roles (Why DTC cards)", type: "array", of: [specializationMember], group: "brand", validation: (R) => R.required().min(1) }),

    // ── Home Page ─────────────────────────────────────────────────────────
    defineField({ name: "heroMedia", title: "Hero Carousel Slides", type: "array", of: [heroMediaMember], group: "home", fieldset: "heroSection", validation: (R) => R.required().min(1) }),

    // Featured Ranges — copy + category picker
    defineField({ name: "homeFeaturedRangesEyebrow",     title: "Eyebrow Label",  type: "string", group: "home", fieldset: "featuredRanges" }),
    defineField({ name: "homeFeaturedRangesTitle",       title: "Title",          type: "string", group: "home", fieldset: "featuredRanges" }),
    defineField({ name: "homeFeaturedRangesDescription", title: "Description",    type: "text", rows: 2, group: "home", fieldset: "featuredRanges" }),
    defineField({
      name: "featuredCategories",
      title: "Featured Categories",
      description: "Pick categories to show in the Featured Ranges section. Drag to reorder.",
      type: "array",
      of: [
        defineArrayMember({
          type: "reference",
          to: [{ type: "category" }],
          weak: true,
          options: { disableNew: true, filter: "coalesce(isPublished, true) == true" },
        }),
      ],
      group: "home",
      fieldset: "featuredRanges",
      validation: (R) => R.unique(),
    }),

    // Featured Products — copy + product picker
    defineField({ name: "homeFeaturedProductsEyebrow",     title: "Eyebrow Label", type: "string", group: "home", fieldset: "featuredProducts" }),
    defineField({ name: "homeFeaturedProductsTitle",       title: "Title",         type: "string", group: "home", fieldset: "featuredProducts" }),
    defineField({ name: "homeFeaturedProductsDescription", title: "Description",   type: "text", rows: 2, group: "home", fieldset: "featuredProducts" }),
    defineField({
      name: "featuredProducts",
      title: "Featured Products",
      description: "Pick products to show in the Featured Products section. Drag to reorder.",
      type: "array",
      of: [
        defineArrayMember({
          type: "reference",
          to: [{ type: "product" }],
          weak: true,
          options: { disableNew: true, filter: "coalesce(isPublished, true) == true" },
        }),
      ],
      group: "home",
      fieldset: "featuredProducts",
      validation: (R) => R.unique(),
    }),

    defineField({ name: "homeWhyEyebrow",     title: "Why DTC — Eyebrow",     type: "string", group: "home", fieldset: "whySection" }),
    defineField({ name: "homeWhyTitle",       title: "Why DTC — Title",       type: "string", group: "home", fieldset: "whySection" }),
    defineField({ name: "homeWhyDescription", title: "Why DTC — Description", type: "text", rows: 3, group: "home", fieldset: "whySection" }),

    defineField({ name: "homeBrandsEyebrow",     title: "Brands Section — Eyebrow",     type: "string", group: "home", fieldset: "brandsSection" }),
    defineField({ name: "homeBrandsTitle",       title: "Brands Section — Title",       type: "string", group: "home", fieldset: "brandsSection" }),
    defineField({ name: "homeBrandsDescription", title: "Brands Section — Description", type: "text", rows: 3, group: "home", fieldset: "brandsSection" }),

    // ── Products Page ─────────────────────────────────────────────────────
    defineField({ name: "productsHeroEyebrow",        title: "Products — Eyebrow",           type: "string", group: "products" }),
    defineField({ name: "productsHeroTitle",          title: "Products — Hero Title",         type: "string", group: "products" }),
    defineField({ name: "productsHeroSubtitle",       title: "Products — Hero Subtitle",      type: "text", rows: 3, group: "products" }),
    defineField({ name: "productsSummaryTitle",       title: "Products — Summary Card Title", type: "string", group: "products" }),
    defineField({ name: "productsSummaryDescription", title: "Products — Summary Card Body",  type: "text", rows: 3, group: "products" }),
    defineField({ name: "productsNoResultEyebrow",    title: "No Results — Eyebrow",          type: "string", group: "products" }),
    defineField({ name: "productsNoResultTitle",      title: "No Results — Title",            type: "string", group: "products" }),
    defineField({ name: "productsNoResultDescription",title: "No Results — Description",      type: "text", rows: 3, group: "products" }),
    defineField({ name: "productsNoResultResetLabel", title: "No Results — Reset Button",     type: "string", group: "products" }),
    defineField({ name: "productsFilterFamilyLabel",  title: "Filter Label — Family",         type: "string", group: "products" }),
    defineField({ name: "productsFilterRangeLabel",   title: "Filter Label — Range",          type: "string", group: "products" }),
    defineField({ name: "productsFilterBrandLabel",   title: "Filter Label — Brand",          type: "string", group: "products" }),

    defineField({
      name: "familyOverview",
      title: "Family Overview Descriptions",
      description: "Shown as the products page subtitle when a family filter is active.",
      type: "object",
      group: "products",
      fields: [
        defineField({ name: "hardware",    title: "Hardware",    type: "text", rows: 2 }),
        defineField({ name: "electrical",  title: "Electrical",  type: "text", rows: 2 }),
        defineField({ name: "structure",   title: "Structure",   type: "text", rows: 2 }),
        defineField({ name: "materials",   title: "Materials",   type: "text", rows: 2 }),
        defineField({ name: "accessories", title: "Accessories", type: "text", rows: 2 }),
      ],
    }),

    // ── Catalogue Page ────────────────────────────────────────────────────
    defineField({ name: "catalogueFile",          title: "Catalogue PDF URL",          type: "string", group: "catalogue", validation: (R) => R.required() }),
    defineField({ name: "cataloguePages",         title: "Catalogue Pages",            type: "array", of: [cataloguePageMember], group: "catalogue", validation: (R) => R.required().min(1) }),
    defineField({ name: "catalogueHeroEyebrow",   title: "Catalogue — Eyebrow",        type: "string", group: "catalogue" }),
    defineField({ name: "catalogueHeroTitle",     title: "Catalogue — Hero Title",     type: "string", group: "catalogue" }),
    defineField({ name: "catalogueHeroDescription",title: "Catalogue — Hero Description", type: "text", rows: 3, group: "catalogue" }),
    defineField({ name: "catalogueFocusEyebrow",  title: "Catalogue — Focus Eyebrow",  type: "string", group: "catalogue" }),
    defineField({ name: "catalogueBrowseEyebrow", title: "Catalogue — Browse Eyebrow", type: "string", group: "catalogue" }),
    defineField({ name: "catalogueDownloadLabel", title: "Catalogue — Download Button",type: "string", group: "catalogue" }),
    defineField({ name: "catalogueCallLabel",     title: "Catalogue — Call Button",    type: "string", group: "catalogue" }),
    defineField({ name: "catalogueEmailLabel",    title: "Catalogue — Email Button",   type: "string", group: "catalogue" }),

    // ── About Page ────────────────────────────────────────────────────────
    defineField({ name: "aboutHeroEyebrow",       title: "About — Eyebrow",            type: "string", group: "about" }),
    defineField({ name: "aboutHeroTitle",         title: "About — Hero Title",         type: "string", group: "about" }),
    defineField({ name: "aboutHeroSubtitle",      title: "About — Hero Subtitle",      type: "text", rows: 3, group: "about" }),
    defineField({ name: "aboutPrimaryCtaLabel",   title: "About — Primary CTA",        type: "string", group: "about" }),
    defineField({ name: "aboutSecondaryCtaLabel", title: "About — Secondary CTA",      type: "string", group: "about" }),
    defineField({ name: "aboutModelEyebrow",      title: "About — Model Eyebrow",      type: "string", group: "about" }),
    defineField({ name: "aboutModelTitle",        title: "About — Model Title",        type: "string", group: "about" }),
    defineField({ name: "aboutModelDescription",  title: "About — Model Description",  type: "text", rows: 3, group: "about" }),
    defineField({ name: "aboutBrandsEyebrow",     title: "About — Brands Eyebrow",     type: "string", group: "about" }),
    defineField({ name: "aboutBrandsTitle",       title: "About — Brands Title",       type: "string", group: "about" }),
    defineField({ name: "aboutBrandsDescription", title: "About — Brands Description", type: "text", rows: 3, group: "about" }),

    // ── Contact Page ──────────────────────────────────────────────────────
    defineField({ name: "contactHeroEyebrow",           title: "Contact — Eyebrow",               type: "string", group: "contact" }),
    defineField({ name: "contactHeroTitle",             title: "Contact — Hero Title",            type: "string", group: "contact" }),
    defineField({ name: "contactHeroSubtitle",          title: "Contact — Hero Subtitle",         type: "text", rows: 3, group: "contact" }),
    defineField({ name: "contactQuickContactEyebrow",   title: "Contact — Quick Contact Eyebrow", type: "string", group: "contact" }),
    defineField({ name: "contactWhatsappTitle",         title: "Contact — WhatsApp Title",        type: "string", group: "contact" }),
    defineField({ name: "contactWhatsappDescription",   title: "Contact — WhatsApp Description",  type: "text", rows: 3, group: "contact" }),
    defineField({ name: "contactEnquiryEyebrow",        title: "Contact — Enquiry Eyebrow",       type: "string", group: "contact" }),
    defineField({ name: "contactEnquiryTitle",          title: "Contact — Enquiry Title",         type: "string", group: "contact" }),
    defineField({ name: "contactEnquiryDescription",    title: "Contact — Enquiry Description",   type: "text", rows: 3, group: "contact" }),
    defineField({ name: "contactEnquirySentTitle",      title: "Contact — Sent Title",            type: "string", group: "contact" }),
    defineField({ name: "contactEnquirySentDescription",title: "Contact — Sent Description",      type: "text", rows: 3, group: "contact" }),
    defineField({ name: "contactEnquirySubmitLabel",    title: "Contact — Submit Button",         type: "string", group: "contact" }),
    defineField({ name: "contactBusinessHoursWeekday",  title: "Business Hours — Weekday",        type: "string", group: "contact" }),
    defineField({ name: "contactBusinessHoursSunday",   title: "Business Hours — Sunday",         type: "string", group: "contact" }),

    // ── Footer ────────────────────────────────────────────────────────────
    defineField({ name: "headerCtaLabel",      title: "Header CTA Button Label",   type: "string", group: "footer" }),
    defineField({ name: "footerNavigateTitle", title: "Footer — Navigate Heading", type: "string", group: "footer" }),
    defineField({ name: "footerStoresTitle",   title: "Footer — Stores Heading",   type: "string", group: "footer" }),
    defineField({ name: "footerContactTitle",  title: "Footer — Contact Heading",  type: "string", group: "footer" }),
    defineField({ name: "footerBottomCaption", title: "Footer — Bottom Caption",   type: "string", group: "footer" }),
  ],
});
