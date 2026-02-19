import React from 'react'
import { useParams } from 'react-router-dom';
import Services from './Services';
import './ServicesDetails.css'

const ServicesDetails = () => {

    const SERVICES = [
        {
            id: 1,
            nom: "Chambres confortables",
            description: "Dormez dans le confort avec nos chambres modernes équipées de lits luxueux et salles de bain privées.",
            icone: "🛏️"
        },
        {
            id: 2,
            nom: "Restaurant gourmet",
            description: "Savourez une cuisine raffinée préparée par nos chefs expérimentés avec des produits de qualité.",
            icone: "🍽️"
        },
        {
            id: 3,
            nom: "Centre sportif",
            description: "Profitez de nos installations de fitness, piscine et courts de tennis pour rester en forme.",
            icone: "⚽"
        },
        {
            id: 4,
            nom: "Spa et wellness",
            description: "Détendez-vous avec nos services de massage, sauna et soins du corps pour une relaxation totale.",
            icone: "🧘"
        },
        {
            id: 5,
            nom: "Service de conciergerie",
            description: "Notre équipe disponible 24/7 pour organiser vos excursions et satisfaire tous vos besoins.",
            icone: "🔔"
        },
        {
            id: 6,
            nom: "WiFi gratuit",
            description: "Restez connecté partout dans l'hôtel avec notre connexion internet haut débit.",
            icone: "📡"
        }
    ];

    const { id } = useParams()
    const service = SERVICES.find(SERVICES => SERVICES.id == id)
   

    return (
        <div>

            <h1>{id}</h1>
            <p>{service.nom}</p>
            <p>{service.description}</p>

        </div>
    )
}

export default ServicesDetails