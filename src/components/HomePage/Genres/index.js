import axios from "axios";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";
import { ArrowLeft, ArrowRight } from "components/ui/Icons";
import { useEffect, useRef, useState } from "react";
import { SectionSubTitle } from "components/ui/Typography";
import GenreCard from "./GenreCard";
import {
  Button,
  ButtonsWrapper,
  GenresSkeletonWrapper,
  GenresWrapper,
  TitleRow,
  Wrapper,
} from "./styled";
import Skeleton from "react-loading-skeleton";

function Genres() {
  const [genres, setGenres] = useState();
  const [isLoading, setIsLoading] = useState(false);

  const slideRef = useRef(null);

  const handlePrev = () => {
    if (!slideRef.current) return;
    slideRef.current.swiper.slidePrev();
  };
  const handleNext = () => {
    if (!slideRef.current) return;
    slideRef.current.swiper.slideNext();
  };

  useEffect(() => {
    const loadData = async () => {
      setIsLoading(true);
      const data = await axios.get("/genre");
      setGenres(data.data.data.filter((genre) => genre.name.toLowerCase() !== "svi"));
      setIsLoading(false);
    };
    loadData();
  }, []);
  return (
    <Wrapper>
      <TitleRow>
        <SectionSubTitle>Genres</SectionSubTitle>
        <ButtonsWrapper>
          <Button $withBackground width={36} height={36} onClick={handlePrev}>
            <ArrowLeft />
          </Button>
          <Button $withBackground width={36} height={36} onClick={handleNext}>
            <ArrowRight />
          </Button>
        </ButtonsWrapper>
      </TitleRow>
      <GenresWrapper>
        {isLoading &&
          [1, 2, 3, 4, 5, 6, 7, 8].map((num) => (
            <Skeleton
              wrapper={GenresSkeletonWrapper}
              key={num}
              width={220}
              height={116}
              borderRadius={25}
            />
          ))}
        {!isLoading && (
          <Swiper ref={slideRef} slidesPerView="auto" spaceBetween={20} modules={[Pagination]}>
            {genres?.map((genre) => (
              <SwiperSlide key={genre.id} style={{ width: "auto" }}>
                <GenreCard name={genre.name} $backgroundImage={genre.picture_medium} />
              </SwiperSlide>
            ))}
          </Swiper>
        )}
      </GenresWrapper>
    </Wrapper>
  );
}

export default Genres;
