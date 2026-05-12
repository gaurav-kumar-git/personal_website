const outputDiv = document.getElementById('output');
const commandInput = document.getElementById('command-input');
const inputLine = document.getElementById('input-line');
const terminal = document.getElementById('terminal');
const promptSpan = document.querySelector('.prompt');

// Simulated Resume Data
const resumeData = {
    about: `
Hi, I'm Gaurav Kumar.
I am an M.Tech student in Computer Science and Engineering at IIT Bombay.
My focus is on Machine Learning, Deep Learning, and LLM Systems.

Type 'skills' to see my technical expertise, or 'projects' to see my research and work.
    `,
    experience: `
Dec 2025 - Present | CS217 Teaching Assistant (IITB)
- Artificial Intelligence and Machine Learning / Lab

Aug 2025 - Dec 2025 | CS791 Teaching Assistant (IITB)
- Probabilistic Foundations of AI

Aug 2024 - Jul 2025 | CS101 Teaching Assistant (IITB)
- Computer Programming and Utilization
    `,
    education: `
2026 | M.Tech Computer Science and Engineering @ IIT Bombay
- CPI: 9.0

2024 | B.Tech Computer Science and Engineering @ LPU
- CPI: 8.41
    `,
    skills: `
Domains: Machine Learning, Deep Learning, LLM System, Operating System, DBMS, Computer Networks
Languages: C, C++, Python, JavaScript/HTML/CSS
Libraries: PyTorch, TensorFlow, Hugging Face, Sentence Transformers, Scikit-learn
Tools/MLOps: Git, Docker, Kubernetes, Apache Kafka, AWS, MLflow
    `,
    projects: `
1. SchemaLens: Attention-Aware Schema Routing for LLaMA-3.1 8B (May 2025 - Present)
2. Scalable Agentic AI: Analysed agentic reasoning architectures (Jan 2025 - May 2025)
3. Cache Aware Transformer Attention: C++ Flash Attention kernel (Dec 2025 - Jan 2026)
4. Automatic Punctuation Restoration using Deep Learning (Nov 2025 - Dec 2025)
5. Graph-Enhanced Retrieval for Multi-Hop QA (Oct 2025 - Nov 2025)
6. SpecInfer: Advanced LLM Decoding Engine (Sep 2025 - Oct 2025)
7. Denoising Diffusion Probabilistic Model (DDPM) (Jul 2025 - Sep 2025)
8. Stance-Aware Transformers for Opinion Mining (May 2025 - Jul 2025)
9. Quantifying Information Bottleneck in BERT Classifiers (Feb 2025 - Apr 2025)
10. Spotify Billboard Hot 100 Hits ML Pipeline (Oct 2024 - Dec 2024)
11. Custom Linux Shell: Bash-style semantics (Aug 2024 - Sep 2024)

(Type 'publications' to see my research papers, or 'contact' for my GitHub)
    `,
    publications: `
1. Robust In-Context Selection via Online Learned Position-Corrected Attention
   - Deeksha Koul, Gaurav Kumar, Yash Sabale, Sunita Sarawagi
   - Paper ACL Findings 2026
    `,
    contact: `
Email: gauravkumar81437@gmail.com
GitHub: <a href="https://github.com/gaurav-kumar-git" target="_blank">github.com/gaurav-kumar-git</a>
LinkedIn: <a href="https://www.linkedin.com/in/connectgaurav/" target="_blank">linkedin.com/in/connectgaurav/</a>
Location: Kota, Rajasthan, India
    `
};

const asciiArt = `
                   _    __       _ _        
  _ __   ___  _ __| |_ / _| ___ | (_) ___ _ 
 | '_ \\ / _ \\| '__| __| |_ / _ \\| | |/ _ (_)
 | |_) | (_) | |  | |_|  _| (_) | | | (_) | 
 | .__/ \\___/|_|   \\__|_|  \\___/|_|_|\\___(_)
 |_|                                        
                                      _  __                          
   __ _  __ _ _   _ _ __ __ ___   __ | |/ /   _ _ __ ___   __ _ _ __ 
  / _\` |/ _\` | | | | '__/ _\` \\ \\ / / | ' / | | | '_ \` _ \\ / _\` | '__|
 | (_| | (_| | |_| | | | (_| |\\ V /  | . \\ |_| | | | | | | (_| | |   
  \\__, |\\__,_|\\__,_|_|  \\__,_| \\_/   |_|\\_\\__,_|_| |_| |_|\\__,_|_|   
  |___/                                                              
`;

const helpText = `
Available commands:
  <span class="success">about</span>        - Learn more about me
  <span class="success">experience</span>   - View my work history
  <span class="success">education</span>    - View my educational background
  <span class="success">skills</span>       - List my technical skills
  <span class="success">projects</span>     - View my portfolio projects
  <span class="success">publications</span> - View my research papers
  <span class="success">contact</span>      - How to reach me
  <span class="success">github</span>       - Open my GitHub
  <span class="success">linkedin</span>     - Open my LinkedIn
  <span class="success">ml_tips</span>      - Get a spicy ML industry hot take
  <span class="success">pwd</span>          - Print working directory
  <span class="success">ls</span>           - List directory contents / commands
  <span class="success">history</span>      - View command history
  <span class="success">date</span>         - Display the current date
  <span class="success">theme</span>        - Change color theme (hacker, dracula, synthwave, amber)
  <span class="success">clear</span>        - Clear the terminal output
`;

const mlTips = [
    "Hot take: RAG is a band-aid. Agentic AI workflows with specialized small models (sLMs) are the future of production.",
    "Best practice: Treat your LLM prompts as code. Version control them, unit test them, and track drift.",
    "Insight: An ML model in a notebook is a prototype. Production requires rigorous CI/CD, data engineering, and monitoring.",
    "Tip: Edge AI is rising. Moving inference to the edge saves latency, privacy, and cloud costs.",
    "Spicy take: Stop chasing the latest model architecture. Data quality and comprehensive evaluation pipelines are 10x more important.",
    "Insight: Fine-tuning a 7B model on high-quality domain data often beats zero-shotting a 100B parameter model.",
    "Tip: Always design ML systems with a human-in-the-loop fallback for edge cases."
];


let commandHistory = [];
let historyIndex = -1;

// Themes
const themes = {
    hacker: { bg: '#050505', text: '#00ff41' },
    dracula: { bg: '#282a36', text: '#ff79c6', prompt: '#50fa7b' },
    synthwave: { bg: '#2b213a', text: '#ff7edb', prompt: '#36f9f6' },
    amber: { bg: '#1a1005', text: '#ffb000', prompt: '#ffb000' }
};

function changeTheme(themeName) {
    if (themes[themeName]) {
        document.documentElement.style.setProperty('--bg-color', themes[themeName].bg);
        document.documentElement.style.setProperty('--text-color', themes[themeName].text);
        document.documentElement.style.setProperty('--prompt-color', themes[themeName].prompt || themes[themeName].text);
        document.body.style.backgroundColor = themes[themeName].bg;
        document.body.style.backgroundImage = 'none';
        return `Theme changed to ${themeName}.`;
    }
    return `Theme '${themeName}' not found. Available themes: hacker, dracula, synthwave, amber.`;
}

// Matrix Canvas Effect
function initMatrix() {
    const canvas = document.getElementById('matrix-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const matrix = "ABCDEFGHIJKLMNOPQRSTUVWXYZ123456789@#$%^&*()*&^%+-/~{[|`]}";
    const matrixChars = matrix.split("");
    const fontSize = 10;
    const columns = canvas.width / fontSize;
    const drops = [];
    for (let x = 0; x < columns; x++) drops[x] = 1;

    function draw() {
        ctx.fillStyle = "rgba(0, 0, 0, 0.04)";
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        
        ctx.fillStyle = getComputedStyle(document.documentElement).getPropertyValue('--text-color');
        ctx.font = fontSize + "px monospace";

        for (let i = 0; i < drops.length; i++) {
            const text = matrixChars[Math.floor(Math.random() * matrixChars.length)];
            ctx.fillText(text, i * fontSize, drops[i] * fontSize);
            if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
                drops[i] = 0;
            }
            drops[i]++;
        }
    }
    setInterval(draw, 35);
    window.addEventListener('resize', () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    });
}

// Hologram Glitch Effect for ASCII Portrait
function initAsciiGlitch() {
    const portrait = document.getElementById('ascii-art-portrait');
    const card = document.getElementById('profile-card');
    if (!portrait || !card) return;
    
    const originalText = portrait.textContent;
    const glitchChars = "@#$%?*+;:,.";
    let glitchInterval;
    
    card.addEventListener('mouseenter', () => {
        glitchInterval = setInterval(() => {
            let glitchedText = originalText.split('');
            const numMutations = Math.floor(Math.random() * 15) + 5;
            for (let i = 0; i < numMutations; i++) {
                const idx = Math.floor(Math.random() * glitchedText.length);
                if (glitchedText[idx] !== '\n' && glitchedText[idx] !== ' ') {
                    glitchedText[idx] = glitchChars[Math.floor(Math.random() * glitchChars.length)];
                }
            }
            portrait.textContent = glitchedText.join('');
        }, 100);
    });

    card.addEventListener('mouseleave', () => {
        clearInterval(glitchInterval);
        portrait.textContent = originalText;
    });
}

// Boot sequence
window.onload = () => {
    initMatrix();
    initAsciiGlitch();
    commandInput.disabled = true;
    
    let bootLines = [
        "INITIALIZING CUDA CORES...",
        "ALLOCATING GPU MEMORY: 80GB VRAM OK",
        "LOADING TENSOR METRICS..."
    ];
    
    // Add rapid hex dump
    for(let i=0; i<20; i++) {
        let addr = "0x" + Math.floor(Math.random() * 0xFFFFFFFF).toString(16).padStart(8, '0').toUpperCase();
        let hex = Array.from({length: 8}, () => Math.floor(Math.random() * 0xFFFF).toString(16).padStart(4, '0').toUpperCase()).join(' ');
        bootLines.push(`TENSOR_ADDR: ${addr}  GRAD: ${hex}  [OK]`);
    }
    
    bootLines = bootLines.concat([
        "LOADING PRE-TRAINED WEIGHTS...",
        "OPTIMIZING GRADIENT DESCENT [=================>] 100%",
        "CONVERGENCE ACHIEVED."
    ]);
    
    let delay = 0;
    bootLines.forEach((line, index) => {
        setTimeout(() => {
            printOutput(`<span style="opacity: 0.8; font-size: 14px;">${line}</span>`, true);
        }, delay);
        // Extremely fast for the hex dump
        delay += (index > 2 && index < 23) ? 20 + Math.random() * 30 : 300 + Math.random() * 400;
    });
    
    setTimeout(() => {
        outputDiv.innerHTML = '';
        printOutput(`<span class="ascii-art">${asciiArt}</span>`, true);
        commandInput.disabled = false;
        commandInput.focus();
        document.fonts.ready.then(() => {
            updateCursor();
        });
    }, delay + 500);
};

// Handle Input
commandInput.addEventListener('keydown', function(e) {
    if (e.key === 'Enter') {
        const command = this.value.trim().toLowerCase();
        
        if (command) {
            commandHistory.push(command);
            historyIndex = commandHistory.length;
        }
        
        this.value = '';
        
        // Echo command
        printOutput(`<span class="prompt">${promptSpan.textContent}</span> <span class="command-echo">${command}</span>`, true);
        
        processCommand(command);
    } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        if (historyIndex > 0) {
            historyIndex--;
            this.value = commandHistory[historyIndex];
            updateCursor();
        }
    } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        if (historyIndex < commandHistory.length - 1) {
            historyIndex++;
            this.value = commandHistory[historyIndex];
        } else {
            historyIndex = commandHistory.length;
            this.value = '';
        }
        updateCursor();
    }
});

// Keep focus on input when clicking anywhere (except the widgets)
document.addEventListener('click', (e) => {
    if (e.target.closest('#neural-net-widget') || e.target.closest('#help-button')) return;
    commandInput.focus();
});

// Help Button Easter Egg
const helpBtn = document.getElementById('help-button');
if (helpBtn) {
    helpBtn.addEventListener('click', () => {
        // Automatically type 'ls' and execute it
        printOutput(`<span class="prompt">${promptSpan.textContent}</span> <span class="command-echo">ls</span>`, true);
        processCommand('ls');
        commandInput.focus();
    });
}

// Neural Net Widget Easter Egg
const nnWidget = document.querySelector('.nn-ascii');
const nnTipsContainer = document.getElementById('nn-tips-container');

if (nnWidget && nnTipsContainer) {
    nnWidget.addEventListener('click', () => {
        const randomTip = mlTips[Math.floor(Math.random() * mlTips.length)];
        
        const tipEl = document.createElement('div');
        tipEl.className = 'nn-tip';
        tipEl.innerHTML = `<span class="highlight">[SPICY ML TIP]</span> ${randomTip}`;
        
        // Append to container (new comes at the bottom)
        nnTipsContainer.appendChild(tipEl);
        
        // Remove after 10 seconds
        setTimeout(() => {
            if (tipEl.parentNode) {
                tipEl.parentNode.removeChild(tipEl);
            }
        }, 10000);
    });
}

// Update custom cursor position
commandInput.addEventListener('input', updateCursor);
commandInput.addEventListener('keyup', updateCursor);
commandInput.addEventListener('keydown', updateCursor);
commandInput.addEventListener('click', updateCursor);

function updateCursor() {
    const charWidth = 9.6; // approx width of 16px Fira Code char
    const promptWidth = promptSpan.offsetWidth + 10;
    const inputPos = commandInput.selectionStart || 0;
    
    const cursor = document.getElementById('cursor');
    if (cursor) {
        cursor.style.left = `${promptWidth + (inputPos * charWidth)}px`;
    }
}

// Advanced Features Handlers


function processCommand(cmd) {
    if (!cmd) return;

    if (cmd.startsWith('sudo ')) {
        printOutput(`<span class="error">gkumar is not in the sudoers file. This incident will be reported.</span>`, true);
        return;
    }
    if (cmd.startsWith('theme ')) {
        const t = cmd.split(' ')[1];
        printOutput(`<span class="success">${changeTheme(t)}</span>`, true);
        return;
    }

    const parts = cmd.split(' ');
    const baseCmd = parts[0];
    const args = parts.slice(1).join(' ');

    switch(baseCmd) {
        case 'ls':
        case 'help':
            printOutput(helpText, true);
            break;
        case 'date':
            printOutput(new Date().toString(), true);
            break;
        case 'about':
            typeText(resumeData.about);
            break;
        case 'experience':
            typeText(resumeData.experience);
            break;
        case 'education':
            typeText(resumeData.education);
            break;
        case 'skills':
            typeText(resumeData.skills);
            break;
        case 'projects':
            typeText(resumeData.projects);
            break;
        case 'publications':
            typeText(resumeData.publications);
            break;
        case 'contact':
            printOutput(resumeData.contact, true);
            break;
        case 'clear':
            outputDiv.innerHTML = '';
            break;
        case 'pwd':
            printOutput("/home/gkumar/portfolio", true);
            break;
        case 'history':
            printOutput(commandHistory.map((c, i) => `  ${i+1}  ${c}`).join('<br>'), true);
            break;
        case 'whoami':
            printOutput("gkumar<br>Privileges: ROOT<br>Session: active", true);
            break;
        case 'ml_tips':
            printOutput(`<span class="success">[SPICY ML TIP]</span> ${mlTips[Math.floor(Math.random() * mlTips.length)]}`, true);
            break;
        case 'github':
            printOutput("Opening GitHub profile...", true);
            setTimeout(() => window.open("https://github.com/gaurav-kumar", "_blank"), 500);
            break;
        case 'linkedin':
            printOutput("Opening LinkedIn profile...", true);
            setTimeout(() => window.open("https://www.linkedin.com/in/connectgaurav/", "_blank"), 500);
            break;

        default:
            printOutput(`<span class="error">Command not found: ${baseCmd}. Type 'ls' for available commands.</span>`, true);
    }
}

function printOutput(html, instant = false) {
    const line = document.createElement('div');
    line.className = 'output-line';
    line.innerHTML = html;
    outputDiv.appendChild(line);
    scrollToBottom();
}

function typeText(text) {
    // Disable input while typing
    commandInput.disabled = true;
    
    const line = document.createElement('div');
    line.className = 'output-line';
    outputDiv.appendChild(line);
    
    let i = 0;
    const speed = 10; // ms per char

    function type() {
        if (i < text.length) {
            // Handle basic formatting if needed, but here we just do plain text
            line.textContent += text.charAt(i);
            i++;
            scrollToBottom();
            setTimeout(type, speed);
        } else {
            commandInput.disabled = false;
            commandInput.focus();
        }
    }
    
    type();
}

function scrollToBottom() {
    terminal.scrollTop = terminal.scrollHeight;
}
