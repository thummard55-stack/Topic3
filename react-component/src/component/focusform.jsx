import { useRef, useState } from "react";

function FormFocus() {
  const nameRef = useRef(null);
  const emailRef = useRef(null);
  const passwordRef = useRef(null);

  const [errors, setErrors] = useState({});

  const handleSubmit = (e) => {
    e.preventDefault();

    const newErrors = {};

    if (!nameRef.current.value.trim()) {
      newErrors.name = "Name is required";
    }

    if (!emailRef.current.value.trim()) {
      newErrors.email = "Email is required";
    }

    if (!passwordRef.current.value.trim()) {
      newErrors.password = "Password is required";
    }

    setErrors(newErrors);

    const firstInvalid = [
      nameRef,
      emailRef,
      passwordRef
    ].find((ref) => !ref.current.value.trim());

    if (firstInvalid) {
      firstInvalid.current.focus();
      return;
    }

    alert("Form Submitted Successfully!");
  };

  return (
    <div style={{textAlign:"center"}}>
      <h2>Focus First Invalid Input</h2>

      <form onSubmit={handleSubmit}>
        <input
          ref={nameRef}
          type="text"
          placeholder="Enter Name"
        />
        <p>{errors.name}</p>

        <input
          ref={emailRef}
          type="email"
          placeholder="Enter Email"
        />
        <p>{errors.email}</p>

        <input
          ref={passwordRef}
          type="password"
          placeholder="Enter Password"
        />
        <p>{errors.password}</p>

        <button type="submit">Submit</button>
      </form>
    </div>
  );
}

export default FormFocus;