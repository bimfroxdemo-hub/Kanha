import { useEffect } from "react";

const Meta = ({
  title,
  description,
  keywords,
  canonical,
  ogTitle,
  ogDescription,
  ogImage,
  ogUrl,
  ogType = "website",
  twitterTitle,
  twitterDescription,
  twitterImage,
}) => {
  useEffect(() => {
    // Title
    if (title) document.title = title;

    // Helper for name meta tags
    const setMetaName = (name, content) => {
      if (!content) return;
      let tag = document.querySelector(`meta[name="${name}"]`);
      if (!tag) {
        tag = document.createElement("meta");
        tag.setAttribute("name", name);
        document.head.appendChild(tag);
      }
      tag.setAttribute("content", content);
    };

    // Helper for property meta tags (OpenGraph)
    const setMetaProperty = (property, content) => {
      if (!content) return;
      let tag = document.querySelector(`meta[property="${property}"]`);
      if (!tag) {
        tag = document.createElement("meta");
        tag.setAttribute("property", property);
        document.head.appendChild(tag);
      }
      tag.setAttribute("content", content);
    };

    // Helper for canonical
    const setCanonicalLink = (href) => {
      if (!href) return;
      let tag = document.querySelector('link[rel="canonical"]');
      if (!tag) {
        tag = document.createElement("link");
        tag.rel = "canonical";
        document.head.appendChild(tag);
      }
      tag.href = href;
    };

    // Basic SEO
    setMetaName("description", description);
    setMetaName("keywords", keywords);

    // Canonical
    setCanonicalLink(canonical);

    // OpenGraph
    setMetaProperty("og:title", ogTitle || title);
    setMetaProperty("og:description", ogDescription || description);
    setMetaProperty("og:image", ogImage);
    setMetaProperty("og:url", ogUrl || canonical);
    setMetaProperty("og:type", ogType);

    // Twitter
    setMetaName("twitter:card", "summary_large_image");
    setMetaName("twitter:title", twitterTitle || title);
    setMetaName("twitter:description", twitterDescription || description);
    setMetaName("twitter:image", twitterImage || ogImage);
  }, [
    title,
    description,
    keywords,
    canonical,
    ogTitle,
    ogDescription,
    ogImage,
    ogUrl,
    ogType,
    twitterTitle,
    twitterDescription,
    twitterImage,
  ]);

  return null;
};

export default Meta;
