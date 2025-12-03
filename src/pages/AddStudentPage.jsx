import { useState } from "react";
import StudentForm from "../components/StudentForm/StudentForm";

function AddStudentPage() {
  const [success, setSuccess] = useState("");

  const handleSuccess = () => {
    setSuccess("✅ Student added successfully!");

    
    setTimeout(() => {
      setSuccess("");
    }, 3000);
  };

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        height: "100vh",
        justifyContent: "center",
      }}
    >
      
      <h1>Add Student</h1>

      
      {success && (
        <p
          style={{
            color: "green",
            fontWeight: "bold",
            marginBottom: "15px",
            fontSize: "18px",
          }}
        >
          {success}
        </p>
      )}

      <StudentForm onSuccess={handleSuccess} />
    </div>
  );
}

export default AddStudentPage;
