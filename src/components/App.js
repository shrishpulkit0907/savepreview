import React, { useState } from "react";
import Header from "./Header";
import Form from "./Form";
import Preview from "./Preview";

const App = () => {
  
  const [Staffid, setStaffid] = useState("");
  const [Name, setName] = useState("");
  const [Designation, setDesignation] = useState("");
  const [Phone, setPhone] = useState("");
  const [Email, setEmail] = useState("");
  const Values = {
    Staffid,
    Name,
    Designation,
    Phone,
    Email
  };
  const handleChange = e => {
    const setField = {
      setStaffid,
      setName,
      setDesignation,
      setPhone,
      setEmail
    };
    setField["set" + e.target.name](e.target.value);
  };
  return (
    <div className="App">
      <Header Dark={false}>Buidler</Header>
      <main>
        <Form Values={Values} onChange={handleChange} />
        <Preview Values={Values} />
      </main>
    </div>
  );
};

export default App;
