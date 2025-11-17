import "../css/index.css";
import "../css/main-audience.css";
import Header from "../components/header";
import Footer from "../components/footer";
import MainAudienceInformation from "../utils/main-audience";
import MainAudienceTextBloc from "../components/main-audience/text-bloc";
import { Link } from "react-router-dom";
function MainAudience() {
  const audienceItems = [
    {
      title: MainAudienceInformation.target_audiences.community.title,
      description:
        MainAudienceInformation.target_audiences.community.description,
      content: MainAudienceInformation.target_audiences.community.content,
      imageInfo: {
        src: MainAudienceInformation.target_audiences.community.image,
        alt: MainAudienceInformation.target_audiences.community.alt,
      },
    },
    {
      title: MainAudienceInformation.target_audiences.family_farmers.title,
      description:
        MainAudienceInformation.target_audiences.family_farmers.description,
      content: MainAudienceInformation.target_audiences.family_farmers.content,
      imageInfo: {
        src: MainAudienceInformation.target_audiences.family_farmers.image,
        alt: MainAudienceInformation.target_audiences.family_farmers.alt,
      },
    },
    {
      title: MainAudienceInformation.target_audiences.urban_residents.title,
      description:
        MainAudienceInformation.target_audiences.urban_residents.description,
      content: MainAudienceInformation.target_audiences.urban_residents.content,
      imageInfo: {
        src: MainAudienceInformation.target_audiences.urban_residents.image,
        alt: MainAudienceInformation.target_audiences.urban_residents.alt,
      },
    },
    {
      title: MainAudienceInformation.target_audiences.educational.title,
      description:
        MainAudienceInformation.target_audiences.educational.description,
      content: MainAudienceInformation.target_audiences.educational.content,
      imageInfo: {
        src: MainAudienceInformation.target_audiences.educational.image,
        alt: MainAudienceInformation.target_audiences.educational.alt,
      },
    },
  ];
  return (
    <>
      <Header headerName={MainAudienceInformation.page_title} />
      <main className="container main-audience">
        <div className="audience-wrapper">
          {audienceItems.map((item, index) => (
            <MainAudienceTextBloc
              key={index}
              title={item.title}
              description={item.description}
              content={item.content}
              imageInfo={item.imageInfo}
            />
          ))}
        </div>

        <div style={{ textAlign: "center" }} className="button-verde">
          <Link to="/forms" className="link">
            {MainAudienceInformation.perfil_button.title}
          </Link>
        </div>
      </main>

      <Footer />
    </>
  );
}

export default MainAudience;
