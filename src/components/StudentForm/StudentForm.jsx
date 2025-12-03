import { useState } from "react";
import "./StudentForm.css";

function StudentForm({ onSuccess }) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    age: "",
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const validate = () => {
    let temp = {};
    let valid = true;

    if (!formData.name.trim()) {
      temp.name = "Name is required";
      valid = false;
    }

    if (!formData.email.trim()) {
      temp.email = "Email is required";
      valid = false;
    } else if (!/^\S+@\S+\.\S+$/.test(formData.email)) {
      temp.email = "Invalid email format";
      valid = false;
    }

    if (!formData.age.trim()) {
      temp.age = "Age is required";
      valid = false;
    } else if (isNaN(formData.age)) {
      temp.age = "Age must be a number";
      valid = false;
    } else if (Number(formData.age) <= 5) {
      temp.age = "Age must be greater than 5";
      valid = false;
    }

    setErrors(temp);
    return valid;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (validate()) {
      onSuccess(); // ⬅️ Trigger success message in AddStudentPage
      setFormData({ name: "", email: "", age: "" });
    }
  };

  return (
    <div className="form-container">
      <form onSubmit={handleSubmit}>
        <label>Name</label>
        <input type="text" name="name" value={formData.name} onChange={handleChange} />
        {errors.name && <p className="error">{errors.name}</p>}

        <label>Email</label>
        <input type="text" name="email" value={formData.email} onChange={handleChange} />
        {errors.email && <p className="error">{errors.email}</p>}

        <label>Age</label>
        <input type="text" name="age" value={formData.age} onChange={handleChange} />
        {errors.age && <p className="error">{errors.age}</p>}

        <button type="submit">Submit</button>
      </form>
    </div>
  );
}

export default StudentForm;
