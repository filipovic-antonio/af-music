import { Hero } from "components/HomePage";
import { ContentWrapper } from "./styled";

function Home() {
  return (
    <ContentWrapper>
      <Hero />
      <div>Genres</div>
      <aside>Songs Table</aside>
    </ContentWrapper>
  );
}

export default Home;
