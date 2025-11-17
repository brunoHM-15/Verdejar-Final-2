import resultMapper from "../../utils/form.js";
import "../../css/index.css";
import "../../css/forms.css";
import PropTypes from "prop-types";

function ProfileResult({ data }) {
  const result = resultMapper(data);

  return (
    <div className="resultado-perfil">
      <h2>{result.title}</h2>
      <img src={result.img} alt={result.alt} className="main-audience-img" />
      <p>{result.text}</p>
    </div>
  );
}

export default ProfileResult;

ProfileResult.propTypes = {
  data: PropTypes.shape({
    region: PropTypes.string.isRequired,
    peopleQuantity: PropTypes.string.isRequired,
    space: PropTypes.string.isRequired,
    experience: PropTypes.string.isRequired,
    perfil: PropTypes.string.isRequired,
  }).isRequired,
};
