import Header from "../components/header";
import "../css/index.css";
import "../css/about.css";
import Footer from "../components/footer";
import AboutTextInformation from "../utils/about";
import AboutTextBlocs from "../components/about/texts-blocs";
import AboutImage1 from "../assets/sobre1.png";
import AboutImage2 from "../assets/sobre2.png";
import AboutImage3 from "../assets/sobre3.png";
import AboutImage4 from "../assets/sobre4.png";
import AboutImage5 from "../assets/sobre5.png";
import equipe from "../assets/equipe.png";

function About() {
  //TODO: Melhorar a constante com reusability
  const textBlocs = [
    {
      textInformation: AboutTextInformation.text_information.start_point,
      imageSrc: AboutImage1,
      altText: "Ilustração sobre o projeto",
    },
    {
      textInformation: AboutTextInformation.text_information.motivation,
      imageSrc: AboutImage2,
      altText: "Ilustração sobre o projeto",
    },
    {
      textInformation: AboutTextInformation.text_information.implementation,
      imageSrc: AboutImage3,
      altText: "Ilustração sobre o projeto",
    },
    {
      textInformation: AboutTextInformation.text_information.goals,
      imageSrc: AboutImage4,
      altText: "Ilustração sobre o projeto",
    },
    {
      textInformation: AboutTextInformation.text_information.summary,
      imageSrc: AboutImage5,
      altText: "Ilustração sobre o projeto",
    },
    {
      textInformation: AboutTextInformation.text_information.team,
      imageSrc: equipe,
      altText: "Ilustração sobre o projeto",
      title: AboutTextInformation.secondary_titles.team_title,
    },
  ];

  return (
    <>
      <Header headerName={AboutTextInformation.page_title} />
      <main className="sobre-main">
        <div className="project-content-container">
          {textBlocs.map((bloc, index) => (
            <AboutTextBlocs
              key={index}
              textInformation={bloc.textInformation}
              imageSrc={bloc.imageSrc}
              altText={bloc.altText}
              title={bloc?.title}
            />
          ))}
        </div>
      </main>
      <Footer />
    </>
  );
}

export default About;
