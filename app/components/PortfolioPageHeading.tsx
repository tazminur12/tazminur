export default function PortfolioPageHeading({
  title, accent, description,
}: { title: string; accent: string; description: string }) {
  return (
    <header className="portfolio-page-heading" data-intro>
      <h1>{title} <em>{accent}</em></h1>
      <p>{description}</p>
    </header>
  );
}
