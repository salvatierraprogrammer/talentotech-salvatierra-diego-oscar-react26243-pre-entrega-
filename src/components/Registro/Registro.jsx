import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { doc, setDoc, serverTimestamp } from "firebase/firestore";
import { Container, Row, Col, Card, Form, Button, Alert, Spinner } from "react-bootstrap";
import { Helmet } from "react-helmet";
import { FaUserPlus, FaEnvelope, FaLock } from "react-icons/fa";
import { auth, db } from "../../firebase/config";

const Registro = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(null);
  const [cargando, setCargando] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);

    const emailLimpio = email.trim();
    if (!emailLimpio || password.length < 6) {
      setError("Ingresá un correo válido y una contraseña de al menos 6 caracteres.");
      return;
    }

    setCargando(true);
    try {
      const credencial = await createUserWithEmailAndPassword(
        auth,
        emailLimpio,
        password
      );

      await setDoc(doc(db, "usuarios", credencial.user.uid), {
        email: emailLimpio,
        rol: "user",
        creadoEn: serverTimestamp(),
      });

      navigate("/");
    } catch (err) {
      if (err.code === "auth/email-already-in-use") {
        const quiereLoguearse = window.confirm(
          "Este correo electrónico ya está registrado. ¿Desea intentar iniciar sesión?"
        );
        navigate(quiereLoguearse ? "/login" : "/");
      } else {
        setError("Error al registrar el usuario. Verificá los datos.");
      }
    } finally {
      setCargando(false);
    }
  };

  return (
    <>
      <Helmet>
        <title>Crear cuenta | Artesanos SRL</title>
        <meta
          name="description"
          content="Creá una nueva cuenta en Artesanos SRL."
        />
      </Helmet>

      <Container className="py-5">
        <Row className="justify-content-center">
          <Col xs={12} sm={10} md={6} lg={4}>
            <Card className="p-4 border-0 shadow-sm">
              <Card.Body>
                <div className="text-center mb-4">
                  <FaUserPlus size={34} className="mb-2 text-dark" aria-hidden="true" />
                  <h1 className="h4 mb-1">Artesanos SRL</h1>
                  <p className="text-muted small mb-0">Crear una nueva cuenta</p>
                </div>

                {error && (
                  <Alert
                    variant="danger"
                    onClose={() => setError(null)}
                    dismissible
                  >
                    {error}
                  </Alert>
                )}

                <Form onSubmit={handleSubmit}>
                  <Form.Group className="mb-3" controlId="registroEmail">
                    <Form.Label>
                      <FaEnvelope className="me-2" aria-hidden="true" />
                      Correo electrónico
                    </Form.Label>
                    <Form.Control
                      type="email"
                      placeholder="Correo electrónico"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                    />
                  </Form.Group>

                  <Form.Group className="mb-4" controlId="registroPassword">
                    <Form.Label>
                      <FaLock className="me-2" aria-hidden="true" />
                      Contraseña
                    </Form.Label>
                    <Form.Control
                      type="password"
                      placeholder="Contraseña (mínimo 6 caracteres)"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                    />
                  </Form.Group>

                  <Button
                    type="submit"
                    variant="dark"
                    size="lg"
                    className="w-100 d-flex align-items-center justify-content-center gap-2"
                    disabled={cargando}
                  >
                    {cargando ? (
                      <>
                        <Spinner
                          as="span"
                          animation="border"
                          size="sm"
                          role="status"
                          aria-hidden="true"
                        />
                        Registrando...
                      </>
                    ) : (
                      <>
                        <FaUserPlus aria-hidden="true" />
                        Registrarse
                      </>
                    )}
                  </Button>
                </Form>

                <div className="text-center mt-4 small">
                  <p className="mb-2">
                    ¿Ya tenés cuenta? <Link to="/login">Iniciá sesión</Link>
                  </p>
                  <Link to="/" className="text-muted text-decoration-none">
                    ← Volver a la tienda
                  </Link>
                </div>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </>
  );
};

export default Registro;