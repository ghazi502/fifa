import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import Player from './Player';
import players from './players';

function PlayersList() {
  return (
    <Container className="mt-5">
      <Row className="justify-content-center">
        {players.map((player, index) => (
          <Col key={index} md="auto">
            <Player {...player} />
          </Col>
        ))}
      </Row>
    </Container>
  );
}

export default PlayersList;
