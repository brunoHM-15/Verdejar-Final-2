import "../../css/contact-form.css";
import ContactFormInformation from "../../utils/contact-form";
function ContactInformation() {
  return (
    <div className="contact-info">
      <h2>Informações de Contato</h2>
      <ul>
        <li>Email: {ContactFormInformation.email}</li>
        <li>Telefone: {ContactFormInformation.phone}</li>
        <li>Endereço: {ContactFormInformation.address}</li>
      </ul>
    </div>
  );
}

export default ContactInformation;
