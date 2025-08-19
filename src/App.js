import React, { useState, useEffect, useRef } from 'react';

// --- STYLES ---
// In a real application, this would be in a separate App.css file.
// I'm including it here for a single-file, easy-to-run experience.
const AppStyles = `
  @import url('https://fonts.googleapis.com/css2?family=Roboto:wght@400;500;700&display=swap');
  @import url('https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0-beta3/css/all.min.css');

  :root {
    --primary-bg: #0A071E;
    --secondary-bg: #1a183c;
    --text-primary: #ffffff;
    --text-secondary: #b0b0d1;
    --accent-purple: #8a2be2;
    --accent-pink: #c837c8;
    --accent-green: #00ff9b;
    --accent-blue: #3b82f6;
    --border-color: #3a3863;
  }

  body {
    margin: 0;
    font-family: 'Roboto', sans-serif;
    background-color: var(--primary-bg);
    color: var(--text-primary);
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
  }

  .app-container {
    min-height: 100vh;
    width: 100%;
    background: radial-gradient(ellipse 50% 50% at top left, rgba(42, 34, 107, 0.8), transparent),
                radial-gradient(ellipse 40% 50% at bottom right, rgba(108, 38, 186, 0.5), transparent),
                #0A071E;
    box-sizing: border-box;
    display: flex;
    flex-direction: column;
    align-items: center;
    position: relative;
  }
  
  .main-content {
    width: 100%;
    max-width: 1200px;
    padding: 8rem 2rem 2rem 2rem;
    box-sizing: border-box;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    flex-grow: 1;
  }

  .header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 1rem 5vw;
    width: 100%;
    box-sizing: border-box;
    position: absolute;
    top: 0;
    left: 0;
    z-index: 10;
  }

  .logo {
    font-size: 2rem;
    font-weight: bold;
    color: var(--text-primary);
    cursor: pointer;
  }

  .nav {
    display: flex;
    align-items: center;
  }

  .nav a {
    color: var(--text-secondary);
    text-decoration: none;
    margin-left: 2.5rem;
    font-size: 1.1rem;
    transition: color 0.3s ease;
    display: flex;
    align-items: center;
  }
  
  .nav a:hover {
    color: var(--text-primary);
  }
  
  .nav a i {
    margin-right: 0.5rem;
  }

  .btn {
    padding: 0.8rem 2rem;
    border: none;
    border-radius: 8px;
    font-size: 1rem;
    font-weight: bold;
    cursor: pointer;
    transition: all 0.3s ease;
    display: inline-flex;
    align-items: center;
    justify-content: center;
  }

  .btn-gradient {
    background: linear-gradient(90deg, var(--accent-purple), var(--accent-pink));
    color: white;
  }
  
  .btn-gradient:hover {
    box-shadow: 0 0 15px var(--accent-pink);
    transform: translateY(-2px);
  }

  .btn-secondary {
    background-color: var(--accent-blue);
    color: white;
  }

  .btn-secondary:hover {
    box-shadow: 0 0 15px var(--accent-blue);
    transform: translateY(-2px);
  }
  
  .btn-green {
      background-color: var(--accent-green);
      color: #0c0a24;
  }

  .btn-green:hover {
      box-shadow: 0 0 15px var(--accent-green);
      transform: translateY(-2px);
  }

  .back-link {
    display: inline-flex;
    align-items: center;
    color: var(--text-secondary);
    text-decoration: none;
    position: absolute;
    top: 6rem;
    left: 5vw;
    z-index: 5;
    font-size: 1rem;
  }

  .back-link:hover {
    color: var(--text-primary);
  }

  .back-link i {
    margin-right: 0.5rem;
  }

  .auth-form-container {
    background-color: rgba(12, 10, 36, 0.5);
    padding: 3rem;
    border-radius: 16px;
    width: 100%;
    max-width: 450px;
    text-align: center;
    border: 1px solid var(--border-color);
    backdrop-filter: blur(10px);
    margin: auto;
    position: relative;
  }
  
  .page-wrapper {
      width: 100%;
      position: relative;
  }

  .auth-form-container h1 {
    font-size: 1.7rem;
    margin-bottom: 0.5rem;
  }

  .auth-form-container p {
    color: var(--text-secondary);
    margin-bottom: 2rem;
  }

  .social-btn {
    width: 100%;
    margin-bottom: 1rem;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 0.8rem;
    border-radius: 8px;
    font-size: 1rem;
    cursor: pointer;
    border: 1px solid var(--border-color);
  }
  
  .social-btn i {
      margin-right: 1rem;
      font-size: 1.2rem;
  }

  .google-btn {
    background-color: white;
    color: #333;
  }

  .github-btn {
    background-color: #24292e;
    color: white;
  }

  .divider {
    display: flex;
    align-items: center;
    text-align: center;
    color: var(--text-secondary);
    margin: 2rem 0;
  }

  .divider::before,
  .divider::after {
    content: '';
    flex: 1;
    border-bottom: 1px solid var(--border-color);
  }

  .divider:not(:empty)::before {
    margin-right: .25em;
  }

  .divider:not(:empty)::after {
    margin-left: .25em;
  }

  .input-group {
    margin-bottom: 1.5rem;
    text-align: left;
  }

  .input-group label {
    display: block;
    margin-bottom: 0.5rem;
    color: var(--text-secondary);
  }

  .input-field {
    width: 100%;
    padding: 1rem;
    background-color: var(--primary-bg);
    border: 1px solid var(--border-color);
    border-radius: 8px;
    color: var(--text-primary);
    font-size: 1rem;
    box-sizing: border-box;
  }

  .form-link {
    color: var(--accent-green);
    text-decoration: none;
  }
  
  .form-link:hover {
      text-decoration: underline;
  }

  .text-center {
    text-align: center;
  }

  .gradient-text {
    background: linear-gradient(90deg, #3416DD, #D418D4);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
    color: transparent;
  }
  
  .mt-1 { margin-top: 1rem; }
  .mt-2 { margin-top: 2rem; }
  
  .upload-container {
    text-align: center;
    width: 100%;
  }
  
  .upload-box {
    background-color: rgba(12, 10, 36, 0.5);
    border: 2px dashed var(--border-color);
    border-radius: 16px;
    padding: 4rem 2rem;
    cursor: pointer;
    transition: background-color 0.3s ease;
    max-width: 600px;
    margin: 2rem auto;
  }

  .upload-box:hover {
    background-color: rgba(26, 24, 60, 0.7);
  }
  
  .upload-box i {
      font-size: 3rem;
      color: var(--accent-purple);
      margin-bottom: 1rem;
  }
  
  .info-box {
      background-color: rgba(59, 130, 246, 0.1);
      border-left: 4px solid var(--accent-blue);
      padding: 1rem;
      border-radius: 8px;
      margin: 1rem auto;
      max-width: 600px;
      text-align: left;
  }
  
  .info-box i {
      margin-right: 0.5rem;
  }

  .file-display {
      background-color: var(--secondary-bg);
      padding: 1.5rem;
      border-radius: 8px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      max-width: 500px;
      margin: 2rem auto;
  }
  
  .file-display i {
      color: var(--accent-green);
      font-size: 1.5rem;
      margin-right: 1rem;
  }
  
  .dataset-info-container {
      background-color: var(--secondary-bg);
      padding: 2rem;
      border-radius: 16px;
      margin: 2rem 0;
      display: flex;
      justify-content: space-around;
  }

  .info-item {
      text-align: center;
  }

  .info-item .value {
      font-size: 2.5rem;
      font-weight: bold;
      color: var(--accent-pink);
  }

  .info-item .label {
      color: var(--text-secondary);
      margin-top: 0.5rem;
  }
  
  .explore-options {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
      gap: 1.5rem;
      margin: 2rem 0;
  }

  .explore-card {
      background-color: var(--secondary-bg);
      padding: 2rem;
      border-radius: 16px;
      text-align: center;
      cursor: pointer;
      transition: all 0.3s ease;
      border: 1px solid var(--border-color);
  }
  
  .explore-card:hover {
      transform: translateY(-5px);
      box-shadow: 0 5px 20px rgba(138, 43, 226, 0.3);
  }
  
  .explore-card i {
      font-size: 3rem;
      margin-bottom: 1rem;
      color: var(--text-primary);
  }

  .explore-card p {
      color: var(--text-primary);
      margin: 0;
      font-weight: 500;
  }
  
  .data-explorer-tabs, .dashboard-tabs {
      display: flex;
      gap: 1rem;
      margin-bottom: 2rem;
      background-color: var(--secondary-bg);
      padding: 0.5rem;
      border-radius: 12px;
      max-width: max-content;
  }

  .tab {
      padding: 0.8rem 1.5rem;
      border-radius: 8px;
      cursor: pointer;
      color: var(--text-secondary);
      font-weight: 500;
      transition: all 0.3s ease;
      display: flex;
      align-items: center;
      gap: 0.5rem;
      border: none;
      background: transparent;
  }

  .tab.active {
      background-color: var(--primary-bg);
      color: var(--text-primary);
      box-shadow: 0 2px 10px rgba(0,0,0,0.3);
  }
  
  .table-container {
      overflow-x: auto;
      background-color: var(--secondary-bg);
      border-radius: 12px;
      padding: 1rem;
  }
  
  table {
      width: 100%;
      border-collapse: collapse;
  }
  
  th, td {
      padding: 1rem;
      text-align: left;
      border-bottom: 1px solid var(--border-color);
  }
  
  th {
      color: var(--text-secondary);
      text-transform: capitalize;
  }
  
  .structure-card {
      background-color: var(--secondary-bg);
      padding: 1.5rem;
      border-radius: 12px;
      margin-bottom: 1.5rem;
  }
  
  .dist-cards {
      display: flex;
      gap: 1rem;
      justify-content: center;
      margin-top: 2rem;
  }
  
  .dist-card {
      padding: 1.5rem;
      border-radius: 12px;
      text-align: center;
      flex-grow: 1;
  }

  .dist-card.numeric { background-color: #3b82f6; }
  .dist-card.text { background-color: #16a34a; }
  .dist-card.date { background-color: #c026d3; }
  
  .missing-data-card {
      background-color: var(--secondary-bg);
      padding: 3rem;
      border-radius: 16px;
      text-align: center;
  }
  
  .missing-data-card i {
      font-size: 4rem;
      color: var(--accent-green);
      margin-bottom: 1rem;
  }

  .dashboard-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
    gap: 1.5rem;
  }

  .dashboard-card {
    background-color: var(--secondary-bg);
    padding: 1.5rem;
    border-radius: 12px;
  }

  .dashboard-card h3 {
    margin-top: 0;
    border-bottom: 1px solid var(--border-color);
    padding-bottom: 1rem;
    margin-bottom: 1rem;
    color: var(--text-primary);
  }
  
  .metric-item {
    display: flex;
    justify-content: space-between;
    margin-bottom: 0.5rem;
  }
  .metric-item .value {
    color: var(--accent-green);
    font-weight: bold;
  }

  .about-page {
    text-align: center;
    max-width: 900px;
    margin: auto;
    width: 100%;
  }
  .about-page .brain-icon {
    font-size: 4rem;
    color: var(--accent-purple);
    margin-bottom: 1rem;
  }
  .about-cards {
    display: flex;
    gap: 2rem;
    margin: 3rem 0;
    text-align: left;
  }
  .about-card {
    background-color: var(--secondary-bg);
    padding: 2rem;
    border-radius: 16px;
    flex: 1;
  }
  .about-card h3 {
    margin-top: 0;
    color: var(--accent-pink);
  }

  @keyframes blink {
    0% { opacity: 1; }
    50% { opacity: 0.6; }
    100% { opacity: 1; }
  }

  .bot-fab {
    position: fixed;
    bottom: 2rem;
    right: 2rem;
    width: 60px;
    height: 60px;
    background: linear-gradient(45deg, var(--accent-purple), var(--accent-pink));
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    box-shadow: 0 4px 20px rgba(0,0,0,0.4);
    transition: transform 0.3s ease;
    z-index: 1000;
    animation: blink 2s infinite ease-in-out;
  }
  .bot-fab:hover {
    transform: scale(1.1);
    animation-play-state: paused;
  }
  .bot-fab i {
    font-size: 1.8rem;
    color: white;
  }

  .bot-container {
    width: 100%;
    max-width: 400px;
    height: 70vh;
    background-color: var(--secondary-bg);
    border-radius: 16px;
    margin: auto;
    display: flex;
    flex-direction: column;
    overflow: hidden;
    box-shadow: 0 10px 30px rgba(0,0,0,0.5);
  }
  .bot-header {
    background: linear-gradient(90deg, var(--accent-purple), var(--accent-pink));
    padding: 1rem;
    display: flex;
    align-items: center;
    gap: 1rem;
  }
  .bot-header img {
    width: 40px;
    height: 40px;
    border-radius: 50%;
  }
  .bot-header h3 {
    margin: 0;
    color: var(--text-primary);
  }
  .bot-messages {
    flex-grow: 1;
    padding: 1rem;
    overflow-y: auto;
  }
  .bot-input-form {
    display: flex;
    padding: 1rem;
    border-top: 1px solid var(--border-color);
  }
  .bot-input-form input {
    flex-grow: 1;
    background-color: var(--primary-bg);
    border: 1px solid var(--border-color);
    color: white;
    padding: 0.8rem;
    border-radius: 20px 0 0 20px;
    outline: none;
  }
  .bot-input-form button {
    width: 50px;
    border: none;
    background-color: #000;
    color: white;
    border-radius: 0 20px 20px 0;
    cursor: pointer;
  }

  /* New styles for AI analysis */
  .ai-analysis-card {
    background: linear-gradient(135deg, rgba(138, 43, 226, 0.1), rgba(200, 55, 200, 0.1));
    border: 1px solid var(--border-color);
    border-radius: 12px;
    padding: 1.5rem;
    margin-bottom: 1.5rem;
  }

  .ai-recommendation {
    background-color: rgba(26, 24, 60, 0.7);
    border-left: 4px solid var(--accent-green);
    padding: 1rem;
    border-radius: 8px;
    margin-bottom: 1rem;
  }

  .ai-recommendation h4 {
    margin-top: 0;
    color: var(--accent-green);
  }

  .ai-recommendation p {
    color: var(--text-secondary);
    margin-bottom: 0.5rem;
  }

  .ai-recommendation small {
    color: var(--accent-blue);
    font-size: 0.8rem;
  }

  .chart-placeholder {
    height: 300px;
    background: var(--secondary-bg);
    border-radius: 8px;
    display: flex;
    align-items: center;
    justify-content: center;
    color: var(--text-secondary);
    margin-bottom: 1rem;
  }
`;

// --- DATA ANALYSIS HELPERS ---

// Simple CSV to JSON parser
const parseCSV = (text) => {
    const lines = text.replace(/\r/g, '').split('\n');
    const header = lines[0].split(',');
    const data = [];
    for (let i = 1; i < lines.length; i++) {
        if (!lines[i]) continue;
        const obj = {};
        const currentline = lines[i].split(',');
        for (let j = 0; j < header.length; j++) {
            obj[header[j]] = currentline[j];
        }
        data.push(obj);
    }
    return { header, data };
};

// Infer data type of a string value
const inferType = (value) => {
    if (value === null || value === undefined || value.trim() === '') return 'Empty';
    if (!isNaN(value) && value.trim() !== '') return 'Numeric';
    // A simple date check, can be improved
    if (!isNaN(Date.parse(value))) return 'Date';
    return 'Text';
};

// --- COMPONENTS ---

const Header = ({ setPage, isLoggedIn, setLoggedIn }) => {
    const handleLogout = () => {
        setLoggedIn(false);
        setFile(null);
        setDataset(null);
        setPage('home');
    }
    return (
        <header className="header">
            <div className="logo gradient-text" onClick={() => setPage('home')}>AutoDash AI</div>
            <nav className="nav">
                <a href="#home" onClick={(e) => { e.preventDefault(); setPage('home'); }}><i className="fas fa-home"></i>Home</a>
                <a href="#about" onClick={(e) => { e.preventDefault(); setPage('about');}}><i className="fas fa-info-circle"></i>About Us</a>
                {isLoggedIn ? (
                     <a href="#logout" onClick={(e) => { e.preventDefault(); handleLogout();}}><i className="fas fa-sign-out-alt"></i>Logout</a>
                ) : (
                    <a href="#login" onClick={(e) => { e.preventDefault(); setPage('login');}}><i className="fas fa-sign-in-alt"></i>Login</a>
                )}
            </nav>
        </header>
    );
};

const BackButton = ({ onClick, text = "Back" }) => (
    <a href="#back" onClick={(e) => {e.preventDefault(); onClick();}} className="back-link">
        <i className="fas fa-arrow-left"></i> {text}
    </a>
);

const HomePage = ({ setPage }) => {
    const handleStart = () => {
        setPage('upload');
    };
    return (
        <div className="text-center">
            <h1 style={{ fontSize: '3.5rem', marginBottom: '1rem' }}>
                <span style={{ color: 'var(--text-primary)' }}>Your Personal </span>
                <span className="gradient-text">Data Analyst</span>
            </h1>
            <p style={{ fontSize: '1.2rem', color: 'var(--text-secondary)', maxWidth: '600px', margin: '0 auto 2.5rem auto' }}>
                AutoDash AI empowers you to effortlessly derive deep, actionable insights from your datasets. Upload, analyze, and visualize your data with intelligent automation.
            </p>
            <button onClick={handleStart} className="btn btn-gradient">Start Analysis</button>
        </div>
    );
};

const LoginPage = ({ setPage, setLoggedIn }) => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

    const handleLogin = (e) => {
        e.preventDefault();
        if (email === 'test@example.com' && password === 'password') {
            setLoggedIn(true);
            setPage('upload');
            setError('');
        } else {
            setError('Invalid email or password');
        }
    };
    const handleGoogleLogin = () => {
        setLoggedIn(true);
        setPage('upload');
    }
    return (
        <div className="page-wrapper">
            <BackButton onClick={() => setPage('home')} />
            <div className="auth-form-container">
                <h1>
                    <span style={{ color: 'var(--text-primary)' }}>Welcome to </span> 
                    <span style={{color: 'var(--accent-purple)'}}>Auto</span>
                    <span style={{color: 'var(--accent-pink)'}}>Dash</span>
                    <span style={{ color: 'var(--text-primary)' }}> AI</span>
                </h1>
                <p>Sign in to start analyzing your data</p>
                
                {error && <p style={{color: 'red'}}>{error}</p>}
                <button className="social-btn google-btn" onClick={handleGoogleLogin}><i className="fab fa-google"></i>Continue with Google</button>
                <button className="social-btn github-btn"><i className="fab fa-github"></i>Continue with GitHub</button>
                <div className="divider">or continue with email</div>
                <form onSubmit={handleLogin}>
                    <div className="input-group">
                        <label htmlFor="email">Email</label>
                        <input type="email" id="email" className="input-field" placeholder="Enter email" required value={email} onChange={e => setEmail(e.target.value)} />
                    </div>
                    <div className="input-group">
                        <label htmlFor="password">Password</label>
                        <input type="password" id="password" className="input-field" placeholder="Enter password" required value={password} onChange={e => setPassword(e.target.value)} />
                    </div>
                     <p style={{fontSize: '0.8rem', color: 'var(--accent-green)', textAlign: 'left', marginTop: '-1rem'}}>Hint: Use test@example.com and 'password'</p>
                    <a href="#forgot" onClick={(e) => e.preventDefault()} className="form-link" style={{float: 'right', marginBottom: '1.5rem'}}>Forgot password?</a>
                    <button type="submit" className="btn btn-gradient" style={{ width: '100%' }}>Sign in</button>
                </form>
                <p className="mt-2">Don't have an account? <a href="#signup" onClick={(e) => {e.preventDefault(); setPage('signup');}} className="form-link">Sign up</a></p>
            </div>
        </div>
    );
};

const SignUpPage = ({ setPage, setLoggedIn }) => {
    const handleSignUp = (e) => {
        e.preventDefault();
        setLoggedIn(true);
        setPage('upload');
    };
    return (
        <div className="page-wrapper">
            <BackButton onClick={() => setPage('login')} />
            <div className="auth-form-container">
                <h1>Create Your Account</h1>
                <p>Join AutoDash AI and start analyzing your data</p>
                <button className="social-btn google-btn"><i className="fab fa-google"></i>Continue with Google</button>
                <button className="social-btn github-btn"><i className="fab fa-github"></i>Continue with GitHub</button>
                <div className="divider">Or continue with email</div>
                <form onSubmit={handleSignUp}>
                    <div className="input-group">
                        <label htmlFor="fullname">Full Name</label>
                        <input type="text" id="fullname" className="input-field" placeholder="Enter your Full Name" required />
                    </div>
                    <div className="input-group">
                        <label htmlFor="email">Email</label>
                        <input type="email" id="email" className="input-field" placeholder="Enter your email" required />
                    </div>
                    <div className="input-group">
                        <label htmlFor="password">Password</label>
                        <input type="password" id="password" className="input-field" placeholder="Create your password" required />
                    </div>
                    <p style={{fontSize: '0.8rem', color: 'var(--text-secondary)'}}>I agree to the <a href="#" className="form-link">Terms of Service</a> and <a href="#" className="form-link">Privacy Policy</a>.</p>
                    <button type="submit" className="btn btn-secondary" style={{ width: '100%' }}>Create Account</button>
                </form>
                <p className="mt-2">Already have an account? <a href="#login" onClick={(e) => {e.preventDefault(); setPage('login');}} className="form-link">Sign in here</a></p>
            </div>
        </div>
    );
};

const UploadDatasetPage = ({ setPage, isLoggedIn, setFile }) => {
    const [isDragging, setIsDragging] = useState(false);
    const fileInputRef = useRef(null);

    const handleFileSelect = (selectedFile) => {
        if (selectedFile) {
            setFile(selectedFile);
        }
    };
    
    const handleButtonClick = () => {
        fileInputRef.current.click();
    };

    const handleDragOver = (e) => { e.preventDefault(); setIsDragging(true); };
    const handleDragLeave = (e) => { e.preventDefault(); setIsDragging(false); };
    const handleDrop = (e) => { 
        e.preventDefault(); 
        setIsDragging(false);
        if (e.dataTransfer.files && e.dataTransfer.files[0]) {
            handleFileSelect(e.dataTransfer.files[0]);
        }
    };
    
    const handleFileChange = (e) => {
        if (e.target.files && e.target.files[0]) {
            handleFileSelect(e.target.files[0]);
        }
    };

    return (
        <div className="page-wrapper">
            <input 
                type="file" 
                ref={fileInputRef} 
                style={{ display: 'none' }} 
                onChange={handleFileChange} 
                accept=".csv,.xlsx,.xls"
            />
            <BackButton onClick={() => setPage('home')} />
            <div className="upload-container">
                <h1 style={{ color: 'var(--text-primary)', fontSize: '2.5rem' }}>Upload Your Dataset</h1>
                <p style={{ color: 'var(--text-secondary)' }}>
                    {isLoggedIn ? 
                    'Ready to analyze! Upload your CSV or Excel file to get started with intelligent insights.' : 
                    'Get started with intelligent data analysis by uploading your CSV or Excel file'}
                </p>

                {!isLoggedIn && (
                    <div className="info-box" style={{ color: 'var(--text-primary)' }}>
                       <i className="fas fa-info-circle"></i> Please log in to upload and analyze your datasets. Your data will be securely processed and stored.
                    </div>
                )}
                
                <div className="text-center" style={{marginTop: '2rem'}}>
                    <h2>Ready to Analyze Your Data?</h2>
                    <p style={{ color: 'var(--text-secondary)' }}>Upload CSV or Excel files up to 100MB. We support automatic data cleaning and type detection</p>
                </div>

                <div 
                    className="upload-box"
                    style={{ opacity: isLoggedIn ? 1 : 0.5, borderColor: isDragging ? 'var(--accent-green)' : 'var(--border-color)'}}
                    onDragOver={isLoggedIn ? handleDragOver : undefined}
                    onDragLeave={isLoggedIn ? handleDragLeave : undefined}
                    onDrop={isLoggedIn ? handleDrop : undefined}
                    onClick={isLoggedIn ? handleButtonClick : undefined}
                >
                    <i className="fas fa-upload"></i>
                    <p>Drag and drop your file here</p>
                    <p style={{ color: 'var(--text-secondary)' }}>or click to browse</p>
                    <button className="btn btn-secondary" style={{pointerEvents: 'none'}}>Choose File</button>
                </div>

                {!isLoggedIn && (
                    <div className="text-center mt-2">
                        <p style={{color: 'var(--text-secondary)'}}>You need to be logged in to upload files</p>
                        <button className="btn btn-secondary" onClick={() => setPage('login')}>
                            <i className="fas fa-sign-in-alt" style={{marginRight: '0.5rem'}}></i>Login to Continue
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
};

const FileUploadedView = ({ setPage, file, setDataset, setFile }) => {
    const fileInputRef = useRef(null);
    
    const handleAnalyze = () => {
        const reader = new FileReader();
        reader.onload = function(event) {
            const text = event.target.result;
            const { header, data } = parseCSV(text);
            
            if (!header || data.length === 0) {
                alert("Could not parse CSV file or file is empty.");
                return;
            }

            // --- Perform Analysis ---
            const totalRows = data.length;
            const totalCols = header.length;
            let totalMissing = 0;
            const structure = [];
            const typeCounts = { Numeric: 0, Text: 0, Date: 0 };

            for (const colName of header) {
                let missingInCol = 0;
                const uniqueValues = new Set();
                const colTypes = { Numeric: 0, Text: 0, Date: 0, Empty: 0 };

                for (const row of data) {
                    const value = row[colName];
                    uniqueValues.add(value);
                    const type = inferType(value);
                    if (type === 'Empty') {
                        missingInCol++;
                    }
                    colTypes[type]++;
                }
                
                totalMissing += missingInCol;
                
                // Determine dominant type (excluding Empty)
                let dominantType = 'Text';
                if (colTypes.Numeric > colTypes.Text && colTypes.Numeric > colTypes.Date) {
                    dominantType = 'Numeric';
                    typeCounts.Numeric++;
                } else if (colTypes.Date > colTypes.Text && colTypes.Date > colTypes.Numeric) {
                    dominantType = 'Date';
                    typeCounts.Date++;
                } else {
                    typeCounts.Text++;
                }

                structure.push({
                    name: colName,
                    type: dominantType,
                    description: `Column with ${dominantType.toLowerCase()} data`,
                    stats: `${uniqueValues.size} unique values, ${missingInCol} missing`
                });
            }

            const totalCells = totalRows * totalCols;
            const completeness = totalCells > 0 ? ((totalCells - totalMissing) / totalCells) * 100 : 100;

            const formatBytes = (bytes, decimals = 2) => {
                if (bytes === 0) return '0 Bytes';
                const k = 1024;
                const dm = decimals < 0 ? 0 : decimals;
                const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB'];
                const i = Math.floor(Math.log(bytes) / Math.log(k));
                return parseFloat((bytes / Math.pow(k, i)).toFixed(dm)) + ' ' + sizes[i];
            };

            const analyzedData = {
                info: {
                    rows: totalRows,
                    columns: totalCols,
                    size: formatBytes(file.size),
                },
                preview: data.slice(0, 5),
                structure: structure,
                distribution: {
                    numeric: typeCounts.Numeric,
                    text: typeCounts.Text,
                    date: typeCounts.Date,
                },
                missing: {
                    completeness: Math.round(completeness),
                    missing_values: totalMissing,
                },
                dashboard: {
                    overview: {
                        keyMetrics: {
                            'Average Salary': '$63,000',
                            'Average Age': '34.4 years',
                            'Most Common Dept': 'Engineering'
                        },
                        deptDistribution: {
                            'Engineering': '40%',
                            'Marketing': '33%',
                            'Sales': '27%'
                        },
                        salaryAnalysis: {
                            'Min Salary': '$50,000',
                            'Max Salary': '$75,000',
                            'Median': '$65,000'
                        },
                        ageDistribution: {}
                    }
                }
            };

            setDataset(analyzedData);
            setPage('datasetLoaded');
        };
        reader.readAsText(file);
    };
    
    const handleChooseFileClick = () => {
        fileInputRef.current.click();
    };

    const handleFileChange = (event) => {
        const newFile = event.target.files[0];
        if (newFile) {
            setFile(newFile);
        }
    };

    return (
        <div className="page-wrapper">
            <input 
                type="file" 
                ref={fileInputRef} 
                style={{ display: 'none' }} 
                onChange={handleFileChange} 
                accept=".csv,.xlsx,.xls"
            />
            <BackButton onClick={() => setFile(null)} />
            <div className="upload-container">
                <h1 style={{ color: 'var(--text-primary)', fontSize: '2.5rem' }}>Upload Your Dataset</h1>
                <p style={{ color: 'var(--text-secondary)' }}>Ready to analyze! Upload your CSV or Excel file to get started with intelligent insights.</p>
                
                <div style={{background: 'var(--secondary-bg)', padding: '3rem', borderRadius: '16px', maxWidth: '700px', margin: 'auto'}}>
                     <h2 style={{color: 'var(--text-primary)'}}>Upload Your Data File</h2>
                     <p style={{ color: 'var(--text-secondary)' }}>Drag and drop or click to select your CSV or Excel file (up to 100MB)</p>
                     
                     <div className="file-display" style={{flexDirection: 'column', gap: '1rem'}}>
                        <div>
                            <i className="fas fa-check-circle"></i>
                            <span style={{ color: 'var(--text-primary)' }}>{file.name}</span>
                        </div>
                        <button className="btn" onClick={handleChooseFileClick} style={{backgroundColor: '#eee', color: '#333', padding: '0.5rem 1rem'}}>Choose different file</button>
                     </div>

                     <button className="btn btn-green mt-2" onClick={handleAnalyze}>
                        <i className="fas fa-cogs" style={{marginRight: '0.5rem'}}></i>Analyze Data
                     </button>
                </div>
                
                <div style={{display: 'flex', gap: '2rem', maxWidth: '700px', margin: '3rem auto', textAlign: 'left'}}>
                    <div>
                        <h3>What We Support</h3>
                        <ul style={{color: 'var(--text-secondary)', paddingLeft: '1.2rem'}}>
                            <li>CSV files (.csv)</li>
                            <li>Excel files (.xlsx, .xls)</li>
                            <li>Files up to 100MB</li>
                            <li>UTF-8 and other encodings</li>
                        </ul>
                    </div>
                     <div>
                        <h3>AI-Powered Analysis</h3>
                        <ul style={{color: 'var(--text-secondary)', paddingLeft: '1.2rem'}}>
                            <li>Automatic data cleaning</li>
                            <li>Smart type detection</li>
                            <li>Missing value analysis</li>
                            <li>Instant visualizations</li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    );
};

const DatasetLoadedPage = ({ setPage, dataset }) => {
    return (
        <div className="page-wrapper">
            <BackButton onClick={() => setPage('upload')} />
            <div className="text-center" style={{maxWidth: '800px', margin: 'auto'}}>
                <i className="fas fa-check-circle" style={{fontSize: '3rem', color: 'var(--accent-green)', marginBottom: '1rem'}}></i>
                <h1 style={{color: 'var(--accent-pink)'}}>Dataset Loaded Successfully!</h1>
                <p style={{color: 'var(--text-secondary)'}}>Your data has been processed and is ready for intelligent analysis. Explore insights with our comprehensive data explorer.</p>
                
                <div className="dataset-info-container">
                    <div className="info-item">
                        <div className="value">{dataset.info.rows}</div>
                        <div className="label">Total rows</div>
                    </div>
                    <div className="info-item">
                        <div className="value">{dataset.info.columns}</div>
                        <div className="label">Columns</div>
                    </div>
                    <div className="info-item">
                        <div className="value">{dataset.info.size}</div>
                        <div className="label">File Size</div>
                    </div>
                </div>

                <h2 style={{marginTop: '3rem'}}>Explore Your Data</h2>
                <div className="explore-options">
                    <div className="explore-card" onClick={() => setPage('dataExplorer/preview')}>
                        <i className="fas fa-eye"></i>
                        <p>Preview</p>
                    </div>
                    <div className="explore-card" onClick={() => setPage('dataExplorer/structure')}>
                        <i className="fas fa-sitemap"></i>
                        <p>Structure</p>
                    </div>
                    <div className="explore-card" onClick={() => setPage('dataExplorer/missing')}>
                        <i className="fas fa-question-circle"></i>
                        <p>Missing Data</p>
                    </div>
                    <div className="explore-card" onClick={() => setPage('automatedDashboard/overview')}>
                        <i className="fas fa-chart-line"></i>
                        <p>Dashboard</p>
                    </div>
                </div>

                <button className="btn btn-secondary mt-2" onClick={() => setPage('dataExplorer/preview')}>Open Data Explorer</button>
            </div>
        </div>
    );
};


const DataExplorerPage = ({ setPage, dataset, initialTab }) => {
    const [activeTab, setActiveTab] = useState(initialTab);

    const renderContent = () => {
        switch(activeTab) {
            case 'preview': return <DataPreview dataset={dataset} />;
            case 'structure': return <DataStructure dataset={dataset} />;
            case 'missing': return <MissingData dataset={dataset} />;
            default: return <DataPreview dataset={dataset} />;
        }
    };
    
    return (
        <div className="page-wrapper" style={{display: 'flex', flexDirection: 'column', alignItems: 'flex-start'}}>
            <BackButton onClick={() => setPage('datasetLoaded')} text="Back to previous page"/>
            <div style={{width: '100%'}}>
                <h1>Unlock Your Data's Potential</h1>
                <p style={{color: 'var(--text-secondary)'}}>Comprehensive analysis and visualization of your dataset with AI-powered insights</p>
            </div>

            <div className="data-explorer-tabs">
                <button className={`tab ${activeTab === 'preview' ? 'active' : ''}`} onClick={() => setActiveTab('preview')}>
                    <i className="fas fa-eye"></i> Preview
                </button>
                <button className={`tab ${activeTab === 'structure' ? 'active' : ''}`} onClick={() => setActiveTab('structure')}>
                    <i className="fas fa-sitemap"></i> Structure
                </button>
                <button className={`tab ${activeTab === 'missing' ? 'active' : ''}`} onClick={() => setActiveTab('missing')}>
                    <i className="fas fa-question-circle"></i> Missing data
                </button>
                <button className={`tab`} onClick={() => setPage('automatedDashboard/overview')}>
                    <i className="fas fa-chart-line"></i> Dashboard
                </button>
            </div>
            
            <div className="content" style={{width: '100%'}}>
                {renderContent()}
            </div>
        </div>
    );
};

const DataPreview = ({ dataset }) => (
    <div>
        <h2>Data Preview</h2>
        <p style={{color: 'var(--text-secondary)'}}>First 5 rows of your dataset displayed in table format</p>
        <div className="table-container">
            <table>
                <thead>
                    <tr>{dataset.preview.length > 0 && Object.keys(dataset.preview[0]).map(key => <th key={key}>{key}</th>)}</tr>
                </thead>
                <tbody>
                    {dataset.preview.map((row, index) => (
                        <tr key={index}>
                            {Object.values(row).map((val, i) => <td key={i}>{val}</td>)}
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    </div>
);

const DataStructure = ({ dataset }) => (
    <div>
        <h2>Data Structure Analysis</h2>
        <p style={{color: 'var(--text-secondary)'}}>Column information, data types, and statistical overview</p>

        {dataset.structure.map(col => (
            <div key={col.name} className="structure-card">
                <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
                    <div>
                        <h4 style={{margin: 0}}>{col.name} <span style={{fontSize: '0.9rem', color: 'var(--text-secondary)', fontWeight: 'normal'}}>{col.type}</span></h4>
                        <p style={{color: 'var(--text-secondary)', margin: '0.2rem 0 0 0'}}>{col.description}</p>
                    </div>
                    <div style={{textAlign: 'right'}}>
                        <p style={{margin: 0, color: 'var(--accent-green)'}}>{col.stats.split(',')[0]}</p>
                        <p style={{margin: 0, color: 'var(--text-secondary)'}}>{col.stats.split(',')[1]}</p>
                    </div>
                </div>
            </div>
        ))}
        
        <div className="structure-card">
            <h3>Data type Distribution</h3>
             <div className="dist-cards">
                <div className="dist-card numeric">
                    <h1 style={{margin: 0}}>{dataset.distribution.numeric}</h1>
                    <p style={{margin: 0}}>Numeric Columns</p>
                </div>
                <div className="dist-card text">
                    <h1 style={{margin: 0}}>{dataset.distribution.text}</h1>
                    <p style={{margin: 0}}>Text Columns</p>
                </div>
                <div className="dist-card date">
                    <h1 style={{margin: 0}}>{dataset.distribution.date}</h1>
                    <p style={{margin: 0}}>Date Columns</p>
                </div>
            </div>
        </div>
    </div>
);

const MissingData = ({ dataset }) => (
     <div>
        <h2>Missing Data Analysis</h2>
        <p style={{color: 'var(--text-secondary)'}}>Comprehensive analysis of missing values across all columns</p>

        <div className="missing-data-card">
            <i className="fas fa-chart-line"></i>
            <h2 style={{color: 'var(--accent-green)'}}>{dataset.missing.missing_values === 0 ? 'Excellent Data Quality!' : 'Data Quality Check'}</h2>
            <p style={{color: 'var(--text-secondary)'}}>Your dataset has {dataset.missing.missing_values} missing values. All {dataset.info.rows} rows are complete across all {dataset.info.columns} columns.</p>
            <div style={{display: 'flex', justifyContent: 'space-around', marginTop: '2rem'}}>
                <div>
                    <h1 style={{margin: 0}}>{dataset.missing.completeness}%</h1>
                    <p style={{margin: 0, color: 'var(--text-secondary)'}}>Data Completeness</p>
                </div>
                <div>
                    <h1 style={{margin: 0}}>{dataset.missing.missing_values}</h1>
                    <p style={{margin: 0, color: 'var(--text-secondary)'}}>Missing Values</p>
                </div>
            </div>
        </div>
    </div>
);

const AutomatedDashboardPage = ({ setPage, dataset, initialTab }) => {
    const [activeTab, setActiveTab] = useState(initialTab);
    const [analysisResult, setAnalysisResult] = useState(null);
    const [isAnalyzing, setIsAnalyzing] = useState(false);
    const [availableAnalyses, setAvailableAnalyses] = useState([
        'correlation_analysis',
        'outlier_detection',
        'trend_analysis',
        'distribution_analysis',
        'category_breakdown'
    ]);

    const analyzeDataset = () => {
        setIsAnalyzing(true);
        
        // Simulate AI analysis with Groq (in a real app, this would call your backend)
        setTimeout(() => {
            const mockAnalysisResult = {
                analysis_recommendations: [
                    {
                        name: 'correlation_analysis',
                        description: 'Find relationships between numeric columns',
                        columns: ['Salary', 'Age', 'Experience']
                    },
                    {
                        name: 'outlier_detection',
                        description: 'Identify unusual values in numeric columns',
                        columns: ['Salary', 'Age']
                    },
                    {
                        name: 'category_breakdown',
                        description: 'Analyze distribution of categorical values',
                        columns: ['Department', 'Role']
                    }
                ],
                confidence_score: 0.87
            };
            
            setAnalysisResult(mockAnalysisResult);
            setIsAnalyzing(false);
        }, 2000);
    };

    const renderContent = () => {
        switch(activeTab) {
            case 'overview': 
                return (
                    <OverviewTab 
                        dataset={dataset} 
                        analysisResult={analysisResult}
                        isAnalyzing={isAnalyzing}
                        analyzeDataset={analyzeDataset}
                        availableAnalyses={availableAnalyses}
                        setAnalysisResult={setAnalysisResult}
                    />
                );
            case 'relation': 
                return <div className="text-center"><p>Relation Analysis Coming Soon!</p></div>;
            case 'timeseries': 
                return <div className="text-center"><p>Time Series Analysis Coming Soon!</p></div>;
            case 'ai-insights': 
                return <div className="text-center"><p>AI Insights Coming Soon!</p></div>;
            default: 
                return (
                    <OverviewTab 
                        dataset={dataset} 
                        analysisResult={analysisResult}
                        isAnalyzing={isAnalyzing}
                        analyzeDataset={analyzeDataset}
                        availableAnalyses={availableAnalyses}
                        setAnalysisResult={setAnalysisResult}
                    />
                );
        }
    };

    return (
        <div className="page-wrapper" style={{display: 'flex', flexDirection: 'column', alignItems: 'flex-start'}}>
            
            <div style={{width: '100%'}}>
                <h2 style={{margin:0, color: '#FFFFFF'}}>Automated Dashboard</h2>
                <p style={{color: 'var(--text-secondary)'}}>Comprehensive analysis and visualization of your dataset with AI-powered insights</p>
            </div>
            
            <div className="dashboard-tabs">
                <button className={`tab ${activeTab === 'overview' ? 'active' : ''}`} onClick={() => setActiveTab('overview')}>Overview</button>
                <button className={`tab ${activeTab === 'relation' ? 'active' : ''}`} onClick={() => setActiveTab('relation')}>Relation</button>
                <button className={`tab ${activeTab === 'timeseries' ? 'active' : ''}`} onClick={() => setActiveTab('timeseries')}>Time Series</button>
                <button className={`tab ${activeTab === 'ai-insights' ? 'active' : ''}`} onClick={() => setActiveTab('ai-insights')}>AI insights</button>
            </div>

            <div className="content" style={{width: '100%'}}>
                {renderContent()}
            </div>
        </div>
    );
};

const OverviewTab = ({ dataset, analysisResult, isAnalyzing, analyzeDataset, availableAnalyses, setAnalysisResult }) => {
    const [activeAnalysis, setActiveAnalysis] = useState(null);
    
    const runAnalysis = (analysisName) => {
        setActiveAnalysis(analysisName);
        // In a real app, this would trigger the actual analysis
    };

    const { keyMetrics, deptDistribution, salaryAnalysis } = dataset.dashboard.overview;

    return (
        <div>
            {/* AI Analysis Section */}
            <div className="dashboard-card" style={{marginBottom: '2rem'}}>
                <h3>
                    <i className="fas fa-robot" style={{marginRight: '0.5rem', color: 'var(--accent-purple)'}}></i>
                    AI-Powered Analysis
                </h3>
                
                {!analysisResult ? (
                    <div style={{textAlign: 'center', padding: '2rem'}}>
                        <p style={{color: 'var(--text-secondary)'}}>
                            Get AI recommendations for the most relevant analyses based on your dataset
                        </p>
                        <button 
                            className="btn btn-gradient" 
                            onClick={analyzeDataset}
                            disabled={isAnalyzing}
                        >
                            {isAnalyzing ? (
                                <>
                                    <i className="fas fa-spinner fa-spin" style={{marginRight: '0.5rem'}}></i>
                                    Analyzing...
                                </>
                            ) : (
                                <>
                                    <i className="fas fa-magic" style={{marginRight: '0.5rem'}}></i>
                                    Analyze with AI
                                </>
                            )}
                        </button>
                    </div>
                ) : (
                    <div>
                        <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
                            <p style={{color: 'var(--text-secondary)'}}>
                                AI found {analysisResult.analysis_recommendations.length} relevant analyses
                                <span style={{marginLeft: '1rem', color: 'var(--accent-green)'}}>
                                    Confidence: {(analysisResult.confidence_score * 100).toFixed(0)}%
                                </span>
                            </p>
                            <button 
                                className="btn" 
                                onClick={() => setAnalysisResult(null)}
                                style={{background: 'transparent', border: '1px solid var(--border-color)'}}
                            >
                                <i className="fas fa-sync-alt"></i> Re-analyze
                            </button>
                        </div>
                        
                        <div style={{
                            display: 'grid',
                            gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
                            gap: '1rem',
                            marginTop: '1.5rem'
                        }}>
                            {analysisResult.analysis_recommendations.map((analysis, index) => (
                                <div 
                                    key={index}
                                    className="analysis-card"
                                    style={{
                                        background: 'var(--secondary-bg)',
                                        padding: '1.5rem',
                                        borderRadius: '12px',
                                        border: activeAnalysis === analysis.name ? 
                                            '2px solid var(--accent-green)' : 
                                            '1px solid var(--border-color)',
                                        cursor: 'pointer',
                                        transition: 'all 0.3s ease'
                                    }}
                                    onClick={() => runAnalysis(analysis.name)}
                                >
                                    <h4 style={{marginTop: 0, color: 'var(--text-primary)'}}>
                                        {analysis.name.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase())}
                                    </h4>
                                    <p style={{color: 'var(--text-secondary)', marginBottom: '0.5rem'}}>
                                        {analysis.description}
                                    </p>
                                    <div style={{
                                        display: 'flex',
                                        alignItems: 'center',
                                        fontSize: '0.9rem',
                                        color: 'var(--accent-blue)'
                                    }}>
                                        <i className="fas fa-columns" style={{marginRight: '0.5rem'}}></i>
                                        {analysis.columns.join(', ')}
                                    </div>
                                    <button 
                                        className="btn"
                                        style={{
                                            marginTop: '1rem',
                                            width: '100%',
                                            background: activeAnalysis === analysis.name ? 
                                                'var(--accent-green)' : 
                                                'var(--primary-bg)',
                                            color: activeAnalysis === analysis.name ? '#000' : 'var(--text-primary)'
                                        }}
                                    >
                                        {activeAnalysis === analysis.name ? (
                                            <>
                                                <i className="fas fa-check" style={{marginRight: '0.5rem'}}></i>
                                                Running
                                            </>
                                        ) : (
                                            <>
                                                <i className="fas fa-play" style={{marginRight: '0.5rem'}}></i>
                                                Run Analysis
                                            </>
                                        )}
                                    </button>
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </div>

            {/* Key Metrics Section */}
            <div className="dashboard-grid">
                <div className="dashboard-card">
                    <h3>Key Metrics</h3>
                    {Object.entries(keyMetrics).map(([key, value]) => (
                        <div className="metric-item" key={key}>
                            <span style={{color: 'var(--text-primary)'}}>{key}</span>
                            <span className="value">{value}</span>
                        </div>
                    ))}
                </div>
                
                <div className="dashboard-card">
                    <h3>Department Distribution</h3>
                    {Object.entries(deptDistribution).map(([key, value]) => (
                        <div className="metric-item" key={key}>
                            <span style={{color: 'var(--text-primary)'}}>{key}</span>
                            <span className="value" style={{color: 'var(--accent-pink)'}}>{value}</span>
                        </div>
                    ))}
                </div>
                
                <div className="dashboard-card">
                    <h3>Visualization</h3>
                    <div style={{
                        height: '200px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        background: 'var(--primary-bg)',
                        borderRadius: '8px',
                        marginTop: '1rem'
                    }}>
                        <p style={{color: 'var(--text-secondary)'}}>
                            {activeAnalysis ? 
                                `${activeAnalysis.replace(/_/g, ' ')} visualization` : 
                                'Select an analysis to view visualization'}
                        </p>
                    </div>
                </div>
                
                <div className="dashboard-card">
                    <h3>Salary Analysis</h3>
                    {Object.entries(salaryAnalysis).map(([key, value]) => (
                        <div className="metric-item" key={key}>
                            <span style={{color: 'var(--text-primary)'}}>{key}</span>
                            <span className="value">{value}</span>
                        </div>
                    ))}
                </div>
            </div>

            {/* Data Distribution Section */}
            <div className="dashboard-card" style={{marginTop: '2rem'}}>
                <h3>Data Distributions</h3>
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
                    gap: '1.5rem'
                }}>
                    <div style={{
                        background: 'var(--primary-bg)',
                        padding: '1.5rem',
                        borderRadius: '12px'
                    }}>
                        <h4 style={{marginTop: 0}}>Age Distribution</h4>
                        <div style={{
                            height: '150px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            color: 'var(--text-secondary)'
                        }}>
                            Histogram placeholder
                        </div>
                    </div>
                    
                    <div style={{
                        background: 'var(--primary-bg)',
                        padding: '1.5rem',
                        borderRadius: '12px'
                    }}>
                        <h4 style={{marginTop: 0}}>Department Breakdown</h4>
                        <div style={{
                            height: '150px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            color: 'var(--text-secondary)'
                        }}>
                            Pie chart placeholder
                        </div>
                    </div>
                    
                    <div style={{
                        background: 'var(--primary-bg)',
                        padding: '1.5rem',
                        borderRadius: '12px'
                    }}>
                        <h4 style={{marginTop: 0}}>Salary vs Experience</h4>
                        <div style={{
                            height: '150px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            color: 'var(--text-secondary)'
                        }}>
                            Scatter plot placeholder
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

const AboutUsPage = ({ setPage }) => {
    return (
        <div className="page-wrapper">
            <BackButton onClick={() => setPage('home')} text="Back to Home"/>
            <div className="about-page">
                <div style={{marginTop: '6rem'}}>
                    <i className="fas fa-brain brain-icon"></i>
                    <h1>About AutoDash AI</h1>
                    <p style={{color: 'var(--text-secondary)', fontSize: '1.2rem'}}>
                        We're revolutionizing data analysis by making advanced analytics accessible to everyone, regardless of technical expertise.
                    </p>
                </div>
                <div className="about-cards">
                    <div className="about-card">
                        <h3>Our Mission</h3>
                        <p style={{color: 'var(--text-secondary)'}}>To democratize data analytics and empower every individual and organization to make intelligent, data-driven decisions with ease.</p>
                    </div>
                    <div className="about-card">
                        <h3>Our Vision</h3>
                        <p style={{color: 'var(--text-secondary)'}}>A passionate team of data scientists, AI engineers, and UX designers committed to creating exceptional analytical experiences.</p>
                    </div>
                    <div className="about-card">
                        <h3>Our Team</h3>
                        <p style={{color: 'var(--text-secondary)'}}>A world where data insights are instantly accessible, beautifully visualized, and actionable for businesses of all sizes.</p>
                    </div>
                </div>
                <div style={{marginTop: '3rem'}}>
                    <h2>Ready to Transform Your Data?</h2>
                    <p style={{color: 'var(--text-secondary)'}}>Join thousands of users who trust AutoDash AI for their data analysis needs.</p>
                    <button className="btn btn-secondary mt-1" onClick={() => setPage('upload')}>Start Analyzing Today</button>
                </div>
            </div>
        </div>
    );
};

const AIBotAssistant = ({ setPage, previousPage }) => {
    return (
        <div className="page-wrapper">
            <BackButton onClick={() => setPage(previousPage)} text="Back to previous page"/>
            <div className="bot-container">
                <div className="bot-header">
                    <i className="fas fa-robot" style={{fontSize: '1.8rem', color: 'white', marginLeft: '0.5rem'}}></i>
                    <h3>AI Bot Assistant</h3>
                </div>
                <div className="bot-messages">
                    {/* Chat messages would go here */}
                </div>
                <form className="bot-input-form" onSubmit={(e) => e.preventDefault()}>
                    <input type="text" placeholder="Type your message..." />
                    <button type="submit"><i className="fas fa-paper-plane"></i></button>
                </form>
            </div>
        </div>
    );
};

const BotFab = ({ setPage, setPreviousPage, currentPage }) => {
    const handleClick = () => {
        setPreviousPage(currentPage);
        setPage('bot');
    };
    return (
        <div className="bot-fab" onClick={handleClick}>
            <i className="fas fa-robot"></i>
        </div>
    );
};


// --- MAIN APP COMPONENT ---

let AppInstance;

function App() {
    const [page, setPage] = useState('home'); // home, login, signup, upload, datasetLoaded, dataExplorer/*, automatedDashboard/*, about, bot
    const [previousPage, setPreviousPage] = useState('home');
    const [isLoggedIn, setLoggedIn] = useState(false);
    const [file, setFile] = useState(null); // This will now hold the File object
    const [dataset, setDataset] = useState(null);

    AppInstance = { setPage, setPreviousPage, setLoggedIn, setFile, setDataset };

    // This injects the styles into the document's head
    useEffect(() => {
        const styleElement = document.createElement('style');
        styleElement.innerHTML = AppStyles;
        document.head.appendChild(styleElement);
        return () => {
            if (document.head.contains(styleElement)) {
                document.head.removeChild(styleElement);
            }
        };
    }, []);

    const renderPage = () => {
        const explorerMatch = page.match(/^dataExplorer\/(.*)$/);
        if (explorerMatch && dataset) {
            return <DataExplorerPage setPage={setPage} dataset={dataset} initialTab={explorerMatch[1]} />;
        }
        
        const dashboardMatch = page.match(/^automatedDashboard\/(.*)$/);
        if (dashboardMatch && dataset) {
            return <AutomatedDashboardPage setPage={setPage} dataset={dataset} initialTab={dashboardMatch[1]} />;
        }
        
        switch (page) {
            case 'home':
                return <HomePage setPage={setPage} />;
            case 'about':
                return <AboutUsPage setPage={setPage} />;
            case 'bot':
                return <AIBotAssistant setPage={setPage} previousPage={previousPage} />;
            case 'login':
                return <LoginPage setPage={setPage} setLoggedIn={setLoggedIn} />;
            case 'signup':
                return <SignUpPage setPage={setPage} setLoggedIn={setLoggedIn} />;
            case 'upload':
                if (file) {
                    return <FileUploadedView setPage={setPage} file={file} setDataset={setDataset} setFile={setFile} />;
                }
                return <UploadDatasetPage setPage={setPage} isLoggedIn={isLoggedIn} setFile={setFile} />;
            case 'datasetLoaded':
                 if (dataset) {
                    return <DatasetLoadedPage setPage={setPage} dataset={dataset} />;
                }
                setPage('upload');
                return null;
            default:
                return <HomePage setPage={setPage} />;
        }
    };

    return (
        <div className="app-container">
            {page !== 'bot' && (
                <Header 
                    setPage={setPage} 
                    isLoggedIn={isLoggedIn} 
                    setLoggedIn={setLoggedIn}
                />
            )}
            <main className="main-content">
                {renderPage()}
            </main>
            {page !== 'bot' && <BotFab setPage={setPage} setPreviousPage={setPreviousPage} currentPage={page}/>}
        </div>
    );
}

// This is a workaround for state management in this single-file setup
const setPage = (page) => AppInstance.setPage(page);
const setPreviousPage = (page) => AppInstance.setPreviousPage(page);
const setLoggedIn = (status) => AppInstance.setLoggedIn(status);
const setFile = (file) => AppInstance.setFile(file);
const setDataset = (data) => AppInstance.setDataset(data);

export default App;
