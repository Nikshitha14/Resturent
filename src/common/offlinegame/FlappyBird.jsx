import { useEffect, useRef, useState } from "react";

const FlappyBird = () => {
  const canvasRef = useRef(null);
  const animationRef = useRef(null);

  const [gameState, setGameState] = useState("idle");
  const [score, setScore] = useState(0);

  const bird = useRef({
    x: 120,
    y: 250,
    w: 40,
    h: 40,
    dy: 0,
  });

  const pipes = useRef([]);

  const gravity = 0.4;
  const lift = -6;

  // 🎮 Controls
  useEffect(() => {
    const flap = () => {
      if (gameState === "idle") setGameState("playing");
      if (gameState === "playing") bird.current.dy = lift;
    };

    window.addEventListener("keydown", flap);
    window.addEventListener("click", flap);

    return () => {
      window.removeEventListener("keydown", flap);
      window.removeEventListener("click", flap);
    };
  }, [gameState]);

  // 🧱 Spawn pipes
  useEffect(() => {
    if (gameState !== "playing") return;

    const interval = setInterval(() => {
      const gap = 160;
      const top = Math.random() * 220 + 20;

      pipes.current.push({
        x: 1000, // match internal canvas width
        top,
        bottom: top + gap,
        w: 70,
        passed: false,
      });
    }, 2000);

    return () => clearInterval(interval);
  }, [gameState]);

  // 🎬 Game loop
  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    const update = () => {
      ctx.fillStyle = "#cceeff";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Bird
      ctx.fillStyle = "yellow";
      ctx.fillRect(
        bird.current.x,
        bird.current.y,
        bird.current.w,
        bird.current.h
      );

      if (gameState !== "playing") return;

      // Physics
      bird.current.dy += gravity;
      bird.current.y += bird.current.dy;

      // Pipes
      ctx.fillStyle = "green";
      pipes.current.forEach((pipe) => {
        pipe.x -= 4;

        ctx.fillRect(pipe.x, 0, pipe.w, pipe.top);
        ctx.fillRect(
          pipe.x,
          pipe.bottom,
          pipe.w,
          canvas.height - pipe.bottom
        );

        // Score
        if (!pipe.passed && pipe.x + pipe.w < bird.current.x) {
          pipe.passed = true;
          setScore((prev) => prev + 1);
        }

        // Collision
        if (
          bird.current.x < pipe.x + pipe.w &&
          bird.current.x + bird.current.w > pipe.x &&
          (bird.current.y < pipe.top ||
            bird.current.y + bird.current.h > pipe.bottom)
        ) {
          setGameState("gameover");
        }
      });

      // Cleanup
      pipes.current = pipes.current.filter((p) => p.x > -70);

      // Bounds
      if (
        bird.current.y < 0 ||
        bird.current.y > canvas.height - bird.current.h
      ) {
        setGameState("gameover");
      }

      animationRef.current = requestAnimationFrame(update);
    };

    update();
    return () => cancelAnimationFrame(animationRef.current);
  }, [gameState]);

  // 🔄 Restart
  const restart = () => {
    bird.current = { x: 120, y: 250, w: 40, h: 40, dy: 0 };
    pipes.current = [];
    setScore(0);
    setGameState("idle");
  };

  return (
    <div style={{ textAlign: "center", padding: "10px" }}>
      <h2 style={{ fontSize: "clamp(20px, 3vw, 32px)" }}>
        Flappy Bird 🐦
      </h2>

      {/* ✅ Truly responsive wrapper */}
      <div
        style={{
          width: "100%",
          maxWidth: "1000px", // max logical width
          margin: "0 auto",
        }}
      >
        <canvas
          ref={canvasRef}
          width={1000}   // 🔒 fixed logic space
          height={550}
          style={{
            width: "100%",   // 🔥 scales to ANY screen
            height: "auto",
            background: "#cceeff",
            borderRadius: "12px",
          }}
        />
      </div>

      <h3 style={{ fontSize: "clamp(16px, 2vw, 24px)" }}>
        Score: {score}
      </h3>

      {gameState === "idle" && (
        <button onClick={() => setGameState("playing")}>
          Start Game
        </button>
      )}

      {gameState === "gameover" && (
        <div>
          <h2>Game Over</h2>
          <button onClick={restart}>Restart</button>
        </div>
      )}
    </div>
  );
};

export default FlappyBird;