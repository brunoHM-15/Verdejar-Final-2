import PropTypes from "prop-types";
import "../../css/main-audience.css";
import "../../css/index.css";
function MainAudienceTextBloc({ title, description, content, imageInfo }) {
  return (
    <div className="audience-item">
      <div className="image">
        <h5>{title}</h5>
        <img
          src={imageInfo.src}
          alt={imageInfo.alt}
          className="main-audience-img"
        />
      </div>
      <h6>{description}</h6>
      <p>{content}</p>
    </div>
  );
}

MainAudienceTextBloc.propTypes = {
  title: PropTypes.string.isRequired,
  description: PropTypes.string.isRequired,
  content: PropTypes.string.isRequired,
  imageInfo: PropTypes.shape({
    src: PropTypes.string.isRequired,
    alt: PropTypes.string.isRequired,
  }).isRequired,
};

export default MainAudienceTextBloc;
