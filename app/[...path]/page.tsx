import type { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";
import { Suspense } from "react";
import { DirectoryPage, ListingPage, railRoot, transloadRoot } from "../components/directories";
import { Comparison, Customers, CustomerStory, Platform, ProductPage, SolutionPage } from "../components/marketing";
import { Company, Technology, Integrations, ResourcePage } from "../components/resources";
import { listings } from "../content/directory";
import { productHref, products, solutions } from "../content/platform";
import { stories, storyHref } from "../content/stories";

const entries = new Map(listings.map((entry) => [entry.path, entry]));
const fixedRoutes = new Map([
  ["/technology", "Technology"],
  ["/platform", "Rebulk Platform"],
  [transloadRoot, "Transload Facility Directory"],
  [`${transloadRoot}/canada`, "Canada Transload Facility Directory"],
  [railRoot, "Rail Service Providers"],
  ["/customer-stories", "Customer Stories"],
  ["/resources", "Resources"],
  ["/blog", "Blog & Whitepapers"],
  ["/tools", "Free Rail & Bulk Tools"],
  ["/conferences", "Industry Conferences"],
  ["/for-shippers", "Rebulk for Shippers"],
  ["/about", "About Rebulk"],
  ["/brand", "Brand & Press"],
  ["/security", "Security"],
  ["/contact", "Book a Demo"],
  ["/integrations/hardware", "Hardware Integrations"],
  ["/integrations/software", "Software Integrations"],
  ["/compare/transload-software", "Compare Transload Software"],
  ["/compare/railtrac-alternative", "RAILTRAC Alternative"],
  ["/compare/steelroads-alternative", "Steelroads Alternative"],
]);

const regionAliases = new Map(listings.map(({ kind, path, region }) => [
  path.slice(0, path.lastIndexOf("/")),
  `${kind === "rail" ? railRoot : transloadRoot}?region=${region}`,
]));

const solutionRoutes = new Map(solutions.map((solution) => [`/solutions/${solution.slug}`, solution]));
const storyRoutes = new Map(stories.map((story) => [storyHref(story.slug), story]));
const productRoutes = new Map(products.map((product) => [productHref(product.slug), product]));

type Props = { params: Promise<{ path: string[] }> };

export function generateStaticParams() {
  const curatedDetails = [
    "/transload-facilities/alabama/savage-services",
    "/rail-service-providers/alabama/alabama-railcar-services-inc",
  ];
  return [...fixedRoutes.keys(), ...solutionRoutes.keys(), ...storyRoutes.keys(), ...productRoutes.keys(), ...curatedDetails].map((key) => ({ path: key.slice(1).split("/") }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const url = `/${(await params).path.join("/")}`;
  const solution = solutionRoutes.get(url);
  const story = storyRoutes.get(url);
  const product = productRoutes.get(url);
  const entry = entries.get(url);
  if (solution) return { title: solution.name, description: solution.intro };
  if (story) return { title: `${story.name} Customer Story`, description: story.summary };
  if (product) return { title: product.name, description: product.description };
  if (entry) return { title: `${entry.name} in ${entry.city}, ${entry.region}`, description: `View the available directory details for ${entry.name} in ${entry.city}, ${entry.region}.` };
  return { title: fixedRoutes.get(url) };
}

async function RoutedPage({ params }: Props) {
  const url = `/${(await params).path.join("/")}`;
  const redirectTo = regionAliases.get(url);
  if (redirectTo) permanentRedirect(redirectTo);

  const entry = entries.get(url);
  if (entry) return <ListingPage entry={entry} />;

  const solution = solutionRoutes.get(url);
  if (solution) return <SolutionPage solution={solution} />;

  const story = storyRoutes.get(url);
  if (story) return <CustomerStory story={story} />;

  const product = productRoutes.get(url);
  if (product) return <ProductPage product={product} />;

  switch (url) {
    case "/technology": return <Technology />;
    case "/platform": return <Platform />;
    case transloadRoot: return <DirectoryPage kind="transload" />;
    case `${transloadRoot}/canada`: return <DirectoryPage kind="transload" canada />;
    case railRoot: return <DirectoryPage kind="rail" />;
    case "/customer-stories": return <Customers />;
    case "/resources": case "/blog": case "/tools": case "/conferences": case "/for-shippers":
      return <ResourcePage page={url.slice(1)} />;
    case "/about": case "/brand": case "/security": case "/contact":
      return <Company page={url.slice(1)} />;
    case "/integrations/hardware": return <Integrations type="hardware" />;
    case "/integrations/software": return <Integrations type="software" />;
    case "/compare/transload-software": return <Comparison />;
    case "/compare/railtrac-alternative": case "/compare/steelroads-alternative":
      return <Comparison alternative={url.slice("/compare/".length)} />;
    default: notFound();
  }
}

export default function Page({ params }: Props) {
  return <Suspense fallback={<div className="shell compact" role="status">Loading page…</div>}><RoutedPage params={params} /></Suspense>;
}
