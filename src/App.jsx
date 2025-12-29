import React from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Header from "./Components/Header";
import Home from "./Pages/Home";
import HotelLists from "./Pages/HotelLists";
import Contact from "./Pages/Contact";
import News from "./Pages/News";
import Services from "./Pages/Services";
import Footer from "./Components/Footer";
import HotelDetails from "./Pages/HotelDetails";
import Payment  from "./Pages/Payment";
import { ClerkProvider } from "@clerk/clerk-react";
import CheckOut from "./Pages/CheckOut";
import BookingProvider from "./Context/Booking";
import AddHotel from "./Pages/AddHotel";
import Category from "./Pages/Category";
import Cities from "./Pages/Cities";
import Login from "./Pages/Login";

// Import your Publishable Key
const PUBLISHABLE_KEY = import.meta.env.VITE_CLERK_PUBLISHABLE_KEY;

if (!PUBLISHABLE_KEY) {
  throw new Error("Add your Clerk Publishable Key to the .env file");
}

function App() {
  return (
    <BookingProvider>
      <ClerkProvider publishableKey={PUBLISHABLE_KEY}>
        <BrowserRouter>
          <Header />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/HotelLists" element={<HotelLists />} />
            <Route path="/category/:category" element={<Category/>}/>
            <Route path="/city/:city" element={<Cities/>}/>
            <Route path="/HotelDetails/:id" element={<HotelDetails />} />
            <Route path="/Contact" element={<Contact />} />
            <Route path="/Services" element={<Services />} />
            <Route path="/News" element={<News />} />
            <Route path="/CheckOut" element={<CheckOut />} />
            <Route path="/Payment" element={<Payment/>}/> 
            <Route path="/AddHotel" element={<AddHotel />}/>
            <Route path="/Login" element={<Login/>}/>
          </Routes>
          <Footer />
        </BrowserRouter>
      </ClerkProvider>
    </BookingProvider>
  );
}

export default App;
