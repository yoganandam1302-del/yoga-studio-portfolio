import React, { useState, useEffect, useRef } from 'react';

const About = () => {
  const [terminalOutput, setTerminalOutput] = useState([
    { type: 'system', text: 'Initializing YOGA STUDIO Core Engine...' },
    { type: 'system', text: 'Modules loaded: UI, AI, Logic.' },
    { type: 'ready', text: 'System Ready. Type "help" to see available commands.' }
  ]);
  const [inputValue, setInputValue] = useState('');
  const outputRef = useRef(null);
  const matrixCanvasRef = useRef(null);

  useEffect(() => {
    // Matrix effect on terminal background
    const canvas = matrixCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    
    // Resize the canvas to match the terminal card implicitly or set explicitly
    canvas.width = canvas.parentElement.clientWidth;
    canvas.height = canvas.parentElement.clientHeight;
    
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%^&*()';
    const fontSize = 14;
    const columns = canvas.width / fontSize;
    const drops = [];
    for (let i = 0; i < columns; i++) {
      drops[i] = 1;
    }

    let animationFrameId;
    let frameCount = 0;

    const draw = () => {
      // Slower matrix speed
      frameCount++;
      if (frameCount % 3 !== 0) {
        animationFrameId = requestAnimationFrame(draw);
        return;
      }

      ctx.fillStyle = 'rgba(5, 5, 5, 0.1)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      
      ctx.fillStyle = '#a855f7'; // Purple matrix
      ctx.font = fontSize + 'px monospace';
      
      for (let i = 0; i < drops.length; i++) {
        const text = chars.charAt(Math.floor(Math.random() * chars.length));
        ctx.fillText(text, i * fontSize, drops[i] * fontSize);
        
        if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
          drops[i] = 0;
        }
        drops[i]++;
      }
      
      animationFrameId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  useEffect(() => {
    if (outputRef.current) {
      outputRef.current.scrollTop = outputRef.current.scrollHeight;
    }
  }, [terminalOutput]);

  const handleCommand = (e) => {
    if (e.key === 'Enter') {
      const command = inputValue.trim().toLowerCase();
      if (!command) return;

      const newOutput = [...terminalOutput, { type: 'user', text: `root@yoga:~$ ${command}` }];
      
      let response = '';
      switch (command) {
        case 'help':
          response = 'Available commands: about, skills, contact, clear';
          break;
        case 'about':
          response = 'Yoganandam is a visionary Web Developer building futuristic AI integrations.';
          break;
        case 'skills':
          response = 'React, Next.js, AI Integration, UI/UX Design, CSS Magic.';
          break;
        case 'contact':
          response = 'Scroll down or type "yoganandam@example.com" in your email client.';
          break;
        case 'clear':
          setTerminalOutput([]);
          setInputValue('');
          return;
        default:
          response = `Command not found: ${command}. Type "help" for a list of commands.`;
      }

      newOutput.push({ type: 'system', text: response });
      setTerminalOutput(newOutput);
      setInputValue('');
    }
  };

  return (
    <section id="about" className="about">
      <div className="about-container">
        <div className="about-text">
          <h2>About Me</h2>
          <p>
            Welcome to <strong>YOGA STUDIO</strong>. I am Yoganandam, a passionate web developer
            specializing in creating immersive, highly interactive, and futuristic web experiences.
          </p>
          <p>
            I bridge the gap between design and technology, utilizing modern frameworks like React
            to build applications that feel alive. My focus is on seamless UI/UX, AI integrations,
            and pushing the boundaries of what the web can do.
          </p>
        </div>
        
        <div className="terminal-card">
          <canvas id="terminal-matrix" ref={matrixCanvasRef}></canvas>
          <div className="terminal-header">
            <div className="dot red"></div>
            <div className="dot yellow"></div>
            <div className="dot green"></div>
            <span className="terminal-title">YOGA_STUDIO_TERMINAL_v2.0</span>
          </div>
          <div className="terminal-body" ref={outputRef}>
            {terminalOutput.map((item, index) => (
              <div key={index} className={item.type === 'ready' ? 'ready-text' : ''}>
                {item.text}
              </div>
            ))}
            <div className="terminal-input-line">
              <span className="terminal-prompt">root@yoga:~$</span>
              <input
                type="text"
                id="terminal-command"
                autoComplete="off"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyDown={handleCommand}
                spellCheck="false"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
