export const SITE_CONTENT_QUERY = `
{
  "siteSettings": *[_type == "siteSettings" && _id == "site-settings-v1"][0]{
    brandName, brandShortName, brandSupportLabel,
    phoneDisplay, phoneRaw, phoneHref,
    email, emailHref, whatsappHref, city, intro,
    catalogueFile, brands,
    navItems[]{ href, label },
    stats[]{ value, label },
    stores[]{ name, type, address, city, mapsUrl },
    specializations[]{ title, summary, items },
    familyOverview,
    headerCtaLabel,
    homeWhyEyebrow, homeWhyTitle, homeWhyDescription,
    homeBrandsEyebrow, homeBrandsTitle, homeBrandsDescription,
    productsHeroEyebrow, productsHeroTitle, productsHeroSubtitle,
    productsSummaryTitle, productsSummaryDescription,
    productsNoResultEyebrow, productsNoResultTitle, productsNoResultDescription, productsNoResultResetLabel,
    productsFilterFamilyLabel, productsFilterRangeLabel, productsFilterBrandLabel,
    catalogueHeroEyebrow, catalogueHeroTitle, catalogueHeroDescription,
    catalogueFocusEyebrow, catalogueBrowseEyebrow,
    catalogueDownloadLabel, catalogueCallLabel, catalogueEmailLabel,
    aboutHeroEyebrow, aboutHeroTitle, aboutHeroSubtitle,
    aboutPrimaryCtaLabel, aboutSecondaryCtaLabel,
    aboutModelEyebrow, aboutModelTitle, aboutModelDescription,
    aboutBrandsEyebrow, aboutBrandsTitle, aboutBrandsDescription,
    contactHeroEyebrow, contactHeroTitle, contactHeroSubtitle,
    contactQuickContactEyebrow, contactWhatsappTitle, contactWhatsappDescription,
    contactEnquiryEyebrow, contactEnquiryTitle, contactEnquiryDescription,
    contactEnquirySentTitle, contactEnquirySentDescription, contactEnquirySubmitLabel,
    contactBusinessHoursWeekday, contactBusinessHoursSunday,
    footerNavigateTitle, footerStoresTitle, footerContactTitle, footerBottomCaption,
    "heroMedia": heroMedia[]{
      eyebrow, title, description,
      "image": image.asset->url
    },
    "cataloguePages": cataloguePages[]{
      id, title, section,
      "image": image.asset->url
    },
    "ssFeaturedCategories": featuredCategories[]->{"id": coalesce(id, slug.current)},
    "ssFeaturedProducts": featuredProducts[]->{"id": coalesce(id, _id)}
  },
  "featuredRanges": *[_type == "homepageFeaturedRanges" && _id == "homepage-featured-ranges-v1"][0]{
    eyebrow, title, description,
    "categoryIds": categories[]->{
      "id": coalesce(id, slug.current)
    }
  },
  "featuredProducts": *[_type == "homepageFeaturedProducts" && _id == "homepage-featured-products-v1"][0]{
    eyebrow, title, description,
    "productIds": products[]->{
      "id": coalesce(id, _id)
    }
  },
  "categories": *[_type == "category" && coalesce(isPublished, true) == true]
    | order(coalesce(sortOrder, 999) asc, title asc){
      "id": coalesce(id, slug.current),
      "slug": slug.current,
      code, title, subtitle, summary, badge, accent, tone, family, items, cataloguePageIds
    },
  "products": *[_type == "product" && coalesce(isPublished, true) == true]
    | order(coalesce(sortOrder, 999) asc, _updatedAt desc){
      "id": coalesce(id, _id),
      "slug": coalesce(slug.current, _id),
      name, brand, badge,
      "categoryId": coalesce(category->id, category->slug.current, category._ref),
      "categoryTitle": coalesce(category->title, category->name, ""),
      "family": coalesce(category->family, family),
      type, summary, description, features,
      specs[]{ label, value },
      tags,
      "images": images[].asset->url,
      referencePageIds
    }
}
`;
