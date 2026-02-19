import { useEffect, useState } from 'react'
import './Reservation.css'
import { Link } from 'react-router-dom';
import api from '../api/axios';

function reservation() {

    const CHAMBRES = [
        { id: 1, type: 'Pièce simple', prix: 50000 },
        { id: 2, type: 'Chambre sallon', prix: 80000 },
        { id: 3, type: '2 Chambres sallon', prix: 150000 },
        { id: 4, type: 'suite', prix: 200000 },
    ];

    const [nomComplet, setNomComplet] = useState('');
    const [numero, SetNumero] = useState('');
    const [numeroCNI, SetNumeroCNI] = useState('');
    const [duree, SetDuree] = useState('0');
    const [chambreId, SetChambreId] = useState('');
    const [reservations, SetReservations] = useState([]);
    const [users, setUsers] = useState([]);

    useEffect(() => {
        api.get('/reservations').then(response => {
            console.log(response);
            SetReservations(response.data);
        });
    }, []);

    function ajouter({ nomComplet, numero, numeroCNI, duree, chambreId }) {
        let reservation = {
            id: Date.now(),
            date: Date.now(),
            nomComplet: nomComplet,
            numero: numero,
            numeroCNI: numeroCNI,
            duree: duree,
            statut: "En Attente",
            chambre: CHAMBRES.find(chambre => chambre.id == chambreId)
        }

        SetReservations([reservation, ...reservations,])
    }

    function changerStatut({ id, nouvauStatut }) {
        const reservationsMisAjour = reservations.map(
            reservation => reservation.id == id ? { ...reservation, statut: nouvauStatut } : reservation);

        SetReservations(reservationsMisAjour);
    }
    function supprimerReservation({ id }) {
        const reservationsFiltrees = reservations.filter(reservation => reservation.id != id);

        SetReservations(reservationsFiltrees);
    }



    return (
        <>
            <div className='reservation-container'>
                <div className='reservation-nav'>
                    <Link to={"/"} className='lien'>Accueil</Link>
                    <Link to={"/contact"} className='lien'>Contacts</Link>
                    <Link to={"/services"} className='lien'>Services</Link>
                    <Link to={"/servicesDetails"} className='lien'>Services Details</Link>
                </div>

                <div className='reservation-header'>
                    <h1>HOTEL KARA</h1>
                    <h2>Réservation</h2>
                </div>

                <div className='reservation-main'>
                    <div className='reservation-form'>
                        <div className='form-group'>
                            <label htmlFor="nom">Nom du client</label>
                            <input placeholder='Mr / Mme' type="text" id='nom' value={nomComplet} onChange={(event) =>
                                setNomComplet(event.target.value)
                            } />
                        </div>

                        <div className='form-group'>
                            <label htmlFor="numero">Numéro de téléphone</label>
                            <input type="text" id='numero' placeholder='+243 9XX XXX XXX' value={numero} onChange={(event) =>
                                SetNumero(event.target.value)
                            } />
                        </div>

                        <div className='form-group'>
                            <label htmlFor="numeroCNI">Numéro CNI</label>
                            <input type="text" id='numeroCNI' placeholder='CNI' value={numeroCNI} onChange={(event) =>
                                SetNumeroCNI(event.target.value)
                            } />
                        </div>

                        <div className='form-group'>
                            <label htmlFor="duree">Durée de séjour (nuits)</label>
                            <input type="number" id='duree' placeholder='1' value={duree} onChange={(event) =>
                                SetDuree(event.target.value)
                            } />
                        </div>

                        <div className='form-group'>
                            <label htmlFor="chambreId">Type de chambre</label>
                            <select id="chambreId" value={chambreId} onChange={(Event) => {
                                SetChambreId(Event.target.value)
                            }}>
                                <option value="">-- Sélectionnez une chambre --</option>
                                {
                                    CHAMBRES.map((chambre) => {
                                        return (<option key={chambre.id} value={chambre.id}>{chambre.type} - {chambre.prix.toLocaleString()} FC</option>)
                                    })
                                }
                            </select>
                        </div>

                        <button onClick={() => {
                            api.post('/reservations', {
                                id: Date.now(),
                                date: Date.now(),
                                nomComplet: nomComplet,
                                numero: numero,
                                numeroCNI: numeroCNI,
                                duree: duree,
                                statut: "En Attente",
                                chambre: CHAMBRES.find(chambre => chambre.id == chambreId)
                            })
                                .then(response => {
                                    setUsers([...reservations, response.data])
                                });

                            ajouter({ nomComplet: nomComplet, numero: numero, numeroCNI: numeroCNI, duree: duree, chambreId: chambreId });
                            setNomComplet('')
                            SetNumero('')
                            SetNumeroCNI('')
                            SetDuree('0')
                            SetChambreId('')
                        }} className='btn-submit'>
                            ENREGISTRER LA RÉSERVATION
                        </button>
                    </div>

                    <div className='reservation-list'>
                        <h3>📋 Réservations</h3>
                        {
                            reservations.length === 0 ? (
                                <div className='empty-state'>
                                    <div className='empty-state-icon'>📭</div>
                                    <div className='empty-state-text'>Aucune réservation pour le moment</div>
                                </div>
                            ) : (
                                reservations.map((reservation) => {
                                    let statusClass = 'status-pending';
                                    if (reservation.statut === 'Confirmé') statusClass = 'status-confirmed';
                                    else if (reservation.statut === 'Annulé') statusClass = 'status-cancelled';

                                    return (
                                        <div key={reservation.id} className='reservation-item'>
                                            <div className='reservation-item-header'>
                                                <div className='reservation-item-name'>{reservation.nomComplet}</div>
                                                <div className={`reservation-item-status ${statusClass}`}>{reservation.statut}</div>
                                            </div>
                                            <div className='reservation-item-details'>
                                                <div className='detail-item'>
                                                    <span className='detail-label'>Chambre:</span>
                                                    <span>{reservation.chambre.type}</span>
                                                </div>
                                                <div className='detail-item'>
                                                    <span className='detail-label'>Nuits:</span>
                                                    <span>{reservation.duree}</span>
                                                </div>
                                                <div className='detail-item'>
                                                    <span className='detail-label'>Téléphone:</span>
                                                    <span>{reservation.numero}</span>
                                                </div>
                                                <div className='detail-item'>
                                                    <span className='detail-label'>CNI:</span>
                                                    <span>{reservation.numeroCNI}</span>
                                                </div>
                                            </div>

                                            <div className='reservation-item-actions'>
                                                <button onClick={() => {
                                                    api.patch('/reservations/' + reservation.id, { "statut": "Confirmé" })
                                                        .then(response => {
                                                            console.log('/reservations/' + reservation.id);
                                                            const reservationsMisAjour = reservations.map(r =>
                                                                r.id == reservation.id ? response.data : r);
                                                            SetReservations(reservationsMisAjour);
                                                        }
                                                        )
                                                    changerStatut({ id: reservation.id, nouvauStatut: "Confirmé" })
                                                }}
                                                    className='btn-action btn-confirm'>✓ Confirmer</button>

                                                <button onClick={() => {
                                                    api.patch('/reservations/' + reservation.id, { "statut": "Annulé" })
                                                        .then(response => {
                                                            console.log('/reservations/' + reservation.id);
                                                            const reservationsMisAjour = reservations.map(r =>
                                                                r.id == reservation.id ? response.data : r);
                                                            SetReservations(reservationsMisAjour);
                                                        })
                                                    changerStatut({ id: reservation.id, nouvauStatut: "Annulé" })
                                                }} className='btn-action btn-cancel'>✗ Annuler</button>

                                                <button onClick={() => {
                                                    api.delete('/reservations/' + reservation.id)
                                                        .then(response => {
                                                            console.log('/reservations/' + reservation.id);
                                                            const reservationsFiltrees = reservations.filter(r =>
                                                                r.id != reservation.id);
                                                        })
                                                    supprimerReservation({ id: reservation.id, nouvauStatut: "Supprimé" })
                                                }} className='btn-action btn-delete'>🗑️ Supprimer</button>
                                            </div>
                                        </div>
                                    )
                                })
                            )
                        }
                    </div>
                </div>
            </div>

        </>
    )
}
export default reservation
