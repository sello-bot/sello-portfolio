import { useState, useEffect, useRef } from "react";
// Change the filename below to match your photo: profile.jpg / profile.jpeg / profile.png
import profilePic from './assets/images/profile.jpeg';

/* ═══════════════════════════════════════════
   GLOBAL STYLES
═══════════════════════════════════════════ */
const G = `
  @import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@400;600;700;800;900&family=Exo+2:ital,wght@0,300;0,400;0,500;0,600;1,300&family=Share+Tech+Mono&display=swap');

  *,*::before,*::after{box-sizing:border-box;margin:0;padding:0;}
  :root{
    --bg:#020810;
    --bg2:#060d1a;
    --bg3:#0a1628;
    --blue:#00D4FF;
    --blue2:#0099cc;
    --blue-dim:#001a2e;
    --blue-pale:rgba(0,212,255,0.08);
    --yellow:#FFE500;
    --yellow2:#ffcc00;
    --yellow-dim:#1a1500;
    --white:#e8f4ff;
    --gray:#5a7a9a;
    --gray2:#8aabb0;
    --border:rgba(0,212,255,0.15);
    --border-y:rgba(255,229,0,0.2);
  }
  html{scroll-behavior:smooth;}
  body{background:var(--bg);color:var(--white);font-family:'Exo 2',sans-serif;overflow-x:hidden;cursor:none;}

  /* CURSOR */
  .c-dot{position:fixed;pointer-events:none;z-index:9999;width:6px;height:6px;background:var(--yellow);border-radius:50%;transform:translate(-50%,-50%);transition:transform 0.05s;mix-blend-mode:difference;}
  .c-ring{position:fixed;pointer-events:none;z-index:9998;width:32px;height:32px;border:1px solid var(--blue);border-radius:50%;transform:translate(-50%,-50%);transition:left 0.12s ease,top 0.12s ease;}

  /* CANVAS */
  #storm-canvas{position:fixed;inset:0;z-index:0;pointer-events:none;}

  /* ── NAV ── */
  nav{
    position:fixed;top:0;left:0;right:0;z-index:200;
    height:68px;padding:0 3rem;
    display:flex;align-items:center;justify-content:space-between;
    background:rgba(2,8,16,0.9);
    backdrop-filter:blur(24px);
    border-bottom:1px solid var(--border);
  }
  nav::after{
    content:'';position:absolute;bottom:0;left:0;right:0;height:1px;
    background:linear-gradient(90deg,transparent,var(--blue),var(--yellow),var(--blue),transparent);
    animation:navPulse 4s ease-in-out infinite;
  }
  @keyframes navPulse{0%,100%{opacity:0.4;}50%{opacity:1;}}
  .nav-logo{
    font-family:'Orbitron',monospace;font-size:0.85rem;font-weight:900;
    letter-spacing:0.15em;text-transform:uppercase;
    background:linear-gradient(90deg,var(--blue),var(--yellow));
    -webkit-background-clip:text;-webkit-text-fill-color:transparent;
  }
  .nav-links{display:flex;gap:0.3rem;}
  .nav-btn{
    font-family:'Share Tech Mono',monospace;font-size:0.6rem;
    letter-spacing:0.15em;text-transform:uppercase;
    padding:0.5rem 1.2rem;background:transparent;
    border:1px solid transparent;color:var(--gray2);
    cursor:none;transition:all 0.2s;position:relative;overflow:hidden;
  }
  .nav-btn::before{
    content:'';position:absolute;inset:0;
    background:linear-gradient(135deg,rgba(0,212,255,0.1),rgba(255,229,0,0.05));
    opacity:0;transition:opacity 0.2s;
  }
  .nav-btn:hover,.nav-btn.active{border-color:var(--blue);color:var(--blue);}
  .nav-btn.active{border-color:var(--yellow);color:var(--yellow);background:rgba(255,229,0,0.05);}
  .nav-btn:hover::before,.nav-btn.active::before{opacity:1;}

  /* ── PAGE WRAPPER ── */
  .page{position:relative;z-index:1;min-height:calc(100vh - 68px);}

  /* ══════════════════════════════════════════
     HOME
  ══════════════════════════════════════════ */
  .home{
    min-height:100vh;padding:68px 3rem 3rem;
    display:flex;align-items:center;justify-content:center;
  }
  .home-inner{
    max-width:1200px;width:100%;
    display:grid;grid-template-columns:380px 1fr;
    gap:5rem;align-items:center;
  }

  /* PROFILE */
  .profile-wrap{position:relative;flex-shrink:0;}
  .profile-frame{
    width:100%;height:500px;position:relative;
    border:1px solid var(--border);
    overflow:hidden;
    background:var(--bg2);
    transition:border-color 0.4s,box-shadow 0.4s;
  }
  .profile-frame::before,.profile-frame::after{
    content:'';position:absolute;z-index:2;pointer-events:none;
    transition:opacity 0.4s;opacity:0;
  }
  .profile-frame::before{
    inset:0;
    background:linear-gradient(135deg,rgba(0,212,255,0.12) 0%,transparent 50%,rgba(255,229,0,0.08) 100%);
  }
  .profile-frame::after{
    top:0;left:0;right:0;height:3px;
    background:linear-gradient(90deg,var(--blue),var(--yellow),var(--blue));
    box-shadow:0 0 20px var(--blue);
  }
  .profile-frame:hover{
    border-color:var(--blue);
    box-shadow:0 0 40px rgba(0,212,255,0.25),0 0 100px rgba(0,212,255,0.1),inset 0 0 40px rgba(0,212,255,0.03);
  }
  .profile-frame:hover::before,.profile-frame:hover::after{opacity:1;}
  .p-img{width:100%;height:100%;object-fit:cover;object-position:top;display:block;}
  .p-overlay{
    position:absolute;inset:0;z-index:3;pointer-events:none;
    background:linear-gradient(to top,rgba(2,8,16,0.85) 0%,transparent 45%);
  }
  .p-empty{
    width:100%;height:100%;
    display:flex;flex-direction:column;align-items:center;justify-content:center;gap:1rem;
    cursor:pointer;
    background:radial-gradient(ellipse at center,rgba(0,212,255,0.06) 0%,transparent 70%);
  }
  .p-empty span{font-family:'Share Tech Mono',monospace;font-size:0.58rem;letter-spacing:0.1em;color:var(--blue);opacity:0.7;text-align:center;padding:0 1.5rem;}
  .p-name-overlay{
    position:absolute;bottom:0;left:0;right:0;z-index:4;
    padding:1.5rem;
  }
  .p-name{
    font-family:'Orbitron',monospace;font-size:1rem;font-weight:700;
    letter-spacing:0.1em;text-transform:uppercase;
    color:var(--white);line-height:1.3;margin-bottom:0.3rem;
  }
  .p-role{
    font-family:'Share Tech Mono',monospace;font-size:0.58rem;
    letter-spacing:0.15em;text-transform:uppercase;
    color:var(--blue);
  }
  .corner-bl,.corner-tr{
    position:absolute;width:20px;height:20px;z-index:5;
    border-color:var(--yellow);border-style:solid;
  }
  .corner-tr{top:8px;right:8px;border-width:2px 2px 0 0;}
  .corner-bl{bottom:8px;left:8px;border-width:0 0 2px 2px;}
  .avail-badge{
    position:absolute;top:-12px;right:16px;z-index:6;
    background:var(--bg);border:1px solid var(--blue);
    padding:0.3rem 0.9rem;
    font-family:'Share Tech Mono',monospace;font-size:0.55rem;
    letter-spacing:0.15em;text-transform:uppercase;
    color:var(--blue);display:flex;align-items:center;gap:0.5rem;
    box-shadow:0 0 16px rgba(0,212,255,0.3);
  }
  .avail-dot{width:6px;height:6px;border-radius:50%;background:#00ff88;box-shadow:0 0 8px #00ff88;animation:blink 1.8s ease-in-out infinite;}

  /* HERO TEXT */
  .hero-text{}
  .h-eyebrow{
    font-family:'Share Tech Mono',monospace;font-size:0.62rem;
    letter-spacing:0.25em;text-transform:uppercase;
    color:var(--blue);margin-bottom:1.5rem;
    display:flex;align-items:center;gap:1rem;
  }
  .h-eyebrow::before{content:'';display:block;width:3rem;height:1px;background:linear-gradient(90deg,var(--blue),transparent);}
  .h-eyebrow::after{content:'';display:block;flex:1;height:1px;background:linear-gradient(90deg,transparent,var(--blue),transparent);}
  .h-name{
    font-family:'Orbitron',monospace;font-weight:900;
    font-size:clamp(2.2rem,5vw,4.2rem);
    line-height:0.88;text-transform:uppercase;
    letter-spacing:0.03em;
    color:var(--white);margin-bottom:0.6rem;
  }
  .h-name .line2{
    display:block;
    background:linear-gradient(90deg,var(--blue),var(--yellow),var(--blue));
    background-size:200% auto;
    -webkit-background-clip:text;-webkit-text-fill-color:transparent;
    animation:shimmer 4s linear infinite;
  }
  @keyframes shimmer{to{background-position:200% center;}}
  .h-title{
    font-family:'Orbitron',monospace;font-size:0.82rem;font-weight:700;
    letter-spacing:0.12em;text-transform:uppercase;
    color:var(--yellow);margin-bottom:2rem;
    padding:0.7rem 1.4rem;
    background:rgba(255,229,0,0.08);
    border:1px solid var(--yellow);
    display:inline-block;
    box-shadow:0 0 18px rgba(255,229,0,0.2),inset 0 0 12px rgba(255,229,0,0.04);
    text-shadow:0 0 12px rgba(255,229,0,0.6);
  }
  .h-summary{
    font-size:0.88rem;line-height:1.9;color:var(--gray2);
    max-width:560px;margin-bottom:2.5rem;
  }

  /* STATS ROW */
  .stats-row{display:flex;gap:0;margin-bottom:2.5rem;border:1px solid var(--border);flex-wrap:wrap;}
  .stat-box{
    flex:1;min-width:80px;padding:1rem 0.8rem;text-align:center;
    border-right:1px solid var(--border);
    transition:background 0.25s;
  }
  .stat-box:last-child{border-right:none;}
  .stat-box:hover{background:var(--blue-pale);}
  .stat-n{
    font-family:'Orbitron',monospace;font-size:1.5rem;font-weight:800;
    background:linear-gradient(135deg,var(--blue),var(--yellow));
    -webkit-background-clip:text;-webkit-text-fill-color:transparent;
    display:block;
  }
  .stat-l{font-family:'Share Tech Mono',monospace;font-size:0.5rem;letter-spacing:0.15em;text-transform:uppercase;color:var(--gray);margin-top:0.3rem;}

  /* OPEN TO */
  .open-to{margin-bottom:2.5rem;}
  .open-label{font-family:'Share Tech Mono',monospace;font-size:0.58rem;letter-spacing:0.2em;text-transform:uppercase;color:var(--blue);margin-bottom:0.8rem;}
  .open-tags{display:flex;flex-wrap:wrap;gap:0.5rem;}
  .open-tag{
    font-family:'Share Tech Mono',monospace;font-size:0.58rem;
    letter-spacing:0.08em;
    padding:0.35rem 0.9rem;
    border:1px solid var(--border);
    color:var(--gray2);
    background:var(--blue-pale);
    transition:all 0.2s;cursor:none;
  }
  .open-tag:hover{border-color:var(--yellow);color:var(--yellow);background:rgba(255,229,0,0.06);}

  /* BUTTONS */
  .btn-row{display:flex;gap:1rem;flex-wrap:wrap;}
  .btn-p{
    display:inline-flex;align-items:center;gap:0.6rem;
    background:linear-gradient(90deg,var(--blue2),var(--blue));
    color:var(--bg);font-family:'Share Tech Mono',monospace;
    font-size:0.65rem;font-weight:700;letter-spacing:0.15em;text-transform:uppercase;
    padding:0.8rem 2rem;border:none;cursor:none;
    transition:all 0.25s;box-shadow:0 0 20px rgba(0,212,255,0.3);
  }
  .btn-p:hover{box-shadow:0 0 40px rgba(0,212,255,0.6);transform:translateY(-2px);}
  .btn-o{
    display:inline-flex;align-items:center;gap:0.6rem;
    background:transparent;color:var(--yellow);
    font-family:'Share Tech Mono',monospace;
    font-size:0.65rem;font-weight:700;letter-spacing:0.15em;text-transform:uppercase;
    padding:0.8rem 2rem;border:1px solid var(--yellow);cursor:none;
    transition:all 0.25s;
  }
  .btn-o:hover{background:var(--yellow);color:var(--bg);box-shadow:0 0 30px rgba(255,229,0,0.4);}

  /* ══════════════════════════════════════════
     SKILLS PAGE
  ══════════════════════════════════════════ */
  .skills-page{padding:100px 3rem 5rem;max-width:1200px;margin:0 auto;}
  .pg-header{margin-bottom:4rem;}
  .pg-num{font-family:'Share Tech Mono',monospace;font-size:0.6rem;letter-spacing:0.2em;color:var(--blue);margin-bottom:0.5rem;}
  .pg-title{
    font-family:'Orbitron',monospace;font-weight:900;
    font-size:clamp(2rem,4vw,3.5rem);
    text-transform:uppercase;color:var(--white);line-height:1;
  }
  .pg-title span{
    background:linear-gradient(90deg,var(--blue),var(--yellow));
    -webkit-background-clip:text;-webkit-text-fill-color:transparent;
  }
  .pg-line{height:1px;background:linear-gradient(90deg,var(--blue),var(--yellow),transparent);margin-top:1rem;box-shadow:0 0 10px rgba(0,212,255,0.4);}

  .skills-cats{display:flex;flex-direction:column;gap:2.5rem;}
  .skill-cat{}
  .cat-title{
    font-family:'Share Tech Mono',monospace;font-size:0.65rem;
    letter-spacing:0.2em;text-transform:uppercase;
    color:var(--yellow);margin-bottom:1.2rem;
    display:flex;align-items:center;gap:1rem;
  }
  .cat-title::after{content:'';flex:1;height:1px;background:linear-gradient(90deg,var(--border-y),transparent);}
  .skill-pills{display:flex;flex-wrap:wrap;gap:0.6rem;}
  .pill{
    font-family:'Share Tech Mono',monospace;font-size:0.6rem;
    letter-spacing:0.08em;
    padding:0.4rem 1rem;
    border:1px solid var(--border);
    color:var(--gray2);
    background:var(--bg2);
    transition:all 0.2s;cursor:none;
    position:relative;overflow:hidden;
  }
  .pill::before{
    content:'';position:absolute;inset:0;
    background:linear-gradient(135deg,rgba(0,212,255,0.15),rgba(255,229,0,0.08));
    opacity:0;transition:opacity 0.2s;
  }
  .pill:hover{border-color:var(--blue);color:var(--blue);transform:translateY(-2px);}
  .pill:hover::before{opacity:1;}
  .pill.yellow:hover{border-color:var(--yellow);color:var(--yellow);}

  /* ══════════════════════════════════════════
     PROJECTS PAGE
  ══════════════════════════════════════════ */
  .projects-page{padding:100px 3rem 5rem;max-width:1200px;margin:0 auto;}
  .proj-grid{display:grid;grid-template-columns:repeat(2,1fr);gap:1.5rem;}
  .proj-card{
    background:var(--bg2);
    border:1px solid var(--border);
    padding:2rem;position:relative;overflow:hidden;
    transition:border-color 0.3s,box-shadow 0.3s,transform 0.3s;
    cursor:none;
  }
  .proj-card::before{
    content:'';position:absolute;top:0;left:0;right:0;height:2px;
    background:linear-gradient(90deg,var(--blue),var(--yellow));
    transform:scaleX(0);transform-origin:left;
    transition:transform 0.4s ease;
  }
  .proj-card:hover{border-color:var(--blue);box-shadow:0 8px 40px rgba(0,212,255,0.12);transform:translateY(-4px);}
  .proj-card:hover::before{transform:scaleX(1);}
  .proj-num{font-family:'Share Tech Mono',monospace;font-size:0.55rem;letter-spacing:0.2em;color:var(--blue);margin-bottom:1rem;}
  .proj-title{
    font-family:'Orbitron',monospace;font-size:0.95rem;font-weight:700;
    color:var(--white);text-transform:uppercase;letter-spacing:0.05em;
    margin-bottom:1rem;line-height:1.3;
  }
  .proj-desc{font-size:0.78rem;line-height:1.85;color:var(--gray2);margin-bottom:1.5rem;}
  .proj-metrics{display:flex;gap:1rem;margin-bottom:1.5rem;flex-wrap:wrap;}
  .metric{
    font-family:'Share Tech Mono',monospace;font-size:0.58rem;
    letter-spacing:0.08em;
    padding:0.25rem 0.7rem;
    background:rgba(0,212,255,0.08);
    border:1px solid var(--border);
    color:var(--blue);
  }
  .proj-tech{display:flex;flex-wrap:wrap;gap:0.4rem;}
  .tech-tag{
    font-family:'Share Tech Mono',monospace;font-size:0.55rem;
    letter-spacing:0.06em;
    padding:0.2rem 0.6rem;
    background:rgba(255,229,0,0.06);
    border:1px solid rgba(255,229,0,0.15);
    color:var(--yellow2);
  }

  /* TECH STACK featured */
  .stack-section{margin-top:3rem;}
  .stack-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:1.5rem;margin-top:2rem;}
  .stack-card{
    background:var(--bg2);border:1px solid var(--border);
    padding:1.5rem;
    transition:border-color 0.25s,transform 0.25s;
  }
  .stack-card:hover{border-color:var(--yellow);transform:translateY(-3px);}
  .stack-label{font-family:'Share Tech Mono',monospace;font-size:0.58rem;letter-spacing:0.15em;text-transform:uppercase;color:var(--yellow);margin-bottom:1rem;}
  .stack-items{font-size:0.75rem;line-height:2;color:var(--gray2);}

  /* ══════════════════════════════════════════
     EXPERIENCE PAGE
  ══════════════════════════════════════════ */
  .exp-page{padding:100px 3rem 5rem;max-width:1200px;margin:0 auto;}
  .exp-tl{position:relative;padding-left:2.5rem;}
  .exp-tl::before{content:'';position:absolute;left:0;top:0;bottom:0;width:2px;background:linear-gradient(to bottom,var(--blue),var(--yellow),transparent);}
  .exp-item{position:relative;margin-bottom:3.5rem;}
  .exp-dot{
    position:absolute;left:-2.85rem;top:0.25rem;
    width:14px;height:14px;
    background:var(--blue);border:3px solid var(--bg);
    box-shadow:0 0 20px var(--blue),0 0 40px rgba(0,212,255,0.4);
    animation:dotPulse 3s ease-in-out infinite;
  }
  @keyframes dotPulse{0%,100%{box-shadow:0 0 20px var(--blue);}50%{box-shadow:0 0 30px var(--blue),0 0 60px rgba(0,212,255,0.5);}}
  .exp-period{font-family:'Share Tech Mono',monospace;font-size:0.58rem;letter-spacing:0.2em;text-transform:uppercase;color:var(--blue);margin-bottom:0.6rem;}
  .exp-company{font-family:'Orbitron',monospace;font-size:clamp(1.2rem,2.5vw,1.8rem);font-weight:800;text-transform:uppercase;color:var(--white);line-height:1;margin-bottom:0.4rem;}
  .exp-role-tag{
    display:inline-block;
    font-family:'Share Tech Mono',monospace;font-size:0.6rem;letter-spacing:0.15em;text-transform:uppercase;
    color:var(--yellow);padding:0.35rem 1rem;
    background:rgba(255,229,0,0.06);border-left:3px solid var(--yellow);
    margin-bottom:1.2rem;
  }
  .exp-card{
    background:var(--bg2);border:1px solid var(--border);padding:1.8rem;
    transition:border-color 0.3s;
  }
  .exp-card:hover{border-color:var(--blue);}
  .exp-ul{list-style:none;}
  .exp-ul li{font-size:0.8rem;line-height:1.85;color:var(--gray2);padding-left:1.4rem;position:relative;margin-bottom:0.3rem;}
  .exp-ul li::before{content:'⚡';position:absolute;left:0;color:var(--yellow);font-size:0.6rem;top:0.25rem;}

  /* ══════════════════════════════════════════
     CONTACT PAGE
  ══════════════════════════════════════════ */
  .contact-page{padding:100px 3rem 5rem;max-width:1200px;margin:0 auto;}
  .contact-grid{display:grid;grid-template-columns:1fr 1fr;gap:3rem;}
  .c-items{display:flex;flex-direction:column;gap:1rem;margin-bottom:2rem;}
  .c-item{
    display:flex;align-items:center;gap:1.2rem;
    padding:1.2rem;background:var(--bg2);border:1px solid var(--border);
    transition:border-color 0.25s,transform 0.25s,box-shadow 0.25s;
  }
  .c-item:hover{border-color:var(--blue);transform:translateX(6px);box-shadow:0 0 20px rgba(0,212,255,0.1);}
  .c-ico{
    width:42px;height:42px;flex-shrink:0;
    background:linear-gradient(135deg,var(--blue-dim),var(--bg3));
    border:1px solid var(--border);
    display:flex;align-items:center;justify-content:center;font-size:1.1rem;
  }
  .c-lbl{font-family:'Share Tech Mono',monospace;font-size:0.52rem;letter-spacing:0.15em;text-transform:uppercase;color:var(--blue);margin-bottom:0.25rem;}
  .c-val{font-size:0.8rem;color:var(--white);}
  .c-val a{color:var(--white);text-decoration:none;transition:color 0.2s;}
  .c-val a:hover{color:var(--yellow);}

  .open-section{}
  .open-title{font-family:'Orbitron',monospace;font-size:1.5rem;font-weight:800;text-transform:uppercase;color:var(--white);margin-bottom:1.5rem;line-height:1.2;}
  .open-title span{background:linear-gradient(90deg,var(--blue),var(--yellow));-webkit-background-clip:text;-webkit-text-fill-color:transparent;}
  .open-cards{display:flex;flex-direction:column;gap:0.8rem;}
  .open-card{
    display:flex;align-items:center;gap:1rem;
    padding:1rem 1.2rem;
    background:var(--bg2);border:1px solid var(--border);
    font-family:'Share Tech Mono',monospace;font-size:0.65rem;
    letter-spacing:0.1em;text-transform:uppercase;
    color:var(--gray2);
    transition:all 0.25s;
  }
  .open-card:hover{border-color:var(--yellow);color:var(--yellow);background:rgba(255,229,0,0.04);transform:translateX(6px);}
  .open-card-ico{font-size:1.1rem;}

  /* EDU */
  .edu-section{margin-top:3rem;}
  .edu-cards{display:grid;grid-template-columns:1fr 1fr;gap:1.5rem;margin-top:2rem;}
  .edu-card{
    background:var(--bg2);border:1px solid var(--border);
    padding:2rem;position:relative;overflow:hidden;
    transition:border-color 0.3s,box-shadow 0.3s;
  }
  .edu-card::after{
    content:'';position:absolute;bottom:0;left:0;right:0;height:2px;
    background:linear-gradient(90deg,var(--blue),var(--yellow));
    transform:scaleX(0);transform-origin:left;transition:transform 0.4s;
  }
  .edu-card:hover{border-color:var(--blue);box-shadow:0 0 30px rgba(0,212,255,0.1);}
  .edu-card:hover::after{transform:scaleX(1);}
  .edu-year{font-family:'Share Tech Mono',monospace;font-size:0.58rem;letter-spacing:0.15em;text-transform:uppercase;color:var(--blue);margin-bottom:0.8rem;}
  .edu-deg{font-family:'Orbitron',monospace;font-size:0.95rem;font-weight:700;color:var(--white);text-transform:uppercase;margin-bottom:0.4rem;line-height:1.3;}
  .edu-inst{font-family:'Share Tech Mono',monospace;font-size:0.6rem;letter-spacing:0.1em;text-transform:uppercase;color:var(--yellow);margin-bottom:1rem;}
  .edu-mods{font-size:0.72rem;line-height:1.8;color:var(--gray2);}

  /* FOOTER */
  .footer{
    position:relative;z-index:1;
    padding:2rem 3rem;
    border-top:1px solid var(--border);
    display:flex;justify-content:space-between;align-items:center;
    background:var(--bg);
  }
  .footer::before{
    content:'';position:absolute;top:0;left:0;right:0;height:1px;
    background:linear-gradient(90deg,transparent,var(--blue),var(--yellow),var(--blue),transparent);
    opacity:0.5;
  }
  .f-brand{font-family:'Orbitron',monospace;font-size:0.75rem;font-weight:800;background:linear-gradient(90deg,var(--blue),var(--yellow));-webkit-background-clip:text;-webkit-text-fill-color:transparent;}
  .f-note{font-family:'Share Tech Mono',monospace;font-size:0.52rem;letter-spacing:0.1em;color:var(--gray);opacity:0.5;}

  /* ANIMATIONS */
  @keyframes blink{0%,100%{opacity:1;}50%{opacity:0.2;}}
  @keyframes fadeUp{from{opacity:0;transform:translateY(24px);}to{opacity:1;transform:translateY(0);}}
  @keyframes fadeLeft{from{opacity:0;transform:translateX(-20px);}to{opacity:1;transform:translateX(0);}}
  .fu{animation:fadeUp 0.7s ease both;}
  .fl{animation:fadeLeft 0.6s ease both;}
  .d1{animation-delay:0.1s;}.d2{animation-delay:0.25s;}.d3{animation-delay:0.4s;}.d4{animation-delay:0.55s;}.d5{animation-delay:0.7s;}

  ::-webkit-scrollbar{width:3px;}
  ::-webkit-scrollbar-track{background:var(--bg);}
  ::-webkit-scrollbar-thumb{background:linear-gradient(var(--blue),var(--yellow));}

  @media(max-width:960px){
    .home-inner,.contact-grid{grid-template-columns:1fr;}
    .proj-grid,.stack-grid,.edu-cards{grid-template-columns:1fr;}
    .profile-frame{height:320px;}
    nav{padding:0 1.5rem;}
    .skills-page,.projects-page,.exp-page,.contact-page,.home{padding-left:1.5rem;padding-right:1.5rem;}
  }
  @media(max-width:600px){
    .nav-btn{padding:0.4rem 0.6rem;font-size:0.52rem;}
    .stats-row{flex-wrap:wrap;}
    .stat-box{min-width:45%;}
  }
`;

/* ═══════════════════════════════════════════
   LIGHTNING CANVAS
═══════════════════════════════════════════ */
function StormCanvas() {
  const ref = useRef(null);
  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas.getContext("2d");
    let animId, w, h;
    let bolts = [], particles = [], clouds = [];

    const resize = () => { w = canvas.width = window.innerWidth; h = canvas.height = window.innerHeight; };

    class Bolt {
      constructor() { this.reset(); }
      reset() {
        this.x = Math.random() * w;
        this.y = 0;
        this.segments = [];
        this.life = 0;
        this.maxLife = 12 + Math.random() * 8;
        this.color = Math.random() > 0.3 ? "#00D4FF" : "#FFE500";
        this.alpha = 0;
        this.width = Math.random() * 1.5 + 0.5;
        let cx = this.x, cy = this.y;
        const totalH = h * (0.3 + Math.random() * 0.5);
        while (cy < totalH) {
          const nx = cx + (Math.random() - 0.5) * 80;
          const ny = cy + 20 + Math.random() * 30;
          this.segments.push({ x1: cx, y1: cy, x2: nx, y2: ny });
          if (Math.random() > 0.7) {
            const bx = nx, by = ny;
            let bcx = bx, bcy = by;
            for (let i = 0; i < 3 + Math.random() * 4; i++) {
              const bnx = bcx + (Math.random() - 0.5) * 60;
              const bny = bcy + 15 + Math.random() * 25;
              this.segments.push({ x1: bcx, y1: bcy, x2: bnx, y2: bny, branch: true });
              bcx = bnx; bcy = bny;
            }
          }
          cx = nx; cy = ny;
        }
      }
      draw() {
        this.life++;
        this.alpha = this.life < 3 ? this.life / 3 : Math.max(0, 1 - (this.life - 3) / (this.maxLife - 3));
        if (this.life > this.maxLife) { this.reset(); return; }
        ctx.save();
        ctx.globalAlpha = this.alpha * 0.9;
        ctx.strokeStyle = this.color;
        ctx.lineWidth = this.width;
        ctx.shadowColor = this.color;
        ctx.shadowBlur = 12;
        this.segments.forEach(s => {
          if (s.branch) { ctx.globalAlpha = this.alpha * 0.4; ctx.lineWidth = this.width * 0.5; }
          else { ctx.globalAlpha = this.alpha * 0.9; ctx.lineWidth = this.width; }
          ctx.beginPath(); ctx.moveTo(s.x1, s.y1); ctx.lineTo(s.x2, s.y2); ctx.stroke();
        });
        ctx.restore();
      }
    }

    class Particle {
      constructor() { this.reset(); }
      reset() {
        this.x = Math.random() * w; this.y = Math.random() * h;
        this.vx = (Math.random() - 0.5) * 0.3; this.vy = (Math.random() - 0.5) * 0.3;
        this.r = Math.random() * 1.2 + 0.3;
        this.color = Math.random() > 0.5 ? "rgba(0,212,255," : "rgba(255,229,0,";
        this.pulse = Math.random() * Math.PI * 2;
      }
      draw() {
        this.x += this.vx; this.y += this.vy;
        if (this.x < 0 || this.x > w) this.vx *= -1;
        if (this.y < 0 || this.y > h) this.vy *= -1;
        this.pulse += 0.02;
        const g = (Math.sin(this.pulse) + 1) / 2;
        ctx.beginPath(); ctx.arc(this.x, this.y, this.r + g * 0.8, 0, Math.PI * 2);
        ctx.fillStyle = this.color + (0.3 + g * 0.4) + ")";
        ctx.fill();
      }
    }

    const initAll = () => {
      particles = Array.from({ length: Math.min(60, Math.floor(w * h / 20000)) }, () => new Particle());
      bolts = Array.from({ length: 6 }, () => {
        const b = new Bolt();
        b.life = Math.floor(Math.random() * b.maxLife);
        return b;
      });
    };

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      const t = Date.now();

      // Dark atmosphere gradient
      const atm = ctx.createRadialGradient(w / 2, 0, 0, w / 2, h / 2, Math.max(w, h));
      atm.addColorStop(0, "rgba(0,40,80,0.15)");
      atm.addColorStop(1, "transparent");
      ctx.fillStyle = atm; ctx.fillRect(0, 0, w, h);

      // Grid
      ctx.strokeStyle = "rgba(0,212,255,0.04)"; ctx.lineWidth = 1;
      const gs = 70, off = (t * 0.008) % gs;
      for (let x = off - gs; x < w + gs; x += gs) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke(); }
      for (let y = off - gs; y < h + gs; y += gs) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke(); }

      // Glow orbs (storm clouds)
      for (let i = 0; i < 3; i++) {
        const ox = w * (0.2 + i * 0.3) + Math.sin(t * 0.0003 + i) * 50;
        const oy = h * 0.15 + Math.cos(t * 0.0002 + i) * 30;
        const og = ctx.createRadialGradient(ox, oy, 0, ox, oy, 180);
        og.addColorStop(0, i % 2 === 0 ? "rgba(0,212,255,0.06)" : "rgba(255,229,0,0.04)");
        og.addColorStop(1, "transparent");
        ctx.fillStyle = og; ctx.fillRect(ox - 180, oy - 180, 360, 360);
      }

      // Binary streams
      ctx.font = "9px 'Courier New'";
      for (let i = 0; i < 5; i++) {
        const sx = ((t * 0.018 * (i * 0.5 + 0.5)) % (w + 200)) - 100;
        const sy = h * 0.1 * (i + 1);
        ctx.fillStyle = i % 2 === 0 ? "rgba(0,212,255,0.06)" : "rgba(255,229,0,0.04)";
        const str = "01001011010010110";
        for (let c = 0; c < str.length; c++) ctx.fillText(str[c], sx + c * 12, sy);
      }

      particles.forEach(p => p.draw());

      // Particle connections
      ctx.lineWidth = 0.5;
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x, dy = particles[i].y - particles[j].y;
          const d = Math.sqrt(dx * dx + dy * dy);
          if (d < 120) {
            ctx.strokeStyle = `rgba(0,212,255,${(1 - d / 120) * 0.15})`;
            ctx.beginPath(); ctx.moveTo(particles[i].x, particles[i].y); ctx.lineTo(particles[j].x, particles[j].y); ctx.stroke();
          }
        }
      }

      bolts.forEach(b => b.draw());

      animId = requestAnimationFrame(draw);
    };

    resize(); initAll(); draw();
    window.addEventListener("resize", () => { resize(); initAll(); });
    return () => cancelAnimationFrame(animId);
  }, []);
  return <canvas ref={ref} id="storm-canvas" />;
}

/* ═══════════════════════════════════════════
   CURSOR
═══════════════════════════════════════════ */
function Cursor() {
  const dot = useRef(null), ring = useRef(null);
  useEffect(() => {
    const m = (e) => {
      if (dot.current) { dot.current.style.left = e.clientX + "px"; dot.current.style.top = e.clientY + "px"; }
      if (ring.current) { ring.current.style.left = e.clientX + "px"; ring.current.style.top = e.clientY + "px"; }
    };
    window.addEventListener("mousemove", m);
    return () => window.removeEventListener("mousemove", m);
  }, []);
  return (<>
    <div ref={dot} className="c-dot" />
    <div ref={ring} className="c-ring" />
  </>);
}

/* ═══════════════════════════════════════════
   HOME PAGE
═══════════════════════════════════════════ */
function HomePage({ onNav, img, fileRef, handleFile }) {
  const openTo = ["Internships", "Freelance", "Research Collaborations", "Mentorship", "Open-Source"];
  return (
    <div className="home page">
      <div className="home-inner">
        {/* PROFILE */}
        <div className="profile-wrap fu">
          <div className="avail-badge"><span className="avail-dot" /> Available Now</div>
          <div className="profile-frame" onClick={() => fileRef.current.click()}>
            {img ? (<>
              <img src={img} alt="Sello Kgole" className="p-img" />
              <div className="p-overlay" />
              <div className="p-name-overlay">
                <div className="p-name">Sello A.<br />Kgole</div>
                <div className="p-role">Data Scientist · AI Developer</div>
              </div>
            </>) : (
              <div className="p-empty">
                <svg width="44" height="44" viewBox="0 0 44 44" fill="none">
                  <circle cx="22" cy="17" r="10" stroke="#00D4FF" strokeWidth="2" />
                  <path d="M4 40c0-9.941 8.059-18 18-18s18 8.059 18 18" stroke="#00D4FF" strokeWidth="2" strokeLinecap="round" />
                </svg>
                <span>Click to upload photo</span>
              </div>
            )}
            <div className="corner-tr" /><div className="corner-bl" />
          </div>
          <input ref={fileRef} type="file" accept="image/*" style={{ display: "none" }} onChange={handleFile} />
        </div>

        {/* TEXT */}
        <div className="hero-text">
          <div className="h-eyebrow fu d1">BSc IT · Richfield College · Pretoria, SA</div>
          <h1 className="h-name fu d2">
            Sello<br />
            <span className="line2">Anthony</span><br />
            Kgole
          </h1>
          <div className="h-title fu d2">Data Scientist · Full-Stack Dev · AI Innovator</div>
          <p className="h-summary fu d3">
            Innovative Data Scientist and Full-Stack Developer specializing in AI-powered tools,
            predictive models, and modern web applications. Transforming complex datasets into
            actionable insights and building intelligent systems powered by machine learning.
          </p>
          <div className="stats-row fu d3">
            {[["5+", "ML Projects"], ["10+", "Web Projects"], ["3+", "Years Dev"], ["10+", "Tech Stacks"], ["400K+", "Data Points"]].map(([n, l], i) => (
              <div key={i} className="stat-box">
                <span className="stat-n">{n}</span>
                <div className="stat-l">{l}</div>
              </div>
            ))}
          </div>
          <div className="open-to fu d4">
            <div className="open-label">// Open To</div>
            <div className="open-tags">
              {openTo.map((t, i) => <span key={i} className="open-tag">⚡ {t}</span>)}
            </div>
          </div>
          <div className="btn-row fu d5">
            <button className="btn-p" onClick={() => onNav("projects")}>View Projects ▶</button>
            <button className="btn-o" onClick={() => onNav("contact")}>Contact Me</button>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════
   SKILLS PAGE
═══════════════════════════════════════════ */
function SkillsPage() {
  const cats = [
    {
      label: "Data Science & Machine Learning",
      pills: ["Machine Learning", "Predictive Modeling", "EDA", "Classification", "Regression", "Random Forest", "Logistic Regression", "Feature Engineering", "Statistics", "Data Cleaning", "NLP Basics", "ETL Pipelines"],
    },
    {
      label: "Programming & Tools",
      pills: ["Python", "R", "SQL", "JavaScript", "TypeScript", "HTML", "CSS", "Jupyter", "Power BI", "Git / GitHub", "VS Code"],
      yellow: true,
    },
    {
      label: "Full-Stack Development",
      pills: ["React.js", "Next.js", "TailwindCSS", "Node.js", "Express.js", "Flask", "REST APIs", "Prisma", "MongoDB", "PostgreSQL", "MySQL"],
    },
    {
      label: "AI & Automation",
      pills: ["OpenAI API", "GPT-4 Integration", "BullMQ Job Queues", "AI Chatbots", "Automated Insights", "Data Extraction", "Sentiment Analysis"],
      yellow: true,
    },
    {
      label: "Soft Skills",
      pills: ["Problem-Solving", "Communication", "Teamwork", "Time Management", "Critical Thinking", "Adaptability"],
    },
  ];
  return (
    <div className="skills-page page">
      <div className="pg-header">
        <div className="pg-num">// 02 — SKILLS</div>
        <h2 className="pg-title">Tech <span>Arsenal</span></h2>
        <div className="pg-line" />
      </div>
      <div className="skills-cats">
        {cats.map((c, i) => (
          <div key={i} className="skill-cat fu" style={{ animationDelay: `${i * 0.1}s` }}>
            <div className="cat-title">{c.label}</div>
            <div className="skill-pills">
              {c.pills.map((p, j) => <span key={j} className={`pill${c.yellow ? " yellow" : ""}`}>{p}</span>)}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════
   PROJECTS PAGE
═══════════════════════════════════════════ */
function ProjectsPage() {
  const projects = [
    {
      title: "Predictive Maintenance — Jet Engines",
      desc: "Built a machine learning model predicting Remaining Useful Life (RUL) of aircraft engines using the NASA C-MAPSS dataset. Applied feature engineering, scaling, and Random Forest regression.",
      metrics: ["RMSE ~20 cycles", "R² ~0.75"],
      tech: ["Python", "Pandas", "Scikit-learn", "Matplotlib", "Seaborn"],
    },
    {
      title: "AI-Powered Data Science Assistant",
      desc: "Intelligent chatbot that automates data workflows including data cleaning, EDA, visualization, and model suggestions. Generates insights from natural-language prompts.",
      metrics: ["Auto EDA", "ML Suggestions", "NLP-Powered"],
      tech: ["Flask", "Python", "Pandas", "NLP", "Matplotlib"],
    },
    {
      title: "Spotify User Behavior Analysis",
      desc: "Multi-year EDA on Spotify listening history identifying engagement trends, session patterns, and top artists. Built interactive dashboards for insight discovery.",
      metrics: ["Multi-year Data", "Interactive Dashboards"],
      tech: ["Python", "Pandas", "Seaborn", "Matplotlib"],
    },
    {
      title: "Breast Cancer Diagnosis Model",
      desc: "Classification models using diagnostic medical data for early detection. Built Logistic Regression and Random Forest models achieving high accuracy.",
      metrics: ["High Accuracy", "Early Detection"],
      tech: ["Python", "Scikit-learn", "Pandas"],
    },
  ];

  const stackCards = [
    {
      label: "Frontend",
      items: "Next.js 14 · React 18 · TypeScript\nTailwindCSS · React Query · Zustand\nReact Hook Form · Zod",
    },
    {
      label: "Backend & Database",
      items: "Node.js 20 · Express.js · JWT\nPostgreSQL 16 · Prisma · Redis 7\nBcryptjs · Helmet · CORS",
    },
    {
      label: "AI / DevOps",
      items: "GPT-4 · BullMQ · Lead Scoring\nDocker · Turborepo · PNPM\nSlack Webhooks · Nodemailer · Winston",
    },
  ];

  return (
    <div className="projects-page page">
      <div className="pg-header">
        <div className="pg-num">// 03 — PROJECTS</div>
        <h2 className="pg-title">Key <span>Projects</span></h2>
        <div className="pg-line" />
      </div>
      <div className="proj-grid">
        {projects.map((p, i) => (
          <div key={i} className="proj-card fu" style={{ animationDelay: `${i * 0.12}s` }}>
            <div className="proj-num">PROJECT · 0{i + 1}</div>
            <div className="proj-title">{p.title}</div>
            <p className="proj-desc">{p.desc}</p>
            <div className="proj-metrics">{p.metrics.map((m, mi) => <span key={mi} className="metric">{m}</span>)}</div>
            <div className="proj-tech">{p.tech.map((t, ti) => <span key={ti} className="tech-tag">{t}</span>)}</div>
          </div>
        ))}
      </div>

      <div className="stack-section">
        <div className="pg-header" style={{ marginBottom: "2rem" }}>
          <div className="pg-num">// AI Lead Manager — Full Stack</div>
          <h3 className="pg-title" style={{ fontSize: "1.8rem" }}>Production <span>Stack</span></h3>
          <div className="pg-line" />
        </div>
        <div className="stack-grid">
          {stackCards.map((s, i) => (
            <div key={i} className="stack-card fu" style={{ animationDelay: `${i * 0.1}s` }}>
              <div className="stack-label">{s.label}</div>
              <div className="stack-items">{s.items.split("\n").map((line, li) => <div key={li}>{line}</div>)}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════
   EXPERIENCE PAGE
═══════════════════════════════════════════ */
function ExperiencePage() {
  const jobs = [
    {
      period: "In Progress",
      company: "Richfield College",
      role: "BSc Information Technology Student",
      points: ["Data Science, Programming (Python & R)", "Computer Networks, Web Technologies", "Mathematics, Information Systems"],
    },
    {
      period: "2021 – 2023",
      company: "Anglo Platinum Mine",
      role: "Administrative Officer — Makinta Mokone",
      points: ["Managed documentation, logistics, and communication", "Improved operational workflows and system organization", "Enhanced problem-solving and planning abilities"],
    },
    {
      period: "2019 – 2021",
      company: "Anglo Platinum Mine",
      role: "Assistant Boilermaker — Makinta Mokone",
      points: ["Assisted in boiler maintenance, repairs, and installation", "Strengthened troubleshooting and technical precision", "Developed teamwork and workplace safety skills"],
    },
  ];
  const eduCards = [
    {
      year: "In Progress",
      deg: "BSc Information Technology",
      inst: "Richfield College",
      mods: "Data Science · Python & R · Computer Networks · Web Technologies · Mathematics · Information Systems",
    },
    {
      year: "2015",
      deg: "National Senior Certificate (Matric)",
      inst: "Waterberg High School",
      mods: "Mathematics · English · Sepedi · Physical Science · Life Science · Geography",
    },
  ];
  return (
    <div className="exp-page page">
      <div className="pg-header">
        <div className="pg-num">// 04 — EXPERIENCE</div>
        <h2 className="pg-title">Work <span>History</span></h2>
        <div className="pg-line" />
      </div>
      <div className="exp-tl">
        {jobs.map((j, i) => (
          <div key={i} className="exp-item fu" style={{ animationDelay: `${i * 0.15}s` }}>
            <div className="exp-dot" />
            <div className="exp-period">{j.period}</div>
            <div className="exp-company">{j.company}</div>
            <div className="exp-role-tag">{j.role}</div>
            <div className="exp-card">
              <ul className="exp-ul">{j.points.map((p, pi) => <li key={pi}>{p}</li>)}</ul>
            </div>
          </div>
        ))}
      </div>
      <div className="edu-section">
        <div className="pg-header" style={{ marginBottom: "2rem" }}>
          <div className="pg-num">// Education</div>
          <h3 className="pg-title" style={{ fontSize: "1.8rem" }}>Academic <span>Background</span></h3>
          <div className="pg-line" />
        </div>
        <div className="edu-cards">
          {eduCards.map((e, i) => (
            <div key={i} className="edu-card fu" style={{ animationDelay: `${i * 0.1}s` }}>
              <div className="edu-year">{e.year}</div>
              <div className="edu-deg">{e.deg}</div>
              <div className="edu-inst">{e.inst}</div>
              <div className="edu-mods">{e.mods}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════
   CONTACT PAGE
═══════════════════════════════════════════ */
function ContactPage() {
  const contacts = [
    { ico: "📞", lbl: "Phone", val: "067 726 7091", href: "tel:0677267091" },
    { ico: "✉️", lbl: "Email", val: "skgole6@gmail.com", href: "mailto:skgole6@gmail.com" },
    { ico: "🌐", lbl: "Portfolio", val: "portfolio-website-livid-two.vercel.app", href: "https://portfolio-website-livid-two.vercel.app" },
    { ico: "💻", lbl: "GitHub", val: "github.com/sello-bot", href: "https://github.com/sello-bot" },
    { ico: "🔗", lbl: "LinkedIn", val: "linkedin.com/in/sello-kgole-ba450a295", href: "https://linkedin.com/in/sello-kgole-ba450a295" },
    { ico: "📊", lbl: "Kaggle", val: "kaggle.com/sellokgole", href: "https://www.kaggle.com/sellokgole" },
    { ico: "📍", lbl: "Location", val: "Pretoria, South Africa", href: null },
  ];
  const openTo = [
    { ico: "🎓", label: "Internships" },
    { ico: "💼", label: "Freelance Opportunities" },
    { ico: "🔬", label: "Research Collaborations" },
    { ico: "🧠", label: "Mentorship" },
    { ico: "🌍", label: "Open-Source Contributions" },
  ];
  return (
    <div className="contact-page page">
      <div className="pg-header">
        <div className="pg-num">// 05 — CONTACT</div>
        <h2 className="pg-title">Get In <span>Touch</span></h2>
        <div className="pg-line" />
      </div>
      <div className="contact-grid">
        <div>
          <div className="c-items">
            {contacts.map((c, i) => (
              <div key={i} className="c-item fu" style={{ animationDelay: `${i * 0.07}s` }}>
                <div className="c-ico">{c.ico}</div>
                <div>
                  <div className="c-lbl">{c.lbl}</div>
                  <div className="c-val">
                    {c.href
                      ? <a href={c.href} target="_blank" rel="noopener noreferrer">{c.val}</a>
                      : c.val}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="open-section fu d2">
          <div className="open-title">Open To<br /><span>Opportunities</span></div>
          <div className="open-cards">
            {openTo.map((o, i) => (
              <div key={i} className="open-card">
                <span className="open-card-ico">{o.ico}</span>
                {o.label}
                <span style={{ marginLeft: "auto", color: "var(--blue)" }}>⚡</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════
   APP ROOT
═══════════════════════════════════════════ */
export default function App() {
  const [page, setPage] = useState("home");
  const [img, setImg] = useState(profilePic);
  const fileRef = useRef();

  const handleFile = (e) => {
    const f = e.target.files[0];
    if (!f) return;
    const r = new FileReader();
    r.onload = (ev) => setImg(ev.target.result);
    r.readAsDataURL(f);
  };

  const pages = ["home", "skills", "projects", "experience", "contact"];

  return (
    <>
      <style>{G}</style>
      <StormCanvas />
      <Cursor />

      <nav>
        <div className="nav-logo">SK · Portfolio</div>
        <div className="nav-links">
          {pages.map(p => (
            <button key={p} className={`nav-btn${page === p ? " active" : ""}`} onClick={() => setPage(p)}>
              {p}
            </button>
          ))}
        </div>
      </nav>

      {page === "home" && <HomePage onNav={setPage} img={img} fileRef={fileRef} handleFile={handleFile} />}
      {page === "skills" && <SkillsPage />}
      {page === "projects" && <ProjectsPage />}
      {page === "experience" && <ExperiencePage />}
      {page === "contact" && <ContactPage />}

      <footer className="footer">
        <div className="f-brand">Sello Anthony Kgole</div>
        <div className="f-note">Data Scientist · AI Developer · Pretoria, SA · 2025</div>
      </footer>
    </>
  );
}