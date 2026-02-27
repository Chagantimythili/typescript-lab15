import { useState } from "react";
import "./Contact.css";

<h1 className="title-center">Contact Us</h1>


// TypeScript Interface for Form
interface FormData {
  name: string;
  email: string;
  message: string;
}

function Contact() {
  const [form, setForm] = useState<FormData>({
    name: "",
    email: "",
    message: ""
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert(`Form Submitted!\nName: ${form.name}\nEmail: ${form.email}`);
  };

  return (
    <div className="contact">
      <h1>Contact Us</h1>

     

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Enter Name"
          value={form.name}
          onChange={handleChange}
        />
        <br />

        <input
          type="email"
          name="email"
          placeholder="Enter Email"
          value={form.email}
          onChange={handleChange}
        />
        <br />

        <textarea
          name="message"
          placeholder="Your Message"
          value={form.message}
          onChange={handleChange}
        ></textarea>
        <br />

        <button type="submit">Submit</button>
      </form>
    </div>
  );
}

export default Contact;
