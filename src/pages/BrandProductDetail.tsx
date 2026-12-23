import { Link, Navigate, useParams } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";
import { Button } from "@/components/ui/button";
import { getBrandBySlug } from "@/data/brandsData";
import { ArrowLeft } from "lucide-react";

const BrandProductDetail = () => {
  const { brandSlug, productSlug } = useParams<{ brandSlug: string; productSlug: string }>();
  const brand = brandSlug ? getBrandBySlug(brandSlug) : undefined;
  const product = brand?.products?.find((item) => item.slug === productSlug);

  if (!brand || !product || !product.slug) return <Navigate to={brand ? `/brands/${brand.slug}` : "/brands"} replace />;

  const canonical = `/brands/${brand.slug}/products/${product.slug}`;
  const title = product.name ?? `${brand.name} ${product.model} ${product.category}`;
  const description = `${product.description} View the ${brand.name} ${product.model} price in India and request a quote from UV Test Solutions.`;
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Product",
      name: title,
      description: product.description,
      image: product.image,
      sku: product.model,
      mpn: product.model,
      category: product.category,
      brand: { "@type": "Brand", name: brand.name },
      offers: {
        "@type": "Offer",
        url: `https://www.uvtestsolutions.com${canonical}`,
        ...(product.price !== undefined ? { price: product.price, priceCurrency: product.priceCurrency ?? "INR" } : product.priceInr !== undefined ? { price: product.priceInr, priceCurrency: "INR" } : {}),
        itemCondition: "https://schema.org/NewCondition",
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://www.uvtestsolutions.com/" },
        { "@type": "ListItem", position: 2, name: "Brands", item: "https://www.uvtestsolutions.com/brands" },
        { "@type": "ListItem", position: 3, name: brand.name, item: `https://www.uvtestsolutions.com/brands/${brand.slug}` },
        { "@type": "ListItem", position: 4, name: product.model, item: `https://www.uvtestsolutions.com${canonical}` },
      ],
    },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <SEO title={`${title} Price in India`} description={description} canonical={canonical} type="product" image={product.image} keywords={`${brand.name} ${product.model}, ${product.model} price India, ${product.name}, ${product.category}`} jsonLd={jsonLd} />
      <Header />
      <main className="flex-1 pt-24 pb-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="mb-8 flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
            <Link to="/" className="hover:text-primary">Home</Link><span aria-hidden="true">/</span>
            <Link to="/brands" className="hover:text-primary">Brands</Link><span aria-hidden="true">/</span>
            <Link to={`/brands/${brand.slug}`} className="hover:text-primary">{brand.name}</Link><span aria-hidden="true">/</span>
            <span className="text-foreground" aria-current="page">{product.model}</span>
          </nav>
          <Link to={`/brands/${brand.slug}`} className="mb-8 inline-flex items-center gap-2 text-sm text-primary hover:underline">
            <ArrowLeft className="h-4 w-4" /> All {brand.name} products
          </Link>
          <div className="grid gap-10 lg:grid-cols-2 lg:items-start">
            <div className={`flex min-h-[320px] items-center justify-center rounded-xl border border-border bg-white ${brand.slug === "tektronix" ? "h-[420px] overflow-hidden p-0" : "p-8"}`}>
              <img src={product.image} alt={`${title} product image`} width={700} height={700} className={brand.slug === "tektronix" ? "h-full w-full object-cover" : "max-h-[460px] max-w-full object-contain"} />
            </div>
            <section>
              <p className="mb-2 text-sm font-medium uppercase tracking-widest text-muted-foreground">{product.category}</p>
              <h1 className="mb-4 text-3xl font-bold md:text-4xl">{title}</h1>
              <p className="mb-6 font-mono text-sm text-muted-foreground">Model: {product.model}</p>
              <p className="mb-8 leading-relaxed text-foreground/80">{product.description}</p>
              {product.technicalSpecs && product.technicalSpecs.length > 0 && (
                <section className="mb-8" aria-labelledby="technical-specifications-heading">
                  <h2 id="technical-specifications-heading" className="mb-3 text-xl font-semibold">Technical specifications</h2>
                  <div className="overflow-hidden rounded-lg border border-border">
                    <table className="w-full border-collapse text-sm">
                      <tbody>
                        {product.technicalSpecs.map((spec) => (
                          <tr key={spec.label} className="border-b border-border last:border-b-0 even:bg-muted/40">
                            <th scope="row" className="w-[38%] px-3 py-2.5 text-left align-top font-medium text-muted-foreground sm:px-4">{spec.label}</th>
                            <td className="px-3 py-2.5 leading-relaxed text-foreground sm:px-4">{spec.value}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  <p className="mt-2 text-xs text-muted-foreground">Specifications are transcribed from the supplied HSI product catalogue. Confirm model configuration and final specifications with us before ordering.</p>
                </section>
              )}
              <div className="mb-6 rounded-lg border border-border bg-card p-5">
                <p className="text-xs uppercase tracking-widest text-muted-foreground">{product.priceCurrency === "USD" ? "Official Tektronix U.S. list price" : brand.slug === "tektronix" ? "India pricing" : "Indicative price · Excl. GST"}</p>
                <p className="mt-1 text-3xl font-bold text-primary">{product.priceCurrency === "USD" && product.price !== undefined ? `US $${product.price.toLocaleString("en-US")}` : product.priceInr !== undefined ? `₹${product.priceInr.toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}` : "Request India price"}</p>
                {product.priceNote && <p className="mt-2 text-xs text-muted-foreground">{product.priceNote}</p>}
                {product.stockQty !== undefined && <p className="mt-3 font-semibold text-primary">{product.stockQty} in stock · Available for next-day delivery</p>}
                <p className="mt-2 text-xs text-muted-foreground">{product.priceCurrency === "USD" ? "U.S. list price reference. Contact us for the final India quote, applicable taxes and confirmed delivery." : "Price is indicative and subject to confirmation. GST and availability will be confirmed with your quote."}</p>
              </div>
              {product.datasheetUrl && <p className="mb-6"><a className="font-medium text-primary underline underline-offset-4" href={product.datasheetUrl} target="_blank" rel="noreferrer">Download official product datasheet (PDF)</a></p>}
              {product.officialPriceUrl && <p className="mb-6 text-sm text-muted-foreground">Official source: <a className="text-primary underline underline-offset-4" href={product.officialPriceUrl} target="_blank" rel="noreferrer">Tektronix product pricing and specifications</a></p>}
              <div className="flex flex-wrap gap-3">
                <Button asChild><Link to="/contact">Request a quote</Link></Button>
              </div>
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default BrandProductDetail;
