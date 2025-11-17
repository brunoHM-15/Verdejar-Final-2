import "../../css/index.css";
import "../../css/about.css";
import PropTypes from "prop-types";

function AboutTextBlocs({ textInformation, imageSrc, altText, title }) {
  return (
    <>
      {title && <h2 className="project-title">{title}</h2>}
      <div className="project-section">
        <p className="project-text">{textInformation}</p>
        <img className="project-image" src={imageSrc} alt={altText} />
      </div>
    </>
  );
}

export default AboutTextBlocs;
AboutTextBlocs.propTypes = {
  textInformation: PropTypes.string.isRequired,
  imageSrc: PropTypes.string.isRequired,
  altText: PropTypes.string.isRequired,
  title: PropTypes.string,
};
