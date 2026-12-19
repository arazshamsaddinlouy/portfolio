import MinimalPortfolio from "./components/MinimalPortfolio";
import { personSchema } from "./data/portfolio";

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }} />
      <MinimalPortfolio />
    </>
  );
}
