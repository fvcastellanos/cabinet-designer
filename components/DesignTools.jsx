'use client'

import { Button, Card, Container, Row, Col } from "react-bootstrap";

import {useBoardStore} from '../store/useBoardStore';

export default function DesignTools() {

    const { addBoard } = useBoardStore();

    function handleCreateBoard() {

        const dimensions = {
            x: 400, // Ancho a metros
            y: 400, // Alto a metros
            z: 18 // Grosor a metros
        }

        addBoard(dimensions);
    }

    return (
        <>
            <Container fluid={true}>
                <Row>
                    <Col md={12}>
                        <Card style={{marginTop: '0.5em', width: '100%'}}>
                            <Card.Header>Tools</Card.Header>
                            <Card.Body>
                                <Button variant="secondary" onClick={handleCreateBoard}>Tablero</Button>
                            </Card.Body>
                        </Card>                    
                    </Col>
                </Row>
            </Container>
        </>
    );
}