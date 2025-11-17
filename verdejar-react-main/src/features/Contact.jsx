import { useState } from "react";
import "../css/index.css";
import "../css/contact-form.css";
import Header from "../components/header";
import Footer from "../components/footer";
import ContactFormInformation from "../utils/contact-form";
import ContactInformation from "../components/contact-form/contact-information";
import ContactForm from "../components/contact-form/form";
import SubmittedMessage from "../components/contact-form/form-submitted-message";
function Contact() {
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({});


  const handleSubmit = (formData) => {
    setFormData(formData);
    console.log(formData)
    setFormSubmitted(true);
  };

  return (
    <>
      <Header headerName={ContactFormInformation.title} />
      <main>
        <div className="container container-contact">
          <div className="contact-form" id="form">
            {formSubmitted ? (
              <SubmittedMessage name={formData.nome} />
            ) : (
              <ContactForm onSubmit={handleSubmit} />
            )}
            <hr />
          </div>
        <ContactInformation />
        </div>
      </main>
      <Footer />
    </>
  );
}

export default Contact;
