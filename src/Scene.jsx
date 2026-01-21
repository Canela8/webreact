
import { Canvas } from "@react-three/fiber"
import { ScrollControls, Scroll, Environment, ContactShadows, useScroll } from "@react-three/drei"
import { Suspense } from "react"
import Drone from "./Drone"

// ---- Navbar con brillo azul y scroll interno ----
function NavBar() {
  const scroll = useScroll()

  const go = (pageIndex) => (e) => {
    e.preventDefault()
    const el = scroll.el // contenedor interno de ScrollControls
    if (!el) return
    el.scrollTo({
      top: pageIndex * window.innerHeight,
      behavior: "smooth",
    })
  }

  return (
    <header className="nav">
      <div className="nav-inner">
        <a href="#inicio" className="logo" onClick={go(0)}>DROBOT</a>
        <nav className="links">
          <a href="#inicio" onClick={go(0)}>Inicio</a>
          <a href="#inspeccion" onClick={go(1)}>Inspección</a>
          <a href="#mapeo" onClick={go(2)}>Mapeo</a>
          <a href="#video" onClick={go(3)}>Video</a>
          <a href="#contacto" className="btn">Contacto</a>
        </nav>
      </div>
    </header>
  )
}

export default function Scene() {
  return (
    <Canvas
      camera={{ position: [0, 1.1, 6.5], fov: 45 }}
      dpr={[1, 2]}
      gl={{ antialias: true }}
      style={{ position: "fixed", inset: 0, background: "#050816" }}
    >
      {/* Luces */}
      <ambientLight intensity={0.6} />
      <directionalLight position={[5, 5, 5]} intensity={1.2} />
      <directionalLight position={[-5, 2, -3]} intensity={0.6} />

      {/* Entorno */}
      <Suspense fallback={null}>
        <Environment preset="city" intensity={0.3} />
      </Suspense>

      {/* 4 pantallas */}
      <ScrollControls pages={4} damping={0.1}>
        {/* 3D PINNED (no usar <Scroll fixed> para máxima compatibilidad) */}
        <Suspense fallback={null}>
          <Drone />
        </Suspense>
        <ContactShadows
          position={[0, -0.9, 0]}
          scale={16}
          blur={2.2}
          opacity={0.35}
          far={2}
        />

        {/* HTML overlay (navbar + secciones) */}
        <Scroll html className="scroll-timeline-container">
          {/* NAV FIJO brillante */}
          <NavBar />

          {/* Sección 1 (0vh) */}
          
            <section className="panel hero" style={{ top: "0vh" }}>

              {/* TÍTULO GIGANTE CENTRADO */}
              <div className="brand-hero">
                DROBOT
              </div>

              {/* Subtítulo centrado */}
              <p className="subtitle hero-sub">
                FPV profesional para empresas
              </p>

              <a className="cta" href="#contacto">
                Solicita una demo
              </a>
            </section>


          {/* Sección 2 (100vh) */}
          <section className="panel" id="inspeccion" style={{ top: "100vh" }}>
            <h2>Inspección aérea</h2>
            <p>Seguimiento visual de espacios industriales con precisión.</p>
          </section>

          {/* Sección 3 (200vh) */}
          <section className="panel" id="mapeo" style={{ top: "200vh" }}>
            <h2>Mapeo &amp; análisis</h2>
            <p>Datos visuales para la toma de decisiones en tiempo real.</p>
          </section>

          {/* Sección 4 (300vh) */}
          <section className="panel" id="video" style={{ top: "300vh" }}>
            <h2>Producción de video</h2>
            <p>Recorridos FPV y material cinematográfico para tu proyecto.</p>
            <a className="cta outline" href="#contacto">Ver portafolio</a>
          </section>
        </Scroll>
      </ScrollControls>
    </Canvas>
  )
}
