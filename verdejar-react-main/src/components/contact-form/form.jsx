import { useState } from "react";
import "../../css/index.css";
import "../../css/contact-form.css";
import ContactFormInformation from "../../utils/contact-form";
import PropTypes from "prop-types";
function ContactForm({ onSubmit }) {
  const [formData, setFormData] = useState({
    nome: null,
    email: null,
    telefone: null,
    motivo: null,
    mensagem: null,
    sms: false,
    whatsapp: false,
    emailCheck: true,
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const formatPhoneNumber = (value) => {
    const cleaned = value.replace(/\D/g, "");
    const match = cleaned.match(/^(\d{2})(\d{5})(\d{0,4})$/);
    if (match) {
      return `(${match[1]}) ${match[2]}${match[3] ? "-" + match[3] : ""}`;
    }
    return value;
  };

  const handlePhoneChange = (e) => {
    const formatted = formatPhoneNumber(e.target.value);
    if (formatted.length < 15) {
      e.target.setCustomValidity(
        "Por favor, insira um número de telefone válido.",
      );
    } else {
      e.target.setCustomValidity("");
    }
    setFormData((prev) => ({
      ...prev,
      telefone: formatted,
    }));
  };

  const handleNameAndSurnameValidation = (e) => {
    const { value } = e.target;
    const isValid = /^[a-zA-Z\s]+$/.test(value);
    const nameParts = value.split(" ");
    const hasValidName =
      nameParts.length >= 2 && nameParts.every((part) => part.length > 0);

    if (!isValid || !hasValidName) {
      e.target.setCustomValidity("Por favor, insira nome e sobrenome");
    } else {
      e.target.setCustomValidity("");
    }

    setFormData((prev) => ({
      ...prev,
      nome: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <form className="needs-validation" onSubmit={handleSubmit}>
      <div className="form-floating mb-3">
        <input
          type="text"
          id={ContactFormInformation.inputs.name.label}
          name={ContactFormInformation.inputs.name.label}
          className="form-control"
          placeholder={ContactFormInformation.inputs.name.placeholder}
          required
          value={formData.nome}
          onChange={handleNameAndSurnameValidation}
        />
        <label htmlFor="nome">{ContactFormInformation.inputs.name.label}</label>
        <div className="form-text">
          {ContactFormInformation.inputs.name.helpText}
        </div>
      </div>
      <div className="form-floating mb-3">
        <input
          type="email"
          id={ContactFormInformation.inputs.email.label}
          name={ContactFormInformation.inputs.email.label}
          placeholder={ContactFormInformation.inputs.email.placeholder}
          required
          className="form-control"
          value={formData.email}
          onChange={handleChange}
        />
        <label htmlFor="email">
          {ContactFormInformation.inputs.email.label}
        </label>
        <div className="form-text">
          {ContactFormInformation.inputs.email.helpText}
        </div>
      </div>
      <div className="form-floating mb-3">
        <input
          type="text"
          id={ContactFormInformation.inputs.telefone.label}
          name={ContactFormInformation.inputs.telefone.label}
          placeholder={ContactFormInformation.inputs.telefone.placeholder}
          className="form-control"
          maxLength="15"
          required
          value={formData.telefone}
          onChange={handlePhoneChange}
        />
        <label htmlFor="telefone">
          {ContactFormInformation.inputs.telefone.label}
        </label>
        <div className="form-text">
          {ContactFormInformation.inputs.telefone.helpText}
        </div>
      </div>
      <div className="mb-3">
        <label htmlFor="motivo" className="form-label">
          {ContactFormInformation.inputs.motivo.label}
        </label>
        <select
          className="form-select"
          id={ContactFormInformation.inputs.motivo.label}
          name={ContactFormInformation.inputs.motivo.label}
          value={formData.motivo}
          onChange={handleChange}
          required
        >
          <option value="" disabled>
            {ContactFormInformation.inputs.motivo.helpText}
          </option>
          {ContactFormInformation.inputs.motivo.options.map((option, index) => (
            <option key={index} value={option}>
              {option}
            </option>
          ))}
        </select>
      </div>
      <div className="form-floating mb-6" style={{ padding: "10px 0" }}>
        <textarea
          id={ContactFormInformation.inputs.mensagem.label}
          name={ContactFormInformation.inputs.mensagem.label}
          className="form-control"
          placeholder={ContactFormInformation.inputs.mensagem.placeholder}
          maxLength={ContactFormInformation.inputs.mensagem.maxLength}
          minLength={ContactFormInformation.inputs.mensagem.minLength}
          required
          value={formData.mensagem}
          onChange={handleChange}
        ></textarea>
        <label htmlFor="mensagem">
          {ContactFormInformation.inputs.mensagem.label}
        </label>
        <div className="form-text">
          {ContactFormInformation.inputs.mensagem.helpText}
        </div>
      </div>
      <div className="form-floating mb-6">
        <div className="form-text">
          {ContactFormInformation.inputs.mensagem.helpText}
        </div>
        <div className="form-check d-flex justify-content-between">
          <div>
            <input
              className="form-check-input"
              type="checkbox"
              id="sms"
              name="sms"
              checked={formData.sms}
              onChange={handleChange}
            />
            <label className="form-check-label" htmlFor="sms">
              SMS
            </label>
          </div>
          <div>
            <input
              className="form-check-input"
              type="checkbox"
              id="whatsapp"
              name="whatsapp"
              checked={formData.whatsapp}
              onChange={handleChange}
            />
            <label className="form-check-label" htmlFor="whatsapp">
              WhatsApp
            </label>
          </div>
          <div>
            <input
              className="form-check-input"
              type="checkbox"
              id="email-check"
              name="emailCheck"
              checked={formData.emailCheck}
              onChange={handleChange}
            />
            <label className="form-check-label" htmlFor="email-check">
              E-mail
            </label>
          </div>
        </div>
      </div>

      <button className="btn btn-primary mt-3">Enviar</button>
    </form>
  );
}

export default ContactForm;

ContactForm.propTypes = {
  onSubmit: PropTypes.func.isRequired,
};
