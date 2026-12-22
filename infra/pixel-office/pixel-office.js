// opencode-pixel-office — live pixel-art office for opencode agents

// src/assets.generated.ts
var HTML = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Pixel Office</title>
    <link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16'%3E%3Crect width='16' height='16' fill='%2316121f'/%3E%3Crect x='4' y='3' width='8' height='7' fill='%23f1c27d'/%3E%3Crect x='4' y='3' width='8' height='3' fill='%234a2f1b'/%3E%3Crect x='4' y='10' width='8' height='4' fill='%233b5bdb'/%3E%3C/svg%3E" />
    <style>
      /* Pixelify Sans (SIL OFL 1.1, see fonts/OFL.txt) \u2013 build.ts inlines it, no request to any third party */
      @font-face {
        font-family: "Pixelify Sans";
        font-style: normal;
        font-weight: 400 700;
        font-display: swap;
        src: url(data:font/woff2;base64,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) format("woff2");
      }
      :root {
        --bg: #100d18;
        --panel: #1a1626;
        --panel-2: #231e33;
        --panel-3: #2c2541;
        --line: #342c4a;
        --line-hi: #4a3f66;
        --text: #e9e4ff;
        --muted: #8f86ad;
        --accent: #ffd43b;
        --font: "Pixelify Sans", ui-monospace, monospace;
        --px: 0 0 0 2px var(--line), 3px 3px 0 0 #0a0810;
      }
      * { box-sizing: border-box; }
      html, body { margin: 0; height: 100%; background: var(--bg); color: var(--text); font: 14px/1.35 var(--font); }
      body { display: grid; grid-template-rows: auto 1fr; overflow: hidden; }
      img { image-rendering: pixelated; }
      header {
        display: flex; align-items: center; gap: 14px; padding: 8px 14px;
        background: linear-gradient(#211b31, var(--panel)); border-bottom: 2px solid var(--line); min-width: 0;
      }
      h1 { font-size: 19px; margin: 0; white-space: nowrap; letter-spacing: 1px; text-shadow: 2px 2px 0 #0a0810; }
      h1 span { color: var(--accent); }
      #rooms { display: flex; gap: 8px; overflow-x: auto; flex: 1; min-width: 0; padding: 4px 4px 6px; scrollbar-width: thin; }
      .tab {
        display: flex; align-items: center; gap: 7px; max-width: 280px; flex: none;
        background: var(--panel-2); color: var(--text); border: 0; box-shadow: var(--px);
        padding: 5px 10px; font: inherit; cursor: pointer; border-radius: 0;
      }
      .tab:hover { background: var(--panel-3); }
      .tab.active { box-shadow: 0 0 0 2px var(--accent), 3px 3px 0 0 #0a0810; }
      .tab .dot { width: 8px; height: 8px; background: #868e96; flex: none; }
      .tab.busy .dot { background: #51cf66; animation: blink 1.2s steps(2) infinite; }
      .tab .proj { color: var(--muted); white-space: nowrap; }
      .tab .ttl { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
      .tab .count { background: #0f0c17; color: var(--muted); padding: 0 5px; font-size: 12px; }
      .opts { display: flex; flex-wrap: wrap; justify-content: flex-end; gap: 12px; align-items: center; color: var(--muted); }
      .opts label { display: flex; gap: 5px; align-items: center; cursor: pointer; }
      .opts input { accent-color: var(--accent); }
      .conn { width: 10px; height: 10px; background: #868e96; flex: none; box-shadow: 0 0 0 2px #0a0810; }
      .conn.ok { background: #51cf66; }
      .conn.bad { background: #ff6b6b; animation: blink 1s steps(2) infinite; }
      @keyframes blink { 50% { opacity: 0.25; } }
      main { display: grid; grid-template-columns: 1fr 380px; min-height: 0; }
      #left { display: grid; grid-template-rows: 1fr auto; min-width: 0; min-height: 0; }
      #timeline { display: none; max-height: 30vh; overflow-y: auto; border-top: 2px solid var(--line); background: var(--panel); padding: 4px 10px 8px; }
      body.with-timeline #timeline { display: block; }
      .tl-axis { position: relative; height: 16px; margin-left: 170px; margin-right: 16px; border-bottom: 1px dashed var(--line); }
      .tl-tick { position: absolute; transform: translateX(-50%); font-size: 10px; color: var(--muted); }
      .tl-row { display: flex; align-items: center; gap: 6px; width: 100%; background: none; border: 0; color: var(--text); font: inherit; padding: 2px 0; cursor: pointer; }
      .tl-row:hover, .tl-row.sel { background: var(--panel-2); }
      .tl-who { display: flex; align-items: center; gap: 5px; width: 164px; flex: none; font-size: 12px; overflow: hidden; text-align: left; }
      .tl-ava { width: 16px; height: 15px; }
      .tl-lane { position: relative; flex: 1; height: 12px; margin-right: 16px; overflow: hidden; background: #0f0c17; }
      .tl-bar { position: absolute; top: 0; bottom: 0; background: var(--c); opacity: 0.85; }
      .tl-bar.done { opacity: 0.45; }
      .tl-toolbar { display: flex; flex-wrap: wrap; gap: 8px 12px; align-items: center; padding: 5px 0 10px; }
      .tl-toolbar select { background: var(--panel-2); color: var(--text); font: inherit; border: 1px solid var(--line-hi); padding: 3px; }
      .tl-key { font-size: 11px; color: var(--muted); }
      .tl-key::before { content: ""; display: inline-block; width: 7px; height: 7px; background: var(--c); margin-right: 4px; }
      .tl-caption { display: flex; flex-direction: column; overflow: hidden; }
      .tl-caption > span:first-child { overflow: hidden; white-space: nowrap; text-overflow: ellipsis; }
      .tl-totals, .tl-note { font-size: 10px; color: var(--muted); }
      .tl-note { padding: 6px 0; }
      #attention-button { color: var(--accent); }
      #attention-count { display: inline-block; min-width: 18px; background: #100d18; padding: 0 3px; }
      #attention { border-bottom: 2px solid var(--line); }
      #attention summary { padding: 10px 14px; color: var(--accent); cursor: pointer; }
      #attention-list { max-height: 24vh; overflow-y: auto; }
      .attention-row { display: flex; flex-direction: column; width: 100%; text-align: left; gap: 3px; padding: 8px 14px; font: inherit; color: var(--text); background: var(--panel-2); border: 0; border-top: 1px solid var(--line); border-left: 3px solid #ffd43b; cursor: pointer; overflow-wrap: anywhere; }
      .attention-row:hover { background: var(--panel-3); }
      .attention-row.failure { border-left-color: #ff6b6b; }
      .attention-row.inactive { border-left-color: #b197fc; }
      .attention-context { color: var(--muted); font-size: 11px; }
      #connection-warning { padding: 8px 14px; color: #ffc078; background: #2a2210; }
      #connection-warning { grid-row: 1; }
      #attention { grid-row: 2; }
      #agents { grid-row: 3; }
      #detail { grid-row: 4; }
      .hbtn { background: var(--panel-2); color: var(--text); border: 0; box-shadow: var(--px); font: inherit; padding: 3px 9px; cursor: pointer; }
      .hbtn.active { box-shadow: 0 0 0 2px var(--accent), 3px 3px 0 0 #0a0810; }
      .breakroom { display: flex; flex-wrap: wrap; gap: 6px; padding: 2px 14px 6px; }
      .chip { display: flex; align-items: center; gap: 5px; background: var(--panel-2); border: 0; color: var(--text); font: inherit; font-size: 12px; padding: 3px 7px 3px 3px; cursor: pointer; box-shadow: 0 0 0 1px var(--line); }
      .chip.sel { box-shadow: 0 0 0 2px var(--accent); }
      .avatar.sm { width: 16px; height: 15px; box-shadow: none; }
      .ask { margin: 10px 0; padding: 8px 10px; background: #2a2210; box-shadow: 0 0 0 2px #f59f00; }
      .ask.question { background: #1d1a33; box-shadow: 0 0 0 2px #7048e8; }
      .ask-head { display: flex; gap: 6px; align-items: center; color: #ffd43b; }
      .ask-title { margin: 6px 0; overflow-wrap: anywhere; }
      .ask-detail { display: block; background: #0f0c17; padding: 4px 6px; font-size: 12px; overflow-wrap: anywhere; color: #ffe8cc; }
      .ask-opts { display: flex; flex-wrap: wrap; gap: 5px; margin: 6px 0; }
      .opt { background: var(--panel-3); padding: 1px 6px; font-size: 12px; }
      .ask-btns, .ctl { display: flex; flex-wrap: wrap; gap: 8px; align-items: center; margin-top: 8px; }
      .btn { border: 0; font: inherit; padding: 4px 10px; cursor: pointer; color: #16121f; box-shadow: 2px 2px 0 #0a0810; }
      .btn.ok { background: #69db7c; }
      .btn.ok2 { background: #38d9a9; }
      .btn.no { background: #ff8787; }
      .btn.armed { background: #fa5252; color: #fff; animation: blink 0.6s steps(2) infinite; }
      .fb { font-size: 12px; color: #8ce99a; }
      .fb.err { color: #ff8787; }
      .files .file { display: grid; grid-template-columns: 16px auto 1fr; gap: 6px; align-items: center; padding: 2px 0; font-size: 13px; }
      .fname { font-weight: 600; }
      .fdir { color: var(--muted); font-size: 11px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
      .hint-p { padding: 8px 0; }
      #stage { position: relative; min-width: 0; min-height: 0; overflow: hidden; background: radial-gradient(ellipse at center, #1a1527 0%, var(--bg) 70%); }
      #office { position: absolute; inset: 0; image-rendering: pixelated; }
      aside { background: var(--panel); border-left: 2px solid var(--line); display: grid; grid-template-rows: auto auto auto minmax(90px, 1fr); min-height: 0; }
      #agents { max-height: 42vh; overflow-y: auto; border-bottom: 2px solid var(--line); padding: 4px 0 8px; }
      .list-head { display: flex; justify-content: space-between; align-items: baseline; padding: 8px 14px 6px; color: var(--accent); text-transform: uppercase; letter-spacing: 1px; font-size: 13px; }
      .muted-inline { color: var(--muted); text-transform: none; letter-spacing: 0; font-size: 12px; }
      .agent {
        position: relative; display: flex; gap: 10px; align-items: center; width: 100%; text-align: left;
        background: none; border: 0; color: var(--text); font: inherit; cursor: pointer;
        padding: 5px 12px 5px calc(12px + var(--depth, 0) * 18px);
      }
      .agent:hover { background: var(--panel-2); }
      .agent.sel { background: var(--panel-3); box-shadow: inset 3px 0 0 var(--accent); }
      .agent.done { opacity: 0.5; }
      .branch { position: absolute; left: calc(var(--depth, 0) * 18px - 2px); top: 0; bottom: 50%; width: 10px; border-left: 2px solid var(--line-hi); border-bottom: 2px solid var(--line-hi); }
      .avatar { width: 32px; height: 30px; flex: none; background: #0f0c17; box-shadow: 0 0 0 2px var(--line); }
      .avatar.big { width: 48px; height: 45px; }
      .agent .main { display: grid; gap: 1px; min-width: 0; flex: 1; }
      .agent .top { display: flex; align-items: center; gap: 6px; min-width: 0; }
      .agent .name { font-weight: 600; }
      .role { color: var(--muted); font-size: 12px; }
      .pill { margin-left: auto; font-size: 11px; padding: 0 6px; color: var(--c); box-shadow: 0 0 0 1px var(--c); white-space: nowrap; }
      .agent .sub { color: var(--muted); font-size: 12px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; display: flex; align-items: center; gap: 5px; }
      .ico { width: 16px; height: 16px; flex: none; vertical-align: middle; }
      #detail { overflow-y: auto; padding: 12px 14px 24px; min-height: 0; }
      .hint { display: flex; gap: 8px; align-items: center; color: var(--muted); }
      .d-head { display: flex; align-items: center; gap: 12px; }
      .d-names { display: grid; gap: 2px; min-width: 0; flex: 1; }
      .d-line { display: flex; align-items: center; gap: 8px; font-size: 18px; }
      .d-line .pill { margin-left: 0; }
      .d-title { color: var(--muted); margin: 8px 0; overflow-wrap: anywhere; }
      .stats { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; margin: 10px 0; }
      .stat { background: var(--panel-2); box-shadow: var(--px); padding: 5px 9px; display: grid; min-width: 0; }
      .stat .k { color: var(--muted); font-size: 11px; text-transform: uppercase; letter-spacing: 0.5px; }
      .stat .v { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
      .current { display: flex; align-items: center; gap: 7px; padding: 6px 9px; margin: 6px 0 2px; background: #15241c; box-shadow: 0 0 0 2px #2b8a3e; min-width: 0; }
      .current span { color: var(--muted); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
      .current.completed { background: var(--panel-2); box-shadow: var(--px); }
      .current.error { background: #2a1416; box-shadow: 0 0 0 2px #c92a2a; }
      h4 { margin: 16px 0 8px; font-size: 13px; color: var(--accent); text-transform: uppercase; letter-spacing: 1px; }
      .bar { height: 8px; background: #0f0c17; box-shadow: 0 0 0 2px var(--line); margin-bottom: 8px; }
      .bar span { display: block; height: 100%; background: repeating-linear-gradient(90deg, #40c057 0 6px, #2f9e44 6px 8px); }
      .todo { display: flex; gap: 7px; padding: 2px 0; overflow-wrap: anywhere; }
      .todo .mark { width: 12px; flex: none; text-align: center; }
      .todo.completed { color: #8ce99a; opacity: 0.75; }
      .todo.completed span:last-child { text-decoration: line-through; }
      .todo.in_progress { color: #ffc078; }
      .f { display: grid; grid-template-columns: 34px 18px 1fr; gap: 6px; align-items: start; padding: 4px 0; border-bottom: 1px dashed var(--line); font-size: 13px; }
      .f .t { color: var(--muted); font-size: 11px; padding-top: 2px; }
      .f .x { overflow-wrap: anywhere; }
      .f.error .x { color: #ff8787; }
      .f.ask .x { color: #ffc078; }
      .f.think .x { color: #b197fc; font-style: italic; }
      .f.prompt .x { color: #a5d8ff; }
      .f.spawn .x { color: #fff3bf; }
      .muted { color: var(--muted); padding: 6px 14px; }
      @media (max-width: 860px) {
        body { display: block; height: auto; min-height: 100%; overflow: auto; }
        header { flex-wrap: wrap; padding: 8px 16px; }
        #rooms { order: 3; flex-basis: 100%; }
        main { display: block; }
        #left { display: block; }
        #stage { aspect-ratio: 4 / 3; max-height: 72vh; }
        aside { display: block; border-left: 0; border-top: 2px solid var(--line); }
        #agents { max-height: none; }
        #detail { overflow: visible; }
        .opts { justify-content: flex-start; white-space: normal; }
        #attention-list { max-height: 40vh; }
        .tl-who { width: 130px; }
        .tl-axis { margin-left: 136px; }
      }
    </style>
  </head>
  <body>
    <header>
      <h1>PIXEL <span>OFFICE</span></h1>
      <nav id="rooms" aria-label="Sessions"></nav>
      <div class="opts">
        <button id="attention-button" class="hbtn" aria-controls="attention">Needs attention <span id="attention-count">0</span></button>
        <button id="building" class="hbtn" title="Building overview">\u25A4 Building</button>
        <label title="Threads from the boss to everyone working"><input type="checkbox" id="threads" /> Threads</label>
        <label><input type="checkbox" id="timeline-toggle" /> Timeline</label>
        <label><input type="checkbox" id="follow" /> Follow</label>
        <label><input type="checkbox" id="show-all" /> All</label>
        <span id="conn" class="conn" title="connecting\u2026"></span>
      </div>
    </header>
    <main>
      <div id="left">
        <div id="stage"><canvas id="office"></canvas></div>
        <div id="timeline" aria-label="Timeline"></div>
      </div>
      <aside>
        <div id="connection-warning" role="status" hidden></div>
        <details id="attention">
          <summary>Needs attention \xB7 all rooms</summary>
          <div id="attention-list"></div>
        </details>
        <div id="agents"></div>
        <div id="detail"></div>
      </aside>
    </main>
    <script src="app.js"></script>
  </body>
</html>
`;
var JS = '"use strict";(()=>{var Ge=Object.defineProperty;var je=(c,t,s)=>t in c?Ge(c,t,{enumerable:!0,configurable:!0,writable:!0,value:s}):c[t]=s;var u=(c,t,s)=>je(c,typeof t!="symbol"?t+"":t,s);var vt=class{constructor(t=fetch,s=()=>{}){u(this,"caps",{control:!1,reason:"loading\\u2026"});u(this,"generation",0);u(this,"fetcher");u(this,"changed");this.fetcher=(...e)=>t(...e),this.changed=s}async refresh(){let t=++this.generation,s;try{let e=await this.fetcher("api/caps",{cache:"no-store"});if(!e.ok)throw new Error(e.statusText);if(s=await e.json(),typeof s.control!="boolean"||s.control&&typeof s.nonce!="string")throw new Error("invalid capabilities")}catch{s={control:!1,reason:"unreachable"}}return t===this.generation&&(this.caps=s,this.changed()),s}async send(t){let s=await this.refresh();if(!s.control)throw new Error(s.reason??"controls unavailable");let e=await this.fetcher("api/control",{method:"POST",headers:{"content-type":"application/json","x-po-nonce":s.nonce},body:JSON.stringify(t)});if(!e.ok)throw new Error(await e.text()||e.statusText)}};var Q={zone:"boss",label:"Orchestrator",shirt:"#3b5bdb",acc:"crown",accColor:"#ffd43b"},Ft={zone:"library",label:"Explorer",shirt:"#2f9e44",acc:"cap",accColor:"#1f6f35"},Ye={zone:"library",label:"Librarian",shirt:"#9c6644",acc:"glasses",accColor:"#1d1a2b"},wt={zone:"oracle",label:"Oracle",shirt:"#7048e8",acc:"wizard",accColor:"#5f3dc4"},ae={zone:"workbench",label:"Fixer",shirt:"#e8590c",acc:"hardhat",accColor:"#fcc419"},kt={zone:"studio",label:"Designer",shirt:"#d6336c",acc:"beret",accColor:"#c92a2a"},ce={zone:"review",label:"Reviewer",shirt:"#495057",acc:"visor",accColor:"#40c057"},he={orchestrator:Q,sisyphus:Q,atlas:{...Q,label:"Atlas"},hephaestus:{...Q,label:"Hephaestus"},prometheus:{...Q,label:"Planner"},build:{...Q,label:"Build"},plan:{...Q,label:"Plan",shirt:"#1971c2"},explorer:Ft,explore:Ft,general:{...Ft,label:"General",shirt:"#0c8599",acc:"headset",accColor:"#343a40"},librarian:Ye,oracle:wt,metis:{...wt,label:"Metis",shirt:"#9c36b5"},momus:{...wt,label:"Momus",shirt:"#862e9c"},council:{...wt,label:"Council"},fixer:ae,"sisyphus-junior":{...ae,label:"Junior"},designer:kt,"frontend-ui-ux-engineer":{...kt,label:"Frontend"},"multimodal-looker":{...kt,label:"Looker",shirt:"#e64980"},"document-writer":{...kt,label:"Writer",shirt:"#f08c00"},reviewer:ce,observer:{...ce,label:"Observer"},intake:{...wt,label:"Intake"},"project-manager":{...wt,label:"Project Manager"},"frontend-dev":{...ae,label:"Frontend Dev"},"backend-dev":{...ae,label:"Backend Dev"},programmer:{...ae,label:"Programmer"},"qa-engineer":{...ae,label:"QA Engineer"},"reviewer-code":{...ce,label:"Code Reviewer"},"reviewer-security":{...ce,label:"Security Reviewer"},"compliance-officer":{...ce,label:"Compliance"},approver:{...ce,label:"Approver"}},le=["#0ca678","#1098ad","#f59f00","#ae3ec9","#74b816","#f76707","#4263eb","#e8590c"],de=["#ffdbac","#f1c27d","#e0ac69","#c68642","#8d5524"],fe=["#2b1d14","#4a2f1b","#7a4a26","#c08a3e","#e8c372","#1c1c24","#8c8c99","#a2422b"];function ue(c){let t=2166136261;for(let s=0;s<c.length;s++)t=Math.imul(t^c.charCodeAt(s),16777619);return t>>>0}function ht(c){let t=c.toLowerCase().replace(/^@/,"").trim();return he[t]??he[t.split(/[\\s(:]/)[0]]??{zone:"open",label:c,shirt:le[ue(t)%le.length],acc:"none",accColor:"#000"}}function X(c,t){let s=ht(c),e=ue(t);return{skin:de[e%de.length],hair:fe[(e>>>4)%fe.length],shirt:s.shirt,pants:"#343a52",acc:s.acc,accColor:s.accColor}}var lt={busy:"#51cf66",idle:"#adb5bd",retry:"#fcc419",error:"#ff6b6b",done:"#748ffc",waiting:"#ffa94d"},be={busy:"working",idle:"idle",retry:"retrying",error:"error",done:"done",waiting:"needs approval"},pe={orchestrator:"orchestrator",sisyphus:"orchestrator",atlas:"orchestrator",hephaestus:"orchestrator",prometheus:"orchestrator",build:"orchestrator",plan:"orchestrator",explorer:"explorer",explore:"explorer",general:"explorer",librarian:"librarian",oracle:"oracle",metis:"oracle",momus:"oracle",council:"oracle",fixer:"fixer","sisyphus-junior":"fixer",designer:"designer","frontend-ui-ux-engineer":"designer","multimodal-looker":"designer","document-writer":"designer",reviewer:"reviewer",observer:"reviewer","backend-dev":"fixer","frontend-dev":"fixer",programmer:"fixer","reviewer-code":"reviewer","reviewer-security":"reviewer","compliance-officer":"reviewer",approver:"reviewer",intake:"librarian","project-manager":"oracle","qa-engineer":"reviewer","networth-worker":"fixer"};function me(c){let t=c.toLowerCase().replace(/^@/,"").trim();return pe[t]??pe[t.split(/[\\s(:]/)[0]]}var ye=[{key:"otto",name:"Otto",team:"orchestrator"},{key:"ella",name:"Ella",team:"explorer"},{key:"emil",name:"Emil",team:"explorer"},{key:"lotte",name:"Lotte",team:"librarian"},{key:"orla",name:"Orla",team:"oracle"},{key:"fritz",name:"Fritz",team:"fixer"},{key:"frieda",name:"Frieda",team:"fixer"},{key:"dani",name:"Dani",team:"designer"},{key:"rita",name:"Rita",team:"reviewer"}],_t=["Temp Tim","Temp Mia","Temp Ben","Temp Zoe","Temp Kai","Temp Lia","Temp Max","Temp Ida"];var dt="#16121f",J=new Map;function N(c,t){let s=document.createElement("canvas");s.width=c,s.height=t;let e=s.getContext("2d");return e.imageSmoothingEnabled=!1,[s,e]}function p(c,t,s,e,i,n){c.fillStyle=n,c.fillRect(t,s,e,i)}function w(c,t){let s=parseInt(c.slice(1),16),e=r=>{let a=t<0?r*(1+t):r+(255-r)*t;return Math.max(0,Math.min(255,Math.round(a)))},i=e(s>>16&255),n=e(s>>8&255),o=e(s&255);return"#"+(1<<24|i<<16|n<<8|o).toString(16).slice(1)}function ge(c,t=dt){let s=c.getContext("2d"),{width:e,height:i}=c,n=s.getImageData(0,0,e,i).data,o=(r,a)=>r>=0&&a>=0&&r<e&&a<i&&n[(a*e+r)*4+3]>0;s.fillStyle=t;for(let r=0;r<i;r++)for(let a=0;a<e;a++)!o(a,r)&&(o(a-1,r)||o(a+1,r)||o(a,r-1)||o(a,r+1))&&s.fillRect(a,r,1,1)}function xe(c){let[t,s]=N(c.width,c.height);return s.translate(c.width,0),s.scale(-1,1),s.drawImage(c,0,0),t}var Mt=16,Ve=21,Tt=19;function ft(c,t,s,e=!1){let i=`c|${c.skin}|${c.hair}|${c.shirt}|${c.acc}|${c.accColor}|${t}|${s}|${e}`,n=J.get(i);if(n)return n;if(t==="right"){let M=xe(ft(c,"left",s,e));return J.set(i,M),M}let[o,r]=N(Mt,Ve),a=(M,R,v,A,I)=>p(r,M,R,v,A,I),l=5,{skin:d,hair:f,shirt:b,pants:m}=c,g=w(b,-.28),x=w(m,-.3),k="#241d2e",C="#1d1a2b";if(!e)if(t==="left")s===1?(a(5,l+11,2,3,m),a(9,l+11,2,3,x),a(4,l+14,3,1,k),a(9,l+14,3,1,k)):s===2?(a(6,l+11,2,3,x),a(8,l+11,2,3,m),a(5,l+14,3,1,k),a(8,l+14,3,1,k)):(a(6,l+11,4,3,m),a(5,l+14,5,1,k));else{let M=s===1?1:0,R=s===2?1:0;a(5,l+11,2,3-M,m),a(9,l+11,2,3-R,m),a(5,l+14-M,2,1,k),a(9,l+14-R,2,1,k)}if(t==="left"){a(5,l+7,6,4,b),a(5,l+10,6,1,g);let M=s===1?-1:s===2?1:0;a(7+M,l+7,2,3,g),a(7+M,l+10,2,1,d)}else{if(a(4,l+7,8,4,b),a(4,l+10,8,1,g),e){let M=s%2;a(3,l+7+M,1,2,g),a(12,l+8-M,1,2,g)}else{let M=s===1?1:s===2?-1:0;a(3,l+7+Math.max(0,M),1,3,g),a(12,l+7+Math.max(0,-M),1,3,g),a(3,l+10+Math.max(0,M),1,1,d),a(12,l+10+Math.max(0,-M),1,1,d)}c.acc==="crown"&&t==="down"&&a(7,l+7,2,3,"#c92a2a")}return t==="up"?(a(4,l,8,7,f),a(5,l+6,6,1,w(f,-.25))):t==="left"?(a(4,l,8,7,d),a(4,l,8,3,f),a(8,l+3,4,3,f),a(5,l+4,1,2,C)):(a(4,l,8,7,d),a(4,l,8,3,f),a(4,l+3,1,2,f),a(11,l+3,1,2,f),a(6,l+4,1,2,C),a(9,l+4,1,2,C),a(5,l+6,1,1,w(d,-.12)),a(10,l+6,1,1,w(d,-.12))),Ze(a,c,t,l),ge(o),J.set(i,o),o}function Ze(c,t,s,e){let i=t.accColor,n=w(i,-.3),o=s==="left";switch(t.acc){case"crown":c(5,e-2,6,2,i),c(5,e-3,1,1,i),c(7,e-3,2,1,i),c(10,e-3,1,1,i),c(7,e-2,2,1,"#e03131");break;case"cap":c(4,e-1,8,3,i),c(6,e-2,4,1,i),s==="down"&&c(4,e+2,8,1,n),o&&c(2,e+1,3,1,n);break;case"hardhat":c(4,e-1,8,3,i),c(5,e-2,6,1,i),c(7,e-2,2,3,w(i,.35)),s!=="up"&&c(3,e+2,10,1,n);break;case"beret":c(4,e-1,7,2,i),c(5,e-2,5,1,i),c(10,e-3,1,2,n);break;case"wizard":c(3,e+1,10,1,n),c(4,e-1,8,2,i),c(5,e-3,6,2,i),c(6,e-4,4,1,i),c(7,e-5,2,1,i),c(7,e-2,1,1,"#ffd43b");break;case"glasses":s==="down"?(c(5,e+4,3,2,i),c(8,e+4,3,2,i),c(6,e+4,1,1,"#a5d8ff"),c(9,e+4,1,1,"#a5d8ff")):o&&(c(4,e+4,3,2,i),c(5,e+4,1,1,"#a5d8ff"));break;case"visor":s!=="up"?(c(4,e+2,8,1,i),c(o?2:4,e+3,o?5:8,1,n)):c(4,e+2,8,1,i);break;case"headset":c(3,e+2,1,4,i),c(12,e+2,1,4,i),c(4,e-1,8,1,i),s==="down"&&c(4,e+6,3,1,i);break}}var Xe={"#":dt,w:"#f8f9fa",k:"#868e96",d:"#495057",b:"#4dabf7",g:"#51cf66",y:"#fcc419",o:"#ff922b",n:"#8d5524",r:"#ff6b6b",p:"#b197fc"},Je={page:["#####...","#www##..","#wwww##.","#wkkkw#.","#wwwww#.","#wkkkw#.","#wwwww#.","#######."],pencil:["......##",".....#r#","....#oo#","...#oo#.","..#oo#..",".#yy#...","#dd#....","##......"],terminal:["########","#dddddd#","#dgdddd#","#ddgddd#","#dgdddd#","#dddggd#","#dddddd#","########"],magnifier:[".####...","#bbbb#..","#bwbb#..","#bbbb#..",".####...","....##..",".....##.","......##"],globe:["..####..",".#bgbb#.","#bggbbb#","#bbggbg#","#bbbggg#","#gbbbgb#",".#bbbb#.","..####.."],plane:["......##","....##w#","..##ww#.","##www#..","..#kw#..","...#w#..","....##..","........"],clipboard:[".##kk##.","#owkkwo#","#owwwwo#","#ogwkko#","#owwwwo#","#ogwkko#","#owwwwo#","########"],gear:["...##...",".#.##.#.","..#kk#..","##kwwk##","##kwwk##","..#kk#..",".#.##.#.","...##..."],question:["..####..",".#yyyy#.",".#y##y#.","....#y#.","...#y#..","...#y#..","........","...#y#.."],alert:["...##...","..#rr#..","..#rr#..","..#rr#..","..#rr#..","...##...","..#rr#..","...##..."],think:["........",".######.","#wwwwww#","#wpwpwp#","#wwwwww#",".######.","..##....",".#......"],speech:[".######.","#wwwwww#","#wkkkkw#","#wwwwww#","#wkkkww#",".#####..",".##.....","#......."],check:[".......#","......#g",".....#g#","#...#g#.","g#.#g#..",".g#g#...","..gg#...","...#...."],zzz:["........","..####..",".....#..","....#...","...#....","..####..","........","........"],coffee:["..k.k...","...k.k..","######..","#wwww###","#wnnw#.#","#wnnw###",".####...","########"],phone:["..####..","..#dd#..","..#bb#..","..#bb#..","..#bb#..","..#bb#..","..#dd#..","..####.."],game:["........",".######.","#wwwwww#","#w#ww#w#","###ww#r#","#w#wwww#",".######.","........"],tv:["..#..#..","...##...","########","#bbbbbb#","#bwbbbb#","#bbbbbb#","########","..#..#.."],heart:["........",".##.##..","#rr#rr#.","#rrrrr#.",".#rrr#..","..#r#...","...#....","........"],paper:[".#####..",".#www##.",".#wkkw#.",".#wwww#.",".#wkkw#.",".#wwww#.",".#wkkw#.",".######."],pingpong:["..###...",".#rrr#..",".#rrr#..","..###...","...#....","...#..w.","...#....","........"]};function pt(c){let t="i|"+c,s=J.get(t);if(s)return s;let[e,i]=N(8,8);return Je[c].forEach((n,o)=>{for(let r=0;r<8;r++){let a=Xe[n[r]];a&&p(i,r,o,1,1,a)}}),J.set(t,e),e}function tt(c){let t=c.toLowerCase();return/todo/.test(t)?"clipboard":/(task|delegate|background|call_omo|agent|spawn)/.test(t)?"plane":/(web|fetch|url|context7|exa|http|browser|search_docs)/.test(t)?"globe":/(edit|write|patch|apply)/.test(t)?"pencil":/(bash|shell|exec|terminal|interactive|pty)/.test(t)?"terminal":/(grep|glob|search|find|list|^ls$|ast)/.test(t)?"magnifier":/(read|view|look|lsp)/.test(t)?"page":/(question|ask)/.test(t)?"question":"gear"}var Wt={0:["###","#.#","#.#","#.#","###"],1:[".#.","##.",".#.",".#.","###"],2:["##.","..#",".#.","#..","###"],3:["##.","..#",".#.","..#","##."],4:["#.#","#.#","###","..#","..#"],5:["###","#..","##.","..#","##."],6:[".##","#..","###","#.#","###"],7:["###","..#",".#.",".#.",".#."],8:["###","#.#","###","#.#","###"],9:["###","#.#","###","..#","##."],A:[".#.","#.#","###","#.#","#.#"],B:["##.","#.#","##.","#.#","##."],C:[".##","#..","#..","#..",".##"],D:["##.","#.#","#.#","#.#","##."],E:["###","#..","##.","#..","###"],F:["###","#..","##.","#..","#.."],G:[".##","#..","#.#","#.#",".##"],H:["#.#","#.#","###","#.#","#.#"],I:["###",".#.",".#.",".#.","###"],J:["..#","..#","..#","#.#",".#."],K:["#.#","#.#","##.","#.#","#.#"],L:["#..","#..","#..","#..","###"],M:["#.#","###","###","#.#","#.#"],N:["##.","#.#","#.#","#.#","#.#"],O:[".#.","#.#","#.#","#.#",".#."],P:["##.","#.#","##.","#..","#.."],Q:[".#.","#.#","#.#","##.",".##"],R:["##.","#.#","##.","#.#","#.#"],S:[".##","#..",".#.","..#","##."],T:["###",".#.",".#.",".#.",".#."],U:["#.#","#.#","#.#","#.#","###"],V:["#.#","#.#","#.#","#.#",".#."],W:["#.#","#.#","###","###","#.#"],X:["#.#","#.#",".#.","#.#","#.#"],Y:["#.#","#.#",".#.",".#.",".#."],Z:["###","..#",".#.","#..","###"],\\u00C4:["#.#",".#.","#.#","###","#.#"],\\u00D6:["#.#",".#.","#.#","#.#",".#."],\\u00DC:["#.#","...","#.#","#.#","###"]," ":["...","...","...","...","..."],".":["...","...","...","...",".#."],":":["...",".#.","...",".#.","..."],"/":["..#","..#",".#.","#..","#.."],"-":["...","...","###","...","..."],"%":["#.#","..#",".#.","#..","#.#"],"+":["...",".#.","###",".#.","..."],"\\xB7":["...","...",".#.","...","..."],"?":["##.","..#",".#.","...",".#."],"!":[".#.",".#.",".#.","...",".#."]};function Qe(c){return(Wt[c]??Wt[c.toUpperCase()]??Wt["?"]).join("")}var ve=5,we=c=>Math.max(0,c.length*4-1);function j(c,t,s,e,i,n){let o=(r,a,l)=>{c.fillStyle=l;let d=Math.round(s)+r;for(let f of t){let b=Qe(f);for(let m=0;m<15;m++)b[m]==="#"&&c.fillRect(d+m%3,Math.round(e)+a+(m/3|0),1,1);d+=4}};n&&o(0,1,n),o(0,0,i)}var St=new Map;function et(c){let t=`${c.skin}|${c.hair}|${c.shirt}|${c.acc}|${c.accColor}`,s=St.get(t);if(s)return s;let e=ft(c,"down",0),[i,n]=N(Mt*3,45);n.drawImage(e,0,0,Mt,15,0,0,Mt*3,45);let o=i.toDataURL();return St.set(t,o),o}function K(c){let t="u|"+c,s=St.get(t);if(s)return s;let[e,i]=N(16,16);i.drawImage(pt(c),0,0,16,16);let n=e.toDataURL();return St.set(t,n),n}function zt(c,t){let s=`cat|${c}|${t}`,e=J.get(s);if(e)return e;if(t){let d=xe(zt(c,!1));return J.set(s,d),d}let[i,n]=N(14,11),o=(d,f,b,m,g)=>p(n,d,f,b,m,g),r="#f08c3c",a="#c4632a",l="#ffd8a8";if(c==="sleep")o(2,5,10,4,r),o(3,4,7,1,r),o(2,8,10,1,a),o(9,4,3,3,r),o(9,4,1,1,a),o(11,4,1,1,a),o(1,7,3,2,a),o(5,6,3,1,a);else if(c==="sit")o(4,4,5,6,r),o(5,6,3,3,l),o(3,1,6,4,r),o(3,0,1,1,r),o(8,0,1,1,r),o(4,2,1,1,"#2b2233"),o(7,2,1,1,"#2b2233"),o(9,7,3,2,r),o(11,5,1,2,r),o(4,9,2,1,a),o(7,9,2,1,a);else{let d=c==="walk1";o(3,4,8,4,r),o(4,5,2,1,a),o(7,5,2,1,a),o(0,1,5,4,r),o(0,0,1,1,r),o(3,0,1,1,r),o(1,2,1,1,"#2b2233"),o(1,4,2,1,l),o(11,2,1,3,r),o(12,1,1,2,r),o(d?3:4,8,1,2,a),o(d?6:5,8,1,2,r),o(d?8:9,8,1,2,a),o(d?10:9,8,1,2,r)}return ge(i),J.set(s,i),i}function O(c,t){let s=t.map(e=>e.outerHTML).join("");c.innerHTML!==s&&c.replaceChildren(...t)}var Ut={working:"#51cf66",retrying:"#b197fc",waiting:"#ffd43b",idle:"#868e96",failed:"#ff6b6b"},ts=10*6e4,ke=[15,60,120];function qt(c,t,s){return c.flatMap(e=>{let i=Math.max(t,e.start),n=Math.min(s,e.end??s);return n>i?[{state:e.state,start:i,end:n}]:[]})}function Rt(c,t,s){let e=qt(c,t,s),i=n=>e.filter(o=>o.state===n).reduce((o,r)=>o+r.end-r.start,0);return{working:i("working"),waiting:i("waiting")}}function G(c){let t=Math.max(0,Math.floor(c/1e3));return t<60?`${t}s`:`${Math.floor(t/60)}m ${t%60}s`}function Me(c){let t=[],s=c.observedNow(),e=c.inactivityNow();for(let n of c.history.values()){let o=n.agent;!n.archived&&o.waiting&&o.ask?t.push({record:n,kind:o.ask.kind==="permission"?"approval":"question",since:o.waitingSince??o.lastActivityAt,text:o.ask.title}):o.failure?t.push({record:n,kind:"failure",since:o.failure.at,text:o.failure.message}):!n.archived&&e!==void 0&&(o.status==="busy"||o.status==="retry")&&e-o.lastActivityAt>=ts&&t.push({record:n,kind:"inactive",since:o.lastActivityAt,text:`No observed activity for ${G(s-o.lastActivityAt)}`})}let i={approval:0,question:0,failure:1,inactive:2};return t.sort((n,o)=>i[n.kind]-i[o.kind]||n.since-o.since||n.record.agent.id.localeCompare(o.record.agent.id))}function Se(c,t,s,e){let i=c.detailAgent(t);!i||!c.rooms.has(i.roomId)||(s(i.roomId),e(t))}var es=7200*1e3;function y(c,t,s){let e=document.createElement(c);return t&&(e.className=t),s!==void 0&&(e.textContent=s),e}function B(c,t,s=""){let e=y("img",t);return e.src=c,e.alt=s,e}function Kt(c,t){return(c.children.length!==t||!c.firstElementChild?.classList.contains("sec"))&&c.replaceChildren(...Array.from({length:t},()=>y("div","sec"))),Array.from(c.children)}var ss=c=>c.replace(/[\\\\/]+$/,"").split(/[\\\\/]/).pop()||c,Te=c=>c.waiting?"waiting":c.status,Gt=c=>ht(c).label;function Re(c){return c>=1e6?(c/1e6).toFixed(1)+"M":c>=1e3?(c/1e3).toFixed(1)+"k":String(c)}function is(c){let t=Math.max(0,Math.round(c/1e3));return t<60?t+"s":t<3600?Math.round(t/60)+"m":Math.round(t/3600)+"h"}function ns(c){switch(c.kind){case"tool":return tt(c.text.split(/[\\s\xB7]/)[0]??"");case"text":return"speech";case"think":return"think";case"prompt":return"paper";case"spawn":return"plane";case"error":return"alert";case"todo":return"clipboard";case"ask":return"question";default:return c.text==="done"?"check":"gear"}}function jt(c,t=be[c]){let s=y("span","pill "+c,t);return s.style.setProperty("--c",lt[c]??"#868e96"),s}var At=class{constructor(t,s){u(this,"state");u(this,"cb");u(this,"tabs",document.getElementById("rooms"));u(this,"list",document.getElementById("agents"));u(this,"detail",document.getElementById("detail"));u(this,"showAll",document.getElementById("show-all"));u(this,"actions",new Map);this.state=t,this.cb=s}visibleRooms(t){let s=this.state.sortedRooms();return this.showAll.checked?s:s.filter(e=>e.id===t||this.state.age(e.updatedAt)<es||this.state.roomBusy(e.id))}render(t,s){this.renderTabs(t),this.renderList(t,s),s?.startsWith("p:")?this.renderPerson(s):this.renderDetail(s?this.state.detailAgent(s):void 0)}renderTabs(t){let e=this.visibleRooms(t).map(i=>{let n=this.state.roomBusy(i.id),o=y("button","tab"+(i.id===t?" active":"")+(n?" busy":""));o.dataset.id=i.id,o.title=`${i.directory}\n${i.title}`;let r=i.title!=="Session"?i.title:new Date(i.createdAt).toLocaleString([],{day:"2-digit",month:"2-digit",hour:"2-digit",minute:"2-digit"}),a=this.state.roomAgents(i.id).filter(l=>l.status!=="done").length;return o.append(y("span","dot"),y("span","proj",ss(i.directory)||"\\u2014"),y("span","ttl",r),y("span","count",String(a))),o.onclick=()=>this.cb.selectRoom(i.id),o});O(this.tabs,e.length?e:[y("span","muted","no sessions")])}renderList(t,s){let e=t?this.state.roomAgents(t):[],i=new Map;for(let f of e){let b=f.parentId&&e.some(m=>m.id===f.parentId)?f.parentId:void 0;i.set(b,[...i.get(b)??[],f])}let n=[],o=(f,b)=>{for(let m of(i.get(f)??[]).sort((g,x)=>g.createdAt-x.createdAt))n.push(this.row(m,b,m.id===s)),o(m.id,b+1)};o(void 0,0);let r=y("div","list-head"),a=e.filter(f=>f.status==="busy"||f.status==="retry").length;r.append(y("span","","Assignments"),y("span","muted-inline",`${a} active \\xB7 ${e.length} total`));let l=[r,...n.length?n:[y("div","muted","No assignments right now.")]],d=this.cb.roster().filter(f=>!f.agentId);if(d.length){let f=y("div","list-head");f.append(y("span","","On a break"),y("span","muted-inline",String(d.length))),l.push(f);let b=y("div","breakroom");for(let m of d){let g=y("button","chip"+(m.key===s?" sel":""));g.dataset.id=m.key,g.title=`${m.name} \\xB7 ${m.status}`,g.append(B(et(m.look),"avatar sm",m.name),y("span","",m.name)),g.onclick=()=>this.cb.select(m.key===s?void 0:m.key),b.append(g)}l.push(b)}O(this.list,l)}row(t,s,e){let i=y("button","agent"+(e?" sel":"")+(t.status==="done"?" done":""));i.dataset.id=t.id,i.style.setProperty("--depth",String(s)),s&&i.append(y("span","branch"));let n=this.cb.personInfo(t.id);i.append(B(et(n?.look??X(t.name,t.id)),"avatar",t.name));let o=y("span","main"),r=y("span","top");r.append(y("span","name",n?.name??t.name),y("span","role",`${Gt(t.name)} \\xB7 ${t.name}`),jt(Te(t))),o.append(r);let a=t.tool&&(t.tool.state==="running"||t.tool.state==="pending"),l=y("span","sub");return t.waiting?l.append(B(K("question"),"ico"),document.createTextNode(t.ask?.title??"waiting for approval / an answer")):a?l.append(B(K(tt(t.tool.name)),"ico"),document.createTextNode(`${t.tool.name} \\xB7 ${t.tool.title}`)):t.snippet&&t.status==="busy"?l.append(B(K(t.snippet.kind==="think"?"think":"speech"),"ico"),document.createTextNode(t.snippet.text)):l.append(document.createTextNode(`${Re(t.tokens)} tokens${t.edits?` \\xB7 ${t.edits} edits`:""}`)),o.append(l),i.append(o),i.onclick=()=>this.cb.select(e?void 0:t.id),i}renderPerson(t){let s=this.cb.personInfo(t);if(!s)return this.renderDetail(void 0);let e=y("div","d-head");e.append(B(et(s.look),"avatar big",s.name));let i=y("div","d-names"),n=y("div","d-line");n.append(y("strong","",s.name),jt("idle",s.temp?"temp":"team")),i.append(n,y("span","role",Gt(s.team))),e.append(i);let o=y("div","current completed");o.append(B(K("zzz"),"ico"),y("strong","","Now"),y("span","",s.status));let r=y("div","stats"),a=y("div","stat");a.append(y("span","k","Done"),y("span","v",`${s.done} assignments`));let l=y("div","stat");l.append(y("span","k","Team"),y("span","v",s.team)),r.append(a,l);let d=Kt(this.detail,4);O(d[0],[e,o,r,y("div","muted hint-p","Gets the next matching assignment from the boss.")]);for(let f of d.slice(1))O(f,[])}renderDetail(t){if(!t){let v=y("div","hint");v.append(B(K("magnifier"),"ico"),document.createTextNode("Click a person, a desk or a row for details."));let A=Kt(this.detail,4);O(A[0],[v]);for(let I of A.slice(1))O(I,[]);return}let s=this.cb.personInfo(t.id),e=this.state.history.get(t.id),i=e?.archived||!this.state.agents.has(t.id),n=y("div","d-head");n.append(B(et(s?.look??X(t.name,t.id)),"avatar big",t.name));let o=y("div","d-names"),r=y("div","d-line");r.append(y("strong","",s?.name??t.name),jt(Te(t))),o.append(r,y("span","role",`${Gt(t.name)} \\xB7 agent "${t.name}"`)),n.append(o);let[a,l,d,f]=Kt(this.detail,4),b=[n];i&&b.push(y("div","muted-inline",`Archived \\xB7 ${t.outcome??"completed"} \\xB7 read-only`)),t.failure&&b.push(y("div","fb err",t.failure.message)),t.title&&b.push(y("div","d-title",t.title)),s&&s.status&&t.status!=="busy"&&b.push(y("div","muted-inline",s.status)),O(a,b);let m=[];!i&&t.ask&&m.push(this.askBox(t));let g=i?void 0:this.controls(t);g&&m.push(g),O(l,m);let x=[],k=y("div","stats"),C=(v,A)=>{let I=y("div","stat");I.append(y("span","k",v),y("span","v",A)),k.append(I)};if(C("Tokens",Re(t.tokens)),C("Cost",t.cost?"$"+t.cost.toFixed(4):"\\u2013"),C("Model",t.model??"\\u2013"),e){let v=Rt(e.intervals,this.state.observedNow()-72e5,this.state.observedNow());C("Working \\xB7 retained",G(v.working)),C("Waiting \\xB7 retained",G(v.waiting))}if(x.push(k),e&&x.push(y("div","muted-inline",`${e.truncated?"Earlier history truncated. ":""}Observed since ${new Date(e.firstObservedAt).toLocaleTimeString()}. Earlier activity unavailable.`)),t.tool){let v=y("div","current "+t.tool.state);v.append(B(K(t.tool.state==="error"?"alert":tt(t.tool.name)),"ico"),y("strong","",t.tool.name),y("span","",t.tool.title)),x.push(v)}if(t.files.length){let v=y("div","files");v.append(y("h4","",`Paper stack \\xB7 ${t.edits} edits`));for(let A of[...t.files].reverse()){let I=y("div","file"),W=A.split(/[\\\\/]/);I.append(B(K("paper"),"ico"),y("span","fname",W.pop()??A),y("span","fdir",W.slice(-2).join("/"))),I.title=A,v.append(I)}x.push(v)}if(t.todos.length){let v=t.todos.filter($=>$.status==="completed").length,A=y("div","todos");A.append(y("h4","",`Todos ${v}/${t.todos.length}`));let I=y("div","bar"),W=y("span");W.style.width=`${Math.round(100*v/t.todos.length)}%`,I.append(W),A.append(I);for(let $ of t.todos){let ct=$.status==="completed"?"\\u2714":$.status==="in_progress"?"\\u25B6":$.status==="cancelled"?"\\u2715":"\\xB7",xt=y("div","todo "+$.status);xt.append(y("span","mark",ct),y("span","",$.content)),A.append(xt)}x.push(A)}O(d,x);let M=this.state.feeds.get(t.id)??e?.agent.feed??[],R=y("div","feed");R.append(y("h4","","Activity"));for(let v of M.slice(-120).reverse()){let A=y("div","f "+v.kind);A.append(y("span","t",is(this.state.age(v.ts))),B(K(ns(v)),"ico"),y("span","x",v.text)),R.append(A)}M.length||R.append(y("div","muted","nothing yet")),O(f,[R])}askBox(t){let s=t.ask,e=y("div","ask "+s.kind);e.dataset.sessionId=t.id,e.dataset.requestId=s.id??"";let i=y("div","ask-head");if(i.append(B(K("question"),"ico"),y("strong","",s.kind==="permission"?"Approval needed":"Question")),e.append(i,y("div","ask-title",s.title)),s.detail&&e.append(y("code","ask-detail",s.detail)),s.options?.length){let r=y("div","ask-opts");for(let a of s.options)r.append(y("span","opt",a));e.append(r)}let n=this.cb.caps(),o=this.actions.get(t.id);if(s.kind==="permission"&&s.id&&n.control){let r=y("div","ask-btns"),a=(l,d,f)=>{let b=y("button","btn "+f,l);return b.onclick=()=>this.run(t.id,{action:"permission",sessionID:t.id,requestID:s.id,decision:d},"reply sent"),b};r.append(a("Allow once","once","ok"),a("Always allow","always","ok2"),a("Reject","reject","no")),e.append(r)}else s.kind==="question"?e.append(y("div","muted-inline","Please answer questions in the terminal \\u2013 the plugin API cannot send answers.")):n.control||e.append(y("div","muted-inline",`Controls off: ${n.reason??"not available"}`));return o&&e.append(y("div",o.error?"fb err":"fb",o.text)),e}controls(t){if(!this.cb.caps().control||!(t.status==="busy"||t.status==="retry"||t.waiting))return;let e=(this.actions.get(t.id)?.armedStop??0)>Date.now(),i=y("div","ctl");i.dataset.sessionId=t.id;let n=y("button","btn no"+(e?" armed":""),e?"Really stop?":"\\u25A0 Stop");n.onclick=()=>{if(!e){this.actions.set(t.id,{text:"",armedStop:Date.now()+3e3}),this.render(t.roomId,t.id);return}this.run(t.id,{action:"interrupt",sessionID:t.id},"stop sent")},i.append(n);let o=this.actions.get(t.id);return o?.text&&!t.ask&&i.append(y("span",o.error?"fb err":"fb",o.text)),i}run(t,s,e){this.actions.set(t,{text:"sending\\u2026"}),this.cb.control(s).then(()=>this.actions.set(t,{text:e})).catch(i=>this.actions.set(t,{text:`Error: ${String(i).slice(0,120)}`,error:!0}))}};var P=\'"Pixelify Sans", ui-monospace, monospace\',os=2500,rs=4e3;function Ae(c,t,s){if(c.waiting)return{icon:"question",text:"needs approval / an answer",tone:"warn"};if(c.status==="error")return{icon:"alert",text:"error",tone:"error"};let e=c.tool,i=e&&(e.state==="running"||e.state==="pending"||t.age(e.at)<os),n=c.snippet,o=n&&t.age(n.at)<rs;if(c.status==="busy"||c.status==="retry"||s){if(i&&(!o||e.at>=n.at)){let r=e.state==="error";return{icon:r?"alert":tt(e.name),text:e.title||e.name,tone:r?"error":"normal"}}if(o)return{icon:n.kind==="think"?"think":"speech",text:n.text,tone:n.kind==="think"?"think":"normal"}}if(s){if(c.status==="done")return{icon:"check",text:"done",tone:"normal"};if(c.status==="idle")return{icon:"zzz",text:"waiting for input",tone:"normal"};if(e)return{icon:tt(e.name),text:e.title||e.name,tone:"normal"}}}function as(c,t,s){if(c.measureText(t).width<=s)return t;let e=0,i=t.length;for(;e<i;){let n=e+i+1>>1;c.measureText(t.slice(0,n)+"\\u2026").width<=s?e=n:i=n-1}return t.slice(0,e)+"\\u2026"}var Ce=12,nt=16,ot=5,Ie=7;function Ee(c,t,s){c.font=`${Ce}px ${P}`;let e=as(c,t.text,s-nt-ot*3);return{b:t,text:e,w:Math.ceil(nt+ot*3+c.measureText(e).width),h:nt+ot*2+Ie}}var cs={normal:"#f8f9fa",warn:"#fff3bf",error:"#ffe3e3",think:"#f3f0ff"};function Le(c,t,s,e,i){let n=t.h-Ie,o=t.w,r=Math.round(s),a=Math.round(e),l=cs[t.b.tone];c.globalAlpha=.35,c.fillStyle="#000",c.fillRect(r,a+3,o+2,n),c.globalAlpha=1,c.fillStyle=dt,c.fillRect(r-2,a,o+4,n),c.fillRect(r,a-2,o,n+4),c.fillStyle=l,c.fillRect(r,a,o,n),c.fillStyle="rgba(0,0,0,0.06)",c.fillRect(r,a+n-3,o,3);let d=Math.round(Math.max(r+6,Math.min(r+o-10,i-3)));c.fillStyle=dt,t.b.tone==="think"?(c.fillRect(d,a+n+2,4,3),c.fillRect(d+2,a+n+6,2,2),c.fillStyle=l,c.fillRect(d+1,a+n+3,2,1)):(c.fillRect(d-1,a+n,8,3),c.fillRect(d+1,a+n+3,4,2),c.fillRect(d+2,a+n+5,2,2),c.fillStyle=l,c.fillRect(d+1,a+n,4,2),c.fillRect(d+2,a+n+2,2,2)),c.imageSmoothingEnabled=!1,c.drawImage(pt(t.b.icon),r+ot,a+ot,nt,nt),c.font=`${Ce}px ${P}`,c.fillStyle="#1d1a2b",c.textBaseline="middle",c.fillText(t.text,r+ot*2+nt,a+n/2+1)}var Y=14;function De(c,t){return c.font=`10px ${P}`,Math.ceil(c.measureText(t).width)+13}function Oe(c,t,s,e,i,n,o){let r=Math.round(t),a=Math.round(s);c.globalAlpha=.9,c.fillStyle=o?"#3a2f12":"#16121f",c.fillRect(r,a,e,Y),c.globalAlpha=1,o&&(c.fillStyle="#ffd43b",c.fillRect(r,a+Y-1,e,1)),c.fillStyle=n,c.fillRect(r+4,a+5,4,4),c.font=`10px ${P}`,c.fillStyle="#f1ecff",c.textBaseline="middle",c.fillText(i,r+10,a+Y/2+1)}var Yt=(c,t)=>c.x<t.x+t.w&&t.x<c.x+c.w&&c.y<t.y+t.h&&t.y<c.y+c.h;var hs=46,ls=6e3,ds={coffee:"coffee break",sofa:"watching TV",beanbag:"chilling on a beanbag",arcade:"playing arcade games",pingpong:"playing ping-pong",phone:"on the phone",pc:"browsing the web",cat:"petting the cat",wander:"stretching their legs"},fs=[["coffee",14],["sofa",16],["beanbag",8],["arcade",7],["pingpong",9],["phone",16],["pc",14],["cat",8],["wander",6]],ps={coffee:"coffee",sofa:"sofa",beanbag:"beanbag",arcade:"arcade",pingpong:"pingpong"},Ct=c=>({tx:Math.floor(c.x/16),ty:Math.floor(c.y/16)}),z=c=>({x:c.tx*16+8,y:c.ty*16+12});function $e(c){let t=c.reduce((e,[,i])=>e+i,0),s=Math.random()*t;for(let[e,i]of c)if((s-=i)<=0)return e;return c[0][0]}function Pe(c){let t=0;for(let s=0;s<c.length;s++)t=t*31+c.charCodeAt(s)|0;return t}var ut=class{constructor(t){u(this,"id");u(this,"staff");u(this,"isBoss");u(this,"temp");u(this,"name");u(this,"team");u(this,"look");u(this,"home");u(this,"agentId");u(this,"phase","idle");u(this,"activity");u(this,"spot");u(this,"carrying");u(this,"x",0);u(this,"y",0);u(this,"dir","down");u(this,"alpha",1);u(this,"gone",!1);u(this,"done",0);u(this,"path",[]);u(this,"walkT",0);u(this,"anim",Math.random()*10);u(this,"seatedAt");u(this,"sitOnArrive");u(this,"faceOnArrive");u(this,"arrive");u(this,"pending");u(this,"waitUntil",0);u(this,"activityUntil",0);u(this,"idleSince",0);this.id=t.id,this.name=t.name,this.team=t.team,this.look=t.look,this.staff=t.staff,this.home=t.home,this.isBoss=!!t.isBoss,this.temp=!!t.temp}get walking(){return this.path.length>0}get sitting(){return!!this.seatedAt&&!this.walking}get atDesk(){return this.seatedAt==="desk"&&!this.walking}get browsing(){return this.atDesk&&!this.agentId&&this.activity==="pc"}get headY(){return this.y-Tt+(this.sitting?3:0)+2}get statusText(){return this.phase==="fetch"?"picking up an assignment":this.phase==="toDesk"?"heading to the desk":this.phase==="deliver"?"taking the report to the boss":this.phase==="leave"?"going home":this.activity?ds[this.activity]:"on a break"}place(t,s,e){this.x=t.x,this.y=t.y,this.dir=s,this.seatedAt=e,this.path=[]}enterAt(t){this.place(z(t.door),"up")}settle(t){if(this.agentId){this.home&&this.place({x:this.home.px,y:this.home.py},"up","desk"),this.phase=this.isBoss?"idle":"work",this.isBoss||t.onTaskOnDesk(this);return}this.startActivity(t,!0)}moveTo(t,s,e,i,n,o){let r=this.seatedAt==="spot"&&this.spot?.via,a=r?this.spot.via:Ct(this),l=r?[z(this.spot.via)]:[];this.seatedAt=void 0,this.path=[...l,...t.path(a,s).map(z),e],this.faceOnArrive=i,this.sitOnArrive=n,this.arrive=o}walk(t){let s=hs*t;for(this.walkT+=t;s>0&&this.path.length;){let e=this.path[0],i=e.x-this.x,n=e.y-this.y,o=Math.hypot(i,n);o>.01&&(Math.abs(i)>Math.abs(n)?this.dir=i>0?"right":"left":this.dir=n>0?"down":"up"),o<=s?(this.x=e.x,this.y=e.y,s-=o,this.path.shift()):(this.x+=i/o*s,this.y+=n/o*s,s=0)}}bind(t,s){this.agentId=t,this.activity=void 0,s.releaseSpot(this.id),this.phase=this.isBoss?"idle":"fetch",this.idleSince=performance.now(),this.path.length&&(this.path=this.path.slice(0,1),this.sitOnArrive=void 0,this.faceOnArrive=void 0),this.arrive=void 0,this.pending=void 0,this.waitUntil=0}update(t,s,e){if(!this.gone){if(this.walking){if(this.walk(t),!this.walking){this.seatedAt=this.sitOnArrive,this.faceOnArrive&&(this.dir=this.faceOnArrive);let i=this.arrive;this.arrive=void 0,i?.()}return}if(this.phase==="leave"){this.alpha-=t*2.5,this.alpha<=0&&(this.gone=!0,e.office.releaseSeat(this.id),e.office.releaseSpot(this.id));return}if(!(e.now<this.waitUntil)){if(this.pending){let i=this.pending;this.pending=void 0,i();return}this.think(s,e)}}}think(t,s){if(!this.agentId)return this.idleRoutine(s);let e=!t||t.status==="done";if(this.isBoss){let i=!!t&&(t.status==="busy"||t.status==="retry"||t.waiting||t.status==="error");if(i||s.now-this.idleSince<ls){i&&(this.idleSince=s.now,this.activity=void 0),this.atDesk||this.goDesk(s);return}return this.idleRoutine(s)}switch(this.phase){case"idle":case"fetch":return this.phase="fetch",this.goPickup(s);case"toDesk":return this.goDesk(s);case"work":if(e)return this.phase="deliver",this.carrying="report",s.onLeaveDesk(this),this.goDrop(s);!this.atDesk&&this.home&&this.goDesk(s);return;case"deliver":return this.goDrop(s)}}goPickup(t){let s=t.office.pickup[Math.abs(Pe(this.id))%t.office.pickup.length];this.moveTo(t.office,s,z(s),s.face,void 0,()=>{this.waitUntil=t.now+700,this.pending=()=>{this.carrying="task",t.onPickup(this),this.phase="toDesk"}})}goDesk(t){t.office.releaseSpot(this.id);let s=this.home;if(!s){let e=t.office.randomFreeTileIn(t.office.tempArea);this.moveTo(t.office,e,z(e),"down",void 0,()=>this.arrivedAtDesk(t));return}this.moveTo(t.office,s,{x:s.px,y:s.py},"up","desk",()=>this.arrivedAtDesk(t))}arrivedAtDesk(t){this.phase==="toDesk"&&(this.phase="work",this.carrying=void 0,t.onTaskOnDesk(this))}goDrop(t){let s=t.office.dropoff[Math.abs(Pe(this.id))%t.office.dropoff.length];this.moveTo(t.office,s,z(s),s.face,void 0,()=>{this.waitUntil=t.now+600,this.pending=()=>{this.carrying=void 0,this.done++,t.onDeliver(this),this.agentId=void 0,this.temp?(this.phase="leave",this.moveTo(t.office,t.office.door,{x:t.office.door.tx*16+8,y:t.office.door.ty*16+14},"down")):(this.phase="idle",this.activityUntil=0)}})}idleRoutine(t){this.activity&&t.now<this.activityUntil||this.startActivity(t,!1)}startActivity(t,s){let e=t.office;for(let n=0;n<6;n++){let o=$e(fs);if(!(o===this.activity&&n<5)&&this.tryActivity(o,t,s)){this.activity=o;let r=o==="pingpong"?[25,45]:o==="sofa"?[30,60]:[15,35];this.activityUntil=t.now+(r[0]+Math.random()*(r[1]-r[0]))*1e3+(s?0:8e3);return}}let i=e.randomFreeTileIn(e.lounge);this.go(t,i,z(i),"down",void 0,s),this.activity="phone",this.activityUntil=t.now+15e3}go(t,s,e,i,n,o){o?this.place(e,i,n):this.moveTo(t.office,s,e,i,n)}tryActivity(t,s,e){let i=s.office,n=ps[t];if(n){let o=this.spot,r=i.claimSpotKind(n,this.id);if(!r)return this.spot=o,!1;let a=this.spot;return this.go(s,r.via??r,{x:r.px,y:r.py},r.face,r.sit?"spot":void 0,e),this.spot=r,!0}switch(t){case"pc":return this.home?(i.releaseSpot(this.id),this.go(s,this.home,{x:this.home.px,y:this.home.py},"up","desk",e),this.spot=void 0,!0):!1;case"phone":{i.releaseSpot(this.id);let o=i.randomFreeTileIn(Math.random()<.6?i.lounge:i.hall);return this.go(s,o,z(o),"down",void 0,e),this.spot=void 0,!0}case"cat":{if(e)return!1;let o=Ct(s.cat),a=[[{tx:o.tx-1,ty:o.ty},"right"],[{tx:o.tx+1,ty:o.ty},"left"],[{tx:o.tx,ty:o.ty+1},"up"],[{tx:o.tx,ty:o.ty-1},"down"]].find(([l])=>!i.isBlocked(l.tx,l.ty));return a?(i.releaseSpot(this.id),this.moveTo(i,a[0],z(a[0]),a[1]),this.spot=void 0,!0):!1}default:{i.releaseSpot(this.id);let o=i.randomFreeTile();return this.go(s,o,z(o),["down","left","right"][Math.floor(Math.random()*3)],void 0,e),this.spot=void 0,!0}}}draw(t,s,e,i,n){let o=this.walking,r=!!this.agentId&&(e?.status==="busy"||e?.status==="retry"),a=this.agentId?void 0:this.activity,l,d=0;if(this.sitting){let g=this.seatedAt==="desk"&&(r||this.browsing&&Math.floor(s*.7)%3===0);l=ft(this.look,"up",g?Math.floor(s*7)%2:0,!0),d=3}else{let x=o?[1,0,2,0][Math.floor(this.walkT*8)%4]:0;l=ft(this.look,this.dir,x,!1),o?d=x===0?0:-1:d=Math.floor(s*1.2+this.anim)%2}let f=Math.round(this.x)-8,b=Math.round(this.y)-Tt+d,m=Math.max(0,this.alpha);if(t.globalAlpha=m,this.sitting||(t.globalAlpha=m*.35,p(t,f+4,Math.round(this.y),8,2,"#000"),p(t,f+3,Math.round(this.y)+1,10,1,"#000"),t.globalAlpha=m),n){let g=Math.floor(s*4)%2;p(t,f+2-g,Math.round(this.y)+2,12+g*2,1,"#ffd43b")}if(this.carrying&&this.dir==="up"&&!this.sitting&&this.paper(t,f+10,b+11),t.drawImage(l,f,b),this.carrying&&this.dir!=="up"&&!this.sitting){let g=this.dir==="left"?f+2:this.dir==="right"?f+9:f+5;this.paper(t,g,b+13)}if(!this.sitting&&this.dir==="down"&&!o&&(s+this.anim*3)%4.2<.13&&(p(t,f+6,b+9,1,2,this.look.skin),p(t,f+9,b+9,1,2,this.look.skin),p(t,f+6,b+10,1,1,"#1d1a2b"),p(t,f+9,b+10,1,1,"#1d1a2b")),!o&&!this.sitting){if(a==="phone")p(t,f+7,b+14,3,4,"#212529"),p(t,f+8,b+15,1,2,Math.floor(s*2)%2?"#74c0fc":"#a5d8ff");else if(a==="pingpong"){let g=Math.floor(s*3+this.anim)%2,x=this.dir==="right"?f+13:f-1;p(t,x,b+12-g,3,3,"#e03131"),p(t,x+1,b+15-g,1,2,"#8d5524")}else if(a==="coffee")p(t,f+11,b+15,3,3,"#f8f9fa"),p(t,f+12,b+15,1,1,"#8d5524");else if(a==="cat"&&(s+this.anim)%2<1.2){let g=(s*.8+this.anim)%1,x=b-Math.round(g*6);t.globalAlpha=m*(1-g),p(t,f+7,x-2,1,1,"#ff6b6b"),p(t,f+9,x-2,1,1,"#ff6b6b"),p(t,f+7,x-1,3,1,"#ff6b6b"),p(t,f+8,x,1,1,"#ff6b6b"),t.globalAlpha=m}}this.seatedAt==="desk"&&this.home&&this.sitting&&i.chairBack(t,this.home.px,this.home.py),e?.status==="retry"&&this.agentId&&p(t,f+13,b+5+Math.floor(s*3)%2,2,3,"#74c0fc"),t.globalAlpha=1}paper(t,s,e){let i=this.carrying==="report";p(t,s-1,e-1,7,6,"#16121f"),p(t,s,e,5,4,i?"#ffffff":"#fff3bf"),p(t,s+1,e+1,3,1,i?"#40c057":"#e03131")}hit(t,s){return t>=this.x-7&&t<=this.x+7&&s>=this.y-Tt+3&&s<=this.y+2}},bt=class{constructor(t){u(this,"x");u(this,"y");u(this,"flip",!1);u(this,"path",[]);u(this,"plan","bed");u(this,"until",0);u(this,"walkT",0);u(this,"perch");let s=t.spots.find(e=>e.kind==="cat-bed");this.x=s?s.px:72,this.y=s?s.py:362,this.until=performance.now()+8e3}get pose(){return this.path.length?Math.floor(this.walkT*6)%2?"walk1":"walk0":this.plan==="bed"?"sleep":"sit"}update(t,s,e,i){if(this.path.length){this.walkT+=t;let f=(this.plan==="visit"?26:20)*t;for(;f>0&&this.path.length;){let b=this.path[0],m=b.x-this.x,g=b.y-this.y,x=Math.hypot(m,g);Math.abs(m)>.1&&(this.flip=m>0),x<=f?(this.x=b.x,this.y=b.y,f-=x,this.path.shift()):(this.x+=m/x*f,this.y+=g/x*f,f=0)}if(!this.path.length){let b={wander:5e3,eat:7e3,tree:14e3,bed:25e3,visit:9e3,sit:6e3}[this.plan];this.until=e+b*(.7+Math.random()*.6),this.plan==="eat"&&(this.flip=!0)}return}if(e<this.until)return;let n=this.perch?.via??Ct(this),o=this.perch?.via?[z(this.perch.via)]:[];this.perch=void 0,this.plan=$e([["wander",3],["eat",2],["tree",2],["bed",3],["visit",i.length?2:0],["sit",1]]);let r,a,d={eat:"cat-food",tree:"cat-tree",bed:"cat-bed"}[this.plan];if(d){let f=s.spots.find(b=>b.kind===d);this.perch=f.via?f:void 0,r=f.via??f,a={x:f.px,y:f.py}}else if(this.plan==="visit"){let f=i[Math.floor(Math.random()*i.length)],b=Ct(f);r=[{tx:b.tx+1,ty:b.ty},{tx:b.tx-1,ty:b.ty},{tx:b.tx,ty:b.ty+1}].find(g=>!s.isBlocked(g.tx,g.ty))??s.randomFreeTile()}else r=this.plan==="sit"?s.randomFreeTileIn(s.catArea):s.randomFreeTile();this.path=[...o,...s.path(n,r).map(z)],a&&this.path.push(a)}draw(t,s){let e=this.pose,i=Math.round(this.x)-7,n=Math.round(this.y)-10;if(t.globalAlpha=.3,p(t,i+3,Math.round(this.y),8,1,"#000"),t.globalAlpha=1,t.drawImage(zt(e,this.flip),i,n),e==="sleep"){let o=s*.5%1;t.globalAlpha=1-o,p(t,i+11+Math.round(o*3),n-1-Math.round(o*5),2,1,"#e9ecef"),p(t,i+12+Math.round(o*3),n-Math.round(o*5),1,1,"#e9ecef"),t.globalAlpha=1}this.plan==="eat"&&!this.path.length&&Math.floor(s*4)%2&&p(t,i+13,n+9,1,1,"#8d5524")}};var S=32,T=24,at=[{zone:"boss",label:"BOSS",x:1,y:2,w:7,h:6,color:"#6b2f45",sign:{x:40,y:133}},{zone:"oracle",label:"ORACLE",x:9,y:2,w:5,h:6,color:"#45366e",sign:{x:160,y:133}},{zone:"review",label:"REVIEW",x:15,y:2,w:5,h:6,color:"#3d4a5c",sign:{x:256,y:133}},{zone:"library",label:"LIBRARY",x:21,y:2,w:10,h:6,color:"#2c5a4a",sign:{x:384,y:133}},{zone:"studio",label:"STUDIO",x:1,y:12,w:6,h:4,color:"#285866",sign:{x:48,y:181}},{zone:"workbench",label:"WORKSHOP",x:8,y:12,w:6,h:4,color:"#5a4b3c",sign:{x:200,y:181}},{zone:"temp",label:"TEMPS",x:18,y:12,w:13,h:4,color:"#4b4330",sign:{x:392,y:181}},{zone:"cat",label:"CAT CORNER",x:1,y:17,w:6,h:6,color:"#5a3550",sign:{x:76,y:261}},{zone:"games",label:"GAME ROOM",x:8,y:17,w:6,h:6,color:"#2e4d3c",sign:{x:176,y:261}},{zone:"lounge",label:"LOUNGE",x:18,y:17,w:13,h:6,color:"#3b4561",sign:{x:470,y:261}}],Vt=[{y:8,x0:1,x1:30,doors:[4,11,17,27]},{y:11,x0:1,x1:14,doors:[5,10]},{y:11,x0:17,x1:30,doors:[]},{y:16,x0:1,x1:14,doors:[]},{y:16,x0:17,x1:30,doors:[24]}],It=[{x:8,y0:2,y1:7,doors:[]},{x:14,y0:2,y1:7,doors:[]},{x:20,y0:2,y1:7,doors:[]},{x:7,y0:12,y1:22,doors:[19]},{x:14,y0:12,y1:22,doors:[19]},{x:17,y0:12,y1:22,doors:[13,19]}],U="#231f33",V="#4a4462",Z="#8a5b3c",rt="#16121f",mt=[10,16],Et="#8c6a3a",Xt="#2a2238",Jt="#f3e3c3";function Ne(c=new Date){let t=c.getHours()+c.getMinutes()/60;return t>=8&&t<18?1:t>=6&&t<8?(t-6)/2:t>=18&&t<20?1-(t-18)/2:0}function Zt(c,t,s){let e=parseInt(c.slice(1),16),i=parseInt(t.slice(1),16),n=o=>Math.round((e>>o&255)*(1-s)+(i>>o&255)*s);return"#"+(1<<24|n(16)<<16|n(8)<<8|n(0)).toString(16).slice(1)}var yt=class{constructor(){u(this,"bg");u(this,"seats",[]);u(this,"spots",[]);u(this,"door",{tx:15,ty:T-1});u(this,"pickup",[{tx:6,ty:4,face:"left"},{tx:6,ty:5,face:"up"},{tx:7,ty:4,face:"left"}]);u(this,"dropoff",[{tx:2,ty:4,face:"right"},{tx:2,ty:5,face:"up"},{tx:2,ty:3,face:"down"}]);u(this,"lounge",{x:18,y:17,w:13,h:6});u(this,"hall",{x:1,y:9,w:30,h:2});u(this,"tempArea",{x:18,y:14,w:13,h:2});u(this,"catArea",{x:1,y:17,w:6,h:6});u(this,"signLayer");u(this,"tvScreen",{x:0,y:0,w:0,h:0});u(this,"arcadeScreen",{x:0,y:0,w:0,h:0});u(this,"blocked",new Uint8Array(S*T));u(this,"seatOwner",new Map);u(this,"spotOwner",new Map);u(this,"g");u(this,"base");u(this,"rows",new Map);u(this,"fx",new Map);u(this,"lightsStatic",[]);u(this,"pong",{x0:0,x1:0,y:0});u(this,"rackAt",{x:0,y:0});u(this,"ballAt",{x:0,y:0});u(this,"candles",[]);u(this,"coffeeAt",{x:0,y:0});u(this,"coolerAt",{x:0,y:0});u(this,"clockAt",{x:0,y:0});let[t,s]=N(S*16,T*16);this.bg=t,this.g=s,this.base=s;let[e,i]=N(S*16,T*16);this.signLayer=e,this.build();for(let n of at)this.sign(i,n.label,n.sign.x,n.sign.y)}onRow(t,s){let e=this.rows.get(t);if(!e){let n=t*16-40,[o,r]=N(S*16,64);r.translate(0,-n),e={c:o,y0:n},this.rows.set(t,e)}let i=this.g;this.g=e.c.getContext("2d"),s(),this.g=i}addFx(t,s){let e=this.fx.get(t)??[];e.push(s),this.fx.set(t,e),this.rows.has(t)||this.onRow(t,()=>{})}propRows(){return[...this.rows].map(([t,s])=>({row:t,sortY:t*16+13,draw:(e,i,n)=>{e.drawImage(s.c,0,s.y0);for(let o of this.seats){if(!o.mon||o.ty-1!==t)continue;o.kind==="laptop"?this.laptop(e,o,n.seats.get(o.id),i):this.monitor(e,o,n.seats.get(o.id),i);let r=n.desks.get(o.id);r&&this.deskPapers(e,o,r)}for(let o of this.fx.get(t)??[])o(e,i,n)}}))}claimSeat(t,s){let e=this.seatOf(s);if(e)return e;let i=this.seats.find(n=>n.zone===t&&!this.seatOwner.has(n.id));return i&&this.seatOwner.set(i.id,s),i}seatOf(t){for(let[s,e]of this.seatOwner)if(e===t)return this.seats.find(i=>i.id===s)}releaseSeat(t){for(let[s,e]of this.seatOwner)e===t&&this.seatOwner.delete(s)}releaseSpot(t){for(let[s,e]of this.spotOwner)e===t&&this.spotOwner.delete(s)}isSpotTaken(t){return this.spotOwner.has(t)}claimSpotKind(t,s){this.releaseSpot(s);let e=this.spots.filter(n=>n.kind===t&&!this.spotOwner.has(n.id)),i=e[Math.floor(Math.random()*e.length)];return i&&this.spotOwner.set(i.id,s),i}randomFreeTileIn(t){for(let s=0;s<100;s++){let e={tx:t.x+Math.floor(Math.random()*t.w),ty:t.y+Math.floor(Math.random()*t.h)};if(!this.isBlocked(e.tx,e.ty)&&!this.spots.some(i=>i.tx===e.tx&&i.ty===e.ty)&&!this.isDoor(e))return e}return this.randomFreeTile()}isBlocked(t,s){return t<0||s<0||t>=S||s>=T||this.blocked[s*S+t]===1}isDoor(t){return Vt.some(s=>s.y===t.ty&&s.doors.includes(t.tx))||It.some(s=>s.x===t.tx&&s.doors.includes(t.ty))}randomFreeTile(){for(let t=0;t<200;t++){let s={tx:1+Math.floor(Math.random()*(S-2)),ty:2+Math.floor(Math.random()*(T-3))};if(!this.isBlocked(s.tx,s.ty)&&!this.isDoor(s))return s}return{tx:15,ty:10}}path(t,s){let e=this.nearestFree(t),i=l=>l.ty*S+l.tx,n=new Int32Array(S*T).fill(-1),o=i(s),r=[i(e)];n[i(e)]=i(e);for(let l=0;l<r.length;l++){let d=r[l];if(d===o)break;let f=d%S,b=d/S|0;for(let[m,g]of[[1,0],[-1,0],[0,1],[0,-1]]){let x=f+m,k=b+g,C=k*S+x;x<0||k<0||x>=S||k>=T||n[C]!==-1||this.blocked[C]&&C!==o||(n[C]=d,r.push(C))}}if(n[o]===-1)return[s];let a=[];for(let l=o;l!==i(e);l=n[l])a.push({tx:l%S,ty:l/S|0});return a.reverse()}nearestFree(t){if(!this.isBlocked(t.tx,t.ty))return t;for(let s=1;s<4;s++)for(let e=-s;e<=s;e++)for(let i=-s;i<=s;i++)if(!this.isBlocked(t.tx+i,t.ty+e))return{tx:t.tx+i,ty:t.ty+e};return t}block(t,s,e=1,i=1){for(let n=s;n<s+i;n++)for(let o=t;o<t+e;o++)o>=0&&n>=0&&o<S&&n<T&&(this.blocked[n*S+o]=1)}r(t,s,e,i,n){p(this.g,t,s,e,i,n)}shadow(t,s,e,i){this.g.globalAlpha=.22,this.r(t+2,s+2,e,i,"#000"),this.g.globalAlpha=1}spot(t,s,e,i,n,o=s*16+8,r=e*16+12,a){this.spots.push({id:`${t}${s},${e}`,kind:t,tx:s,ty:e,px:o,py:r,sit:n,face:i,via:a})}build(){this.floor(),this.stoneFloor(this.hall),this.stoneFloor({x:15,y:11,w:2,h:12});for(let t of at)this.carpet(t.x,t.y,t.w,t.h,t.color);this.outerWalls(),this.interiorWalls(),this.whiteboard(2,4),this.onRow(2,()=>this.plant(1,2)),this.onRow(3,()=>this.rack(7,2)),this.onRow(6,()=>this.cabinet(1,6)),this.onRow(7,()=>this.plant(7,7,2)),this.onRow(4,()=>this.addDesk("boss","boss",3,4,3)),this.addFx(3,(t,s,e)=>this.rackLeds(t,s,e)),this.addFx(4,(t,s,e)=>this.trays(t,e)),this.lightsStatic.push({x:120,y:38,r:16,color:"#69db7c",a:.2}),this.poster(196),this.onRow(2,()=>this.plant(9,2,1)),this.onRow(2,()=>this.plant(13,2,2)),this.onRow(4,()=>this.roundTable(10,3)),this.addSeat("oracle","table",11,5,184,90),this.onRow(7,()=>this.plant(13,7)),this.addFx(4,(t,s,e)=>this.crystalBall(t,s,e)),this.clockFace(18),this.onRow(2,()=>this.plant(15,2)),this.onRow(2,()=>this.bookshelf(19,2)),this.onRow(4,()=>this.addDesk("review","desk",16,4)),this.onRow(4,()=>this.lamp(17,4)),this.lightsStatic.push({x:283,y:60,r:28,color:"#fff3bf",a:.5}),this.onRow(7,()=>this.plant(19,7,1));for(let t=21;t<=30;t++)this.onRow(2,()=>this.bookshelf(t,2));this.onRow(4,()=>this.addDesk("library","desk",22,4)),this.onRow(4,()=>this.addDesk("library","desk",27,4)),this.onRow(6,()=>this.addDesk("library","desk",23,6)),this.onRow(6,()=>this.globe(30,6)),this.onRow(7,()=>this.plant(21,7,2)),this.onRow(10,()=>this.plant(1,10,2)),this.onRow(10,()=>this.plant(30,10)),this.onRow(10,()=>this.printer(20,10)),this.bench(8,9,2),this.onRow(13,()=>this.addDesk("studio","studio",2,13)),this.onRow(12,()=>this.easel(6,12)),this.onRow(14,()=>this.easel(6,14,!0)),this.onRow(14,()=>this.plant(1,14,1)),this.onRow(15,()=>this.plant(1,15,2)),this.onRow(13,()=>this.addDesk("workbench","bench",8,13)),this.onRow(13,()=>this.addDesk("workbench","bench",11,13)),this.onRow(15,()=>this.toolCabinet(13,14)),this.onRow(15,()=>this.crates(8,15)),this.onRow(13,()=>this.laptopTable(19,13,11));for(let t of[20,22,24,26,28])this.addSeat("temp","laptop",t,14,t*16+8,234,{x:t*16+8,y:208,w:12});this.onRow(12,()=>this.plant(30,12)),this.onRow(15,()=>this.cooler(30,15)),this.onRow(18,()=>this.catTree(1,17)),this.catBed(4,21),this.bowls(6,20),this.yarn(3,22),this.spot("cat-tree",2,17,"down",!0,33,273,{tx:3,ty:18}),this.spot("cat-bed",4,21,"down",!0,72,346),this.spot("cat-food",5,20,"right",!1,90,332),this.lightsStatic.push({x:48,y:304,r:36,color:"#ffc9c9",a:.3}),this.onRow(19,()=>this.pingpongTable(9,19)),this.pong={x0:146,x1:189,y:307},this.spot("pingpong",8,19,"right",!1,138,316),this.spot("pingpong",12,19,"left",!1,198,316),this.onRow(17,()=>this.arcade(13,17)),this.spot("arcade",13,18,"up",!1),this.onRow(22,()=>this.plant(8,22,1)),this.onRow(22,()=>this.plant(13,22)),this.addFx(19,(t,s,e)=>e.pingpong&&this.pingpongBall(t,e.ballT)),this.addFx(17,(t,s,e)=>this.arcadeFx(t,s,e)),this.lightsStatic.push({x:168,y:304,r:40,color:"#fff3bf",a:.35}),this.onRow(17,()=>this.counter(18,17,3)),this.onRow(17,()=>this.cooler(21,17)),this.onRow(17,()=>this.tvStand(25,17)),this.sofaUp(24,20,5),this.beanbag(22,19,"#e8590c"),this.beanbag(30,19,"#7048e8"),this.onRow(22,()=>this.plant(18,22,2)),this.onRow(22,()=>this.plant(30,22));for(let t of[19,20])this.spot("coffee",t,18,"up",!1);this.spot("coffee",21,18,"up",!1);for(let t=24;t<=28;t++)this.spot("sofa",t,20,"up",!0,t*16+8,329,{tx:t,ty:19});this.spot("beanbag",22,19,"up",!0,360,314,{tx:22,ty:20}),this.spot("beanbag",30,19,"up",!0,488,314,{tx:30,ty:20}),this.addFx(17,(t,s,e)=>this.loungeFx(t,s,e)),this.addFx(17,(t,s,e)=>this.tvFx(t,s,e))}floor(){for(let t=0;t<T;t++)for(let s=0;s<S;s++){let e=s*16,i=t*16,n=(s*7+t*13)%5===0?w(Z,-.05):(s*3+t*5)%7===0?w(Z,.04):Z;this.r(e,i,16,16,n),this.r(e,i+7,16,1,w(Z,-.25)),this.r(e,i+15,16,1,w(Z,-.25));let o=t%2*8;this.r(e+(o+3)%16,i,1,7,w(Z,-.2)),this.r(e+(o+11)%16,i+8,1,7,w(Z,-.2)),this.r(e+5,i+3,2,1,w(Z,.08)),(s+t)%3===0&&this.r(e+12,i+11,2,1,w(Z,-.12))}}stoneFloor(t){for(let s=t.y;s<t.y+t.h;s++)for(let e=t.x;e<t.x+t.w;e++){let i=(e+s)%2?"#8f8a9e":"#a39eb1";this.r(e*16,s*16,16,16,i),this.r(e*16,s*16,16,1,w(i,.12)),this.r(e*16,s*16+15,16,1,w(i,-.15)),(e*5+s*3)%4===0&&this.r(e*16+4,s*16+6,3,1,w(i,-.08))}}carpet(t,s,e,i,n){let o=t*16+1,r=s*16+1,a=e*16-2,l=i*16-2;this.r(o,r,a,l,w(n,-.25)),this.r(o+1,r+1,a-2,l-2,n);let d=w(n,.18);this.r(o+3,r+3,a-6,1,d),this.r(o+3,r+l-4,a-6,1,d),this.r(o+3,r+3,1,l-6,d),this.r(o+a-4,r+3,1,l-6,d);for(let[f,b]of[[o+5,r+5],[o+a-7,r+5],[o+5,r+l-7],[o+a-7,r+l-7]])this.r(f,b,2,2,d);for(let f=r+8;f<r+l-8;f+=6)for(let b=o+8+f/6%2*3;b<o+a-8;b+=6)this.r(b,f,1,1,w(n,.1))}sign(t,s,e,i){let n=we(s)+8,o=Math.round(e-n/2),r=ve+5;t.globalAlpha=.3,p(t,o+1,i+2,n,r,"#000"),t.globalAlpha=1,p(t,o,i,n,r,Et),p(t,o+1,i+1,n-2,r-2,Xt),p(t,o+1,i+1,n-2,1,"#3a3150"),p(t,o,i,1,1,rt),p(t,o+n-1,i,1,1,rt),j(t,s,o+4,i+3,Jt,"#120e1c")}outerWalls(){this.r(0,0,S*16,9,U),this.r(0,9,S*16,21,V);for(let s=0;s<S*16;s+=32)this.r(s,9,1,21,w(V,-.12));this.r(0,9,S*16,1,w(V,.15)),this.r(0,28,S*16,4,w(V,-.35)),this.r(0,28,S*16,1,w(V,-.15));for(let s of mt)this.windowFrame(s);this.block(0,0,S,2),this.r(0,0,10,T*16,U),this.r(10,32,2,T*16-48,w(U,.15)),this.r(S*16-10,0,10,T*16,U),this.r(S*16-12,32,2,T*16-48,w(U,.15)),this.block(0,0,1,T),this.block(S-1,0,1,T),this.r(0,(T-1)*16+6,S*16,10,U),this.r(0,(T-1)*16+4,S*16,2,w(U,.15)),this.block(0,T-1,S,1);let t=this.door;this.r(t.tx*16,(T-1)*16,32,16,"#a39eb1"),this.r(t.tx*16-2,(T-1)*16+2,2,14,"#5b4a6e"),this.r(t.tx*16+32,(T-1)*16+2,2,14,"#5b4a6e"),this.r(t.tx*16+3,(T-1)*16+2,26,11,"#5b3a29");for(let s=0;s<4;s++)this.r(t.tx*16+6+s*6,(T-1)*16+4,3,7,"#7a5236");this.blocked[(T-1)*S+t.tx]=0,this.blocked[(T-1)*S+t.tx+1]=0,this.lightsStatic.push({x:t.tx*16+16,y:T*16-8,r:20,color:"#ffe8b0",a:.25})}interiorWalls(){let t=(s,e)=>Vt.some(i=>i.y===e&&s>=i.x0&&s<=i.x1&&!i.doors.includes(s))||It.some(i=>i.x===s&&e>=i.y0&&e<=i.y1&&!i.doors.includes(e));for(let s of It)for(let e=s.y0;e<=s.y1;e++){let i=s.x*16,n=e*16;if(s.doors.includes(e)){this.doorway(i,n,"v");continue}this.r(i+4,n,8,16,U),this.r(i+4,n,1,16,w(U,.25)),this.r(i+11,n,1,16,w(U,-.3)),this.g.globalAlpha=.2,this.r(i+12,n,2,16,"#000"),this.g.globalAlpha=1,this.block(s.x,e)}for(let s of Vt)for(let e=s.x0;e<=s.x1;e++){let i=e*16,n=s.y*16;if(s.doors.includes(e)){this.doorway(i,n,"h");continue}this.r(i,n,16,6,U),this.r(i,n+6,16,10,V),this.r(i,n+6,16,1,w(V,.18)),this.r(i,n+14,16,2,w(V,-.35)),e%2===0&&this.r(i,n+6,1,8,w(V,-.12)),t(e,s.y-1)&&It.some(o=>o.x===e)&&this.r(i+4,n,8,6,U),this.block(e,s.y)}}doorway(t,s,e){e==="h"?(this.r(t-1,s,2,16,"#2b2438"),this.r(t+16-1,s,2,16,"#2b2438"),this.r(t+1,s+13,14,3,"#5c4a3a"),this.r(t+1,s,3,12,"#8d6e63"),this.r(t+2,s+5,1,2,"#fcc419")):(this.r(t+4,s-1,8,2,"#2b2438"),this.r(t+4,s+16-1,8,2,"#2b2438"),this.r(t+5,s+1,6,14,"#5c4a3a"),this.g.globalAlpha=.5,this.r(t+6,s+2,4,12,"#7a5236"),this.g.globalAlpha=1)}windowFrame(t){let s=t*16;this.r(s-1,10,34,17,"#2a2540"),this.r(s,26,32,2,"#6c6488"),this.r(s-2,27,36,1,"#857da3")}clockFace(t){let s=t*16+3;this.r(s,11,11,11,"#ced4da"),this.r(s+1,12,9,9,"#fff"),this.r(s+5,12,1,1,"#868e96"),this.r(s+5,20,1,1,"#868e96"),this.r(s+1,16,1,1,"#868e96"),this.r(s+9,16,1,1,"#868e96"),this.clockAt={x:s+5,y:16}}poster(t){this.r(t,12,22,15,"#1f1a2e"),this.r(t+1,13,20,13,"#e8590c"),this.r(t+1,20,20,6,"#d9480f"),j(this.g,"SHIP",t+3,14,"#fff4e6"),j(this.g,"IT",t+7,20,"#fff4e6")}plant(t,s,e=0){let i=t*16,n=s*16;this.shadow(i+4,n+9,8,6);let o=["#b35f3b","#495057","#e9ecef"][e];this.r(i+4,n+9,8,6,o),this.r(i+4,n+9,8,1,w(o,.2)),this.r(i+5,n+14,6,1,w(o,-.25)),e===1?(this.r(i+6,n-1,4,10,"#2f9e44"),this.r(i+3,n+2,3,2,"#2f9e44"),this.r(i+3,n,2,3,"#2f9e44"),this.r(i+10,n+3,3,2,"#2f9e44"),this.r(i+11,n+1,2,3,"#2f9e44"),this.r(i+7,n,1,8,"#51cf66"),this.r(i+7,n-2,2,1,"#ff8787")):e===2?(this.r(i+7,n-4,2,13,"#2b8a3e"),this.r(i+2,n-3,6,4,"#37b24d"),this.r(i+8,n-6,6,4,"#2f9e44"),this.r(i+3,n+2,5,4,"#2f9e44"),this.r(i+9,n+1,5,4,"#37b24d"),this.r(i+4,n-2,2,1,"#69db7c"),this.r(i+10,n-5,2,1,"#69db7c")):(this.r(i+3,n+1,10,9,"#2f9e44"),this.r(i+5,n-2,6,4,"#37b24d"),this.r(i+2,n+4,3,3,"#2b8a3e"),this.r(i+11,n+3,3,4,"#2b8a3e"),this.r(i+6,n+2,2,2,"#69db7c"),this.r(i+9,n+5,2,1,"#69db7c")),this.block(t,s)}rack(t,s){let e=t*16+1,i=s*16-10;this.shadow(e,i,14,40),this.r(e,i,14,40,"#1e1e2a"),this.r(e+1,i+1,12,38,"#2b2b3c");for(let n=0;n<6;n++)this.r(e+2,i+3+n*6,10,4,"#3a3a52"),this.r(e+9,i+4+n*6,2,2,"#24243a");this.rackAt={x:e+3,y:i+4},this.block(t,s,1,2)}cabinet(t,s){let e=t*16+1,i=s*16-6;this.shadow(e,i,14,21),this.r(e,i,14,21,"#868e96"),this.r(e+1,i+1,12,19,"#adb5bd"),this.r(e+1,i+10,12,1,"#868e96"),this.r(e+6,i+5,3,1,"#495057"),this.r(e+6,i+14,3,1,"#495057"),this.r(e+5,i-5,4,3,"#fcc419"),this.r(e+6,i-2,2,2,"#e67700"),this.block(t,s)}whiteboard(t,s){let e=t*16;this.r(e,11,s*16,16,"#ced4da"),this.r(e+1,12,s*16-2,14,"#f8f9fa"),this.r(e+2,26,s*16-4,2,"#868e96"),this.r(e+s*16-10,25,3,1,"#e03131"),this.r(e+s*16-6,25,3,1,"#1c7ed6")}bookshelf(t,s){let e=t*16,i=s*16-14;this.r(e,i,16,30,"#5c3b24"),this.r(e+1,i+1,14,28,"#3e2716");let n=["#c92a2a","#1971c2","#2f9e44","#f08c00","#862e9c","#e9ecef","#0c8599"];for(let o=0;o<3;o++){let r=i+2+o*9,a=e+2,l=t*3+o*5;for(;a<e+16-3;){let d=1+l%2,f=6-l%3;this.r(a,r+(7-f),d,f,n[l%n.length]),a+=d+(l*7%5===0?1:0),l++}this.r(e+1,r+7,14,1,"#5c3b24")}this.g.globalAlpha=.22,this.r(e,i+30,16,2,"#000"),this.g.globalAlpha=1,this.block(t,s)}globe(t,s){let e=t*16+3,i=s*16-2;this.shadow(e+1,i+12,8,3),this.r(e+3,i+11,4,4,"#5c3b24"),this.r(e+1,i+1,8,9,"#1c7ed6"),this.r(e,i+3,10,5,"#1c7ed6"),this.r(e+2,i+2,3,3,"#40c057"),this.r(e+6,i+5,3,3,"#40c057"),this.r(e+2,i+1,2,1,"#a5d8ff"),this.block(t,s)}roundTable(t,s){let e=t*16,i=s*16;this.shadow(e+1,i+2,46,26),this.r(e+3,i+1,42,26,"#3d2a4f"),this.r(e+1,i+4,46,20,"#3d2a4f"),this.r(e+4,i+2,40,24,"#5a3f73"),this.r(e+2,i+5,44,18,"#5a3f73"),this.r(e+6,i+4,36,2,"#7a5a96"),this.r(e+7,i+14,4,6,"#f1f3f5"),this.r(e+8,i+15,2,4,"#7048e8"),this.r(e+36,i+13,4,6,"#f1f3f5"),this.r(e+37,i+14,2,4,"#e03131"),this.r(e+6,i+6,2,4,"#fff3bf"),this.r(e+40,i+6,2,4,"#fff3bf"),this.r(e+20,i+16,8,3,"#c5a46d"),this.ballAt={x:e+24,y:i+26},this.candles=[{x:e+7,y:i+5},{x:e+41,y:i+5}],this.block(t,s,3,2)}lamp(t,s){let e=t*16+11,i=s*16-8;this.r(e,i+4,1,9,"#495057"),this.r(e-3,i,6,4,"#40c057"),this.r(e-2,i+4,4,1,"#fff3bf")}printer(t,s){let e=t*16+1,i=s*16-2;this.shadow(e,i,14,14),this.r(e,i+4,14,10,"#dee2e6"),this.r(e+1,i+5,12,2,"#adb5bd"),this.r(e+2,i,10,5,"#f8f9fa"),this.r(e+3,i+9,8,1,"#343a40"),this.r(e+11,i+11,1,1,"#40c057"),this.block(t,s)}bench(t,s,e){let i=t*16+1,n=s*16+2;p(this.base,i,n,e*16-2,6,"#7a5236"),p(this.base,i,n,e*16-2,1,"#a9743d"),p(this.base,i+1,n+6,2,3,"#3b2a20"),p(this.base,i+e*16-5,n+6,2,3,"#3b2a20")}easel(t,s,e=!1){let i=t*16,n=s*16-6;this.shadow(i+3,n+18,10,4),this.r(i+3,n+14,1,8,"#8d6e63"),this.r(i+12,n+14,1,8,"#8d6e63"),this.r(i+7,n+14,2,8,"#6d4c41"),this.r(i+1,n,14,15,"#f8f9fa"),this.r(i+1,n,14,1,"#6d4c41"),e?(this.r(i+2,n+8,12,6,"#74c0fc"),this.r(i+4,n+3,4,4,"#ffd43b"),this.r(i+9,n+9,3,2,"#2f9e44")):(this.r(i+3,n+3,5,4,"#4dabf7"),this.r(i+7,n+6,6,5,"#ff8787"),this.r(i+4,n+9,3,3,"#ffd43b")),this.block(t,s)}toolCabinet(t,s){let e=t*16+1,i=s*16-4;this.shadow(e,i,14,30),this.r(e,i,14,30,"#c92a2a"),this.r(e+1,i+1,12,28,"#e03131");for(let n=0;n<4;n++)this.r(e+1,i+7+n*7,12,1,"#a61e1e"),this.r(e+5,i+3+n*7,4,1,"#dee2e6");this.block(t,s,1,2)}crates(t,s){let e=t*16+1,i=s*16;this.shadow(e,i,14,14),this.r(e,i,14,14,"#a9743d"),this.r(e+1,i+1,12,12,"#c08a4f"),this.r(e+1,i+6,12,1,"#a9743d"),this.r(e+6,i+1,1,12,"#a9743d"),this.block(t,s)}laptopTable(t,s,e){let i=t*16,n=s*16,o="#b98a5a";this.shadow(i,n+1,e*16,17),this.r(i,n+1,e*16,11,o),this.r(i,n+1,e*16,1,w(o,.2)),this.r(i,n+12,e*16,4,w(o,-.35));for(let r=0;r<e;r+=3)this.r(i+r*16+2,n+16,2,2,"#3b2a20");this.r(i+6,n+3,10,2,"#343a40"),this.r(i+e*16-14,n+3,6,6,"#e9ecef"),this.r(i+e*16-13,n+2,4,1,"#868e96"),this.block(t,s,e,1)}counter(t,s,e){let i=t*16,n=s*16;this.shadow(i,n-2,e*16,18),this.r(i,n-2,e*16,12,"#dee2e6"),this.r(i,n+10,e*16,6,"#868e96"),this.r(i,n-2,e*16,1,"#f8f9fa");for(let r=1;r<e;r++)this.r(i+r*16,n+10,1,6,"#6c757d");let o=i+16+2;this.r(o,n-12,12,14,"#343a40"),this.r(o+1,n-11,10,4,"#495057"),this.r(o+8,n-10,2,2,"#ff6b6b"),this.r(o+4,n-4,4,1,"#212529"),this.r(o+4,n-2,4,3,"#f8f9fa"),this.coffeeAt={x:o+6,y:n-6},this.r(i+4,n+1,3,3,"#ff922b"),this.r(i+32+3,n+1,3,3,"#4dabf7"),this.r(i+32+9,n,5,3,"#e9ecef"),this.r(i+32+10,n-1,2,2,"#fab005"),this.r(i+32+12,n-1,2,2,"#e03131"),this.lightsStatic.push({x:o+6,y:n-6,r:16,color:"#ff8787",a:.3}),this.block(t,s,e,1)}cooler(t,s){let e=t*16+3,i=s*16-12;this.shadow(e,i+10,10,18),this.r(e+1,i,8,10,"#74c0fc"),this.r(e+2,i+1,3,6,"#a5d8ff"),this.r(e,i+10,10,18,"#e9ecef"),this.r(e+3,i+13,4,2,"#495057"),this.coolerAt={x:e+4,y:i+8},this.block(t,s)}tvStand(t,s){let e=t*16,i=s*16;this.shadow(e+1,i+2,46,12),this.r(e+1,i+2,46,12,"#3b2a20"),this.r(e+2,i+3,44,2,"#5c3b24"),this.r(e+6,i+7,10,5,"#2b1d14"),this.r(e+48-16,i+7,10,5,"#2b1d14"),this.r(e+20,i+8,8,3,"#40c057"),this.r(e+4,i-20,40,23,"#14121c"),this.r(e+22,i+2,4,2,"#14121c"),this.tvScreen={x:e+6,y:i-18,w:36,h:19},this.block(t,s,3,1)}arcade(t,s){let e=t*16+1,i=s*16-12;this.shadow(e,i,14,26),this.r(e,i,14,26,"#5f3dc4"),this.r(e+1,i+1,12,3,"#ff6b6b"),this.r(e+2,i+5,10,9,"#14121c"),this.r(e,i+15,14,3,"#7048e8"),this.r(e+4,i+14,1,2,"#212529"),this.r(e+3,i+13,3,1,"#e03131"),this.r(e+8,i+15,2,1,"#fcc419"),this.r(e+11,i+15,2,1,"#40c057"),this.arcadeScreen={x:e+3,y:i+6,w:8,h:7},this.block(t,s)}sofaUp(t,s,e){let i=t*16,n=s*16;p(this.base,i-3,n-2,e*16+6,14,"#364fc7"),p(this.base,i,n-1,e*16,9,"#4263eb");for(let o=1;o<e;o++)p(this.base,i+o*16,n-1,1,9,"#364fc7");this.onRow(s,()=>{this.shadow(i-4,n+8,e*16+8,8),this.r(i-4,n-3,4,18,"#2b3fa8"),this.r(i+e*16,n-3,4,18,"#2b3fa8"),this.r(i-2,n+8,e*16+4,8,"#364fc7"),this.r(i-2,n+8,e*16+4,2,"#4c6ef5"),this.r(i+6,n+11,6,3,"#ffd43b"),this.r(i+e*16-12,n+11,6,3,"#ff8787")}),this.block(t,s,e,1)}beanbag(t,s,e){let i=t*16,n=s*16;p(this.base,i+1,n+4,14,11,w(e,-.3)),p(this.base,i+2,n+3,12,11,e),p(this.base,i+4,n+4,5,2,w(e,.3)),this.block(t,s)}catTree(t,s){let e=t*16,i=s*16;this.shadow(e+1,i+26,30,6),this.r(e+1,i+26,30,6,"#a9743d"),this.r(e+1,i+26,30,1,"#c08a4f"),this.r(e+14,i+4,5,22,"#d9c39a");for(let n=0;n<11;n++)this.r(e+14,i+5+n*2,5,1,"#b89a6a");this.r(e+3,i+1,26,4,"#a9743d"),this.r(e+3,i+1,26,1,"#d6a66e"),this.r(e+19,i+14,11,3,"#a9743d"),this.r(e+24,i+17,1,6,"#ff6b6b"),this.r(e+23,i+23,3,3,"#ff6b6b"),this.block(t,s,2,2)}catBed(t,s){let e=t*16,i=s*16;p(this.base,e+1,i+4,14,10,"#c2255c"),p(this.base,e+3,i+6,10,6,"#f783ac")}bowls(t,s){let e=t*16,i=s*16;p(this.base,e+3,i+8,9,5,"#e8590c"),p(this.base,e+4,i+8,7,2,"#8d5524"),p(this.base,e+5,i+8,1,1,"#c08a4f"),p(this.base,e+3,i+18,9,5,"#1c7ed6"),p(this.base,e+4,i+18,7,2,"#a5d8ff")}yarn(t,s){let e=t*16,i=s*16;p(this.base,e+4,i+7,6,6,"#e64980"),p(this.base,e+5,i+8,2,1,"#faa2c1"),p(this.base,e+10,i+11,4,1,"#e64980")}pingpongTable(t,s){let e=t*16,i=s*16;this.shadow(e,i-2,48,15),this.r(e,i-2,48,13,"#1e6b4a"),this.r(e+1,i-1,46,11,"#2b8a3e"),this.r(e+1,i+4,46,1,"#e9ecef"),this.r(e+1,i-1,46,1,"#e9ecef"),this.r(e+1,i+9,46,1,"#e9ecef"),this.r(e+24,i-4,1,15,"#f8f9fa"),this.r(e+23,i-4,3,1,"#495057"),this.r(e+2,i+11,2,3,"#343a40"),this.r(e+48-4,i+11,2,3,"#343a40"),this.block(t,s,3,1)}addDesk(t,s,e,i,n=2){let o=e*16,r=i*16,a=s==="boss"?"#6b3a2a":s==="bench"?"#868e96":s==="studio"?"#d8b48a":"#9c6b45",l=w(a,-.35);this.shadow(o,r+1,n*16,17),this.r(o,r+1,n*16,11,a),this.r(o,r+1,n*16,1,w(a,.2)),this.r(o,r+12,n*16,4,l),this.r(o+2,r+16,2,2,w(l,-.3)),this.r(o+n*16-4,r+16,2,2,w(l,-.3));let d=o+n*16/2;if(this.r(d-5,r+9,10,2,"#dee2e6"),this.r(d-5,r+9,10,1,"#f8f9fa"),this.r(d+7,r+9,2,2,"#adb5bd"),s==="bench")this.r(o+2,r+3,5,3,"#495057"),this.r(o+3,r+2,3,1,"#868e96"),this.r(o+n*16-8,r+4,6,2,"#fab005"),this.r(o+n*16-7,r+3,1,1,"#e03131");else if(s==="studio")this.r(o+2,r+4,6,5,"#f8f9fa"),this.r(o+3,r+5,3,1,"#e64980"),this.r(o+3,r+7,2,1,"#4dabf7"),this.r(o+n*16-6,r+3,1,6,"#fab005"),this.r(o+n*16-4,r+4,1,5,"#e03131");else if(s==="boss")this.r(o+13,r+3,7,3,"#fcc419"),this.r(o+14,r+4,5,1,"#1d1a2b");else{let m=(e*7+i*3)%3;m===0&&this.r(o+3,r+4,3,3,"#ff922b"),m===1&&(this.r(o+2,r+3,5,4,"#e9ecef"),this.r(o+3,r+4,3,2,"#74c0fc")),m===2&&this.r(o+4,r+2,2,4,"#40c057")}this.block(e,i,n,1);let f=Math.floor(d/16),b=s==="boss"?20:14;this.addSeat(t,s,f,i+1,d,(i+1)*16+10,{x:d,y:r-1,w:b})}addSeat(t,s,e,i,n,o,r){s==="laptop"?(p(this.base,n-4,o-6,8,6,"#5c4a3a"),p(this.base,n-4,o-6,8,1,"#7a6550")):(p(this.base,n-5,o-7,10,7,"#3b3f5c"),p(this.base,n-5,o-7,10,1,"#4c5175"),this.chairBack(this.base,n,o)),this.seats.push({id:`${e},${i}`,zone:t,kind:s,tx:e,ty:i,px:n,py:o,mon:r})}chairBack(t,s,e){p(t,s-6,e-2,12,5,"#2b2e45"),p(t,s-6,e-2,12,1,"#3e4263"),p(t,s-1,e+3,2,1,"#1d1f30")}drawDynamic(t,s,e){this.windows(t,s,e.daylight),this.clockHands(t),this.whiteboardTodos(t,e.todos)}sheet(t,s,e,i="#f8f9fa"){p(t,s,e,6,4,rt),p(t,s,e,6,3,i),p(t,s+1,e+1,3,1,"#adb5bd")}trays(t,s){let e=64;for(let[i,n,o]of[[49,s.inbox,"#40c057"],[85,s.outbox,"#fab005"]]){p(t,i,e+4,10,7,"#495057"),p(t,i+1,e+5,8,5,"#343a40"),p(t,i,e+10,10,1,o);let r=Math.min(8,n);for(let a=0;a<r;a++)this.sheet(t,i+2,e+6-a,a%2?"#f1f3f5":"#ffffff");n>8&&j(t,String(Math.min(99,n)),i+1,e-6-r+8,"#fff3bf",rt)}}deskPapers(t,s,e){let i=s.mon,n=s.kind==="laptop"?i.y:i.y+1,o=i.x+(s.kind==="boss"?14:s.kind==="laptop"?7:8),r=Math.min(10,e.stack);for(let a=0;a<r;a++)this.sheet(t,o,n+7-a,a%3===2?"#e7f5ff":"#ffffff");if(e.task){let a=i.x-(s.kind==="boss"?20:s.kind==="laptop"?13:15);p(t,a,n+3,7,8,rt),p(t,a,n+3,7,7,"#fff3bf"),p(t,a+1,n+4,4,1,"#e03131"),p(t,a+1,n+6,5,1,"#adb5bd"),p(t,a+1,n+8,3,1,"#adb5bd")}}tvFx(t,s,e){let i=this.tvScreen,n=Math.floor(s/12)%3;if(n===0){p(t,i.x,i.y,i.w,i.h,"#74c0fc"),p(t,i.x,i.y+i.h-6,i.w,6,"#40c057"),p(t,i.x+5,i.y+i.h-9,10,3,"#2f9e44");let o=i.x+2+Math.round((Math.sin(s*1.3)+1)/2*(i.w-6)),r=i.y+i.h-9-Math.round(Math.abs(Math.sin(s*4))*8);p(t,o,r,3,3,"#e03131"),p(t,i.x+i.w-7,i.y+2,4,4,"#ffe066")}else if(n===1){p(t,i.x,i.y,i.w,i.h,"#ffe8cc"),p(t,i.x,i.y+i.h-4,i.w,4,"#d9a066");let o=i.x+12+Math.round(Math.sin(s*.8)*6);p(t,o,i.y+7,9,6,"#f08c3c"),p(t,o-3,i.y+4,5,5,"#f08c3c"),p(t,o-3,i.y+3,1,1,"#f08c3c"),p(t,o,i.y+3,1,1,"#f08c3c"),p(t,o-2,i.y+6,1,1,rt),p(t,o+9,i.y+5-Math.floor(s*3)%2,1,4,"#f08c3c")}else{p(t,i.x,i.y,i.w,i.h,"#1c2541"),p(t,i.x,i.y,i.w,5,"#c92a2a"),j(t,"NEWS",i.x+1,i.y,"#fff");let o=e.tokens,r=o>=1e6?(o/1e6).toFixed(1)+"M":o>=1e3?Math.round(o/1e3)+"K":String(o);j(t,`${e.active} ACTIVE`,i.x+2,i.y+7,"#ffd43b");let a=`+++ ${e.inbox} REPORTS DONE +++ ${e.outbox} OPEN +++ ${r} TOKENS +++`,l=Math.floor(s*12)%(a.length*4+i.w);t.save(),t.beginPath(),t.rect(i.x,i.y+13,i.w,6),t.clip(),j(t,a,i.x+i.w-l,i.y+13,"#e9ecef"),t.restore()}e.tvWatchers===0&&(t.globalAlpha=.35,p(t,i.x,i.y,i.w,i.h,"#000"),t.globalAlpha=1),t.globalAlpha=.1,p(t,i.x,i.y+Math.floor(s*10)%i.h,i.w,1,"#fff"),t.globalAlpha=1}arcadeFx(t,s,e){let i=this.arcadeScreen;if(p(t,i.x,i.y,i.w,i.h,"#0b0b1a"),e.arcade){let n=Math.floor(s*6);p(t,i.x+n%6,i.y+5,2,1,"#69db7c"),p(t,i.x+n*3%7,i.y+1+(n>>1)%3,1,1,"#ff6b6b"),p(t,i.x+5-n%5,i.y+2,1,1,"#ffd43b")}else Math.floor(s*1.5)%2&&p(t,i.x+1,i.y+3,6,1,"#7048e8")}pingpongBall(t,s){let{x0:e,x1:i,y:n}=this.pong,o=s%2,r=o<1?o:2-o,a=e+(i-e)*r;p(t,Math.round(a),Math.round(n-Math.abs(Math.sin(r*Math.PI))*7),2,2,"#fff4e6")}rackLeds(t,s,e){let{x:i,y:n}=this.rackAt;for(let o=0;o<6;o++)for(let r=0;r<3;r++){let a=e.bash?9:1.5,l=Math.sin(s*a+o*1.7+r*2.3)>(e.bash?-.2:.4);p(t,i+r*3,n+o*6,2,1,l?r===2?"#ffa94d":"#69db7c":"#2f3a2f")}}crystalBall(t,s,e){let{x:i,y:n}=this.ballAt,o=e.oracleBusy?.5+.5*Math.sin(s*5):.15;if(t.globalAlpha=.25+o*.5,p(t,i-7,n-9,14,12,"#d0bfff"),t.globalAlpha=1,p(t,i-4,n-7,8,8,"#9775fa"),p(t,i-3,n-8,6,10,"#9775fa"),p(t,i-2,n-6,2,2,"#e5dbff"),e.oracleBusy)for(let r=0;r<3;r++){let a=s*2+r*Math.PI*2/3;p(t,i+Math.round(Math.cos(a)*9),n-3+Math.round(Math.sin(a)*4),1,1,"#e5dbff")}for(let r of this.candles){let a=Math.sin(s*13+r.x)>0?1:0;p(t,r.x,r.y-1-a,1,2,"#ffa94d"),p(t,r.x,r.y,1,1,"#fff3bf")}}loungeFx(t,s,e){if(e.lounge){let{x:n,y:o}=this.coffeeAt;for(let r=0;r<3;r++){let a=(s*.8+r/3)%1;t.globalAlpha=1-a,p(t,n+Math.round(Math.sin(a*6+r)*2),o-Math.round(a*10),1,2,"#f1f3f5")}t.globalAlpha=1}let i=s*.35%1;i<.5&&p(t,this.coolerAt.x,this.coolerAt.y-Math.round(i*14),1,1,"#e7f5ff")}windows(t,s,e){let i=Zt("#141c3a","#74c0fc",e),n=Zt("#1f2c55","#a5d8ff",e);for(let o of mt){let r=o*16;if(t.save(),t.beginPath(),t.rect(r,11,32,15),t.clip(),p(t,r,11,32,15,i),p(t,r,11,32,4,n),e<.6){t.globalAlpha=1-e/.6;for(let[a,l]of[[4,14],[21,17],[9,21],[26,13],[14,19]]){let d=Math.sin(s*2+a*3)>-.6?"#e9ecef":"#748ffc";p(t,r+a,l,1,1,d)}o===mt[1]&&(p(t,r+22,13,4,4,"#fff3bf"),p(t,r+21,14,1,2,"#fff3bf"),p(t,r+24,13,2,2,Zt("#141c3a","#fff3bf",.4))),t.globalAlpha=1}if(e>.3){t.globalAlpha=Math.min(1,(e-.3)/.4);let a=(s*2+o*9)%42-9;p(t,r+Math.round(a),15,8,2,"#f8f9fa"),p(t,r+Math.round(a)+2,14,4,1,"#f8f9fa"),o===mt[0]&&p(t,r+4,13,4,4,"#ffe066"),t.globalAlpha=1}t.restore(),p(t,r+15,11,2,15,"#2a2540"),p(t,r,18,32,1,"#2a2540")}}clockHands(t){let s=new Date,{x:e,y:i}=this.clockAt,n=(o,r,a)=>{for(let l=1;l<=r;l++)p(t,Math.round(e+Math.sin(o)*l),Math.round(i-Math.cos(o)*l),1,1,a)};n((s.getHours()%12+s.getMinutes()/60)*(Math.PI/6),2,"#1d1a2b"),n(s.getMinutes()*(Math.PI/30),3,"#495057"),p(t,e,i,1,1,"#e03131")}whiteboardTodos(t,s){let e=35,i=s.filter(n=>n.status==="completed").length;j(t,s.length?`TODO ${i}/${s.length}`:"TODO",e,13,"#1c7ed6"),s.slice(0,3).forEach((n,o)=>{let r=20+o*2,a=n.status==="completed",l=n.status==="in_progress";p(t,e,r,2,1,a?"#2f9e44":l?"#f08c00":"#adb5bd");let d=14+n.content.length*7%30;p(t,e+4,r,d,1,a?"#8ce99a":l?"#ffc078":"#868e96")}),s.length&&(p(t,e+40,14,18,3,"#dee2e6"),p(t,e+40,14,Math.round(18*i/s.length),3,"#40c057"))}screen(t,s,e,i,n,o,r){if(!o){p(t,s,e,i,n,"#151821"),p(t,s+1,e+1,2,1,"#20263a");return}let a="#1b2b4a";if(o.status==="error"?a=Math.sin(r*6)>0?"#6b1b1b":"#3b1010":o.waiting?a=Math.sin(r*5)>0?"#6b4a10":"#3b2a08":(o.status==="idle"||o.status==="done")&&(a="#162033"),p(t,s,e,i,n,a),o.browsing){p(t,s,e,i,n,"#f8f9fa"),p(t,s,e,i,2,"#e64980");let l=Math.floor(r/3)%3;p(t,s+1,e+3,Math.min(5,i-3),n-4,["#ffa94d","#74c0fc","#b197fc"][l]),i>9&&(p(t,s+7,e+3,i-8,1,"#adb5bd"),p(t,s+7,e+5,i-10,1,"#adb5bd"));return}if(o.status==="busy"||o.status==="retry"){let l=o.tool??"";if(/web|fetch|search|context7|exa/.test(l)){p(t,s,e,i,2,"#dee2e6"),p(t,s+1,e+3,i-2,1,"#74c0fc"),p(t,s+1,e+5,i-5,1,"#868e96"),n>7&&p(t,s+1,e+7,Math.round((i-4)*(r*.7%1)),1,"#868e96");return}let d=/bash|shell|exec|pty/.test(l),f=Math.floor(r*(d?8:4));for(let b=0;b<Math.floor(n/2);b++){let m=(f+b)*2654435761,g=2+Math.abs(m)%Math.max(1,i-4),x=Math.abs(m>>3)%3*2,k=d?"#69db7c":["#74c0fc","#ffd43b","#b197fc","#8ce99a"][Math.abs(m>>5)%4];p(t,s+1+x,e+1+b*2,Math.max(1,Math.min(g,i-2-x)),1,k)}Math.floor(r*3)%2&&p(t,s+i-2,e+n-2,1,1,"#f8f9fa")}else(o.status==="idle"||o.status==="done")&&p(t,s+Math.floor(i/2)-1,e+Math.floor(n/2)-1,2,2,"#2c3e66")}monitor(t,s,e,i){let n=s.mon,o=Math.round(n.x-n.w/2),r=n.y-9;p(t,n.x-2,n.y,4,3,"#343a40"),p(t,n.x-4,n.y+2,8,1,"#495057"),p(t,o,r,n.w,10,"#212433"),this.screen(t,o+1,r+1,n.w-2,8,e,i)}laptop(t,s,e,i){let n=s.mon,o=Math.round(n.x-n.w/2),r=n.y;p(t,o,r-1,n.w,8,"#adb5bd"),p(t,o,r-1,n.w,1,"#ced4da"),this.screen(t,o+1,r,n.w-2,6,e,i),p(t,o-1,r+7,n.w+2,4,"#868e96"),p(t,o,r+8,n.w,2,"#495057"),p(t,n.x-2,r+10,4,1,"#adb5bd")}lights(t,s){let e=[...this.lightsStatic];for(let o of this.seats){let r=t.seats.get(o.id);if(!o.mon||!r)continue;let a=r.status==="busy"||r.status==="retry",l=r.status==="error"?"#ff6b6b":r.waiting?"#ffa94d":r.browsing?"#faa2c1":"#74c0fc";e.push({x:o.mon.x,y:o.mon.y+2,r:a||r.waiting||r.status==="error"?26:14,color:l,a:a?.55:.3})}for(let o of at)e.push({x:(o.x+o.w/2)*16,y:(o.y+o.h/2)*16,r:Math.max(o.w,o.h)*7,color:"#ffe8b0",a:.22});e.push({x:this.hall.x*16+128,y:160,r:60,color:"#ffe8b0",a:.18}),e.push({x:384,y:160,r:60,color:"#ffe8b0",a:.18}),e.push({x:256,y:272,r:50,color:"#ffe8b0",a:.18});let i=this.ballAt;e.push({x:i.x,y:i.y-4,r:t.oracleBusy?40+Math.sin(s*5)*4:20,color:"#b197fc",a:t.oracleBusy?.6:.35});for(let o of this.candles)e.push({x:o.x,y:o.y,r:10,color:"#ffa94d",a:.4});let n=this.tvScreen;e.push({x:n.x+n.w/2,y:n.y+n.h,r:46,color:"#74c0fc",a:t.tvWatchers?.5+Math.sin(s*7)*.05:.25}),e.push({x:this.arcadeScreen.x+4,y:this.arcadeScreen.y+8,r:20,color:"#e64980",a:.4}),e.push({x:this.rackAt.x+4,y:this.rackAt.y+10,r:16,color:"#69db7c",a:t.bash?.45:.2});for(let o of mt)e.push({x:o*16+16,y:34,r:30,color:"#a5b4fc",a:.25});return e}};var st=4,Qt=420,Be={coffee:"coffee",sofa:"tv",beanbag:"tv",arcade:"game",pingpong:"pingpong",phone:"phone",pc:"globe",cat:"heart",wander:"speech"},te=c=>c.replace(/[\\\\/]+$/,"").split(/[\\\\/]/).pop()||c,Lt=class{constructor(t,s){u(this,"roomId");u(this,"selected");u(this,"showThreads",!1);u(this,"mode","office");u(this,"onSelect");u(this,"onPickRoom");u(this,"onModeChange");u(this,"canvas");u(this,"g");u(this,"state");u(this,"office",new yt);u(this,"cat",new bt(this.office));u(this,"people",new Map);u(this,"byAgent",new Map);u(this,"credits",new Map);u(this,"deskTask",new Set);u(this,"inbox",0);u(this,"outbox",0);u(this,"tempSeq",0);u(this,"teleport",!0);u(this,"last",performance.now());u(this,"hovered");u(this,"view",{s:1,ox:0,oy:0,cw:0,ch:0});u(this,"dark",N(S*16/st,T*16/st));u(this,"tint",N(S*16/st,T*16/st));u(this,"day",1);u(this,"dayCheckedAt",-1/0);u(this,"signBoxes",[]);u(this,"badge");u(this,"roomBoxes",[]);u(this,"elevator");this.canvas=t,this.g=t.getContext("2d"),this.state=s,t.addEventListener("click",e=>this.click(e)),t.addEventListener("mousemove",e=>{this.hovered=this.mode==="office"?this.hitPerson(e):void 0;let i=this.mode==="building"?!!this.hitRoom(e):!!this.hovered||this.onBadge(e);t.style.cursor=i?"pointer":"default"}),t.addEventListener("mouseleave",()=>this.hovered=void 0),new ResizeObserver(()=>this.resize()).observe(t.parentElement),this.resize(),requestAnimationFrame(e=>this.frame(e))}setRoom(t){if(t!==this.roomId){if(this.roomId&&t&&!this.elevator){this.elevator={t0:performance.now(),to:t,switched:!1};return}this.roomId=t,this.reset()}}setMode(t){t!==this.mode&&(this.mode=t,this.onModeChange?.(t))}reset(){this.office=new yt,this.cat=new bt(this.office),this.people.clear(),this.byAgent.clear(),this.deskTask.clear(),this.outbox=0,this.inbox=this.roomId?this.state.roomAgents(this.roomId).filter(t=>t.status==="done").length:0;for(let t of ye){let s="staff:"+t.key,e=ht(t.team).zone,i=new ut({id:s,name:t.name,team:t.team,look:X(t.team,t.key),staff:t,home:this.office.claimSeat(e,s),isBoss:t.team==="orchestrator"});this.people.set(s,i)}this.teleport=!0}syncNow(){this.sync(performance.now())}workerName(t){return this.byAgent.get(t)?.name??this.credits.get(t)?.name}personInfo(t){let s=t.startsWith("p:")?this.people.get(t.slice(2)):this.byAgent.get(t);if(!s){let e=this.credits.get(t);return e&&{key:t,...e,status:"handed in the report",done:0,agentId:t}}return{key:t,name:s.name,team:s.team,temp:s.temp,status:s.statusText,done:s.done,agentId:s.agentId,look:s.look}}roster(){return[...this.people.values()].filter(t=>!t.gone).map(t=>this.personInfo(t.agentId??"p:"+t.id)).filter(Boolean)}resize(){let t=this.canvas.parentElement.getBoundingClientRect(),s=devicePixelRatio||1;this.canvas.width=Math.max(1,Math.round(t.width*s)),this.canvas.height=Math.max(1,Math.round(t.height*s)),this.canvas.style.width=t.width+"px",this.canvas.style.height=t.height+"px";let e=Math.min(t.width/(S*16),t.height/(T*16)),i=e*s>=3?Math.floor(e*s)/s:e;this.view={s:i,ox:Math.round((t.width-S*16*i)/2*s)/s,oy:Math.round((t.height-T*16*i)/2*s)/s,cw:t.width,ch:t.height}}toWorld(t,s){return{x:(t-this.view.ox)/this.view.s,y:(s-this.view.oy)/this.view.s}}toScreen(t,s){return{x:this.view.ox+t*this.view.s,y:this.view.oy+s*this.view.s}}local(t){let s=this.canvas.getBoundingClientRect();return{x:t.clientX-s.left,y:t.clientY-s.top}}keyOf(t){return t.agentId??"p:"+t.id}hitPerson(t){let s=this.local(t),e=this.toWorld(s.x,s.y),i=[...this.people.values()].filter(n=>!n.gone&&n.hit(e.x,e.y)).sort((n,o)=>o.y-n.y);if(i[0])return this.keyOf(i[0]);for(let n of this.people.values()){let o=n.home;if(!(!o?.mon||!n.agentId)&&Math.abs(e.x-o.px)<16&&e.y>o.mon.y-10&&e.y<o.mon.y+16)return n.agentId}}hitRoom(t){let s=this.local(t);return this.roomBoxes.find(e=>s.x>=e.box.x&&s.x<=e.box.x+e.box.w&&s.y>=e.box.y&&s.y<=e.box.y+e.box.h)?.id}onBadge(t){let s=this.local(t),e=this.badge;return!!e&&s.x>=e.x&&s.x<=e.x+e.w&&s.y>=e.y&&s.y<=e.y+e.h}click(t){if(this.mode==="building"){let s=this.hitRoom(t);s&&(this.onPickRoom?.(s),this.setMode("office"));return}if(this.onBadge(t))return this.setMode("building");this.onSelect?.(this.hitPerson(t))}world(t){return{office:this.office,now:t,cat:this.cat,onPickup:()=>this.outbox=Math.max(0,this.outbox-1),onTaskOnDesk:s=>s.home&&this.deskTask.add(s.home.id),onLeaveDesk:s=>s.home&&this.deskTask.delete(s.home.id),onDeliver:()=>this.inbox++}}assign(t){if(!t.parentId)return this.people.get("staff:otto");let s=me(t.name),e=[...this.people.values()].find(o=>o.staff&&!o.isBoss&&o.team===s&&!o.agentId&&!o.gone);if(e)return e;let i="temp:"+t.id,n=new ut({id:i,name:this.credits.get(t.id)?.name??_t[this.tempSeq++%_t.length],team:s??t.name,look:X(t.name,t.id),home:this.office.claimSeat("temp",i),temp:!0});return n.enterAt(this.office),this.people.set(i,n),n}sync(t){let s=this.world(t),e=this.roomId?this.state.roomAgents(this.roomId):[];for(let i of e.sort((n,o)=>(n.parentId?1:0)-(o.parentId?1:0))){if(this.byAgent.has(i.id)||i.status==="done")continue;let n=this.assign(i);n.bind(i.id,this.office),this.byAgent.set(i.id,n),this.credits.set(i.id,{name:n.name,team:n.team,temp:n.temp,look:n.look}),this.teleport?n.settle(s):n.isBoss||this.outbox++}if(this.teleport)for(let i of this.people.values())i.agentId||i.settle(s);this.teleport=!1;for(let[i,n]of this.byAgent)n.agentId!==i&&this.byAgent.delete(i);for(let[i,n]of this.people)n.gone&&this.people.delete(i)}dyn(t){let s=new Map,e=new Map,i=!1,n=!1,o=!1,r=0,a=0,l=0,d=!1,f=0,b=[];for(let m of this.people.values()){let g=m.agentId?this.state.agents.get(m.agentId):void 0;if(g){g.parentId||(b=g.todos),a+=g.tokens;let x=g.status==="busy"||g.status==="retry";x&&r++,x&&g.tool?.state==="running"&&/bash|shell|exec|pty/.test(g.tool.name)&&(i=!0),m.home&&(m.phase==="work"||m.isBoss)&&e.set(m.home.id,{task:this.deskTask.has(m.home.id),stack:g.edits}),m.atDesk&&m.home&&(s.set(m.home.id,{status:g.status,waiting:g.waiting,tool:g.tool?.state==="running"?g.tool.name:void 0}),m.home.zone==="oracle"&&x&&(n=!0))}else m.browsing&&m.home&&s.set(m.home.id,{status:"idle",waiting:!1,browsing:!0});!m.agentId&&!m.walking&&((m.activity==="sofa"||m.activity==="beanbag")&&m.sitting&&l++,m.activity==="arcade"&&(d=!0),m.activity==="pingpong"&&f++,m.activity==="coffee"&&(o=!0))}return{seats:s,desks:e,todos:b,bash:i,oracleBusy:n,lounge:o,active:r,tokens:a,daylight:this.day,inbox:this.inbox,outbox:this.outbox,tvWatchers:l,arcade:d,pingpong:f>=2,ballT:t*.9}}frame(t){t-this.last>1500&&this.reset();let s=Math.min(.1,(t-this.last)/1e3);this.last=t;let e=performance.now();if(e-this.dayCheckedAt>3e4){let n=new URLSearchParams(location.search).get("time");this.day=n==="night"?0:n==="day"?1:Ne(),this.dayCheckedAt=e}this.elevator&&!this.elevator.switched&&e-this.elevator.t0>Qt&&(this.elevator.switched=!0,this.roomId=this.elevator.to,this.reset()),this.elevator&&e-this.elevator.t0>Qt*2&&(this.elevator=void 0),this.sync(e);let i=this.world(e);for(let n of this.people.values())n.update(s,n.agentId?this.state.agents.get(n.agentId):void 0,i);this.cat.update(s,this.office,e,[...this.people.values()].filter(n=>!n.walking)),this.draw(t/1e3),requestAnimationFrame(n=>this.frame(n))}draw(t){let s=this.g,e=devicePixelRatio||1,{cw:i,ch:n}=this.view;s.setTransform(e,0,0,e,0,0),s.imageSmoothingEnabled=!1,s.fillStyle="#100d18",s.fillRect(0,0,i,n),this.mode==="building"?this.drawBuilding(s,t):this.drawOffice(s,t,e),this.drawElevator(s)}drawOffice(t,s,e){let{s:i,ox:n,oy:o}=this.view;t.setTransform(i*e,0,0,i*e,n*e,o*e),t.imageSmoothingEnabled=!1,t.drawImage(this.office.bg,0,0);let r=this.dyn(s);this.office.drawDynamic(t,s,r),this.signs(t,e);let a=[...this.people.values()],l=a.map(d=>({y:d.y,draw:()=>d.draw(t,s,d.agentId?this.state.agents.get(d.agentId):void 0,this.office,this.keyOf(d)===this.selected)}));l.push({y:this.cat.y,draw:()=>this.cat.draw(t,s)});for(let d of this.office.propRows())l.push({y:d.sortY,draw:()=>d.draw(t,s,r)});l.sort((d,f)=>d.y-f.y).forEach(d=>d.draw()),this.showThreads&&this.threads(t,s),this.lighting(t,r,s),t.setTransform(e,0,0,e,0,0),this.roomId||this.empty(t,"No session yet \\u2013 start something in opencode."),this.overlays(t,a),this.floorBadge(t)}threads(t,s){let e=this.people.get("staff:otto");for(let i of this.people.values()){if(!i.agentId||i.isBoss||i.gone)continue;let n=this.state.agents.get(i.agentId),o=n?.parentId&&this.byAgent.get(n.parentId)||e;if(!o||o===i)continue;let r=o.x,a=o.headY-4,l=i.x,d=i.headY-4,f=Math.hypot(l-r,d-a),b=Math.floor(f/3),m=Math.floor(s*8)%3;t.fillStyle=i.look.shirt;for(let g=m;g<b;g+=3){let x=g/b,k=Math.sin(Math.PI*x)*Math.min(18,f/6);t.fillRect(Math.round(r+(l-r)*x),Math.round(a+(d-a)*x+k),2,1)}}}signs(t,s){let{s:e,ox:i,oy:n}=this.view;if(this.signBoxes=[],e*s>=2){t.drawImage(this.office.signLayer,0,0);for(let r of at){let a=(r.label.length*4+7)*e,l=this.toScreen(r.sign.x,r.sign.y);this.signBoxes.push({x:l.x-a/2,y:l.y,w:a,h:10*e})}return}t.setTransform(s,0,0,s,0,0);let o=Math.max(9,Math.round(8*e+1));t.font=`600 ${o}px ${P}`,t.textBaseline="middle";for(let r of at){let a=this.toScreen(r.sign.x,r.sign.y),l=Math.ceil(t.measureText(r.label).width)+10,d=o+5,f=Math.round(a.x-l/2),b=Math.round(a.y);t.fillStyle="rgba(0,0,0,0.25)",t.fillRect(f+2,b+2,l,d),t.fillStyle=Et,t.fillRect(f,b,l,d),t.fillStyle=Xt,t.fillRect(f+1,b+1,l-2,d-2),t.fillStyle=Jt,t.fillText(r.label,f+5,b+d/2+1),this.signBoxes.push({x:f,y:b,w:l,h:d})}t.setTransform(e*s,0,0,e*s,i*s,n*s),t.imageSmoothingEnabled=!1}lighting(t,s,e){let i=1-this.day;if(i<=.01)return;let[n,o]=this.dark,[r,a]=this.tint,l=this.office.lights(s,e);o.globalCompositeOperation="source-over",o.clearRect(0,0,n.width,n.height),o.fillStyle=`rgba(10, 10, 34, ${.58*i})`,o.fillRect(0,0,n.width,n.height),o.globalCompositeOperation="destination-out",a.clearRect(0,0,r.width,r.height);for(let d of l){let f=d.x/st,b=d.y/st,m=d.r/st,g=o.createRadialGradient(f,b,0,f,b,m);g.addColorStop(0,`rgba(0,0,0,${Math.min(1,d.a*1.6)})`),g.addColorStop(1,"rgba(0,0,0,0)"),o.fillStyle=g,o.fillRect(f-m,b-m,m*2,m*2);let x=a.createRadialGradient(f,b,0,f,b,m);x.addColorStop(0,d.color+"66"),x.addColorStop(1,d.color+"00"),a.fillStyle=x,a.fillRect(f-m,b-m,m*2,m*2)}t.imageSmoothingEnabled=!1,t.drawImage(n,0,0,S*16,T*16),t.globalCompositeOperation="lighter",t.globalAlpha=.45*i,t.drawImage(r,0,0,S*16,T*16),t.globalAlpha=1,t.globalCompositeOperation="source-over"}overlays(t,s){let e=[];for(let a of s){if(a.gone||a.alpha<.5)continue;let l=this.keyOf(a),d=a.agentId?this.state.agents.get(a.agentId):void 0,f=l===this.selected||l===this.hovered,b;d&&(b=Ae(d,this.state,f)),!b&&(a.carrying||a.phase==="fetch")&&(b={icon:"paper",text:a.carrying==="report"?"report for the boss":"new assignment",tone:"normal"}),!b&&f&&!d&&(b={icon:a.activity?Be[a.activity]:"zzz",text:a.statusText,tone:"normal"});let m=b?Ee(t,b,f?300:220):void 0,g=!!d&&(d.status==="busy"||d.status==="retry"||d.waiting||d.status==="error"),x=(l===this.selected?100:0)+(l===this.hovered?50:0)+(d?.waiting||d?.status==="error"?30:0)+(m&&(g||a.carrying)?20:0)+(g?10:0)+(a.isBoss?5:0);e.push({p:a,a:d,focused:f,bubble:m,prio:x})}e.sort((a,l)=>l.prio-a.prio);let i=[],n=[],o=(a,l)=>Math.max(4,Math.min(this.view.cw-l-4,a)),r=a=>!i.some(l=>Yt(l,a))&&!this.signBoxes.some(l=>Yt(l,a));for(let a of e){let l=this.toScreen(a.p.x,a.p.headY),d=a.p.name,f=De(t,d),b=a.a?a.a.waiting?lt.waiting:lt[a.a.status]:"#5c5470",m=a.p.atDesk?a.p.home?.mon:void 0,g=v=>m?{x:o(l.x-f/2,f),y:this.toScreen(a.p.x,a.p.y+5).y+v*(Y+2),w:f,h:Y}:{x:o(l.x-f/2,f),y:l.y-Y-3-v*(Y+2),w:f,h:Y},x;for(let v=0;v<4;v++){let A=g(v);if(r(A)){x=A;break}}if(!x&&a.prio>=20&&(x=g(0)),x){i.push(x);let v=x;n.push(()=>Oe(t,v.x,v.y,v.w,d,b,a.focused))}else a.a&&n.push(()=>{t.fillStyle="#16121f",t.fillRect(Math.round(l.x)-3,Math.round(l.y)-9,6,6),t.fillStyle=b,t.fillRect(Math.round(l.x)-2,Math.round(l.y)-8,4,4)});if(!a.bubble)continue;let k=a.bubble,C=m?this.toScreen(m.x,m.y-11).y:(x?x.y:l.y)-2,M;for(let v=0;v<5;v++){let A={x:o(l.x-k.w/2,k.w),y:C-k.h-v*12,w:k.w,h:k.h};if(r(A)){M=A;break}}if(!M&&a.prio<30)continue;M??(M={x:o(l.x-k.w/2,k.w),y:C-k.h,w:k.w,h:k.h}),i.push(M);let R=M;n.push(()=>Le(t,k,R.x,R.y,l.x))}for(let a=n.length-1;a>=0;a--)n[a]()}floorBadge(t){let s=this.roomId?this.state.rooms.get(this.roomId):void 0;if(!s){this.badge=void 0;return}let n=`Floor ${this.floors().findIndex(l=>l.dir===s.directory)+1} \\xB7 ${te(s.directory)||"\\u2014"}`;t.font=`12px ${P}`;let o=Math.ceil(t.measureText(n).width)+34,r=8,a=8;t.fillStyle="rgba(16,13,24,0.85)",t.fillRect(r,a,o,22),t.fillStyle=Et,t.fillRect(r,a+21,o,1),t.fillStyle="#adb5bd",t.fillRect(r+6,a+4,14,14),t.fillStyle="#495057",t.fillRect(r+7,a+5,6,12),t.fillRect(r+14,a+5,5,12),t.fillStyle="#ffd43b",t.fillRect(r+12,a+2,2,2),t.fillStyle="#f1ecff",t.textBaseline="middle",t.fillText(n,r+26,a+12),this.badge={x:r,y:a,w:o,h:22}}floors(){let t=new Map;for(let s of this.state.sortedRooms()){let e=t.get(s.directory)??[];e.push(s),t.set(s.directory,e)}return[...t.entries()].map(([s,e])=>({dir:s,rooms:e})).sort((s,e)=>s.dir.localeCompare(e.dir))}drawBuilding(t,s){let{cw:e,ch:i}=this.view,n=this.floors();this.roomBoxes=[];let o=1-this.day;if(t.fillStyle=o>.5?"#141c3a":"#74c0fc",t.fillRect(0,0,e,i),t.fillStyle=o>.5?"#1f2c55":"#a5d8ff",t.fillRect(0,0,e,i*.3),o>.5)for(let g=0;g<40;g++)t.fillStyle=Math.sin(s*2+g)>-.5?"#e9ecef":"#748ffc",t.fillRect(g*97%e,g*53%Math.max(1,i*.5),2,2);t.fillStyle="#2b8a3e",t.fillRect(0,i-24,e,24),t.fillStyle="#37b24d",t.fillRect(0,i-24,e,4);let r=Math.max(46,Math.min(130,(i-150)/Math.max(1,n.length))),a=Math.min(e-32,900),l=Math.round((e-a)/2),d=r*n.length+18,f=Math.max(40,i-24-d);t.fillStyle="#3b2a4f",t.fillRect(l-8,f-14,a+16,14),t.fillStyle="#5c3b7a",t.fillRect(l-8,f-14,a+16,3),t.font=`600 13px ${P}`,t.textBaseline="middle",t.fillStyle="#ffd43b",t.fillText("PIXEL OFFICE TOWER",l+8,f-26),t.fillStyle="#4a4462",t.fillRect(l,f,a,d);let b=34;t.fillStyle="#2a2540",t.fillRect(l+a-b-6,f+4,b,d-8),n.length||(t.fillStyle="#f1ecff",t.font=`14px ${P}`,t.fillText("No floors yet \\u2013 start a session.",l+20,f+d/2));let m=this.roomId?this.state.rooms.get(this.roomId):void 0;n.forEach((g,x)=>{let k=f+d-10-(x+1)*r;t.fillStyle="#231f33",t.fillRect(l,k+r-4,a,4),t.fillStyle="#f1ecff",t.font=`600 12px ${P}`,t.fillText(`${x+1}`,l+8,k+r/2),t.font=`11px ${P}`,t.fillStyle="#c9c2e6";let C=te(g.dir)||"\\u2014";t.fillText(C.length>14?C.slice(0,13)+"\\u2026":C,l+24,k+r/2);let M=l+120,R=Math.max(70,Math.min(150,(a-120-b-24)/Math.max(1,g.rooms.length)-8));g.rooms.slice(0,Math.floor((a-120-b-24)/(R+8))).forEach((v,A)=>{let I=M+A*(R+8),W=k+6,$=r-14,ct=this.state.roomBusy(v.id),xt=m?.id===v.id;t.fillStyle=xt?"#ffd43b":"#231f33",t.fillRect(I-2,W-2,R+4,$+4),t.fillStyle=ct?o>.5?"#ffe066":"#fff3bf":"#1c2a52",t.fillRect(I,W,R,$);let Ke=this.state.roomAgents(v.id).filter(it=>it.status!=="done").length;for(let it=0;it<Math.min(Ke,Math.floor(R/9));it++){let oe=I+5+it*9,re=ct?Math.floor(s*4+it)%2:0;t.fillStyle="#3b2a4f",t.fillRect(oe,W+$-13-re,5,5),t.fillRect(oe-1,W+$-8-re,7,7)}t.fillStyle=ct?"#3b2a4f":"#adb5bd",t.font=`10px ${P}`;let Ht=v.title!=="Session"?v.title:new Date(v.createdAt).toLocaleTimeString([],{hour:"2-digit",minute:"2-digit"});t.fillText(Ht.length>R/6?Ht.slice(0,Math.floor(R/6)-1)+"\\u2026":Ht,I+4,W+8),this.roomBoxes.push({box:{x:I,y:W,w:R,h:$},id:v.id})}),m&&g.dir===m.directory&&(t.fillStyle="#adb5bd",t.fillRect(l+a-b-2,k+6,b-8,r-14),t.fillStyle="#868e96",t.fillRect(l+a-b/2-6,k+6,1,r-14))}),t.fillStyle="#f1ecff",t.font=`12px ${P}`,t.fillText("Click an office to take the elevator there",l,f+d+12>i-30?20:f+d+12)}drawElevator(t){let s=this.elevator;if(!s)return;let{cw:e,ch:i}=this.view,n=(performance.now()-s.t0)/Qt,o=n<1?n:Math.max(0,2-n),r=e/2*Math.min(1,o);if(t.fillStyle="#868e96",t.fillRect(0,0,r,i),t.fillRect(e-r,0,r,i),t.fillStyle="#adb5bd",t.fillRect(r-6,0,4,i),t.fillRect(e-r+2,0,4,i),o>.9){t.fillStyle="#16121f",t.fillRect(e/2-40,i/2-14,80,28),t.fillStyle="#ff922b",t.font=`600 14px ${P}`,t.textAlign="center",t.textBaseline="middle";let a=s.to?this.state.rooms.get(s.to):void 0;t.fillText(a?te(a.directory).slice(0,10):"\\u2026",e/2,i/2),t.textAlign="start"}}empty(t,s){t.font=`16px ${P}`,t.textAlign="center",t.textBaseline="middle";let{cw:e,ch:i}=this.view;t.fillStyle="rgba(16,13,24,0.8)";let n=t.measureText(s).width+30;t.fillRect(e/2-n/2,i/2-18,n,36),t.fillStyle="#e9e4ff",t.fillText(s,e/2,i/2),t.textAlign="start"}static activityIcon(t){return pt(t?Be[t]:"zzz")}};var Dt=class{constructor(){u(this,"rooms",new Map);u(this,"agents",new Map);u(this,"feeds",new Map);u(this,"history",new Map);u(this,"historyTruncated",!1);u(this,"connected",!1);u(this,"disconnectedAt");u(this,"skew",0);u(this,"version",0);u(this,"onReset");u(this,"onDelegate")}load(t){this.rooms.clear(),this.agents.clear(),this.feeds.clear(),this.history.clear(),this.historyTruncated=t.historyTruncated??!1,this.skew=Date.now()-t.now;for(let s of t.rooms)this.rooms.set(s.id,s);for(let{feed:s,...e}of t.agents)this.agents.set(e.id,e),this.feeds.set(e.id,s);for(let s of t.history??[])this.history.set(s.agent.id,s);this.version++,this.onReset?.()}apply(t){for(let s of t)switch(s.op){case"room":this.rooms.set(s.room.id,s.room);break;case"room-remove":this.rooms.delete(s.id);break;case"agent":this.agents.set(s.agent.id,s.agent);break;case"agent-remove":{this.agents.delete(s.id),this.feeds.delete(s.id);break}case"history":this.history.set(s.record.agent.id,s.record);break;case"history-remove":this.history.delete(s.id);break;case"history-truncated":this.historyTruncated=!0;break;case"feed":{let e=this.feeds.get(s.id)??[];e.push(s.entry),e.length>200&&e.splice(0,e.length-200),this.feeds.set(s.id,e);break}case"delegate":this.onDelegate?.(s.from,s.to,s.label);break}this.version++}serverNow(){return Date.now()-this.skew}setConnected(t){this.connected&&!t&&(this.disconnectedAt=this.serverNow()),t&&(this.disconnectedAt=void 0),this.connected=t,this.version++}observedNow(){return this.connected?this.serverNow():this.disconnectedAt??this.serverNow()}inactivityNow(){return this.connected?this.serverNow():this.disconnectedAt}detailAgent(t){return this.agents.get(t)??this.history.get(t)?.agent}hasSelection(t){return this.agents.has(t)||this.history.has(t)}age(t){return Date.now()-this.skew-t}roomAgents(t){return[...this.agents.values()].filter(s=>s.roomId===t)}roomBusy(t){return this.roomAgents(t).some(s=>s.status==="busy"||s.status==="retry"||s.waiting)}sortedRooms(){return[...this.rooms.values()].sort((t,s)=>s.updatedAt-t.updatedAt)}};function E(c,t,s){let e=document.createElement(c);return t&&(e.className=t),s!==void 0&&(e.textContent=s),e}var Ot=class{constructor(t,s,e,i){u(this,"root");u(this,"state");u(this,"nameOf");u(this,"onPick");u(this,"body");u(this,"roomId");u(this,"selected");u(this,"windowMinutes",60);this.root=t,this.state=s,this.nameOf=e,this.onPick=i;let n=E("div","tl-toolbar"),o=E("label","","Activity window "),r=E("select");r.setAttribute("aria-label","Activity window");for(let a of ke){let l=E("option","",a===120?"2 hours":`${a} minutes`);l.value=String(a),r.append(l)}r.value="60",r.onchange=()=>{this.windowMinutes=Number(r.value),this.render(this.roomId,this.selected)},o.append(r),n.append(o);for(let[a,l]of Object.entries(Ut)){let d=E("span","tl-key",a);d.style.setProperty("--c",l),n.append(d)}this.body=E("div"),this.root.replaceChildren(n,this.body)}render(t,s){this.roomId=t,this.selected=s;let e=t?[...this.state.history.values()].filter(d=>d.agent.roomId===t):[],i=this.state.observedNow(),n=this.windowMinutes*6e4,o=i-n,r=[],a=E("div","tl-axis"),l=this.windowMinutes===120?30*6e4:this.windowMinutes===60?15*6e4:5*6e4;for(let d=Math.ceil(o/l)*l;d<=i;d+=l){let f=E("span","tl-tick",new Date(d).toLocaleTimeString([],{hour:"2-digit",minute:"2-digit"}));f.style.left=`${(d-o)/n*100}%`,a.append(f)}r.push(a);for(let d of e.sort((f,b)=>(f.agent.parentId?1:0)-(b.agent.parentId?1:0)||f.firstObservedAt-b.firstObservedAt)){let f=d.agent,b=E("button","tl-row"+(f.id===s?" sel":""));b.dataset.sessionId=f.id,b.onclick=()=>this.onPick(f.id);let m=E("span","tl-who"),g=E("img","tl-ava");g.src=et(X(f.name,f.id));let x=Rt(d.intervals,o,i),k=E("span","tl-caption");k.append(E("span","",this.nameOf(f.id)??f.name),E("span","tl-totals",`${G(x.working)} work \\xB7 ${G(x.waiting)} wait`)),m.append(g,k),b.title=`${f.title||f.name}${d.archived?" \\xB7 archived (read-only)":""}${f.outcome?` \\xB7 ${f.outcome}`:""}${d.truncated?" \\xB7 earlier history truncated":""}`;let C=E("span","tl-lane");for(let M of qt(d.intervals,o,i)){let R=E("span","tl-bar "+M.state);R.style.left=`${(M.start-o)/n*100}%`,R.style.width=`${(M.end-M.start)/n*100}%`,R.style.setProperty("--c",Ut[M.state]),R.title=`${M.state} \\xB7 ${G(M.end-M.start)} \\xB7 ${new Date(M.start).toLocaleTimeString()}\\u2013${new Date(M.end).toLocaleTimeString()}`,C.append(R)}b.append(m,C),r.push(b)}e.length===0&&r.push(E("div","muted","No activity in this room yet.")),r.push(E("div","tl-note",`${this.state.historyTruncated?"Earlier history expired or truncated. ":""}Observed activity only \\xB7 up to 2 hours in memory${this.state.connected?"":" \\xB7 disconnected, times paused"}`)),O(this.body,r)}};var Pt=class{constructor(t,s,e,i,n,o){u(this,"state");u(this,"list");u(this,"count");u(this,"warning");u(this,"pick");u(this,"name");this.state=t,this.list=s,this.count=e,this.warning=i,this.pick=n,this.name=o}render(){let t=Me(this.state);this.count.textContent=String(t.length),this.warning.hidden=this.state.connected,this.warning.textContent="Disconnected \\u2014 showing last received state. Inactivity checks paused.";let s=t.map(e=>{let i=e.record.agent,n=document.createElement("button");n.className=`attention-row ${e.kind}`,n.dataset.sessionId=i.id,n.onclick=()=>this.pick(i.id);let o=document.createElement("strong");o.textContent=`${e.kind==="inactive"?"Inactive":e.kind==="failure"?"Failed":e.kind==="question"?"Question":"Approval"} \\xB7 ${this.name(i.id)??i.name}`;let r=document.createElement("span");r.className="attention-context";let a=this.state.rooms.get(i.roomId),l=a?.directory.replace(/[\\\\/]+$/,"").split(/[\\\\/]/).pop();r.textContent=`${l?l+" \\xB7 ":""}${a?.title??i.title} \\xB7 ${G(this.state.observedNow()-e.since)}`;let d=document.createElement("span");return d.textContent=e.text,n.append(o,r,d),n});if(s.length)O(this.list,s);else{let e=document.createElement("div");e.className="muted",e.textContent=this.state.connected?"Nothing needs attention.":"Waiting for connection\\u2026",O(this.list,[e])}}};var gt={get(c){try{return localStorage.getItem("po:"+c)??void 0}catch{return}},set(c,t){try{t===void 0?localStorage.removeItem("po:"+c):localStorage.setItem("po:"+c,t)}catch{}}},_=c=>document.getElementById(c),L=new Dt,D=new Lt(_("office"),L),ee=_("follow"),us=_("show-all"),bs=_("threads"),_e=_("timeline-toggle"),We=_("building"),ms=_("timeline"),$t=_("conn"),Nt=_("attention");Nt.open=!matchMedia("(max-width: 860px)").matches;_("attention-button").onclick=()=>{Nt.open=!0,Nt.scrollIntoView({block:"nearest",behavior:"smooth"}),Nt.querySelector("summary")?.focus()};var Bt=new vt(fetch,()=>q=!0);Bt.refresh();var H=gt.get("room"),F,He=-1,q=!0,ze=new URLSearchParams(location.search),se=(c,t,s,e)=>{c.checked=(ze.get(t)??gt.get(t)??(s?"1":"0"))==="1",e(c.checked),c.onchange=()=>{gt.set(t,c.checked?"1":"0"),e(c.checked),q=!0}};se(ee,"follow",!0,()=>{});se(bs,"threads",!1,c=>D.showThreads=c);se(_e,"timeline",!1,c=>document.body.classList.toggle("with-timeline",c));us.onchange=()=>q=!0;We.onclick=()=>D.setMode(D.mode==="building"?"office":"building");D.onModeChange=c=>We.classList.toggle("active",c==="building");ze.get("view")==="building"&&D.setMode("building");function ie(c){H=c,gt.set("room",c),ee.checked=!1,gt.set("follow","0"),F=void 0,q=!0}var ne=c=>{F=c,q=!0},Ue=new At(L,{selectRoom:ie,select:ne,control:c=>Bt.send(c),caps:()=>Bt.caps,workerName:c=>D.workerName(c),personInfo:c=>D.personInfo(c),roster:()=>D.roster()}),qe=c=>Se(L,c,ie,ne),ys=new Ot(ms,L,c=>D.workerName(c),qe),gs=new Pt(L,_("attention-list"),_("attention-count"),_("connection-warning"),qe,c=>D.workerName(c));D.onSelect=ne;D.onPickRoom=ie;function xs(){let c=Ue.visibleRooms(H);if(ee.checked){let t=H&&L.rooms.has(H)?H:void 0,s=c.find(i=>L.roomBusy(i.id)),e=t&&L.roomBusy(t)?t:s?.id??t??c[0]?.id;e!==H&&(H=e,F=void 0)}else(!H||!L.rooms.has(H))&&(H=c[0]?.id);D.setRoom(H),F&&!F.startsWith("p:")&&!L.hasSelection(F)&&(F=void 0),D.selected=F&&(F.startsWith("p:")||L.agents.has(F))?F:void 0}setInterval(()=>{!q&&He===L.version||(xs(),D.syncNow(),Ue.render(H,F),gs.render(),_e.checked&&ys.render(H,F),He=L.version,q=!1)},250);setInterval(()=>q=!0,2e3);var Fe=!1;function vs(){fetch("api/state").then(t=>t.ok?t.json():Promise.reject(t.status)).then(t=>{Fe||(L.load(t),D.reset(),q=!0)}).catch(()=>{});let c=new EventSource("api/events");c.addEventListener("snapshot",t=>{Bt.refresh(),Fe=!0,L.load(JSON.parse(t.data)),L.setConnected(!0),D.reset(),$t.className="conn ok",$t.title="connected",q=!0}),c.addEventListener("ops",t=>L.apply(JSON.parse(t.data))),c.onerror=()=>{L.setConnected(!1),q=!0,$t.className="conn bad",$t.title="disconnected \\u2013 reconnecting\\u2026"}}vs();})();\n';

// src/config.ts
import { readFileSync } from "node:fs";
import { homedir } from "node:os";
import { join } from "node:path";
var str = (v) => typeof v === "string" && v.trim() ? v.trim() : void 0;
var list = (v) => {
  if (Array.isArray(v)) return v.map(String).map((s2) => s2.trim()).filter(Boolean);
  const s = str(v);
  return s ? s.split(",").map((x) => x.trim()).filter(Boolean) : void 0;
};
var flag = (v) => {
  if (typeof v === "boolean") return v;
  const s = str(v)?.toLowerCase();
  return s === void 0 ? void 0 : ["1", "true", "yes", "on"].includes(s);
};
function opencodeConfigDir(env = process.env) {
  return join(str(env.XDG_CONFIG_HOME) ?? join(homedir(), ".config"), "opencode");
}
var CONFIG_FILE = "pixel-office.json";
function readConfigFile(env = process.env) {
  try {
    const parsed = JSON.parse(readFileSync(join(opencodeConfigDir(env), CONFIG_FILE), "utf8"));
    return parsed && typeof parsed === "object" && !Array.isArray(parsed) ? parsed : {};
  } catch {
    return {};
  }
}
function loadConfig(opts = {}, env = process.env, file = readConfigFile(env)) {
  const port = Number(env.PIXEL_OFFICE_PORT ?? opts.port ?? file.port ?? 4777);
  return {
    port: Number.isInteger(port) && port > 0 && port < 65536 ? port : 4777,
    host: str(env.PIXEL_OFFICE_HOST) ?? str(opts.host) ?? str(file.host) ?? "127.0.0.1",
    token: str(env.PIXEL_OFFICE_TOKEN) ?? str(opts.token) ?? str(file.token),
    allowedHosts: list(env.PIXEL_OFFICE_ALLOWED_HOSTS) ?? list(opts.allowedHosts) ?? list(file.allowedHosts) ?? [],
    debug: flag(env.PIXEL_OFFICE_DEBUG) ?? flag(opts.debug) ?? flag(file.debug) ?? false
  };
}

// src/server.ts
import { createServer } from "node:http";
import { randomBytes, timingSafeEqual } from "node:crypto";
var INGEST_HEADER = "x-pixel-office";
var COOKIE = "po_token";
var MAX_BODY = 5 * 1024 * 1024;
var SECURITY_HEADERS = {
  "x-content-type-options": "nosniff",
  "referrer-policy": "no-referrer",
  "x-frame-options": "DENY"
};
var CSP = "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; font-src 'self' data:; img-src 'self' data:; connect-src 'self'";
var LOOPBACK_NAMES = /* @__PURE__ */ new Set(["localhost", "127.0.0.1", "[::1]"]);
var IPV4 = /^\d{1,3}(\.\d{1,3}){3}$/;
function hostName(header) {
  const h = (header ?? "").trim().toLowerCase();
  if (h.startsWith("[")) return h.slice(0, h.indexOf("]") + 1);
  return h.replace(/:\d+$/, "");
}
function hostAllowed(header, opts) {
  if (opts.token) return true;
  const host = hostName(header);
  if (!host) return false;
  if (LOOPBACK_NAMES.has(host) || IPV4.test(host) || host.startsWith("[") && host.endsWith("]")) return true;
  return (opts.allowedHosts ?? []).some((h) => h.toLowerCase() === host);
}
function safeEqual(a, b) {
  const x = Buffer.from(a);
  const y = Buffer.from(b);
  return x.length === y.length && timingSafeEqual(x, y);
}
function readCookie(req, name) {
  for (const part of (req.headers.cookie ?? "").split(";")) {
    const [k, ...v] = part.trim().split("=");
    if (k === name) return decodeURIComponent(v.join("="));
  }
}
var isLoopback = (addr) => !!addr && (addr === "::1" || addr.startsWith("127.") || addr === "::ffff:127.0.0.1");
function isControl(body) {
  return !!body && typeof body.sessionID === "string" && !!body.sessionID && (body.action === "interrupt" || body.action === "permission" && typeof body.requestID === "string" && ["once", "always", "reject"].includes(body.decision));
}
function isForwarder(value) {
  return !!value && typeof value.id === "string" && value.id.length <= 128 && Number.isInteger(value.port) && value.port > 0 && value.port < 65536 && typeof value.token === "string" && /^[a-f0-9]{64}$/.test(value.token);
}
var ControlRelay = class {
  server;
  controller;
  token = randomBytes(32).toString("hex");
  id = randomBytes(16).toString("hex");
  constructor(controller) {
    this.controller = controller;
  }
  async listen() {
    const server2 = createServer((req, res) => {
      const reply = (code, body = "") => {
        res.writeHead(code, { ...SECURITY_HEADERS, "content-type": "text/plain", "cache-control": "no-store" });
        res.end(body);
      };
      void (async () => {
        const bearer = req.headers.authorization?.replace(/^Bearer\s+/i, "") ?? "";
        if (!isLoopback(req.socket.remoteAddress) || !safeEqual(bearer, this.token)) return reply(401, "unauthorized");
        if (req.headers[INGEST_HEADER] !== "control") return reply(403, "missing control header");
        if (req.method !== "POST" || req.url !== "/") return reply(405);
        let body;
        try {
          body = JSON.parse(await readBody(req));
        } catch {
          return reply(400, "bad request");
        }
        if (!isControl(body)) return reply(400, "bad request");
        try {
          await this.controller(body);
          reply(200);
        } catch (err) {
          reply(502, String(err));
        }
      })().catch(() => {
        if (!res.headersSent) reply(500);
        else res.end();
      });
    });
    await new Promise((resolve, reject) => {
      server2.once("error", reject);
      server2.listen(0, "127.0.0.1", () => {
        server2.off("error", reject);
        resolve();
      });
    });
    this.server = server2;
    const address = server2.address();
    if (!address || typeof address === "string") throw new Error("relay has no port");
    return { id: this.id, token: this.token, port: address.port };
  }
  async close() {
    const server2 = this.server;
    this.server = void 0;
    if (server2) {
      server2.closeAllConnections();
      await new Promise((resolve) => server2.close(() => resolve()));
    }
  }
};
var Hub = class {
  store;
  opts;
  clients = /* @__PURE__ */ new Set();
  server;
  timers = [];
  /** per-process secret embedded in the page; control requests must echo it (blocks cross-site POSTs) */
  nonce = randomBytes(16).toString("hex");
  controller;
  constructor(store, opts) {
    this.store = store;
    this.opts = opts;
  }
  setController(c) {
    this.controller = c;
  }
  /**
   * Writes from the UI (permission replies, stop) are allowed with a token, or without one only when
   * the server listens on loopback and the request names a loopback host (no DNS rebinding).
   */
  controlAllowed(req) {
    if (!this.controller) return { ok: false, reason: "host API has no controls" };
    if (this.opts.token) return { ok: true };
    const loopbackBind = this.opts.host === "127.0.0.1" || this.opts.host === "localhost" || this.opts.host === "::1";
    if (!loopbackBind) return { ok: false, reason: "set PIXEL_OFFICE_TOKEN to control over the network" };
    if (!LOOPBACK_NAMES.has(hostName(req.headers.host))) return { ok: false, reason: "localhost only" };
    return { ok: true };
  }
  get clientCount() {
    return this.clients.size;
  }
  get port() {
    const address = this.server?.address();
    return address && typeof address !== "string" ? address.port : this.opts.port;
  }
  ingest(ev) {
    this.broadcast(this.store.apply(ev));
  }
  broadcast(ops) {
    if (!ops.length || !this.clients.size) return;
    const msg = `event: ops
data: ${JSON.stringify(ops)}

`;
    for (const c of this.clients) c.write(msg);
  }
  listen() {
    return new Promise((resolve, reject) => {
      const server2 = createServer((req, res) => {
        this.handle(req, res).catch(() => {
          if (!res.headersSent) res.writeHead(500);
          res.end();
        });
      });
      server2.once("error", reject);
      server2.listen(this.opts.port, this.opts.host, () => {
        server2.off("error", reject);
        server2.on("error", () => {
        });
        this.server = server2;
        this.timers.push(
          setInterval(() => this.broadcast(this.store.tick()), 250),
          setInterval(() => {
            for (const c of this.clients) c.write(": ping\n\n");
          }, 15e3)
        );
        for (const t of this.timers) t.unref?.();
        resolve();
      });
    });
  }
  async close() {
    for (const t of this.timers) clearInterval(t);
    this.timers = [];
    for (const c of this.clients) c.end();
    this.clients.clear();
    const s = this.server;
    this.server = void 0;
    if (s) await new Promise((r) => s.close(() => r()));
  }
  authorized(req, url) {
    const token = this.opts.token;
    if (!token) return true;
    const bearer = req.headers.authorization?.replace(/^Bearer\s+/i, "");
    const given = url.searchParams.get("token") ?? bearer ?? readCookie(req, COOKIE);
    return !!given && safeEqual(given, token);
  }
  async handle(req, res) {
    const url = new URL(req.url ?? "/", "http://x");
    const path = url.pathname.replace(/\/+$/, "") || "/";
    if (!hostAllowed(req.headers.host, this.opts)) {
      return this.send(res, 421, "text/plain; charset=utf-8", "Host not allowed \u2013 set a token or add the name to allowedHosts.");
    }
    if (path === "/api/control" && req.method === "POST") {
      if (!this.authorized(req, url)) return this.send(res, 401, "text/plain", "unauthorized");
      const nonce = req.headers["x-po-nonce"];
      if (typeof nonce !== "string" || !safeEqual(nonce, this.nonce)) return this.send(res, 403, "text/plain", "bad nonce");
      const allowed = this.controlAllowed(req);
      if (!allowed.ok) return this.send(res, 403, "text/plain", allowed.reason ?? "forbidden");
      const body = JSON.parse(await readBody(req) || "{}");
      if (!isControl(body)) {
        return this.send(res, 400, "text/plain", "bad request");
      }
      try {
        await this.controller(body);
        return this.send(res, 200, "application/json", JSON.stringify({ ok: true }));
      } catch (err) {
        return this.send(res, 502, "application/json", JSON.stringify({ ok: false, error: String(err) }));
      }
    }
    if (path === "/api/ingest" && req.method === "POST") {
      const ok = this.opts.token ? this.authorized(req, url) : isLoopback(req.socket.remoteAddress);
      if (!ok) return this.send(res, 401, "text/plain", "unauthorized");
      if (req.headers[INGEST_HEADER] !== "ingest") return this.send(res, 403, "text/plain", "missing ingest header");
      const body = await readBody(req);
      const payload = JSON.parse(body || "{}");
      const events = payload.events ?? [];
      if (!Array.isArray(events)) return this.send(res, 400, "text/plain", "bad events");
      if (payload.owner !== void 0) {
        if (!isLoopback(req.socket.remoteAddress) || !isForwarder(payload.owner) || !Array.isArray(payload.sessions) || !payload.sessions.every((id) => typeof id === "string")) {
          return this.send(res, 400, "text/plain", "bad owner");
        }
        this.opts.onForward?.(payload.owner, payload.sessions);
      }
      for (const ev of events) this.ingest(ev);
      return this.send(res, 204, "text/plain", "");
    }
    if (!this.authorized(req, url)) {
      return this.send(res, 401, "text/html; charset=utf-8", UNAUTHORIZED_PAGE);
    }
    if (this.opts.token && url.searchParams.has("token") && req.method === "GET") {
      url.searchParams.delete("token");
      const q = url.searchParams.toString();
      res.writeHead(302, {
        ...SECURITY_HEADERS,
        "set-cookie": `${COOKIE}=${encodeURIComponent(this.opts.token)}; HttpOnly; SameSite=Strict; Path=/; Max-Age=31536000`,
        location: (req.url ?? "/").split("?")[0] + (q ? "?" + q : "")
      });
      return res.end();
    }
    if (req.method !== "GET") return this.send(res, 405, "text/plain", "method not allowed");
    switch (path) {
      case "/":
      case "/index.html":
        return this.send(res, 200, "text/html; charset=utf-8", this.opts.html.replace("</head>", `<meta name="po-nonce" content="${this.nonce}" /></head>`), {
          "content-security-policy": CSP
        });
      case "/app.js":
        return this.send(res, 200, "text/javascript; charset=utf-8", this.opts.js);
      case "/api/caps": {
        const c = this.controlAllowed(req);
        return this.send(res, 200, "application/json", JSON.stringify({ control: c.ok, reason: c.reason, nonce: c.ok ? this.nonce : void 0 }));
      }
      case "/api/state":
        return this.send(res, 200, "application/json", JSON.stringify(this.store.snapshot()));
      case "/api/events":
        return this.stream(req, res);
      case "/healthz":
        return this.send(res, 200, "text/plain", "ok");
    }
    return this.send(res, 404, "text/plain", "not found");
  }
  stream(req, res) {
    res.writeHead(200, {
      ...SECURITY_HEADERS,
      "content-type": "text/event-stream",
      "cache-control": "no-cache, no-transform",
      connection: "keep-alive",
      "x-accel-buffering": "no"
    });
    res.write(`retry: 3000

event: snapshot
data: ${JSON.stringify(this.store.snapshot())}

`);
    this.clients.add(res);
    req.on("close", () => this.clients.delete(res));
  }
  send(res, status, type, body, extra = {}) {
    res.writeHead(status, { ...SECURITY_HEADERS, "content-type": type, "cache-control": "no-store", ...extra });
    res.end(body);
  }
};
function readBody(req) {
  return new Promise((resolve, reject) => {
    let size = 0;
    const chunks = [];
    req.on("data", (c) => {
      size += c.length;
      if (size > MAX_BODY) {
        reject(new Error("body too large"));
        req.destroy();
        return;
      }
      chunks.push(c);
    });
    req.on("end", () => resolve(Buffer.concat(chunks).toString("utf8")));
    req.on("error", reject);
  });
}
var UNAUTHORIZED_PAGE = `<!doctype html><meta charset="utf-8"><title>Pixel Office</title>
<body style="background:#16121f;color:#e9e4ff;font:16px monospace;display:grid;place-items:center;height:100vh;margin:0">
<div>\u{1F512} Token required. Open the URL with <code>?token=\u2026</code> (PIXEL_OFFICE_TOKEN).</div></body>`;

// src/store.ts
var FEED_MAX = 200;
var SNAPSHOT_FEED = 60;
var SNIPPET_LEN = 90;
var EMIT_EVERY = 250;
var ROOM_TOUCH_EVERY = 5e3;
var DONE_TTL = 6e4;
var HISTORY_TTL = 2 * 60 * 6e4;
var MAX_ARCHIVED = 1e3;
var MAX_CLOSED_INTERVALS = 1e4;
var MAX_SEEN = 2e3;
var MAX_ROLES = 5e3;
var WRITE_TOOL = /^(edit|write|patch|apply_patch|multiedit|multi_edit|str_replace|create_file)$/i;
var MAX_FILES = 50;
var str2 = (v) => typeof v === "string" && v ? v : void 0;
var oneLine = (s) => s.replace(/\s+/g, " ").trim();
function head(text, n) {
  const t = oneLine(text);
  return t.length > n ? t.slice(0, n - 1) + "\u2026" : t;
}
function tail(text, n = SNIPPET_LEN) {
  const t = oneLine(text);
  return t.length > n ? "\u2026" + t.slice(-(n - 1)) : t;
}
var basename = (p) => p.replace(/[\\/]+$/, "").split(/[\\/]/).pop() || p;
function nameFromTitle(title) {
  if (!title) return;
  const m = title.match(/@([\w.-]+)/) ?? title.match(/\(([\w.-]+)\s+(?:sub)?agent\)/i);
  return m?.[1];
}
function summarizeInput(input) {
  if (!input || typeof input !== "object") return "";
  const rec = input;
  for (const k of ["description", "filePath", "path", "pattern", "command", "url", "query", "prompt"]) {
    const v = rec[k];
    if (typeof v === "string" && v) return /path/i.test(k) ? basename(v) : head(v, 60);
  }
  return "";
}
var DELEGATION = /^(task|subagent|delegate|background_task|call_omo_agent|spawn)/i;
function delegationTarget(tool, input) {
  if (!DELEGATION.test(tool) || !input || typeof input !== "object") return;
  const rec = input;
  const t = rec.subagent_type ?? rec.agent ?? rec.subagent ?? rec.category;
  return typeof t === "string" && t ? t : void 0;
}
var Store = class {
  rooms = /* @__PURE__ */ new Map();
  entries = /* @__PURE__ */ new Map();
  parents = /* @__PURE__ */ new Map();
  names = /* @__PURE__ */ new Map();
  roles = /* @__PURE__ */ new Map();
  clock;
  changed = /* @__PURE__ */ new Set();
  historyTruncated = false;
  lastHistoryPrune = -Infinity;
  constructor(clock = Date.now) {
    this.clock = clock;
  }
  knowParent(id, parentID) {
    if (parentID) this.parents.set(id, parentID);
  }
  has(id) {
    const entry = this.entries.get(id);
    return !!entry && !entry.archived;
  }
  agent(id) {
    const entry = this.entries.get(id);
    return entry && !entry.archived ? entry.agent : void 0;
  }
  snapshot() {
    return {
      rooms: [...this.rooms.values()].map((r) => ({ ...r })),
      agents: [...this.entries.values()].filter((e) => !e.archived).map((e) => ({ ...e.agent, feed: e.feed.slice(-SNAPSHOT_FEED) })),
      now: this.clock(),
      history: [...this.entries.values()].map((e) => this.activityRecord(e)),
      historyTruncated: this.historyTruncated
    };
  }
  apply(ev) {
    const ops = [];
    this.changed.clear();
    const p = ev?.properties ?? {};
    try {
      switch (ev?.type) {
        case "session.created":
        case "session.updated":
          if (p.info?.id) this.upsertSession(p.info, ops, ev.type === "session.created");
          break;
        case "session.deleted":
          if (p.info?.id) this.removeSession(p.info.id, ops);
          break;
        case "session.status": {
          const t = p.status?.type;
          if (!p.sessionID || !t) break;
          const s = t === "busy" ? "busy" : t === "retry" ? "retry" : "idle";
          this.setStatus(p.sessionID, s, ops, t === "retry" ? p.status?.message : void 0);
          break;
        }
        case "session.idle":
          if (p.sessionID) this.setStatus(p.sessionID, "idle", ops);
          break;
        case "session.error":
          this.onError(p, ops);
          break;
        case "session.compacted":
          if (p.sessionID) this.log(this.ensure(p.sessionID, ops), "status", "context compacted", ops);
          break;
        case "message.updated":
          this.onMessage(p.info, ops);
          break;
        case "message.part.updated":
          this.onPart(p.part, ops);
          break;
        case "todo.updated":
          this.onTodos(p, ops);
          break;
        case "permission.updated":
        case "permission.asked": {
          if (!p.sessionID) break;
          const pats = Array.isArray(p.patterns) ? p.patterns : p.pattern ? [p.pattern].flat() : [];
          const title = String(p.title ?? p.permission ?? p.type ?? "permission");
          const detail = pats.length ? head(pats.map(String).join(", "), 200) : void 0;
          this.setWaiting(p.sessionID, true, title, ops, { kind: "permission", id: str2(p.id) ?? str2(p.requestID), title, detail });
          break;
        }
        case "question.asked": {
          if (!p.sessionID) break;
          const q = Array.isArray(p.questions) ? p.questions[0] : void 0;
          const title = String(p.title ?? q?.question ?? q?.header ?? "question");
          const raw = p.options ?? q?.options;
          const options = Array.isArray(raw) ? raw.map((o) => String(o?.label ?? o)).filter(Boolean).slice(0, 8) : void 0;
          this.setWaiting(p.sessionID, true, title, ops, { kind: "question", id: str2(p.id) ?? str2(p.requestID), title, options });
          break;
        }
        case "permission.replied":
        case "question.replied":
        case "question.rejected":
          if (p.sessionID) this.setWaiting(p.sessionID, false, "", ops);
          break;
      }
    } catch {
    }
    const emitted = new Set(ops.filter((o) => o.op === "agent").map((o) => o.agent.id));
    for (const e of this.changed) {
      if (this.entries.get(e.agent.id) !== e) continue;
      const transition = this.recordActivity(e);
      this.emitHistory(e, ops, transition || emitted.has(e.agent.id));
    }
    this.changed.clear();
    return ops;
  }
  /** Flush throttled updates and prune finished subagents. Call ~every 250ms. */
  tick() {
    const now = this.clock();
    const ops = [];
    for (const e of this.entries.values()) {
      const a = e.agent;
      if (!e.archived && a.status === "done" && a.doneAt !== void 0 && now - a.doneAt > DONE_TTL) {
        e.archived = true;
        e.msgs.clear();
        e.seen.clear();
        e.toolPaths.clear();
        ops.push({ op: "agent-remove", id: a.id });
        this.emitHistory(e, ops, true);
      }
      if (e.dirty && now - e.lastEmit >= EMIT_EVERY) this.emit(e, ops);
      if (e.historyDirty) this.emitHistory(e, ops);
    }
    if (now - this.lastHistoryPrune >= 1e3) {
      this.pruneHistory(now, ops);
      this.lastHistoryPrune = now;
    }
    this.changed.clear();
    return ops;
  }
  // ---- sessions ----
  rootOf(id) {
    let cur = id;
    for (let i = 0; i < 32; i++) {
      const p = this.parents.get(cur);
      if (!p) break;
      cur = p;
    }
    return cur;
  }
  ensure(id, ops) {
    const e = this.entries.get(id) ?? this.upsertSession({ id }, ops, false);
    this.touch(e);
    return e;
  }
  upsertSession(info, ops, created) {
    const now = this.clock();
    if (info.parentID) this.parents.set(info.id, info.parentID);
    const parentId = this.parents.get(info.id);
    const roomId = this.rootOf(info.id);
    if (parentId && this.rooms.has(info.id)) {
      this.rooms.delete(info.id);
      ops.push({ op: "room-remove", id: info.id });
    }
    if (!parentId) {
      const prev = this.rooms.get(info.id);
      const room = {
        id: info.id,
        title: info.title || prev?.title || "Session",
        directory: info.directory || prev?.directory || "",
        createdAt: prev?.createdAt ?? info.time?.created ?? now,
        updatedAt: now
      };
      if (!prev || prev.title !== room.title || prev.directory !== room.directory) {
        this.rooms.set(room.id, room);
        ops.push({ op: "room", room: { ...room } });
      }
    } else if (!this.rooms.has(roomId)) {
      const room = { id: roomId, title: "Session", directory: info.directory ?? "", createdAt: now, updatedAt: now };
      this.rooms.set(roomId, room);
      ops.push({ op: "room", room: { ...room } });
    }
    const given = info.agent || nameFromTitle(info.title);
    if (given) this.names.set(info.id, given);
    let e = this.entries.get(info.id);
    const fresh = !e;
    if (!e) {
      const name = given ?? this.names.get(info.id);
      e = {
        agent: {
          id: info.id,
          roomId,
          parentId,
          name: name ?? (parentId ? "subagent" : "orchestrator"),
          title: info.title ?? "",
          status: "idle",
          waiting: false,
          todos: [],
          files: [],
          edits: 0,
          tokens: 0,
          cost: 0,
          createdAt: info.time?.created ?? now,
          updatedAt: now,
          lastActivityAt: now
        },
        feed: [],
        named: !!name,
        dirty: false,
        lastEmit: 0,
        todoSummary: "",
        msgs: /* @__PURE__ */ new Map(),
        seen: /* @__PURE__ */ new Set(),
        toolPaths: /* @__PURE__ */ new Map(),
        firstObservedAt: now,
        intervals: [],
        archived: false,
        truncated: false,
        historyDirty: true,
        historyLastEmit: -Infinity,
        historyUrgent: true
      };
      this.entries.set(info.id, e);
    } else {
      const a = e.agent;
      if (info.title) a.title = info.title;
      if (given) {
        a.name = given;
        e.named = true;
      } else if (!e.named && parentId && a.name === "orchestrator") {
        a.name = "subagent";
      }
      a.parentId = parentId;
      a.roomId = roomId;
    }
    if (parentId) {
      for (const other of this.entries.values()) {
        if (other !== e && other.agent.roomId === info.id) {
          other.agent.roomId = this.rootOf(other.agent.id);
          this.emit(other, ops);
        }
      }
    }
    this.touch(e);
    this.emit(e, ops);
    if (fresh && parentId && created) {
      const parent = this.entries.get(parentId);
      if (parent) this.log(parent, "spawn", `\u2192 @${e.agent.name} started`, ops);
      ops.push({ op: "delegate", from: parentId, to: info.id, label: e.agent.name });
    }
    return e;
  }
  removeSession(id, ops) {
    if (this.rooms.has(id)) {
      this.rooms.delete(id);
      for (const e of [...this.entries.values()]) {
        if (e.agent.roomId === id) {
          this.entries.delete(e.agent.id);
          ops.push({ op: "agent-remove", id: e.agent.id });
          ops.push({ op: "history-remove", id: e.agent.id });
          this.parents.delete(e.agent.id);
          this.names.delete(e.agent.id);
        }
      }
      ops.push({ op: "room-remove", id });
      return;
    }
    if (this.entries.delete(id)) {
      ops.push({ op: "agent-remove", id }, { op: "history-remove", id });
    }
    this.parents.delete(id);
    this.names.delete(id);
  }
  // ---- status ----
  setStatus(id, s, ops, msg) {
    const e = this.ensure(id, ops);
    const a = e.agent;
    const prev = a.status;
    let next = s;
    const clearedAsk = s === "idle" && (a.waiting || !!a.ask);
    if (s === "idle") {
      a.waiting = false;
      a.ask = void 0;
      a.waitingSince = void 0;
      a.outcome = a.failure ? "failed" : a.outcome === "interrupted" ? "interrupted" : "completed";
      a.completedAt ??= this.clock();
      if (a.parentId) next = "done";
      else if (prev === "error") next = "error";
    }
    if (s === "busy") {
      e.archived = false;
      a.failure = void 0;
      a.outcome = void 0;
      a.completedAt = void 0;
    }
    if (s === "retry") e.archived = false;
    if (next === prev) {
      if (clearedAsk) this.emit(e, ops);
      return;
    }
    a.status = next;
    if (next === "done") {
      a.doneAt = this.clock();
      this.log(e, "status", "done", ops);
    } else {
      a.doneAt = void 0;
    }
    if (next === "retry") this.log(e, "status", msg ? `Retry: ${head(String(msg), 100)}` : "Retry", ops);
    if (next === "busy" && prev === "done") this.log(e, "status", "active again", ops);
    this.emit(e, ops);
  }
  setWaiting(id, waiting, what, ops, ask) {
    const e = this.ensure(id, ops);
    const a = e.agent;
    if (a.waiting === waiting && !ask && (waiting || !a.ask)) return;
    if (waiting && (!a.waiting || ask?.id !== a.ask?.id || ask?.kind !== a.ask?.kind)) a.waitingSince = this.clock();
    if (!waiting) a.waitingSince = void 0;
    if (waiting && (!a.waiting || ask?.id !== a.ask?.id)) this.log(e, "ask", `waiting: ${head(what, 120)}`, ops);
    a.waiting = waiting;
    a.ask = waiting ? ask : void 0;
    this.emit(e, ops);
  }
  onError(p, ops) {
    if (!p.sessionID) return;
    const e = this.ensure(p.sessionID, ops);
    const err = p.error ?? {};
    if (err.name === "MessageAbortedError") {
      e.agent.outcome = "interrupted";
      this.log(e, "status", "aborted", ops);
      this.setStatus(p.sessionID, "idle", ops);
      return;
    }
    const msg = err.data?.message ?? err.message ?? err.name ?? "error";
    e.agent.failure = { at: this.clock(), message: head(String(msg), 200) };
    e.agent.outcome = "failed";
    e.agent.waiting = false;
    e.agent.ask = void 0;
    e.agent.waitingSince = void 0;
    this.log(e, "error", head(String(msg), 200), ops);
    if (e.agent.status !== "error") {
      e.agent.status = "error";
      this.emit(e, ops);
    }
  }
  // ---- messages & parts ----
  onMessage(info, ops) {
    if (!info?.sessionID) return;
    const e = this.ensure(info.sessionID, ops);
    const a = e.agent;
    if (info.id && info.role) {
      this.roles.set(info.id, info.role);
      if (this.roles.size > MAX_ROLES) this.roles.delete(this.roles.keys().next().value);
    }
    let changed = false;
    const name = info.agent || info.mode;
    if (typeof name === "string" && name && name !== a.name) {
      a.name = name;
      e.named = true;
      this.names.set(a.id, name);
      changed = true;
    }
    if (info.role === "assistant" && info.id) {
      if (info.modelID && info.modelID !== a.model) {
        a.model = info.modelID;
        changed = true;
      }
      const t = info.tokens;
      const tokens = t ? (t.input ?? 0) + (t.output ?? 0) + (t.reasoning ?? 0) : 0;
      e.msgs.set(info.id, { tokens, cost: info.cost ?? 0 });
      let tt = 0;
      let cc = 0;
      for (const m of e.msgs.values()) {
        tt += m.tokens;
        cc += m.cost;
      }
      if (tt !== a.tokens || cc !== a.cost) {
        a.tokens = tt;
        a.cost = cc;
        changed = true;
      }
    }
    if (changed) this.emit(e, ops, true);
  }
  onPart(part, ops) {
    if (!part?.sessionID) return;
    const e = this.ensure(part.sessionID, ops);
    const now = this.clock();
    switch (part.type) {
      case "tool":
        this.onTool(e, part, ops);
        break;
      case "text": {
        if (part.synthetic || part.ignored || typeof part.text !== "string" || !part.text.trim()) break;
        if (this.roles.get(part.messageID) === "user") {
          if (this.markSeen(e, "u:" + part.id)) this.log(e, "prompt", head(part.text, 240), ops);
          break;
        }
        e.agent.snippet = { text: tail(part.text), kind: "text", at: now };
        if (part.time?.end && this.markSeen(e, "x:" + part.id)) this.log(e, "text", head(part.text, 240), ops);
        this.emit(e, ops, true);
        break;
      }
      case "reasoning": {
        if (typeof part.text !== "string" || !part.text.trim()) break;
        e.agent.snippet = { text: tail(part.text), kind: "think", at: now };
        if (part.time?.end && this.markSeen(e, "r:" + part.id)) this.log(e, "think", head(part.text, 160), ops);
        this.emit(e, ops, true);
        break;
      }
      case "subtask":
        if (this.markSeen(e, "s:" + part.id)) {
          const what = head(String(part.description ?? part.prompt ?? ""), 120);
          this.log(e, "spawn", `\u2192 @${part.agent ?? "subagent"}${what ? ": " + what : ""}`, ops);
        }
        break;
    }
  }
  onTool(e, part, ops) {
    const st = part.state ?? {};
    const state = st.status ?? "pending";
    const name = String(part.tool ?? "tool");
    const key = String(part.callID ?? part.id);
    const target = delegationTarget(name, st.input);
    const desc = typeof st.input?.description === "string" ? st.input.description : "";
    const input = st.input ?? {};
    const path = str2(input.filePath) ?? str2(input.path) ?? str2(input.file_path) ?? str2(input.file);
    if (path) {
      e.toolPaths.set(key, path);
      if (e.toolPaths.size > 500) e.toolPaths.delete(e.toolPaths.keys().next().value);
    }
    if (WRITE_TOOL.test(name) && state === "completed" && this.markSeen(e, "w:" + key)) {
      const a = e.agent;
      a.edits++;
      const fp = e.toolPaths.get(key);
      if (fp) {
        a.files = [...a.files.filter((x) => x !== fp), fp].slice(-MAX_FILES);
      }
    }
    const prev = e.agent.tool;
    const title = target ? `\u2192 @${target}${desc ? ": " + head(desc, 50) : ""}` : st.title || summarizeInput(st.input) || (prev?.callId === key ? prev.title : "");
    const changed = !prev || prev.callId !== key || prev.state !== state;
    e.agent.tool = { name, title: head(String(title), 80), state, callId: key, at: this.clock() };
    if (state !== "pending" && this.markSeen(e, "t:" + key)) {
      this.log(e, "tool", `${name}${title ? " \xB7 " + head(String(title), 120) : ""}`, ops);
    }
    if (state === "error" && this.markSeen(e, "e:" + key)) {
      this.log(e, "error", `${name}: ${head(String(st.error ?? "error"), 160)}`, ops);
    }
    this.emit(e, ops, !changed);
  }
  onTodos(p, ops) {
    if (!p.sessionID) return;
    const e = this.ensure(p.sessionID, ops);
    const todos = Array.isArray(p.todos) ? p.todos : [];
    e.agent.todos = todos.map((t) => ({
      content: String(t.content ?? ""),
      status: String(t.status ?? "pending"),
      priority: t.priority ? String(t.priority) : void 0
    }));
    const done = e.agent.todos.filter((t) => t.status === "completed").length;
    const summary = `${done}/${e.agent.todos.length}`;
    if (summary !== e.todoSummary) {
      e.todoSummary = summary;
      this.log(e, "todo", `todos ${summary} done`, ops);
    }
    this.emit(e, ops);
  }
  // ---- helpers ----
  markSeen(e, key) {
    if (e.seen.has(key)) return false;
    e.seen.add(key);
    if (e.seen.size > MAX_SEEN) e.seen.delete(e.seen.values().next().value);
    return true;
  }
  log(e, kind, text, ops) {
    this.changed.add(e);
    const entry = { ts: this.clock(), kind, text };
    e.feed.push(entry);
    if (e.feed.length > FEED_MAX) e.feed.splice(0, e.feed.length - FEED_MAX);
    ops.push({ op: "feed", id: e.agent.id, entry });
  }
  emit(e, ops, soft = false) {
    this.changed.add(e);
    e.historyDirty = true;
    if (!soft) e.historyUrgent = true;
    const now = this.clock();
    e.agent.updatedAt = now;
    if (soft && now - e.lastEmit < EMIT_EVERY) {
      e.dirty = true;
      return;
    }
    e.dirty = false;
    e.lastEmit = now;
    if (!e.archived) ops.push({ op: "agent", agent: { ...e.agent } });
    const room = this.rooms.get(e.agent.roomId);
    if (room && now - room.updatedAt > ROOM_TOUCH_EVERY) {
      room.updatedAt = now;
      ops.push({ op: "room", room: { ...room } });
    }
  }
  touch(e) {
    e.agent.lastActivityAt = this.clock();
    e.historyDirty = true;
    this.changed.add(e);
  }
  recordActivity(e) {
    const a = e.agent;
    const completed = a.status === "done" || a.status === "error" && a.completedAt !== void 0;
    const state = completed ? void 0 : a.waiting ? "waiting" : a.status === "busy" ? "working" : a.status === "retry" ? "retrying" : a.status === "error" ? "failed" : "idle";
    const previous = e.intervals.at(-1);
    const current = previous?.end === void 0 ? previous : void 0;
    if (current?.state === state) return false;
    const now = this.clock();
    if (current) {
      current.end = now;
      if (current.start === now) e.intervals.pop();
    }
    if (state) e.intervals.push({ state, start: now });
    e.historyDirty = true;
    return true;
  }
  activityRecord(e) {
    return structuredClone({
      agent: { ...e.agent, feed: e.feed.slice(-SNAPSHOT_FEED) },
      firstObservedAt: e.firstObservedAt,
      intervals: e.intervals,
      archived: e.archived,
      truncated: e.truncated
    });
  }
  emitHistory(e, ops, force = false) {
    if (!force && !e.historyUrgent && this.clock() - e.historyLastEmit < EMIT_EVERY) return;
    ops.push({ op: "history", record: this.activityRecord(e) });
    e.historyDirty = false;
    e.historyUrgent = false;
    e.historyLastEmit = this.clock();
  }
  pruneHistory(now, ops) {
    const cutoff = now - HISTORY_TTL;
    const changed = /* @__PURE__ */ new Set();
    const truncated = () => {
      if (!this.historyTruncated) ops.push({ op: "history-truncated" });
      this.historyTruncated = true;
    };
    const remove = (e) => {
      this.entries.delete(e.agent.id);
      ops.push({ op: "history-remove", id: e.agent.id });
      truncated();
    };
    for (const e of this.entries.values()) {
      if (e.archived && (e.agent.doneAt ?? e.agent.lastActivityAt) <= cutoff) {
        remove(e);
        continue;
      }
      if (e.agent.failure && e.agent.completedAt !== void 0 && e.agent.completedAt <= cutoff) {
        e.agent.failure = void 0;
        changed.add(e);
        if (!e.archived) ops.push({ op: "agent", agent: { ...e.agent } });
      }
      const kept = e.intervals.filter((i) => i.end === void 0 || i.end > cutoff);
      if (kept.length !== e.intervals.length) {
        e.intervals = kept;
        e.truncated = true;
        changed.add(e);
        truncated();
      }
      for (const i of kept) if (i.end !== void 0 && i.start < cutoff) {
        i.start = cutoff;
        e.truncated = true;
        changed.add(e);
        truncated();
      }
    }
    const archived = [...this.entries.values()].filter((e) => e.archived).sort((a, b) => (a.agent.doneAt ?? 0) - (b.agent.doneAt ?? 0));
    for (const e of archived.slice(0, Math.max(0, archived.length - MAX_ARCHIVED))) remove(e);
    const closed = [...this.entries.values()].flatMap((e) => e.intervals.filter((i) => i.end !== void 0).map((i) => ({ e, i }))).sort((a, b) => a.i.end - b.i.end);
    const dropped = new Set(closed.slice(0, Math.max(0, closed.length - MAX_CLOSED_INTERVALS)).map(({ e, i }) => {
      e.truncated = true;
      changed.add(e);
      truncated();
      return i;
    }));
    for (const e of changed) if (this.entries.has(e.agent.id)) {
      e.intervals = e.intervals.filter((i) => !dropped.has(i));
      this.emitHistory(e, ops, true);
    }
  }
};

// src/instance.ts
var SEED_WINDOW = 2 * 60 * 60 * 1e3;
var RETRY_LISTEN_MS = 1e4;
var Instance = class {
  refs = 0;
  cfg;
  log;
  hub;
  queue = [];
  flushTimer;
  lastListenTry = 0;
  routes = /* @__PURE__ */ new Map();
  assets;
  relay;
  owner;
  flushing;
  request;
  closed = false;
  retryDelay = 500;
  ownershipVersion = 0;
  sentVersion = -1;
  constructor(cfg, log, assets) {
    this.cfg = cfg;
    this.log = log;
    this.assets = assets;
  }
  get serving() {
    return !!this.hub;
  }
  get port() {
    return this.hub?.port ?? this.cfg.port;
  }
  /** Try to own the port; on EADDRINUSE stay in forwarding mode. */
  async start() {
    if (this.closed || this.hub) return;
    this.lastListenTry = Date.now();
    const hub = new Hub(new Store(), {
      ...this.cfg,
      ...this.assets,
      onForward: (owner, sessions) => {
        for (const [id, route] of this.routes) {
          if (typeof route !== "function" && route.id === owner.id) this.routes.delete(id);
        }
        for (const id of sessions) {
          if (typeof this.routes.get(id) !== "function") this.routes.set(id, owner);
        }
      }
    });
    try {
      await hub.listen();
      if (this.closed) {
        await hub.close();
        return;
      }
      this.hub = hub;
      for (const ev of this.queue.splice(0)) hub.ingest(ev);
      hub.setController((req) => this.dispatch(req));
      const shown = this.cfg.host === "0.0.0.0" || this.cfg.host === "::" ? "<server-ip>" : this.cfg.host;
      this.log("info", `Pixel Office running: http://${shown}:${this.cfg.port}/${this.cfg.token ? "?token=\u2026" : ""}`);
      if (!this.cfg.token && this.cfg.host !== "127.0.0.1" && this.cfg.host !== "localhost") {
        this.log("warn", "Pixel Office is reachable on all interfaces without PIXEL_OFFICE_TOKEN \u2013 only use this on trusted networks (LAN/Tailscale).");
      }
    } catch (err) {
      if (err.code !== "EADDRINUSE") throw err;
      this.log("info", `Port ${this.cfg.port} is taken \u2013 forwarding events to the running Pixel Office.`);
    }
  }
  /** Events and their controller stay together, including snapshots and async lookups. */
  addController(c) {
    let active = true;
    return {
      ingest: (ev) => {
        if (!active || this.closed) return;
        const p = ev?.properties ?? {};
        const id = typeof ev?.type === "string" && ev.type.startsWith("session.") && p.info?.id ? p.info.id : p.sessionID ?? p.part?.sessionID ?? p.info?.sessionID;
        if (typeof id === "string") {
          this.ownershipVersion++;
          if (ev.type === "session.deleted") this.routes.delete(id);
          else this.routes.set(id, c);
        }
        this.ingest(ev);
      },
      dispose: () => {
        active = false;
        for (const [id, route] of this.routes) if (route === c) this.routes.delete(id);
        this.ownershipVersion++;
        this.schedule(0);
      }
    };
  }
  async dispatch(req, localOnly = false) {
    const route = this.routes.get(req.sessionID);
    if (!route || localOnly && typeof route !== "function") throw new Error("session owner unavailable");
    if (typeof route === "function") return route(req);
    const res = await fetch(`http://127.0.0.1:${route.port}/`, {
      method: "POST",
      headers: { "content-type": "application/json", [INGEST_HEADER]: "control", authorization: `Bearer ${route.token}` },
      body: JSON.stringify(req),
      signal: AbortSignal.timeout(1e4)
    });
    if (!res.ok) throw new Error(await res.text() || `control ${res.status}`);
    await res.arrayBuffer();
  }
  ingest(ev) {
    if (this.closed) return;
    if (this.hub) return this.hub.ingest(ev);
    this.queue.push(ev);
    this.trimQueue();
    this.schedule(150);
  }
  trimQueue() {
    if (this.queue.length > 5e3) {
      this.queue.splice(0, this.queue.length - 5e3);
      this.log("warn", "Pixel Office forwarding backlog exceeded 5000 events; oldest events dropped.");
    }
  }
  async seed(client, ingest) {
    try {
      const listRes = await client.session.list();
      const sessions = listRes?.data ?? (Array.isArray(listRes) ? listRes : []);
      const statusRes = await client.session.status().catch(() => void 0);
      const statuses = statusRes?.data ?? {};
      const cutoff = Date.now() - SEED_WINDOW;
      sessions.sort((a, b) => (a.time?.created ?? 0) - (b.time?.created ?? 0));
      const byId = new Map(sessions.map((s) => [s.id, s]));
      const keep = /* @__PURE__ */ new Set();
      for (const s of sessions) {
        const busy = statuses[s.id]?.type === "busy";
        if (!s.parentID && (s.time?.updated ?? 0) > cutoff) keep.add(s.id);
        if (s.parentID && busy) {
          for (let cur = s; cur; cur = cur.parentID ? byId.get(cur.parentID) : void 0) keep.add(cur.id);
        }
      }
      for (const s of sessions) if (keep.has(s.id)) ingest({ type: "session.updated", properties: { info: s } });
      for (const [id, status] of Object.entries(statuses)) {
        if (keep.has(id)) ingest({ type: "session.status", properties: { sessionID: id, status } });
      }
    } catch (err) {
      this.log("warn", `Pixel Office: session snapshot failed: ${String(err)}`);
    }
  }
  async close() {
    this.closed = true;
    clearTimeout(this.flushTimer);
    this.flushTimer = void 0;
    this.request?.abort();
    await this.flushing;
    await this.relay?.close();
    await this.hub?.close();
    this.hub = void 0;
    this.routes.clear();
    this.queue = [];
  }
  schedule(delay) {
    if (this.closed || this.hub || this.flushTimer || this.flushing) return;
    this.flushTimer = setTimeout(() => void this.flush(), delay);
    this.flushTimer.unref?.();
  }
  /** Single-flight delivery keeps retries ahead of events arriving during the request. */
  flush() {
    if (this.closed) return Promise.resolve();
    if (this.flushing) return this.flushing;
    clearTimeout(this.flushTimer);
    this.flushTimer = void 0;
    this.flushing = this.deliver().finally(() => {
      this.flushing = void 0;
      this.request = void 0;
      if (this.queue.length || this.sentVersion !== this.ownershipVersion) this.schedule(this.retryDelay);
    });
    return this.flushing;
  }
  async deliver() {
    const events = this.queue.splice(0);
    if (this.hub) {
      for (const ev of events) this.hub.ingest(ev);
      return;
    }
    try {
      if (!this.owner) {
        this.relay = new ControlRelay((req) => this.dispatch(req, true));
        this.owner = await this.relay.listen();
      }
      if (this.closed) return;
      this.request = new AbortController();
      const version = this.ownershipVersion;
      const host = this.cfg.host === "0.0.0.0" ? "127.0.0.1" : this.cfg.host === "::" ? "[::1]" : this.cfg.host;
      const target = host.includes(":") && !host.startsWith("[") ? `[${host}]` : host;
      const res = await fetch(`http://${target}:${this.cfg.port}/api/ingest`, {
        method: "POST",
        headers: {
          "content-type": "application/json",
          [INGEST_HEADER]: "ingest",
          ...this.cfg.token ? { authorization: `Bearer ${this.cfg.token}` } : {}
        },
        body: JSON.stringify({ events, owner: this.owner, sessions: [...this.routes].filter(([, r]) => typeof r === "function").map(([id]) => id) }),
        signal: AbortSignal.any([this.request.signal, AbortSignal.timeout(5e3)])
      });
      if (!res.ok) throw new Error(`ingest ${res.status}`);
      await res.arrayBuffer();
      this.sentVersion = version;
      this.retryDelay = 500;
    } catch {
      if (this.closed) return;
      this.queue.unshift(...events);
      this.trimQueue();
      this.retryDelay = Math.min(this.retryDelay * 2, 5e3);
      if (Date.now() - this.lastListenTry > RETRY_LISTEN_MS) {
        await this.start().catch(() => {
        });
      }
    }
  }
};

// src/v2.ts
import { appendFile, mkdir, writeFile } from "node:fs/promises";
import { homedir as homedir2 } from "node:os";
import { join as join2 } from "node:path";
var isRec = (v) => !!v && typeof v === "object" && !Array.isArray(v);
var str3 = (v) => typeof v === "string" && v ? v : void 0;
var num = (v) => typeof v === "number" && Number.isFinite(v) ? v : void 0;
function payloadOf(ev) {
  if (isRec(ev.data)) return ev.data;
  if (isRec(ev.properties)) return ev.properties;
  return {};
}
function sessionInfo(p) {
  const id = str3(p.sessionID) ?? str3(p.id);
  if (!id) return;
  return {
    id,
    parentID: str3(p.parentID),
    title: str3(p.title),
    agent: str3(p.agent),
    directory: str3(p.directory) ?? str3(p.location?.directory),
    time: isRec(p.time) ? p.time : void 0
  };
}
var V2Mapper = class {
  streams = /* @__PURE__ */ new Map();
  toolNames = /* @__PURE__ */ new Map();
  seq = 0;
  remember(id, name) {
    this.toolNames.set(id, name);
    if (this.toolNames.size > 2e3) this.toolNames.delete(this.toolNames.keys().next().value);
  }
  toolPart(sid, id, name, state) {
    const tool = name.toLowerCase() === "subagent" ? "task" : name;
    return { type: "message.part.updated", properties: { part: { id, callID: id, sessionID: sid, messageID: "v2", type: "tool", tool, state } } };
  }
  map(ev) {
    const type = str3(ev.type) ?? "";
    const p = payloadOf(ev);
    const sid = str3(p.sessionID) ?? str3(p.form?.sessionID);
    const out = [];
    switch (type) {
      case "session.created":
      case "session.updated": {
        const info = sessionInfo(p);
        if (info) out.push({ type, properties: { info } });
        return out;
      }
      case "session.deleted":
        if (sid) out.push({ type, properties: { info: { id: sid } } });
        return out;
      case "session.execution.started":
        if (sid) out.push({ type: "session.status", properties: { sessionID: sid, status: { type: "busy" } } });
        return out;
      case "session.execution.failed":
        if (sid) out.push({ type: "session.error", properties: { sessionID: sid, error: p.error ?? { message: "execution failed" } } });
        if (sid) out.push({ type: "session.idle", properties: { sessionID: sid } });
        return out;
      case "session.execution.interrupted":
        if (sid) out.push({ type: "session.error", properties: { sessionID: sid, error: { name: "MessageAbortedError" } } });
        return out;
      case "session.execution.succeeded":
        if (sid) out.push({ type: "session.idle", properties: { sessionID: sid } });
        return out;
      case "session.agent.selected":
      case "session.step.started":
        if (sid && str3(p.agent)) {
          out.push({ type: "message.updated", properties: { info: { id: `v2-agent:${sid}`, sessionID: sid, role: "user", agent: p.agent } } });
        }
        return out;
      case "session.usage.updated": {
        const t = isRec(p.tokens) ? p.tokens : void 0;
        if (!sid || !t) return out;
        out.push({
          type: "message.updated",
          properties: {
            info: {
              id: `v2-usage:${sid}`,
              sessionID: sid,
              role: "assistant",
              modelID: str3(p.model?.id),
              cost: num(p.cost) ?? 0,
              tokens: { input: num(t.input) ?? 0, output: num(t.output) ?? 0, reasoning: num(t.reasoning) ?? 0 }
            }
          }
        });
        return out;
      }
      case "session.tool.input.started": {
        const id = str3(p.id);
        if (!sid || !id) return out;
        const name = str3(p.name) ?? "tool";
        this.remember(id, name);
        out.push(this.toolPart(sid, id, name, { status: "pending", input: {} }));
        return out;
      }
      case "session.tool.called": {
        const id = str3(p.id);
        if (!sid || !id) return out;
        const name = str3(p.name) ?? this.toolNames.get(id) ?? "tool";
        out.push(this.toolPart(sid, id, name, { status: "running", input: isRec(p.input) ? p.input : {} }));
        return out;
      }
      case "session.tool.success":
      case "session.tool.failed": {
        const id = str3(p.id);
        if (!sid || !id) return out;
        const name = str3(p.name) ?? this.toolNames.get(id) ?? "tool";
        const state = type === "session.tool.failed" ? { status: "error", input: {}, error: str3(p.error?.message) ?? str3(p.error) ?? "error" } : { status: "completed", input: {}, title: str3(p.metadata?.title) ?? "" };
        out.push(this.toolPart(sid, id, name, state));
        return out;
      }
      case "permission.asked":
        if (sid) {
          out.push({
            type,
            properties: {
              sessionID: sid,
              id: str3(p.id) ?? str3(p.requestID),
              permission: str3(p.permission) ?? str3(p.action) ?? str3(p.title),
              patterns: Array.isArray(p.patterns) ? p.patterns : Array.isArray(p.resources) ? p.resources : str3(p.resource) ? [p.resource] : void 0
            }
          });
        }
        return out;
      case "permission.replied":
        if (sid) out.push({ type, properties: { sessionID: sid } });
        return out;
      case "form.created":
        if (sid && sid !== "global") {
          const field = p.form?.fields?.[0];
          const title = str3(field?.description) ?? str3(field?.title) ?? str3(p.form?.title) ?? str3(p.title) ?? "Question";
          const options = Array.isArray(field?.options) ? field.options.map((o) => str3(o?.label) ?? str3(o?.value) ?? String(o)) : void 0;
          out.push({ type: "question.asked", properties: { sessionID: sid, id: str3(p.form?.id) ?? str3(p.id), title, options } });
        }
        return out;
      case "form.replied":
      case "form.cancelled":
        if (sid && sid !== "global") out.push({ type: "question.replied", properties: { sessionID: sid } });
        return out;
    }
    const m = type.match(/^session\.(?:next\.)?(text|reasoning)\.(started|delta|ended)$/);
    if (m && sid) {
      const kind = m[1] === "text" ? "text" : "reasoning";
      const key = `${sid}:${kind}:${str3(p.assistantMessageID) ?? ""}:${p.ordinal ?? str3(p.partID) ?? ""}`;
      let s = this.streams.get(key);
      if (!s || m[2] === "started") {
        s = { id: `v2-${kind}-${++this.seq}`, text: "" };
        this.streams.set(key, s);
      }
      const chunk = str3(p.delta) ?? (m[2] === "delta" ? str3(p.text) : void 0);
      if (chunk) s.text += chunk;
      if (m[2] === "ended" && str3(p.text)) s.text = p.text;
      const ended = m[2] === "ended";
      if (ended) this.streams.delete(key);
      if (s.text) {
        out.push({
          type: "message.part.updated",
          properties: { part: { id: s.id, sessionID: sid, messageID: "v2", type: kind, text: s.text, time: ended ? { start: 0, end: Date.now() } : { start: 0 } } }
        });
      }
      return out;
    }
    if (/todo/i.test(type) && sid && Array.isArray(p.todos)) {
      out.push({ type: "todo.updated", properties: { sessionID: sid, todos: p.todos } });
      return out;
    }
    if (isRec(ev.properties)) out.push({ type, properties: ev.properties });
    return out;
  }
};
function toolEvent(e, phase) {
  const sid = str3(e?.sessionID);
  const tool = str3(e?.tool);
  if (!sid || !tool) return;
  const id = str3(e.id) ?? str3(e.callID) ?? `${tool}-${Date.now()}`;
  const name = tool.toLowerCase() === "subagent" ? "task" : tool;
  const input = isRec(e.input) ? e.input : {};
  let state;
  if (phase === "before") state = { status: "running", input };
  else if (e.status === "error") state = { status: "error", input, error: str3(e.error?.message) ?? str3(e.error) ?? "error" };
  else state = { status: "completed", input, title: str3(e.result?.metadata?.title) ?? "" };
  return { type: "message.part.updated", properties: { part: { id, callID: id, sessionID: sid, messageID: "v2", type: "tool", tool: name, state } } };
}
var MAX_PER_TYPE = 2;
var MAX_FILE_BYTES = 256 * 1024;
var sampled = /* @__PURE__ */ new Map();
var samplePath;
var sampling = false;
var written = 0;
function setSampling(on) {
  sampling = on;
}
function shrink(v, d = 0) {
  if (typeof v === "string") return v.length > 40 ? v.slice(0, 40) + "\u2026" : v;
  if (Array.isArray(v)) return v.length ? [shrink(v[0], d + 1), ...v.length > 1 ? [`+${v.length - 1}`] : []] : [];
  if (isRec(v)) return d > 5 ? "{\u2026}" : Object.fromEntries(Object.entries(v).map(([k, x]) => [k, shrink(x, d + 1)]));
  return v;
}
function sample(kind, ev) {
  if (!sampling) return;
  const n = sampled.get(kind) ?? 0;
  if (n >= MAX_PER_TYPE || sampled.size > 300 || written > MAX_FILE_BYTES) return;
  sampled.set(kind, n + 1);
  const line = JSON.stringify({ kind, ev: shrink(ev) }) + "\n";
  written += line.length;
  writes = writes.then(async () => {
    if (!samplePath) {
      const dir = join2(homedir2(), ".local", "share", "opencode", "log");
      await mkdir(dir, { recursive: true });
      samplePath = join2(dir, "pixel-office-events.jsonl");
      await writeFile(samplePath, "", { mode: 384 });
    }
    await appendFile(samplePath, line, { mode: 384 });
  }).catch(() => {
  });
}
var writes = Promise.resolve();

// src/plugin.ts
var KEY = Symbol.for("opencode-pixel-office");
var SEED_WINDOW2 = 2 * 60 * 60 * 1e3;
var BUILD = true ? "3780f799da63" : "dev";
var g = globalThis;
async function acquire(options, log) {
  const prev = g[KEY];
  if (prev && prev.build !== BUILD) {
    g[KEY] = void 0;
    const old = typeof prev.then === "function" ? prev : prev.instance;
    await old?.then((i) => i.close()).catch(() => {
    });
  }
  g[KEY] ??= {
    build: BUILD,
    instance: (async () => {
      const cfg = loadConfig(options);
      setSampling(cfg.debug);
      const inst = new Instance(cfg, log, { html: HTML, js: JS });
      await inst.start();
      return inst;
    })()
  };
  try {
    const inst = await g[KEY].instance;
    inst.refs++;
    return inst;
  } catch (err) {
    g[KEY] = void 0;
    log("error", `Pixel Office could not start: ${String(err)}`);
  }
}
async function release(inst) {
  if (--inst.refs > 0) return;
  if (g[KEY]) {
    const current = await g[KEY].instance.catch(() => void 0);
    if (current === inst) g[KEY] = void 0;
  }
  await inst.close();
}
var server = async (input, options) => {
  const { client } = input;
  const log = (level, message) => {
    client.app.log({ body: { service: "pixel-office", level, message } }).catch(() => console.error(message));
  };
  const inst = await acquire(options ?? {}, log);
  if (!inst) return {};
  const c = client;
  const source = inst.addController(async (req) => {
    if (req.action === "interrupt") {
      checkControlResult(await c.session.abort({ path: { id: req.sessionID }, throwOnError: true }));
    } else if (typeof c.permission?.reply === "function") {
      checkControlResult(await c.permission.reply({ sessionID: req.sessionID, requestID: req.requestID, reply: req.decision }, { throwOnError: true }));
    } else {
      checkControlResult(await c.postSessionIdPermissionsPermissionId({ path: { id: req.sessionID, permissionID: req.requestID }, body: { response: req.decision }, throwOnError: true }));
    }
  });
  void inst.seed(client, source.ingest);
  return {
    event: async ({ event }) => {
      source.ingest(event);
    },
    dispose: async () => {
      source.dispose();
      await release(inst);
    }
  };
};
var setup = async (ctx) => {
  if (typeof ctx?.event?.subscribe !== "function") return async () => {
  };
  const log = (level, message) => (level === "info" ? console.log : console.error)(`[pixel-office] ${message}`);
  const inst = await acquire(isRec2(ctx.options) ? ctx.options : {}, log);
  if (!inst) return async () => {
  };
  const mapper = new V2Mapper();
  const disposers = [];
  const source = inst.addController(async (req) => {
    if (req.action === "interrupt") {
      if (typeof ctx.session?.interrupt !== "function") throw new Error("session.interrupt is not available");
      checkControlResult(await ctx.session.interrupt({ sessionID: req.sessionID, resume: false }));
    } else {
      if (typeof ctx.permission?.reply !== "function") throw new Error("permission.reply is not available");
      checkControlResult(await ctx.permission.reply({ sessionID: req.sessionID, requestID: req.requestID, decision: req.decision }));
    }
  });
  disposers.push(source.dispose);
  for (const phase of ["before", "after"]) {
    try {
      const reg = await ctx.tool?.hook?.(`execute.${phase}`, async (e) => {
        sample(`tool.execute.${phase}`, e);
        const ev = toolEvent(e, phase);
        if (ev) source.ingest(ev);
      });
      if (reg?.dispose) disposers.push(() => reg.dispose());
    } catch (err) {
      log("warn", `tool.hook(${phase}) not available: ${String(err)}`);
    }
  }
  const known = /* @__PURE__ */ new Set();
  const lookup = (sid) => {
    if (!sid || known.has(sid) || typeof ctx.session?.get !== "function") return;
    known.add(sid);
    if (known.size > 5e3) known.delete(known.values().next().value);
    Promise.resolve(ctx.session.get({ sessionID: sid })).then((res) => {
      const s = res?.data ?? res;
      if (s?.id) source.ingest({ type: "session.updated", properties: { info: { ...s, directory: s.directory ?? s.location?.directory } } });
    }).catch(() => {
    });
  };
  let stopped = false;
  const iterator = ctx.event.subscribe()[Symbol.asyncIterator]();
  disposers.push(() => {
    stopped = true;
    return iterator.return?.();
  });
  void (async () => {
    try {
      while (!stopped) {
        const next = await iterator.next();
        if (next.done) break;
        const ev = next.value;
        sample(String(ev?.type), ev);
        for (const mapped of mapper.map(ev ?? {})) {
          const p = mapped.properties ?? {};
          if (mapped.type === "session.created" || mapped.type === "session.updated") known.add(p.info?.id);
          else lookup(p.sessionID ?? p.part?.sessionID ?? p.info?.sessionID);
          source.ingest(mapped);
        }
      }
    } catch (err) {
      log("warn", `event stream ended: ${String(err)}`);
    }
  })();
  void seedV2(ctx, source.ingest);
  return async () => {
    for (const d of disposers.splice(0)) {
      try {
        await d();
      } catch {
      }
    }
    await release(inst);
  };
};
async function seedV2(ctx, ingest) {
  try {
    if (typeof ctx.session?.list !== "function") return;
    const res = await ctx.session.list({});
    const list2 = Array.isArray(res) ? res : Array.isArray(res?.data) ? res.data : [];
    sample("session.list[0]", list2[0]);
    const now = Date.now();
    for (const s of list2.sort((a, b) => (a.time?.created ?? 0) - (b.time?.created ?? 0))) {
      const updated = s.time?.updated ?? s.time?.created ?? 0;
      const idle = s.time?.idle;
      const running = now - updated < 10 * 6e4 && (idle == null || updated - idle > 5e3);
      if (s.parentID ? !running : now - updated > SEED_WINDOW2) continue;
      ingest({ type: "session.updated", properties: { info: { ...s, directory: s.directory ?? s.location?.directory } } });
      if (running) ingest({ type: "session.status", properties: { sessionID: s.id, status: { type: "busy" } } });
    }
  } catch {
  }
}
var isRec2 = (v) => !!v && typeof v === "object" && !Array.isArray(v);
function checkControlResult(result) {
  if (!isRec2(result)) return;
  const responseFailed = isRec2(result.response) && result.response.ok === false;
  if (result.error != null || responseFailed) {
    throw new Error(typeof result.error === "string" ? result.error : JSON.stringify(result.error ?? "control failed"));
  }
}
var plugin_default = { id: "opencode-pixel-office", server, setup };
export {
  plugin_default as default
};
