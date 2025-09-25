import React, { createContext, useContext, useEffect, useState }  from "react"; 

const BookingContext = createContext();


function BookingProvider({children}) {
//loading the hotels from the browser storage
const [booking, setBooking] = useState(()=>{
  const hotelStored = localStorage.getItem("booking");
  return hotelStored ? JSON.parse(hotelStored) : [];
});

//update local storage 
useEffect(() => {
  localStorage.setItem("booking", JSON.stringify(booking));
}, [booking])

const addBooking = (hotel) => {
  setBooking((prev)=> ([...prev,hotel]))

}

const removeBooking= (index) => {
  setBooking((prev) => prev.filter((_,indx) => indx !== index))
}

const clearBooking = () => {
  setBooking([]);
  localStorage.removeItem("booking")
}

return (
  <BookingContext.Provider value={{addBooking,removeBooking,clearBooking, booking}}>
    {children}
  </BookingContext.Provider>
);

} 


export function useBooking () {
  return useContext(BookingContext)
}

export default BookingProvider;