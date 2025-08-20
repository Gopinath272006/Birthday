import { useRef, useState } from "react";
import "./App.css";

export default function App() {
  const [name, setName] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const canvasRef = useRef(null);

  const handleSubmit = () => {
    if (!name.trim()) {
      alert("Please enter your name first!");
      return;
    }
    setSubmitted(true);
    setTimeout(() => startFireworks(), 800);
  };

  // Fireworks effect
  const startFireworks = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const particles = [];

    class Particle {
      constructor(x, y, color, velocity) {
        this.x = x;
        this.y = y;
        this.color = color;
        this.velocity = velocity;
        this.alpha = 1;
        this.decay = Math.random() * 0.02 + 0.01;
      }
      draw() {
        ctx.save();
        ctx.globalAlpha = this.alpha;
        ctx.fillStyle = this.color;
        ctx.beginPath();
        ctx.arc(this.x, this.y, 3, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
      update() {
        this.x += this.velocity.x;
        this.y += this.velocity.y;
        this.alpha -= this.decay;
        this.draw();
      }
    }

    function createFirework(x, y) {
      const colors = ["#ff7675", "#55efc4", "#ffeaa7", "#74b9ff", "#a29bfe"];
      for (let i = 0; i < 50; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = Math.random() * 5 + 2;
        particles.push(
          new Particle(x, y, colors[Math.floor(Math.random() * colors.length)], {
            x: Math.cos(angle) * speed,
            y: Math.sin(angle) * speed,
          })
        );
      }
    }

    function animate() {
      ctx.fillStyle = "rgba(0,0,0,0.2)";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      particles.forEach((p, i) => {
        if (p.alpha <= 0) {
          particles.splice(i, 1);
        } else {
          p.update();
        }
      });
      requestAnimationFrame(animate);
    }

    setInterval(() => {
      createFirework(
        Math.random() * canvas.width,
        Math.random() * canvas.height / 2
      );
    }, 1000);

    animate();
  };

  return (
    <div className="app">
      {!submitted ? (
        <div className="page input-page">
          <div className="input-container">
            <h1>Enter Your Name</h1>
            <input
              type="text"
              className="name-input"
              value={name}
              onChange={(e) => setName(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
              placeholder="Type your name here..."
              maxLength={20}
            />
            <br />
            <button className="submit-btn" onClick={handleSubmit}>
              Submit
            </button>
          </div>
        </div>
      ) : (
        <div className="page birthday-page flipped">
          <canvas ref={canvasRef} id="fireworksCanvas" />

          <div className="balloons">
            <div className="balloon" />
            <div className="balloon" />
            <div className="balloon" />
            <div className="balloon" />
            <div className="balloon" />
          </div>

          <div className="birthday-greeting">
            <h1>
              <b>
                <i>🎉 Happy Birthday 🎉</i>
              </b>
            </h1>
            <h2>{name}</h2>
            <div className="birthday-message">
              <p>Wishing you a day filled with joy, laughter, and all your favorite things!</p>
              <p>May this new year of life bring you countless blessings and amazing adventures!</p>
              <p>Hope your special day is absolutely wonderful! 🎂✨</p>
              <p>Sorry For Late Wishes</p>
              <h4>PATHIUM</h4>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
