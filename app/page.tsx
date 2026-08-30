'use client';

import dynamic from 'next/dynamic';
import { Col, Container, Row } from 'react-bootstrap';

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
          <Col md={9}>
              <div className='d-flex flex-column' style={{ height: 'calc(100vh - 70px)' }}>
                <ThreeScene />
              </div>              
            {/* <div className='viewport' style={{flex: 1, position: 'relative'}}>
            </div> */}
          </Col>
          <Col md={1}>
          </Col>
        </Row>
      </Container>
    </>
  );
}
