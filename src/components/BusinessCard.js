import React from "react";

const BusinessCard = ({ Values }) => {
  const { Staffid,Name, Designation, Phone, Email } = Values;
  return (
    <article className="BusinessCard" style={{backgroundImage:"url(/design3.jpg)",backgroundSize:"cover",position:"relative",outline:"none"}}>

      <h3 style={{position: "absolute",top:"-5.5%",left:"6.7%",width:"auto",color:"#fff",fontSize:"32px",fontFamily:"arial",display:"inline-block",width:"auto"}}>{Name}</h3>
      <p  style={{position: "absolute",top:"3%",left:"3%",width:"auto",color:"#fff",fontSize:"32px",fontFamily:"arial",display:"inline-block",width:"auto"}}>{Designation}</p>
      <p style={{position: "absolute",top:"7%",right:"28%",width:"auto",color:"#18222c",fontSize:"16px",fontFamily:"arial",display:"inline-block",width:"auto"}}>{Staffid}</p>
      <p  style={{position: "absolute",top:"35.5%",left:"16.7%",width:"auto",color:"#fff",fontSize:"23px",fontFamily:"arial",display:"inline-block",width:"auto"}} className="phone">{Phone}</p>
      <p  style={{position: "absolute",bottom:"5%",left:"3%",width:"auto",color:"#fff",fontSize:"16px",fontFamily:"arial",display:"inline-block",width:"auto",fontWeight:"300"}}>{Email}</p>
    </article>
  );
};

export default BusinessCard;
