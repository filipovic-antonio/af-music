import { Hero, Genres, Artists } from "components/HomePage";
import { ContentWrapper, GreyTitle, TrendsAndArtistSection } from "./styled";
import { SectionTitle } from "components/ui/Typography";
//Import Swiper styles
import "swiper/css";
import "swiper/css/pagination";
import { useEffect, useState } from "react";
import axios from "axios";

function Home() {
  const [chart, setChart] = useState();
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const loadData = async () => {
      setIsLoading(true);
      const data = await axios.get("/chart");
      setChart(data.data);
      setIsLoading(false);
    };
    loadData();
  }, []);
  return (
    <ContentWrapper>
      <Hero />
      <Genres />
      <TrendsAndArtistSection>
        <div>
          <GreyTitle>Global</GreyTitle>
          <SectionTitle>Trading right now</SectionTitle>
          <div>songs table</div>
        </div>
        <aside>
          <GreyTitle>Global</GreyTitle>
          <SectionTitle>Top Artists</SectionTitle>
          <Artists isLoading={isLoading} artists={chart?.artists.data} />
        </aside>
      </TrendsAndArtistSection>
    </ContentWrapper>
  );
}

export default Home;
