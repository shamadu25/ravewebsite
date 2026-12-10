interface SoftwareSchemaProps {
  name: string;
  description: string;
  applicationCategory: string;
  operatingSystem?: string;
  offers?: {
    price?: string;
    priceCurrency?: string;
    priceDescription?: string;
  };
  features?: string[];
  url: string;
}

export default function SoftwareAppSchema({
  name,
  description,
  applicationCategory,
  operatingSystem = "Web, Android, iOS",
  offers,
  features = [],
  url,
}: SoftwareSchemaProps) {
  const schema: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name,
    description,
    applicationCategory,
    operatingSystem,
    url,
    author: {
      "@type": "Organization",
      name: "RaveSoft Digital Solutions",
      url: "https://ravesoftsolutions.com",
    },
    publisher: {
      "@type": "Organization",
      name: "RaveSoft Digital Solutions",
      url: "https://ravesoftsolutions.com",
    },

  };

  if (offers) {
    schema.offers = {
      "@type": "Offer",
      ...(offers.price !== undefined ? { price: offers.price } : {}),
      ...(offers.priceCurrency ? { priceCurrency: offers.priceCurrency } : {}),
      ...(offers.priceDescription ? { description: offers.priceDescription } : {}),
    };
  }

  if (features.length > 0) {
    schema.featureList = features.join(", ");
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
