import Script from "next/script"

interface SchemaMarkupProps {
  type: "organization" | "website" | "article" | "faqPage"
  data?: Record<string, unknown>
}

export function SchemaMarkup({ type, data = {} }: SchemaMarkupProps) {
  const getSchema = () => {
    switch (type) {
      case "organization":
        return {
          "@context": "https://schema.org",
          "@type": "Organization",
          name: "JuwaGame",
          url: "https://juwagame.com",
          description:
            "Your trusted source for Juwa777 casino information, guides, and downloads. Expert reviews and strategies for online casino gaming.",
          sameAs: [],
        }

      case "website":
        return {
          "@context": "https://schema.org",
          "@type": "WebSite",
          name: "JuwaGame - Juwa777 Casino Guide",
          url: "https://juwagame.com",
          description:
            "Complete guide to Juwa777 casino including downloads, reviews, withdrawal guides, and winning strategies.",
          publisher: {
            "@type": "Organization",
            name: "JuwaGame",
          },
        }

      case "article":
        return {
          "@context": "https://schema.org",
          "@type": "Article",
          headline: data.title || "",
          description: data.description || "",
          datePublished: data.datePublished || new Date().toISOString(),
          dateModified: data.dateModified || new Date().toISOString(),
          author: {
            "@type": "Organization",
            name: "JuwaGame",
          },
          publisher: {
            "@type": "Organization",
            name: "JuwaGame",
          },
        }

      case "faqPage":
        return {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: data.questions || [],
        }

      default:
        return {}
    }
  }

  const schema = getSchema()

  return (
    <Script
      id={`schema-${type}`}
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  )
}
