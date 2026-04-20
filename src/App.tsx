import { useState } from "react";
import logo from "./assets/logo.png"; 
import prospectusPDF from "./assets/Prospectus SPW.pdf";
import "./App.css";
import { IoLogoInstagram } from "react-icons/io5";
import { FaWhatsapp } from "react-icons/fa";
import { FaFacebookF } from "react-icons/fa";
import { MdLocationOn, MdMyLocation, MdDownload } from "react-icons/md";
// import { FaInstagram, FaWhatsapp, FaFacebookF, FaMapMarkerAlt } from "react-icons/fa";

const LandingPage = () => {
  const [coords, setCoords] = useState<{lat: number; lng: number} | null>(null);

  const handleGetLocation = () => {
    if (!navigator.geolocation) {
      alert("Geolocation is not supported by this browser.");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const lat = position.coords.latitude;
        const lng = position.coords.longitude;
        setCoords({ lat, lng });
        const url = `https://www.google.com/maps?q=${lat},${lng}`;
        window.open(url, '_blank');
      },
      (error) => {
        alert("Location access denied. Please enable location permissions.");
      }
    );
  };

  return (
    <div className="w-full">

<div className="hero">
     {/* LOGO */}
        <img src={logo} alt="logo" className="logo" />
  <div className="hero-content">
    <p className="hero-subtitle">WELCOME TO SPEEDWINGS</p>
    <p className="hero-subtitles">AVIATION ACADEMY CALICUT</p>
    
    <h1 className="hero-title">Give Wings to your Dreams</h1>
    <p className="hero-text">
      Your journey starts here. Connect with us and explore the skies.
    </p>
  </div>
</div>

<div className="connect">
  <p className="connect-subtitle">STAY CONNECTED</p>
  <h2 className="connect-title">Connect With Us</h2>


  <div className="button-group">
         <a href="https://www.instagram.com/speedwings_calicut/" target="_blank" rel="noopener noreferrer">
    <button className="btn instagram">
 <span><IoLogoInstagram /> Follow us on Instagram</span> →
    </button>
</a>
    <a href="https://wa.me/919633654589" target="_blank" rel="noopener noreferrer">
    <button className="btn whatsapp">
      <span><FaWhatsapp /> Chat with us on WhatsApp</span> →
    </button>
    </a>

    <a href="https://www.facebook.com/SpeedwingsCCJ/" target="_blank" rel="noopener noreferrer">
    <button className="btn facebook">
      <span><FaFacebookF /> Connect on Facebook</span> →
    </button>
    </a>

    <button className="btn location" onClick={handleGetLocation}>
      <span>{coords ? <MdMyLocation /> : <MdLocationOn />} {coords ? 'Your Location Loaded' : 'Get My Location'}</span> →
    </button>

    <a href={prospectusPDF} download="Speedwings_Prospectus.pdf" target="_blank" rel="noopener noreferrer">
      <button className="btn pdf">
        <span><MdDownload /> Download Prospectus</span> →
      </button>
    </a>
  </div>
</div>
    </div>
  );
};

export default LandingPage;