import React, { useState } from "react";

function AddHotel() {
  const [inputData, setInputData] = useState({
    name: "",
    email: "",
    location: "",
    image: "",
    price: "",
    owner: "",
    contactInfo: "",
  });

  const inputHandle = (e) => {
    const { name, value } = e.target;
    setInputData((prev) => ({ ...prev, [name]: value }));
  };

  const submitHandle = (e) => {
    e.preventDefault();

    console.log("hotel is add ", inputData);

    setInputData({
      name: "",
      email: "",
      location: "",
      image: "",
      price: "",
      owner: "",
      contactInfo: "",
    });
  };

  return (
    <div>
      <form action="" className="flex flex-col gap-4 items-center justify-center">
        <input
          type="text"
          name="name"
          value={inputData.name}
          onChange={inputHandle}
         className="border"
          required
        />

        <input
          type="email"
          name="email"
          value={inputData.email}
          onChange={inputHandle}
          required
          className="border"

        />

        <input
          type="location"
          name="location"
          value={inputData.location}
          onChange={inputHandle} 
          className="border"
        />

        <input
          type="upload"
          name="image"
          value={inputData.image}
          onChange={inputHandle}
          className="border"

        />

        <input
          type="numevr"
          value={inputData.price}
          onChange={inputHandle}
          name="price"
          className="border"

        />

        <input
          type="text"
          name="owner"
          value={inputData.owner}
          onChange={inputHandle}
          className="border"

        />

        <input
          type="tele"
          name="contactInfo"
          value={inputData.contactInfo}
          onChange={inputHandle}
          className="border"

        />

        <input type="submit" onSubmit={submitHandle} />
      </form>
    </div>
  );
}

export default AddHotel;
