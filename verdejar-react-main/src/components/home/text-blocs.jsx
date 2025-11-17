import "../../css/index.css";
import "../../css/home.css";
import PropTypes from "prop-types";

function HomeTextBlocs({ title, content, externalAccessComponent }) {
  return (
    <div className="home">
      <h2>{title}</h2>
      <p>{content}</p>
      {externalAccessComponent && (
        <a
          href={externalAccessComponent?.url}
          className="link-text"
          target="_blank"
        >
          {externalAccessComponent?.title}
        </a>
      )}
    </div>
  );
}

HomeTextBlocs.propTypes = {
  title: PropTypes.string.isRequired,
  content: PropTypes.string.isRequired,
  externalAccessComponent: PropTypes.shape({
    url: PropTypes.string,
    title: PropTypes.string,
  }),
};

export default HomeTextBlocs;
