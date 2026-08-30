import 'bootstrap/dist/css/bootstrap.min.css';
import "./globals.css";
import { Container } from 'react-bootstrap';

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1"></meta>      
      </head>
      <body>
        <Container fluid={true}>
        {/* <div className="app-container" style={{ display: 'flex', height: '100vh' }}> */}
          {children}
        {/* </div> */}

        </Container>
      </body>
    </html>
  );
}
