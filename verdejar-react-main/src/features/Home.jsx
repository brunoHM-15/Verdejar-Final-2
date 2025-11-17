import "../css/index.css";
import "../css/home.css";
import Header from "../components/header";
import home from "../assets/imagem-home.png";
import Footer from "../components/footer";
import HomeInformation from "../utils/home";
import HomeTextBlocs from "../components/home/text-blocs";

function Home() {
  const TextBlocs = (
    <>
      <HomeTextBlocs
        title={HomeInformation.project_introduction.title}
        content={HomeInformation.project_introduction.content}
        externalAccessComponent={HomeInformation.callout_video}
      />
      <HomeTextBlocs
        title={HomeInformation.callout_project.title}
        content={HomeInformation.callout_project.content}
      />
    </>
  );
  return (
    <>
      <Header />
      <div className="container">
        <div className="home">
          <h1>{HomeInformation.page_title}</h1>
          <hr />
        </div>
        <div className="home-image">
          <img src={home} alt="Hero" className="home-image" />
        </div>
        <div className="home-text-blocs">{TextBlocs}</div>
      </div>
      <Footer />
    </>
  );
}

export default Home;
