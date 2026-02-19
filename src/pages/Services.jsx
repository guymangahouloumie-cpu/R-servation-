import { useEffect, useState } from 'react'
import '../styles/Services.css'
import { Link } from 'react-router-dom'
import api from '../api/axios.js'

const Services = () => {

  const [services, setServices] = useState([])

  useEffect(() => {
    api.get('/services').then(response => {
      console.log(response)
      setServices(response.data)
    })

  }, [])

  return (
    <div className="services-container">
      <div className="services-header">
        <h1>Nos Services</h1>
        <p>Découvrez tous les services que nous mettons à votre disposition pour votre séjour inoubliable.</p>
      </div>

      <div className="services-grid">
        {services.map((services) => (
          <Link to={"/services/" + services.id} className='guy'>
            <div key={services.id} className="service-card">
              <div className="service-icon">{services.icone}</div>
              <h3>{services.nom}</h3>
              <p>{services.description}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}

export default Services
