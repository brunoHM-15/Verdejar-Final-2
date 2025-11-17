import PropTypes from "prop-types";
import "../../css/contact-form.css";
import ContactFormInformation from "../../utils/contact-form";
function SubmittedMessage({ name }) {
  return (
    <div className="contact-form">
      <h2>
        {ContactFormInformation.final_message.title}, {name}!
      </h2>
      <p>{ContactFormInformation.final_message.description}</p>
    </div>
  );
}

export default SubmittedMessage;

SubmittedMessage.propTypes = {
  name: PropTypes.string.isRequired,
};
