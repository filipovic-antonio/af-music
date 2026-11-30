import { ThemeProvider } from "styled-components";
import { theme } from "styles/Theme";
import {
  ButtonText,
  MainTitle,
  SectionSubTitle,
  SectionTitle,
  SubText,
  Text,
} from "components/ui/Typography";
import { GlobalStyles } from "styles/Global";
import {
  ArrowLeft,
  ArrowRight,
  Heart,
  Music,
  Pause,
  Play,
  Search,
  SkipLeft,
  SkipRight,
  User,
  Volume,
} from "components/ui/Icons";

function App() {
  return (
    <ThemeProvider theme={theme}>
      <GlobalStyles></GlobalStyles>
      <MainTitle>Hello</MainTitle>
      <SectionTitle>Hello</SectionTitle>
      <SectionSubTitle>Hello</SectionSubTitle>
      <Text>Hello</Text>
      <SubText>Hello</SubText>
      <ButtonText>Hello</ButtonText>
      <Play />
      <SkipLeft />
      <SkipRight />
      <Pause />
      <Volume />
      <Music />
      <ArrowLeft />
      <ArrowRight />
      <Heart />
      <User />
      <Search />
    </ThemeProvider>
  );
}

export default App;
