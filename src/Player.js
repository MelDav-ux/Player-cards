import React from 'react';
import { Card } from 'react-bootstrap';
import PropTypes from 'prop-types';

const Player = ({ nom, equipe, nationalite, numero, age, image }) => {
    return (
        <Card style={{ width: '18rem', margin: '1rem' }}>
            <Card.Img variant="top" src={image} alt={nom} />
            <Card.Body>
                <Card.Title>{nom}</Card.Title>
                <Card.Text>
                    <strong>Équipe :</strong> {equipe}<br />
                    <strong>Nationalité :</strong> {nationalite}<br />
                    <strong>Numéro :</strong> {numero}<br />
                    <strong>Âge :</strong> {age}
                </Card.Text>
            </Card.Body>
        </Card>
    );
};

// Props par défaut
Player.defaultProps = {
    nom: "Joueur inconnu",
    equipe: "Équipe inconnue",
    nationalite: "Nationalité inconnue",
    numero: 0,
    age: 0,
    image: "https://via.placeholder.com/150"
};

// Vérification des types
Player.propTypes = {
    nom: PropTypes.string,
    equipe: PropTypes.string,
    nationalite: PropTypes.string,
    numero: PropTypes.number,
    age: PropTypes.number,
    image: PropTypes.string
};

export default Player;
