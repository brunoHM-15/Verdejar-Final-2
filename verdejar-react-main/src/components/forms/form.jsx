import { useState } from "react";
import "../../css/index.css";
import "../../css/forms.css";
import PropTypes from "prop-types";
import { FormData } from "../../utils/form";

function ProfileForms({ onSubmit }) {
  const [formData, setFormData] = useState({
    region: "",
    peopleQuantity: "",
    space: "",
    experience: "",
    perfil: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="perfil-form">
      <div className="mb-3">
        <label htmlFor="region" className="form-label">
          {FormData.questions.region.question}
        </label>
        <select
          className="form-select"
          id="region"
          name="region"
          value={formData.region}
          onChange={handleChange}
          required
        >
          <option value="">{FormData.questions.region.options[0]}</option>
          <option value="southwest">
            {FormData.questions.region.options[1]}
          </option>
          <option value="south">{FormData.questions.region.options[2]}</option>
          <option value="center-west">
            {FormData.questions.region.options[3]}
          </option>
          <option value="north">{FormData.questions.region.options[4]}</option>
          <option value="northeast">
            {FormData.questions.region.options[5]}
          </option>
        </select>
      </div>
      <div className="mb-3">
        <label htmlFor="peopleQuantity" className="form-label">
          {FormData.questions.peopleQuantity.question}
        </label>
        <select
          className="form-select"
          id="peopleQuantity"
          name="peopleQuantity"
          value={formData.peopleQuantity}
          onChange={handleChange}
          required
        >
          <option value="">
            {FormData.questions.peopleQuantity.options[0]}
          </option>
          <option value="1">
            {FormData.questions.peopleQuantity.options[1]}
          </option>
          <option value="2-5">
            {FormData.questions.peopleQuantity.options[2]}
          </option>
          <option value="6+">
            {FormData.questions.peopleQuantity.options[3]}
          </option>
        </select>
      </div>
      <div className="mb-3">
        <label htmlFor="space" className="form-label">
          {FormData.questions.space.question}
        </label>
        <select
          className="form-select"
          id="space"
          name="space"
          value={formData.space}
          onChange={handleChange}
          required
        >
          <option value="">{FormData.questions.space.options[0]}</option>
          <option value="yes">{FormData.questions.space.options[1]}</option>
          <option value="no">{FormData.questions.space.options[2]}</option>
          <option value="few">{FormData.questions.space.options[3]}</option>
        </select>
      </div>
      <div className="mb-3">
        <label className="form-label d-block">
          {FormData.questions.experience.question}
        </label>
        {[
          {
            value: "beginner",
            label: FormData.questions.experience.options[1],
          },
          {
            value: "medium",
            label: FormData.questions.experience.options[2],
          },
          {
            value: "advanced",
            label: FormData.questions.experience.options[3],
          },
        ].map((level) => (
          <div className="form-check" key={level.value}>
            <input
              type="radio"
              className="form-check-input"
              name="experience"
              value={level.value}
              checked={formData.experience === level.value}
              onChange={handleChange}
              required={level.value === "beginner"}
            />
            <label className="form-check-label">{level.label}</label>
          </div>
        ))}
      </div>
      <div className="mb-3">
        <label className="form-label d-block">
          {FormData.questions.goal.question}
        </label>
        {[
          { value: "educational", label: FormData.questions.goal.options[1] },
          { value: "community", label: FormData.questions.goal.options[2] },
          { value: "consume", label: FormData.questions.goal.options[3] },
          { value: "commercial", label: FormData.questions.goal.options[4] },
        ].map((option) => (
          <div className="form-check mb-2" key={option.value}>
            <input
              className="form-check-input"
              type="radio"
              name="perfil"
              value={option.value}
              checked={formData.perfil === option.value}
              onChange={handleChange}
              required={option.value === "educational"}
            />
            <label className="form-check-label">{option.label}</label>
          </div>
        ))}
      </div>

      <div>
        <button type="submit" className="button-verde">
          Conferir Perfil
        </button>
      </div>
    </form>
  );
}

export default ProfileForms;

ProfileForms.propTypes = {
  onSubmit: PropTypes.func.isRequired,
};
