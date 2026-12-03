import PropTypes from "prop-types";
import { Wrapper, Image, ArtistName } from "./styled";

function ArtistsCard({ $image, name }) {
  return (
    <Wrapper>
      <Image src={$image} alt={`${name}'s photo`} />
      <ArtistName>{name}</ArtistName>
    </Wrapper>
  );
}

ArtistsCard.propTypes = {
  image: PropTypes.string,

  name: PropTypes.string,
};

export default ArtistsCard;
