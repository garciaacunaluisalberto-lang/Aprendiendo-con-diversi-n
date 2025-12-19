import { useState } from "react";

function generarPregunta(grado, operacion) {
  let max = grado === 3 ? 20 : grado === 4 ? 50 : 100;

  let a = Math.floor(Math.random() * max) + 1;
  let b = Math.floor(Math.random() * max) + 1;
  let pregunta = "";
  let resultado = 0;

  switch (operacion) {
    case "suma":
      pregunta = `${a} + ${b}`;
      resultado = a + b;
      break;
    case "resta":
      pregunta = `${a} - ${b}`;
      resultado = a - b;
      break;
    case "multiplicacion":
      pregunta = `${a} × ${b}`;
      resultado = a * b;
      break;
    case "division":
      resultado = b;
      pregunta = `${a * b} ÷ ${a}`;
      break;
    case "mixto":
      const ops = ["+", "-", "×"];
      const op = ops[Math.floor(Math.random() * ops.length)];
      if (op === "+") {
        pregunta = `${a} + ${b}`;
        resultado = a + b;
      }
      if (op === "-") {
        pregunta = `${a} - ${b}`;
        resultado = a - b;
      }
      if (op === "×") {
        pregunta = `${a} × ${b}`;
        resultado = a * b;
      }
      break;
  }

  return { pregunta, resultado };
}

export default function App() {
  const [grado, setGrado] = useState(3);
  const [operacion, setOperacion] = useState("suma");
  const [puntos, setPuntos] = useState(0);
  const [mensaje, setMensaje] = useState("");

  const [ejercicio, setEjercicio] = useState(
    generarPregunta(3, "suma")
  );

  const nuevoEjercicio = (g = grado, o = operacion) => {
    setEjercicio(generarPregunta(g, o));
  };

  const opciones = [
    ejercicio.resultado,
    ejercicio.resultado + Math.floor(Math.random() * 5) + 1,
    ejercicio.resultado - (Math.floor(Math.random() * 5) + 1),
  ].sort(() => Math.random() - 0.5);

  return (
    <div
      style={{
        minHeight: "100vh",          // 🔥 PANTALLA COMPLETA
        width: "100%",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background:
          "linear-gradient(135deg, #312e81, #581c87, #020617)",
        color: "white",
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: "900px",
          padding: "40px",
          textAlign: "center",
        }}
      >
        <h1 style={{ fontSize: "42px" }}>
          🎉 Aprendiendo con diversión 🎉
        </h1>
        <p style={{ fontSize: "18px" }}>
          Matemáticas para niños de 3° a 5°
        </p>

        <hr />

        <h2>🎓 Grado</h2>
        {[3, 4, 5].map((g) => (
          <button
            key={g}
            onClick={() => {
              setGrado(g);
              setPuntos(0);
              setMensaje("");
              nuevoEjercicio(g, operacion);
            }}
            style={{
              margin: "6px",
              padding: "12px 24px",
              fontSize: "18px",
              background: grado === g ? "#22c55e" : "#334155",
              color: "white",
              borderRadius: "12px",
              cursor: "pointer",
            }}
          >
            {g}°
          </button>
        ))}

        <h2 style={{ marginTop: "20px" }}>🧮 Operación</h2>
        {[
          ["suma", "➕ Suma"],
          ["resta", "➖ Resta"],
          ["multiplicacion", "✖ Multiplicación"],
          ["division", "➗ División"],
          ["mixto", "🎲 Mixto"],
        ].map(([op, label]) => (
          <button
            key={op}
            onClick={() => {
              setOperacion(op);
              setMensaje("");
              nuevoEjercicio(grado, op);
            }}
            style={{
              margin: "6px",
              padding: "12px 18px",
              fontSize: "16px",
              background: operacion === op ? "#38bdf8" : "#475569",
              color: "white",
              borderRadius: "12px",
              cursor: "pointer",
            }}
          >
            {label}
          </button>
        ))}

        <hr />

        <h2>❓ ¿Cuánto es?</h2>
        <h1 style={{ fontSize: "48px", margin: "20px 0" }}>
          {ejercicio.pregunta}
        </h1>

        <div>
          {opciones.map((op, i) => (
            <button
              key={i}
              onClick={() => {
                if (op === ejercicio.resultado) {
                  setMensaje("🎉 ¡Correcto!");
                  setPuntos(puntos + 10);
                  nuevoEjercicio();
                } else {
                  setMensaje("❌ Intenta otra vez");
                }
              }}
              style={{
                margin: "10px",
                padding: "18px 28px",
                fontSize: "22px",
                borderRadius: "14px",
                cursor: "pointer",
              }}
            >
              {op}
            </button>
          ))}
        </div>

        <h3>{mensaje}</h3>
        <h2>⭐ Puntos: {puntos}</h2>

        <p style={{ opacity: 0.8 }}>
          🐻 Profe Oso te anima a seguir aprendiendo
        </p>
      </div>
    </div>
  );
}
