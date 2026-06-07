import { useState } from "react";

  const App = () => {

const [formData, setFormData] = useState({
  firstName : "",
  lastName : "",
  email: "",
  phone: "",
  gender: "",
  subjects: [],
  resume: "",
  url: "",
  option: "",
  message: ""
})

const handleChange = (e) => {
  const { name, value} = e.target;

  setFormData({...formData, [name]: value});
}

const handleCheckbox = (e) => {
  const {value, checked} = e.target;

  if(checked) {
    setFormData({...formData, 
      subjects:[...formData.subjects, value]})
  }

  else{
    setFormData({...formData,
      subjects: formData.subjects.filter((subject) => {
        return subject !== value
      })
    })
  }
}

const handlePhoneKeyDown = (e) => {
  const allowedKeys = ["Backspace","Delete","ArrowLeft","ArrowRight","Tab","Enter"];
  if (!/^\d$/.test(e.key) && !allowedKeys.includes(e.key)) {
    e.preventDefault();
  }
}

const handleFileChange = (e) => {
  setFormData({...formData, resume: e.target.files[0]})
}

const handleReset = () => {
   setFormData({
     firstName : "",
  lastName : "",
  email: "",
  phone: "",
  gender: "",
  subjects: [],
  resume: "",
  url: "",
  option: "",
  message: ""
   })

   document.getElementById("file").value = ""
}

const handleSubmit = (e) => {
   e.preventDefault()

   const dataTOSend = {...formData};

   delete dataTOSend.resume;

   fetch("http://localhost:3001/users", 
    {
      method: "POST",
      headers: {
        "content-type":"application/json"
      },
      body: JSON.stringify(dataTOSend)
    }
   )

   .then((res) => {
    if(res.ok){
      alert("data loaded successfully");
      handleReset();
    }
   })
   .catch((err)=> console.error("couldn't upload details", err))
}

  return (
    <div className="container">
      <form onSubmit={handleSubmit} className="form">
        <h4>Form in React</h4>

        <label htmlFor="firstName">First Name</label>
        <input 
          onChange={handleChange} 
          type="text" 
          id="firstName" 
          name="firstName" 
          value={formData.firstName} // Controlled input
          placeholder="Enter First Name" 
          required 
        />

        <label htmlFor="lastName">Last Name</label>
        <input 
          onChange={handleChange}  
          type="text" 
          id="lastName" 
          name="lastName" 
          value={formData.lastName} // Controlled input
          placeholder="Enter Last Name" 
          required 
        />

        <label htmlFor="enterMail">Enter Email</label>
        <input 
          onChange={handleChange} 
          type="email" 
          id="enterMail" 
          name="email" 
          value={formData.email} // Controlled input
          placeholder="Enter email" 
          required 
        />

        <label htmlFor="contact">Mobile Number</label>
        <input 
          onChange={handleChange} 
          onKeyDown={handlePhoneKeyDown}
          type="tel"  
          id="contact" 
          name="phone" 
          value={formData.phone} // Controlled input
          placeholder="Enter Mobile number"
          required
        />
       
        <label>Gender</label>
        <div className="option">
          <input 
            onChange={handleChange} 
            type="radio" 
            id="male" 
            name="gender" 
            value="Male" 
            checked={formData.gender === "Male"} // Controlled radio
          />
          <label htmlFor="male">Male</label>

          <input 
            onChange={handleChange} 
            type="radio" 
            id="female" 
            name="gender" 
            value="Female" 
            checked={formData.gender === "Female"} // Controlled radio
          />
          <label htmlFor="female">Female</label>

          <input 
            onChange={handleChange} 
            type="radio" 
            id="other" 
            name="gender" 
            value="Other" 
            checked={formData.gender === "Other"} // Controlled radio
          />
          <label htmlFor="other">Other</label>
        </div>

        <h5>Your best Subject</h5>  
        <div className="option">
          <input 
            onChange={handleCheckbox} 
            type="checkbox" 
            id="english" 
            value="English" 
            checked={formData.subjects.includes("English")} // Controlled checkbox
          />
          <label htmlFor="english">English</label>

          <input 
            onChange={handleCheckbox} 
            type="checkbox" 
            id="maths" 
            value="Maths" 
            checked={formData.subjects.includes("Maths")} // Controlled checkbox
          />
          <label htmlFor="maths">Maths</label>

          <input 
            onChange={handleCheckbox} 
            type="checkbox" 
            id="physics" 
            value="Physics" 
            checked={formData.subjects.includes("Physics")} // Controlled checkbox
          />
          <label htmlFor="physics">Physics</label>
        </div>

        <label htmlFor="file">Upload Resume</label>
        <div className="file">
          <input onChange={handleFileChange} type="file" id="file"/> 
        </div>

        <label htmlFor="web">Enter URL</label>
        <input 
          onChange={handleChange} 
          type="text" 
          id="web" 
          name="url" 
          value={formData.url} // Controlled input
        />

        <label htmlFor="option">Select your choice</label>
        <select onChange={handleChange} name="option" id="option" value={formData.option}> {/* Controlled select */}
          <option value="">Select your Ans</option>
          <option value="fTTeacher">FTTeacher</option>
          <option value="sTeacher">STeacher</option>
        </select>

        <label htmlFor="about">About</label>
        <textarea 
          onChange={handleChange} 
          name="message" 
          id="about" 
          value={formData.message} // Controlled textarea
          placeholder="About yourself"
        ></textarea>

        <div className="btns">
          {/* Linked straight to our custom function */}
          <button type="button" onClick={handleReset}>Reset</button> 
          <button type="submit">Submit</button>
        </div>
      </form>
    </div>
  );
};

export default App;