import { Swiper, SwiperSlide } from "swiper/react";
import PropTypes from "prop-types";
import { Pagination } from "swiper/modules";
import { ArtistSkeletonWrapper, ArtistsWrapper, Wrapper } from "./styled";
import Skeleton from "react-loading-skeleton";
import ArtistsCard from "./ArtistCard";

function Artists({ isLoading, artists }) {
  return (
    <Wrapper>
      <ArtistsWrapper>
        {isLoading &&
          [1, 2, 3, 4, 5, 6, 7, 8].map((num) => (
            <Skeleton
              wrapper={ArtistSkeletonWrapper}
              key={num}
              width={220}
              height={116}
              borderRadius={25}
            />
          ))}
        {!isLoading && (
          <Swiper slidesPerView="auto" spaceBetween={20} modules={[Pagination]}>
            {artists?.map((genre) => (
              <SwiperSlide key={genre.id} style={{ width: "auto" }}>
                <ArtistsCard name={genre.name} $image={genre.picture_medium} />
              </SwiperSlide>
            ))}
          </Swiper>
        )}
      </ArtistsWrapper>
    </Wrapper>
  );
}

Artists.propTypes = {
  isLoading: PropTypes.bool,
  artists: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.number,
      name: PropTypes.string,
      picture_medium: PropTypes.string,
    }),
  ),
};
export default Artists;
