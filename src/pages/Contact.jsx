import { useState } from "react";
import './Contact.css';

const Contact = () => {
  return (
    <div className="contact">
      <div className="contact-wrapper">
        <h1>Contacts</h1>
        
        <p>Nous sommes disponible pour tous vos services. Nous contacter :</p>

        <div className="contact-info">
          <div className="contact-item">
            <div className="contact-item-icon">📞</div>
            <div>
              <div className="contact-item-label">Téléphone</div>
              <div className="contact-item-value">+228 XX XX XX XX</div>
            </div>
          </div>

          <div className="contact-item">
            <div className="contact-item-icon">📧</div>
            <div>
              <div className="contact-item-label">Email</div>
              <a href="mailto:hotelkara@gmail.com" className="contact-item-value">hotelkara@gmail.com</a>
            </div>
          </div>

          <div className="contact-item">
            <div className="contact-item-icon">📍</div>
            <div>
              <div className="contact-item-label">Localisation</div>
              <div className="contact-item-value">Kara, quartier ewaou non loin de l'agence Yas-Togo</div>
            </div>
          </div>
        </div>

        <h4>✨ Hotel Kara vous souhaite un bon séjour...✨</h4>
      </div>
    </div>
  )
}

export default Contact;