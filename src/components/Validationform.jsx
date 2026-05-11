import React,{useState} from 'react'

export default function Validationform() {
  const [formData, setFormData] = useState({
    name: "",
    email: ""
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };

  const validateForm = () => {
    let newErrors = {};
    if (!formData.name) newErrors.name = "Name is required";
    if (!formData.email) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Email is invalid";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      // Form is valid, you can submit it
      console.log("Form submitted:", formData);
    }
  };


  return (
    <div>
        <input type="text" name="name" id="" value={formData.name} onChange={handleChange} />
        {errors.name && <span className="text-red-500">{errors.name}</span>}
        <input type="email" name="email" id="" value={formData.email} onChange={handleChange} />
        {errors.email && <span className="text-red-500">{errors.email}</span>}
        <button type="submit" onClick={handleSubmit}>
          Submit
        </button>
    </div>
  )
}
