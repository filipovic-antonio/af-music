import PropTypes from "prop-types";
import { Wrapper } from "./styled";
import { SectionSubTitle } from "components/ui/Typography";

function GenreCard({ $backgroundImage, name }) {
  return (
    <Wrapper $backgroundImage={$backgroundImage}>
      <SectionSubTitle>{name}</SectionSubTitle>
    </Wrapper>
  );
}

GenreCard.propTypes = {
  $backgroundImage: PropTypes.string,
  name: PropTypes.string,
};

export default GenreCard;
