'use client';

import dynamic from 'next/dynamic';
import { Col, Container, Row } from 'react-bootstrap';
import BoardInspector from "@/components/ui/BoardInspector";

// Carga dinámica del componente 3D, desactivando SSR
const ThreeScene = dynamic(() => import('@/components/ThreeScene'), {
  ssr: false,
});

const MainMenu = dynamic(() => import('@/components/MainMenu'), {
  ssr: false,
});

const DesignTools = dynamic(() => import('@/components/DesignTools'), {
  ssr: false,
});


export default function Home() {
  return (
    <>
      <Container fluid={true}>
        <MainMenu />
        <Row>
          <Col md={2}>
            <DesignTools />
          </Col>
          <Col md={8}>
            <Container fluid={true}>
              <Row justify="center">
                <Col xs={12}>
                  <div className='d-flex flex-column' style={{ height: 'calc(100vh - 50px)' }}>
                    <ThreeScene />
                  </div>
                </Col>
              </Row>
            </Container>
          </Col>
          <Col md={2}>
            <Container fluid={true} >
              <Row>
                <Col>
                  <BoardInspector />
                </Col>
              </Row>
            </Container>
          </Col>
        </Row>
      </Container>
    </>
  );
}
