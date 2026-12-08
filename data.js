/* Rany Kabour portfolio: content data.
   All content lives here, so adding or editing it never touches layout code.
   Rules: numbers match the sources exactly (CV, project overviews, step reports); never estimate or round.
   Empty strings and empty lists are filled when their section is built. */

/* ----- Site-wide facts (used by nav, hero, contact, footer) ----- */
const SITE={
  name:'Rany Kabour',
  role:'Propulsion and Fluid Systems Engineer',
  email:'rany_kabour@outlook.com',
  location:'Haifa, Israel',
  relocation:'Open to relocation in Europe on an EU Blue Card',
  cv:'Rany_Kabour_CV.pdf'
};

/* ----- Filter vocabularies for the projects explorer ----- */
const SOURCES={industry:'Industry',research:'Graduate school',university:'University',personal:'Personal'};
const AREAS={
  propulsion:'Propulsion systems',
  fluids:'Fluid & feed systems',
  test:'Test & qualification',
  thermo:'Thermofluid modeling',
  cfd:'CFD',
  combustion:'Combustion',
  diagnostics:'Experimental diagnostics',
  hardware:'Hardware & GSE',
  software:'Software & tools'
};
/* Role presets (first pass, 2026-12-05: confirm with Rany). A preset shows the projects that carry any of its areas
   (or its sources), with the ids in `first` on top, in that order. */
const PRESETS=[
  {id:'fluids',label:'Fluid and Propulsion Systems',areas:['propulsion','fluids','test','hardware'],src:[],
   first:['cubesat','loxsim','n2o-blowdown','teststand','lox-flow','regen']},
  {id:'cfd',label:'Analysis and Modeling',areas:['cfd','thermo','combustion'],src:[],
   first:['openfoam','loxsim','n2o-blowdown','formula','lox-mech','euler']},
  {id:'test',label:'Test and Qualification',areas:['test'],src:[],
   first:['cubesat','teststand','n2o-blowdown']},
  {id:'phd',label:'Research',areas:['diagnostics'],src:['research'],
   first:['thesis','plasma','n2o-blowdown','loxsim']}
];

/* ----- Experience (section 3) -----
   Facts from the combined CV (Dec 2026), the "Main Contributions" list and the brief.
   streams: one row per program; open = PROJECTS ids whose case studies the row links to.
   No internal program names and no colleagues' names on the public site. */
const EXPERIENCE=[
  {id:'letara',org:'Letara Ltd.',kind:'Hybrid rocket propulsion start-up',place:'Sapporo, Japan',
   role:'Propulsion and Fluid Systems Engineer',when:'April 2025 – June 2026',
   context:'I worked on three of its programs: a CubeSat hybrid propulsion system, a LOX/HTPB launcher and a hybrid cluster propulsion system, as well as co-establishing the company’s CFD capability.',
   team:[],
   streams:[
    {title:'2U CubeSat hybrid propulsion (N₂O/HDPE)',status:'TRL 8, qualified and delivered',my:'Led qualification, acceptance, and propulsion-system integration',
     text:'Engineering model to qualified flight model, delivered for an in-orbit demonstration on a SpaceX rideshare. I led the qualification and acceptance campaign and the integration of the propulsion fluid systems, and built the blowdown model and the propellant-loading GSE.',
     open:['cubesat']},
    {title:'Hybrid rocket launcher (LOX/HTPB)',status:'',my:'Built the models',
     text:'A LOX mass-flow model that works from the LOX and ullage gas tanks’ sensors, and a LOX/HTPB combustion mechanism, both delivered to the launcher team. I also supported its Kalman-filter and jet-pump work.',
     open:['launcher']},
    {title:'Company CFD capability (OpenFOAM)',status:'',my:'Co-established',
     text:'Simulation environment, training and documented workflows, set up with a colleague, then applied to LOX feed-line pressure losses and flow uniformity.',
     open:['openfoam']},
    {title:'Hybrid cluster propulsion (N₂O/HDPE)',status:'',my:'Owned the regenerative cooling subsystem',
     text:'Helped develop a maneuverable propulsion system combining multiple 2U hybrid propulsion modules, progressing from concept to an early-stage model. Owned the regenerative cooling design.',
     open:['regen']}
   ]},
  {id:'indep',org:'Independent projects',kind:'',place:'Haifa, Israel',role:'',when:'July 2026 – present',
   context:'Taking feed-system modeling further on my own, into cryogenic LOX.',
   team:[],
   streams:[
    {title:'loxsim',status:'',my:'Physics and numerics by me, code with an AI coding assistant',
     text:'An engineering tool of 1D transient two-phase simulator for LOX feed lines, validated against 12 reference cases and used to design a valve-closure schedule.',
     open:['loxsim']},
    {title:'N₂O blowdown reimplementation',status:'',my:'',
     text:'An independent reimplementation of the blowdown model, validated against published data.',
     open:['n2o-reimpl']},
    {title:'Parametric rotor and wing generator',status:'',my:'',
     text:'Developed Python scripts to generate rotor and wing components in FreeCAD from design parameters, then 3D printed the parts for RC aircraft. Currently conducting finite element analysis (FEA) on the designs in FreeCAD.',
     open:['freecad']}
   ]}
];

/* ----- Projects: one entry per card and case study (section 4) -----
   id        stable id: card anchor #p-<id>, data-open buttons, "Related"
   src       SOURCES keys · areas AREAS keys · flagship: marked card · art: card drawing key (site.js ART)
   title, short (button label), org, when, line (card sentence)
   stats     [[big, small]] cells at the top of the case study (numbers exactly as in the sources)
   problem, role, did [[bold lead, rest]], result (text), tools, links [[label,url]], related [ids]
   more      [label, url]: a fuller page or section; for loxsim the card goes straight to it (go:true)
   course    COURSES code: the case study is built from that course entry */
const PROJECTS=[
  /* Industry: Letara Ltd. */
  {id:'cubesat',src:['industry'],areas:['propulsion','fluids','test','hardware','thermo'],flagship:true,art:'cubesat',
   title:'2U CubeSat hybrid propulsion system (N₂O/HDPE)',short:'CubeSat hybrid',org:'Letara Ltd.',when:'2025 – 2026',
   line:'Took a CubeSat hybrid from engineering model to a qualified flight model, delivered for an in-orbit demonstration.',
   stats:[['TRL 8','Flight model qualified and delivered','Targeting TRL 9'],['70 tests','Qualification and acceptance to SpaceX Rideshare requirements'],['4 in a row','Sustained ignitions with the redesigned feed','Adopted in flight model'],['±0.2 g','Fill accuracy of propellant loading GSE']],
   problem:'A 2U CubeSat hybrid propulsion system using N₂O oxidizer and HDPE fuel had to progress from an engineering model to a qualified flight model for a SpaceX rideshare launch. The system had to demonstrate reliable ignition and re-ignition.',
   role:'Propulsion and fluid systems engineer in a 20-person team, 6 of them in propulsion. Responsible for the propulsion system qualification and acceptance test campaign, and the propulsion content of the CDR and the SpaceX presentation. Led the integration of the propulsion fluid systems into the flight model.',
   did:[
    ['Ignition instability.',' Traced it to the oxidizer feed with thermofluid modeling and root-cause analysis, and redesigned the feed system. The redesign was validated by 4 consecutive sustained ignitions and adopted in the flight model.'],
    ['Overpressure hazard.',' Found that the inherited N₂O fill would overpressurize the system at the 60 °C rideshare limit, a mission-ending failure. I reduced the fill mass, and the reduced fill was adopted for the flight model.'],
    ['MEOP revision.',' Revised the system’s MEOP based on relief-valve test results. Sized, selected and procured the valve, then conducted an end-to-end test campaign to characterize its operating thresholds and behavior.'],
    ['Qualification and acceptance.',' Defined the test list and developed plans covering proof (32), burst (16), leak (4), pressure-cycle (4), relief-valve (2), pressurized vibration (8), and performance tests (4). Conducted the tests with colleagues, analyzed the results, wrote the reports, and documentation.'],
    ['Propellant loading.',' Designed and built the N₂O loading GSE, achieving repeatable ±0.2 g accuracy. The system includes multiple safety features as release valves, temperature and pressure control system, and remote operation. Redefined a new filling procedure for safe and clean propellant loading.'],
    ['Integration.',' Developed a fail-safe assembly procedure that worked around a piping constraints problem, ran integration rehearsals of the flight model and improving the procedure, then led the integration of the propulsion fluid systems in the flight model.'],
    ['Bakeout and outgassing.',' Developed test plans, designed the test setup, and conducted a 24-hour thermal vacuum bakeout of the system’s nonmetallic materials. Documented the test and submitted samples to an external facility for outgassing characterization.'],
    ['Experimental campaigns.',' Conducted end to end campaigns across cold flow, combustion, HATS, vibration, and thermal systems to validate system functionality across all system operation modes.'],
    ['System engineering.',' Contributed to propulsion systems engineering documentation, including system definition, test strategy, the propulsion parts list and wetted materials for SpaceX, the single-point-failure analysis, material compatibility, the non-metallic and outgassing classification, risk assessments supporting design verification and system reliability, the CDR, and SpaceX presentation.'],
    ['Blowdown modeling.',' Developed, experimentally validated, and implemented a physics-based multiphase gas blowdown model for self-pressurizing nitrous oxide propulsion systems, predicting flow rate with 5% error. Presented this work at AIAA SciTech 2026.'],
    ['Vacuum test stand.',' Contributed to the design of a new 1N-class vacuum test facility by modeling vacuum tanks pressure development during test operation, sized and procured the pump and filter, designed and manufactured the coupling that integrates the motor into the stand, and drafted the integration documentation plan.']
   ],
   result:'The flight model was qualified and delivered at TRL 8 for a scheduled in-orbit demonstration targeting TRL 9, with the redesigned feed, redefined MEOP and the reduced fill on board.',
   tools:[],links:[['Blowdown paper, AIAA SciTech 2026','#pub-kabour2026']],related:['n2o-blowdown','teststand']},
  {id:'n2o-blowdown',src:['industry','research'],areas:['thermo','fluids'],art:'tank',pub:'kabour2026',
   title:'N₂O blowdown model',short:'Blowdown model',org:'Letara Ltd.',when:'2025 – 2026',
   line:'A physics-based model of self-pressurizing N₂O blowdown that predicts the flow rate within 5% of test data.',
   stats:[['Within 5%','Predicted flow rate against test data'],['First author','AIAA SciTech 2026, AIAA 2026-1398']],
   problem:'In a self-pressurizing N₂O system, the oxidizer is pushed out by its own vapor, so tank pressure and flow rate fall as the tank empties, and liquid and gas blow down differently. Sizing a feed system and predicting a burn need a blowdown model that holds up against test data.',
   role:'Built the model and checked it against test data. First author of the conference paper.',
   did:[
    ['Modeled',' liquid and gas blowdown of self-pressurizing N₂O, physics-based.'],
    ['Validated',' the predicted flow rate against test data.'],
    ['Applied',' it in the testing of the cluster’s hybrid motor, and shared it with the launcher team, where it informed their work on LOX flow and a Kalman filter for flow estimation.'],
    ['Presented',' the gas-blowdown model at AIAA SciTech 2026. A journal paper is in preparation.']
   ],
   result:'The model predicts the flow rate within 5% of test data, and it was used beyond the CubeSat program.',
   tools:[],links:[['Paper: doi.org/10.2514/6.2026-1398','https://doi.org/10.2514/6.2026-1398'],['Research context','#research-letara']],related:['cubesat','lox-flow','n2o-reimpl']},
  {id:'lox-flow',src:['industry'],areas:['fluids','thermo'],art:'lox',
   title:'LOX mass-flow model',short:'LOX mass-flow model',org:'Letara Ltd.',when:'2025 – 2026',
   line:'Predicts the launcher’s LOX mass flow from the tank’s ullage pressure and temperature sensors, with real-gas properties.',
   stats:[],
   problem:'The LOX/HTPB launcher needs to know its LOX mass flow during a run. The model estimates it from what the helium-pressurized tank already measures: the pressure and temperature of the ullage gas.',
   role:'Built the model, and supported the launcher team on the fluid dynamics and thermodynamics of LOX.',
   did:[
    ['Built',' a physics-based model that turns ullage pressure and temperature readings into LOX mass flow, using real-gas properties from CoolProp.'],
    ['Supported',' the Kalman filter for LOX flow-rate estimation, which was based on the N₂O blowdown model, by reviewing its physical assumptions against the fluid behavior.'],
    ['Supported',' the design of a LOX jet pump on its fluid dynamics and thermodynamics.']
   ],
   result:'Delivered to the launcher team as an engineering tool.',
   tools:['CoolProp'],links:[],related:['n2o-blowdown','loxsim','openfoam']},
  {id:'lox-mech',src:['industry'],areas:['combustion','cfd'],art:'mech',
   title:'LOX/HTPB combustion mechanism',short:'Combustion mechanism',org:'Letara Ltd.',when:'2025 – 2026',
   line:'A LOX/HTPB reaction mechanism built in RMG and tested in Cantera, delivered as the basis for reacting-flow CFD.',
   stats:[],
   problem:'Reacting-flow CFD of the launcher’s combustion needs a reaction mechanism for its propellant pair, LOX and HTPB.',
   role:'Developed the mechanism and ran the reactor and CFD simulations.',
   did:[
    ['Generated',' a combustion reaction mechanism for LOX/HTPB in RMG.'],
    ['Ran',' 0D reactor simulations in Cantera (Python) and analyzed the temperature and species evolution.'],
    ['Implemented',' the mechanism in a CFD model and ran reacting-flow simulations of the combustion behavior, temperature distribution and species concentrations.']
   ],
   result:'Delivered to the team as the basis for reacting-flow CFD.',
   tools:['RMG','Cantera','Python'],links:[],related:['mpe-mech','jp10','openfoam']},
  {id:'openfoam',src:['industry'],areas:['cfd','fluids'],art:'mesh',
   title:'OpenFOAM CFD capability',short:'OpenFOAM capability',org:'Letara Ltd.',when:'2025 – 2026',
   line:'Co-established the company’s OpenFOAM capability and applied it to LOX feed-line pressure losses and flow uniformity.',
   stats:[],
   problem:'The company lacked an established in-house CFD capability to analyze propulsion flows and support design decisions.',
   role:'',
   did:[
    ['CFD setup.',' Set up the OpenFOAM simulation environment, the training and the first documented workflows, together with a colleague.'],
    ['Feedline analysis.',' Simulated the launcher’s LOX as single phase feed line to characterize the flow field, the pressure losses and the flow uniformity.'],
    ['Cavitation setup.',' Model set up for two-phase cavitating flow (yet to be ran).']
   ],
   result:'The company gained a working CFD setup with training and documented workflows, and the feed line was characterized with it.',
   tools:['OpenFOAM'],links:[],related:['lox-mech','formula','euler']},
  {id:'regen',src:['industry'],areas:['propulsion','thermo'],art:'regen', /* "thermal" mapped to thermo: confirm */
   title:'Regenerative cooling subsystem',short:'Regenerative cooling',org:'Letara Ltd.',when:'2025 – 2026',
   line:'Owned the regenerative cooling subsystem of a hybrid cluster propulsion system, from concept to initial design.',
   stats:[],
   problem:'The hybrid cluster propulsion system (N₂O/HDPE) needed a regenerative cooling subsystem, starting from a concept.',
   role:'Owner of the subsystem from concept to initial design.',
   did:[
    ['Reviewed',' the literature on regenerative cooling.'],
    ['Assessed',' the risks and set the schedule for the subsystem.'],
    ['Sized',' the system requirements from earlier test data.'],
    ['Designed',' the subsystem to an initial design, using an in-house design code.'],
    ['Collaborated',' with the owner of another project regenerative cooling system']
   ],
   result:'The subsystem reached its initial design, with sizing, a risk assessment and a schedule.',
   tools:[],links:[],related:['teststand','cubesat']},
  {id:'teststand',src:['industry'],areas:['test','hardware','fluids'],art:'stand',
   title:'Hybrid motor test stand and testing',short:'Test stand and testing',org:'Letara Ltd.',when:'2025 – 2026',
   line:'Rebuilt the flow piping of the cluster motor’s test stand, ran combustion, flow and regenerative-cooling tests, and prepared a new test facility.',
   stats:[],
   problem:'The cluster program’s hybrid motor was developed through ground tests: combustion and flow tests, then regenerative-cooling tests. These ran on the company test stand, and the motor was then to move into a new test facility at headquarters.',
   role:'Redesigned and built the stand’s flow piping, ran tests and analyzed the data, and worked on the new facility.',
   did:[
    ['Test stand.',' Redesigned and built its flow piping system.'],
    ['Testing.',' Combustion and flow tests of the hybrid motor, regenerative-cooling tests that included flow and combustion tests, and PWM tests.'],
    ['Data analysis.',' Combustion and flow data from the tests.'],
    ['New test facility.',' Modeled the pressure development in the tanks during experiments, sized and procured the pump and filter, designed the coupling component that integrates the motor into the test system, and verified and allocated the stock of system parts.']
   ],
   result:'',
   tools:[],links:[],related:['regen','n2o-blowdown','cubesat']},

  /* Combined view for the launcher row in Experience (hidden from the explorer; its two cards stay) */
  {id:'launcher',hidden:true,src:['industry'],areas:['fluids','thermo','combustion','cfd'],art:'lox',
   title:'Hybrid rocket launcher (LOX/HTPB)',short:'Hybrid rocket launcher',org:'Letara Ltd.',when:'2025 – 2026',
   line:'Models and mechanisms for the LOX/HTPB launcher: LOX mass flow and combustion.',
   stats:[],
   problem:'The launcher requires characterization of both the propellant mass flow rate and the LOX/HTPB combustion mechanism.',
   role:'Built models, developed mechanisms, and supported the launcher team on the fluid dynamics and thermodynamics of LOX.',
   did:[['Flowrate model.',' Built a physics-based model that turns ullage pressure and temperature readings and LOX temperature into LOX mass flow, using real-gas properties from CoolProp.'],['Fluid consult.',' Supported the Kalman filter for LOX flow-rate estimation, which was based on the N₂O blowdown model, by reviewing its physical assumptions against the fluid behavior.'],['Fluid consult.',' Supported the design of a LOX jet pump on its fluid dynamics and thermodynamics.'],['Combustion mechanism.',' Generated a combustion reaction mechanism for LOX/HTPB in RMG and ran 0D reactor simulations in Cantera (Python) and analyzed the temperature and species evolution.']],
   result:'Delivered to the launcher team as an engineering tool.',
   tools:['CoolProp','RMG','Cantera','Python'],links:[],related:[]},

  /* Personal projects */
  {id:'loxsim',src:['personal'],areas:['fluids','thermo','software'],flagship:true,art:'sim',go:true,
   title:'loxsim',short:'loxsim',org:'Independent project',when:'2026',
   line:'A 1D transient two-phase simulator for cryogenic LOX feed lines, validated against 12 reference cases.',
   more:['See loxsim','#loxsim'],tools:['Python','CoolProp']},
  {id:'n2o-reimpl',src:['personal'],areas:['thermo'],art:'tank2',
   title:'N₂O blowdown reimplementation',short:'Blowdown reimplementation',org:'Independent project',when:'2026',
   line:'An independent reimplementation of the N₂O blowdown model, validated against published data.',
   stats:[],
   problem:'Rebuild the self-pressurizing N₂O blowdown model independently, outside the company, and check it against published data.',
   role:'Personal project.',
   did:[['Reimplemented',' the blowdown model independently.'],['Validated',' it against published data.']],
   result:'',tools:[],links:[],related:['n2o-blowdown','loxsim']},
  {id:'freecad',src:['personal'],areas:['software','hardware'], /* brief tag "CAD": no CAD area; hardware added for the printed parts: confirm */
   art:'cad',title:'Parametric rotor and wing generator',short:'Rotor and wing generator',org:'Independent project',when:'2026',
   line:'Python scripts that build rotor and wing parts in FreeCAD from design parameters; the parts were 3D printed into RC aircraft.',
   stats:[],
   problem:'Change a rotor or wing design without redrawing it by hand: the part should follow from its design parameters.',
   role:'Personal project.',
   did:[['Scripted',' FreeCAD through its Python API, so each rotor or wing part is generated from its design parameters.'],['Printed',' the parts in 3D and built RC aircraft with them.']],
   result:'',tools:['Python','FreeCAD'],links:[],related:['formula']},

  /* Research */
  {id:'thesis',src:['research'],areas:['diagnostics','fluids'],art:'micro',pub:'delmastro2025',
   title:'M.Sc. thesis: two-fluid flow at the free-flow/porous-media interface',short:'M.Sc. thesis',org:'Thermo-Fluids & Interfaces Lab, Technion',when:'Sep 2023 – Mar 2025',
   line:'µPIV measurements at a free-flow/porous-media interface, with a new tracer-seeding method for oleic acid.',
   stats:[['24–27 µm','Slip length with water and oleic acid'],['Co-author','Physics of Fluids 37(8), 082140 (2025)']],
   problem:'Where a free flow passes a porous wall, the fluid slips along the interface. The slip length that describes it is expected to depend on the porous structure, not on the fluid. Testing that needs velocity measurements at the interface in two fluids of very different viscosity, and a non-aqueous fluid is hard to seed with tracer particles.',
   role:'M.Sc. researcher, full-time, advised by Prof. Alexandros Terzis.',
   did:[['Developed',' a new method to seed oleic acid with fluorescent µPIV tracer particles, matching the resolution reached in water.'],['Measured',' velocity fields with µPIV at the interface, with water (1 cSt) and oleic acid (43.9 cSt).']],
   result:'The slip length stayed at 24–27 µm in both fluids: unchanged within the measurement resolution, and within 5 % of reference values.',
   tools:['µPIV'],links:[['Paper: doi.org/10.1063/5.0280010','https://doi.org/10.1063/5.0280010']],
   more:['Full entry in Research','#research-tfil'],related:['plasma']},
  {id:'plasma',src:['research'],areas:['diagnostics','combustion','fluids'],art:'plasma',pub:'faingold2024',
   title:'Ammonia reforming with nanosecond pulsed plasma',short:'Plasma reforming',org:'Combustion and Diagnostics Lab, Technion',when:'Oct 2021 – Aug 2023',
   line:'Hydrogen from ammonia in a nanosecond pulsed plasma reactor, measured with GC, ICCD, OES and high-speed imaging.',
   stats:[['Co-author','Int. J. Hydrogen Energy 73 (2024)']],
   problem:'Cracking part of the ammonia into hydrogen makes it easier to burn. The study maps how the hydrogen yield of a nanosecond pulsed plasma reactor depends on the discharge, the flow and the mixture.',
   role:'Undergraduate researcher, part-time, then M.Sc. researcher, full-time.',
   did:[['Measured',' hydrogen yields with gas chromatography across pulse frequency, energy per pulse and mixture ratio.'],['Characterized',' the discharge with ICCD imaging, optical emission spectroscopy and high-speed imaging, and analyzed the data in MATLAB.'],['Redesigned',' the reactor feed lines, which eliminated toxic NH₃ leaks and made stable NH₃–air mixtures possible.']],
   result:'Adding air raises the conversion, and higher pulse frequencies and longer residence times raise the hydrogen yield.',
   tools:['MATLAB'],links:[['Paper: doi.org/10.1016/j.ijhydene.2024.06.057','https://doi.org/10.1016/j.ijhydene.2024.06.057']],
   more:['Full entry in Research','#research-cdl'],related:['thesis','lox-mech']},

  /* University and student */
  {id:'formula',src:['university'],areas:['cfd','software'],art:'car',
   title:'Technion Formula Student',short:'Formula Student',org:'Technion Formula Student',when:'2021 – 2025',
   line:'Led the CFD simulation and analysis of each aero package, and automated the STAR-CCM+ runs and post-processing.',
   stats:[],
   problem:'Every aero-package iteration from the design team had to be simulated, analyzed and fed back, on a student team’s schedule.',
   role:'CFD Simulation and Analysis Lead in the aero team’s analysis sub-team. My B.Sc. final project.',
   did:[['Simulated and analyzed',' each aero-package iteration from the design team, and fed the results back.'],['Automated',' the repetitive 90%+ of each simulation with a STAR-CCM+ macro run with one click, plus a post-processing algorithm that extracted the values into an Excel workbook.'],['Passed on',' the knowledge with recorded tutorials and workshops for future teams.']],
   result:'The team built the package in carbon fiber from wood molds; its downforce and drag compared well against earlier Technion years. The team competed at Formula Student Spain and has won multiple international awards.',
   tools:['STAR-CCM+'],links:[],more:['Education','#education'],related:['openfoam','euler']},
  /* Tier-A course projects: case studies built from COURSES */
  {id:'srm-calc',src:['university'],areas:['propulsion'],course:'0860403',art:'srm',
   title:'Solid-motor parameter calculator',short:'Solid-motor calculator',org:'Solid Rocket Propulsion',when:'',
   line:'A calculator for solid-motor parameters (chamber pressure, c*, γ, molecular weight), validated against tutorial problems.'},
  {id:'euler',src:['university'],areas:['cfd','software'],course:'086376',art:'euler',
   title:'C-mesh generator and 2D Euler solver',short:'Euler solver',org:'Computational Aerodynamics',when:'',
   line:'My own C/C++ mesh generator and Beam & Warming Euler solver for a NACA airfoil.',tools:['C/C++'],related:['openfoam','formula']},
  {id:'mpe-mech',src:['university'],areas:['combustion'],course:'0560402',art:'mech',
   title:'Methyl propyl ether mechanism',short:'Ether mechanism',org:'Molecular and Chemical Kinetic Modeling',when:'',
   line:'A mechanism built in RMG and run in Cantera, validated against shock-tube CO time histories.',tools:['RMG','Cantera'],related:['lox-mech']},
  {id:'jp10',src:['university'],areas:['combustion'],course:'0880413',art:'flame',
   title:'JP-10 as a scramjet fuel',short:'JP-10 scramjet fuel',org:'Dynamics and Combustion of Sprays',when:'',
   line:'A skeletal JP-10 mechanism within 1% of a published detailed one, simulated at scramjet operating points.',tools:['Cantera'],related:['lox-mech']},
  {id:'jet-cycle',src:['university'],areas:['propulsion'],course:'085407',art:'jet',
   title:'Reconnaissance-aircraft engine cycle',short:'Engine cycle',org:'Introduction to Jet Engines',when:'',
   line:'On-design and off-design cycle of a reconnaissance-aircraft engine in GasTurb 13.',tools:['GasTurb 13']},
  {id:'dns',src:['university'],areas:['cfd'],course:'086366',art:'dns',
   title:'DNS channel-flow analysis',short:'DNS analysis',org:'Introduction to Turbulent Flow',when:'',
   line:'Mean profiles, Reynolds stresses, spectra and coherent structures from DNS channel-flow data.',tools:['MATLAB'],related:['openfoam']}
];

/* ----- Research contexts (section 5) -----
   Facts from the CV research page (Dec 2026) and the brief. One entry per lab or setting.
   lead: [bold lead-in, rest of sentence] pairs, as written on the CV · result: headline from the paper's abstract
   methods: chips · pub: PUBLICATIONS id · draw: key of the line drawing in site.js (section 5 block) */
const RESEARCH=[
  {id:'tfil',lab:'Thermo-Fluids & Interfaces Lab',org:'Technion, Aerospace Engineering',advisor:'Prof. Alexandros Terzis',place:'Haifa, Israel',
   role:'M.Sc. Researcher, full-time',when:'September 2023 – March 2025',
   project:'Two-fluid flow interactions in a coupled free-flow and porous-media system',note:'M.Sc. thesis',
   lead:[
     ['Developed a new method to seed a non-aqueous fluid (oleic acid)',' with fluorescent micro-PIV tracer particles, matching the resolution reached in water. This made the water–oleic acid experiments behind the Physics of Fluids paper possible.'],
     ['Measured velocity fields with micro particle image velocimetry (µPIV)',' at the free-flow/porous-media interface, experimentally validating a viscosity-invariant slip length with water and oleic acid.']
   ],
   result:['24–27 µm','Slip length with water (1 cSt) and oleic acid (43.9 cSt): unchanged within the measurement resolution, and within 5 % of reference values'],
   methods:['µPIV','Fluorescent tracer seeding','Hele–Shaw-type channel','Water and oleic acid'],
   pub:'delmastro2025',draw:'slip'},
  {id:'cdl',lab:'Combustion and Diagnostics Lab',org:'Technion, Aerospace Engineering',advisor:'',place:'Haifa, Israel',
   role:'Undergraduate Researcher, part-time (2021–22) → M.Sc. Researcher, full-time (2022–23)',when:'October 2021 – August 2023',
   project:'Ammonia reforming with nanosecond pulsed high-frequency plasma',note:'Co-author, Int. J. Hydrogen Energy (2024)',
   lead:[
     ['Measured hydrogen yields with gas chromatography (GC)',' in a parametric study of ammonia and ammonia–air reforming, varying pulse frequency, energy per pulse and mixture ratio.'],
     ['Characterized the plasma discharge',' with ICCD imaging, optical emission spectroscopy and high-speed imaging, and analyzed the data in MATLAB to link the discharge structure to hydrogen yield and mixture temperature.'],
     ['Redesigned the reactor feedlines,',' eliminating toxic NH₃ leaks and making stable NH₃–air mixtures possible.']
   ],
   result:null,
   methods:['Gas chromatography','ICCD imaging','Optical emission spectroscopy','High-speed imaging','MATLAB','Feed-line design'],
   pub:'faingold2024',draw:'plasma'},
  {id:'letara',lab:'Research on the job',org:'Letara Ltd., hybrid rocket propulsion',advisor:'',place:'Sapporo, Japan',
   role:'Propulsion and Fluid Systems Engineer',when:'April 2025 – June 2026',
   project:'N₂O blowdown modeling for self-pressurizing feed systems',note:'First author, AIAA SciTech 2026',
   lead:[
     ['Developed a gas blowdown model for self-pressurizing N₂O feed systems',' that tracks the development of pressure, mass, mass flow rate of the system from initial mass and pressure.'],
     ['','Coupled mass and energy balances with real-fluid thermodynamic properties. Liquid–vapor phase change, latent heat, and the transition to gas-only discharge. Choked flow and two-phase discharge, using a homogeneous equilibrium model.'],
     ['','Designed an experimental stand and conducted end to end cold flow tests. Experimental validation against tank pressure, remaining mass, and mass flow rate, with low overall error reported.']
   ],
   result:['Within 5 %','Predicted flow rate against test data'],
   methods:['Thermofluid modelling','Self-pressurizing N₂O','Validation against test data'],
   pub:'kabour2026',draw:'blowdown'}
];

/* ----- Publications (section 5) -----
   authors: full names as on the CV; the site sets Rany Kabour in bold
   role: first author or co-author · context: RESEARCH id · project: PROJECTS id
   doi: verified on publisher-linked pages (Dec 2026), except kabour2026, which follows AIAA's DOI pattern for the paper number: confirm
   summary: plain language, from the abstract and the CV · part: what Rany did, from the CV */
const PUBLICATIONS=[
  {id:'kabour2026',year:2026,authors:'Rany Kabour, Syamantak Nath, Jeje Kudakwashe, Marco Rotondi and Landon Kamps',
   title:'Nitrous Oxide Gas Blowdown Modeling',venue:'AIAA SciTech 2026 Forum',where:'Orlando, FL',ref:'AIAA 2026-1398',
   role:'First author',context:'letara',project:'n2o-blowdown',doi:'10.2514/6.2026-1398',
   summary:'Self-pressurizing N₂O feed systems push the oxidizer out with the propellant’s own vapor, so tank pressure and flow fall as the tank empties. The paper models that blowdown and compares it with test data; the predicted flow rate is within 5 % of the measurements.',
   part:'First author. Work performed at Letara.'},
  {id:'delmastro2025',year:2025,authors:'Mario Del Mastro, Rany Kabour and Alexandros Terzis',
   title:'Experimental validation of viscosity-invariant slip length at fluid–porous interfaces using water and oleic acid',venue:'Physics of Fluids',where:'',ref:'37(8), 082140',
   role:'Co-author',context:'tfil',project:'thesis',doi:'10.1063/5.0280010',
   summary:'Where a free flow passes a porous wall, the fluid slips along the interface instead of stopping. The slip length describes that effect, and it is expected to depend on the porous structure rather than on the fluid. The paper tests this with µPIV in a Hele–Shaw-type channel, using water (1 cSt) and oleic acid (43.9 cSt): the slip length stays at 24–27 µm for both.',
   part:'Developed the method that seeds oleic acid with fluorescent tracer particles, and measured the velocity fields. From my M.Sc. thesis.'},
  {id:'faingold2024',year:2024,authors:'Galia Faingold, Rany Kabour, Si Shen and Joseph K. Lefkowitz',
   title:'Reforming of ammonia and ammonia-air mixtures in a homogenous plasma reactor: Parametric study of hydrogen yields',venue:'Int. J. Hydrogen Energy',where:'',ref:'73, 856–867',
   role:'Co-author',context:'cdl',project:'plasma',doi:'10.1016/j.ijhydene.2024.06.057',
   summary:'Cracking part of the ammonia into hydrogen makes it easier to burn in engines. The paper uses a nanosecond pulsed plasma reactor to map how the hydrogen yield from ammonia and ammonia–air mixtures depends on the discharge, the flow and the mixture. Adding air raises the conversion, and higher pulse frequencies and longer residence times raise the yield.',
   part:'Hydrogen measurements by gas chromatography, plasma imaging and spectroscopy, and the reactor feed-line redesign.'}
];

/* ----- Education (section 6) ----- */
const EDUCATION={
  school:'Technion – Israel Institute of Technology',place:'Haifa, Israel',
  degrees:[
    {deg:'M.Sc. Aerospace Engineering',when:'March 2025',grades:['GPA 88.5/100','Thesis 92/100'],
     note:'Thesis: two-fluid flow interactions in a coupled free-flow and porous-media system (Thermo-Fluids & Interfaces Lab).',link:['#research-tfil','Research']},
    {deg:'B.Sc. Aerospace Engineering',when:'September 2022',grades:[],
     note:'Final project: Technion Formula Student',link:null,
     role:'CFD Simulation and Analysis Lead',
     desc:'A student engineering competition to design, manufacture, build and race a formula-style vehicle.',
     bullets:[
       'Designed aerodynamic surfaces to achieve a high downforce-to-drag ratio.',
       'Developed algorithms to automate the STAR-CCM+ simulation, post-processing and data analysis.',
       'Recorded tutorials to retain the knowledge I acquired in the project.',
       'Provide ongoing technical guidance and mentorship to new Formula Student team members.'
     ]}
  ],
  /* Relevant coursework (31), ordered by usefulness for launcher propulsion, fluid-systems and CFD roles (Dec 2026).
     The first `relShow` are shown; the rest open with a button. Names that match a COURSES entry link to its project. */
  relShow:5,
  relevant:['Rocket Propulsion','Solid Rocket Propulsion','Computational Aerodynamics','Compressible Flow, Inlets and Nozzles','Combustion Processes',
    'Fundamentals of Space Engineering','Heat Transfer in Aerospace Engineering','Viscous Flow and Heat Transfer','Introduction to Turbulent Flow','Workshop in Computational Aerodynamics',
    'Turbomachinery Aero-Thermal Fundamentals','Aerospace Engineering Design and Manufacturing','Molecular and Chemical Kinetic Modeling','Dynamics and Combustion of Sprays','Introduction to Supersonic Combustion',
    'The Ramjet Engine','Fundamentals of Hypersonic Gas Dynamics','Servo Systems Design','Introduction to Boundary Layers','Similarity and Approximation Methods',
    'Thermodynamics 2','Thermodynamics 1','Projects in Mechanical Design','Integrated Logistics Support','Introduction to Jet Engines',
    'Preliminary Design of Aircraft','Incompressible Aerodynamics','Internal Combustion Engines','Aircraft Aeroacoustics','Seminar in Aerodynamics',
    'Water Waves']
};

/* ----- Courses (Education section) -----
   tier: A shown by default and in the explorer · B in the expandable list · C expandable, low priority
   mode: Personal or Group · role: what Rany did in a group project · review: true for literature studies
   Entries without a code or project are not shown (Rocket Propulsion is listed in EDUCATION.highlighted)
   Wording cautions (brief): literature studies are reviews; ILS programme is a conceptual course exercise;
   the scramjet project used a published detailed mechanism. */
const COURSES=[
  {code:'0860403',name:'Solid Rocket Propulsion',tier:'A',mode:'Group',role:'',tools:[],
   project:'Calculator for solid-motor parameters (chamber pressure, c*, γ, molecular weight…), validated against tutorial problems.'}, /* open point: a second project, Rany's role and tools */
  {code:'086376',name:'Computational Aerodynamics',tier:'A',mode:'Personal',role:'',tools:['C/C++'],
   project:'Own C/C++ code: a TTM C-mesh generator around a NACA 00XX airfoil, and a 2D Euler solver (Beam & Warming) for NACA0012 with curvilinear transform, artificial viscosity, and time-step and Mach studies.'},
  {code:'0560402',name:'Molecular and Chemical Kinetic Modeling',tier:'A',mode:'Group',role:'Built the mechanism and ran the simulations',tools:['RMG','Cantera'],
   project:'Built a mechanism for methyl propyl ether in RMG, ran oxidation and pyrolysis in Cantera, and validated it against shock-tube CO time histories.'},
  {code:'0880413',name:'Dynamics and Combustion of Sprays',tier:'A',mode:'Personal',role:'',tools:['Cantera'],
   project:'JP-10 as a scramjet fuel. Starting from a published detailed mechanism, a skeletal mechanism stayed within 1% of the detailed one at much lower cost, simulated at scramjet operating points.'},
  {code:'085407',name:'Introduction to Jet Engines',tier:'A',mode:'Personal',role:'',tools:['GasTurb 13'],
   project:'Cycle design of a reconnaissance-aircraft engine, on-design and off-design (pressure ratio, thrust, fuel use, operating line).'},
  {code:'086366',name:'Introduction to Turbulent Flow',tier:'A',mode:'Personal',role:'',tools:['MATLAB'],
   project:'DNS channel-flow analysis: mean profiles, Reynolds stresses, spectra and correlations, coherent structures.'},
  {code:'086480',name:'Turbomachinery Aero-Thermal Fundamentals',tier:'B',mode:'Personal',role:'',tools:['MATLAB'],
   project:'Axial compressor design: IGV and rotor angles, efficiency, diffusion factor, free vortex.'},
  {code:'086800',name:'Fundamentals of Hypersonic Gas Dynamics',tier:'B',review:true,mode:'Group',role:'Covered C/C dissipation and ablation',tools:[],
   project:'Literature survey of hypersonic thermal protection: C/C composites, carbon ablation, thermoacoustic loads.'},
  {code:'086470',name:'Introduction to Supersonic Combustion',tier:'B',review:true,mode:'Personal',role:'',tools:[],
   project:'Literature study of high-frequency pulsed fuel injection into supersonic crossflow.'},
  {code:'086478',name:'Combustion Processes',tier:'B',mode:'Personal',role:'',tools:[],
   project:'Analytical study of flame stability and the Landau limit (sawtooth, sinusoidal and conical flames, stretch).'},
  {code:'086395',name:'Aircraft Aeroacoustics',tier:'B',mode:'Personal',role:'',tools:['MATLAB'],
   project:'MATLAB code for the acoustic field of a rotating propeller (compact, far-field, Doppler).'},
  {code:'085695',name:'Preliminary Design of Aircraft',tier:'B',mode:'Group',role:'Weight estimates and the aero package (wing, tail)',tools:['SolidWorks','XFLR5'],
   project:'Short-field tourism variant of the Arava, with the aero package checked in XFLR5.'},
  {code:'085640',name:'Integrated Logistics Support',tier:'B',mode:'Group',role:'Wrote the ILS tasks and the Gantt schedule',tools:[],
   project:'ILS plan for a conceptual space-tourism programme (HERMES / Laika Starship), a course exercise: maintenance, GSE, supply, training, facilities, PHS&T.'},
  {code:'085634',name:'Projects in Mechanical Design',tier:'C',mode:'Group',role:'Mechanism understanding and sizing (rope, pulley housing)',tools:['SolidWorks'],
   project:'Recreated the Wright brothers’ elevator and rudder steering.'},
  {code:'0860802',name:'Similarity and Approximation Methods',tier:'C',mode:'Personal',role:'',tools:['MATLAB'],
   project:'Glass vs squeeze ketchup bottle, using Buckingham Pi.'},
  {code:'',name:'Rocket Propulsion',tier:'',mode:'',role:'',tools:[],
   project:''} /* on the CV; open point: was there a project? */
];

/* ----- Skills (section 7) -----
   Merged from all CV versions, each skill once. Each item is [name, note]; the note is optional (level, scope or example).
   Order inside a group matters: the first SKILL_SHOW items are visible, the rest sit behind "Show all". */
const SKILL_SHOW=5;
const SKILLS=[
  {group:'Propulsion & fluid systems',items:[['Feed-system design',''],['P&ID development',''],['Component specification and valve selection',''],['High-pressure gas systems',''],['MEOP definition and relief-device sizing',''],['Purge and vent systems',''],['Piping and fittings','e.g., Swagelok'],['Tubing layout and routing',''],['Propellant-loading GSE',''],['Safety interlocks',''],['Safety-critical propellant handling',''],['Self-pressurizing N₂O systems',''],['Hybrid propulsion','']]},
  {group:'Analysis & modeling',items:[['LOX feed-system transient modeling',''],['Cryogenic tank pressurization and chilldown modeling',''],['Transient blowdown modeling',''],['Real-fluid thermodynamics',''],['Two-phase flow and cavitation',''],['Compressible and choked flow',''],['Pressure-drop analysis',''],['Mass and energy balances',''],['Ignition-transient analysis',''],['Propulsion performance analysis',''],['Sensitivity analysis',''],['Design optimization',''],['Turbulence modeling',''],['Mesh-convergence studies','']]},
  {group:'Test & verification',items:[['Cold-flow and hot-fire testing',''],['Test-bench development',''],['Qualification and acceptance testing',''],['Proof, burst, leak, pressure-cycle and relief-valve testing',''],['Test planning and procedure development',''],['Assembly, integration and test (AIT)',''],['Data acquisition',''],['Sensor calibration',''],['Test-data analysis and measurement uncertainty',''],['Vibration and thermal testing',''],['Technical reporting and presentation','']]},
  {group:'Systems engineering',items:[['System definition',''],['Requirements traceability',''],['Risk assessment and single-point-failure analysis',''],['Root-cause analysis',''],['Materials and oxygen compatibility',''],['Verification and test strategy',''],['Design reviews','']]},
  {group:'Standards',items:[['SpaceX Rideshare Payload User’s Guide','applied'],['ECSS-E-ST-35, -35-03 and -10-03','self-studying']]},
  {group:'Simulation software',items:[['OpenFOAM',''],['STAR-CCM+',''],['Cantera',''],['CoolProp',''],['NASA CEA',''],['RMG',''],['ParaView',''],['GasTurb','']]},
  {group:'Programming',items:[['Python',''],['MATLAB',''],['C/C++',''],['C#',''],['Java','']]},
  {group:'CAD & manufacturing',items:[['SolidWorks',''],['Fusion 360',''],['FreeCAD','incl. Python API scripting'],['Engineering drawings',''],['3D modeling and printing','']]},
  {group:'Languages',items:[['Arabic','native'],['Hebrew','fluent'],['English','fluent'],['German','A1, learning'],['Open to learning new languages','']]}
];

/* ----- loxsim feature block (section 4b) -----
   Facts from the lox-sim-case-study repo: validations/validations.json and case_studies/ (Dec 2026).
   pb: playback pages in demos/validation/<file>.html (the repo's viewer, same runs and settings) with a caption.
   page: the hash of the stand-alone page in loxsim.html (placeholders until those pages are built). */
/* Bullets under case study 1 on the page (the card list; the pop-up has its own text) */
const LOXSIM_CS1_LIST=[
    
       '**Recommended shutdown:** snap to 31.3°, then a tuned “valve stroking” close to 9° in 30 ms. Peak 44.5 bar, at least 7.5 bar under the 54 bar line limit, no vapor cavity.',
  '**Throttling recommendation:** Hold the valve at the required partial opening. Follow the tuned valve-position table for transitions, using the recommended shutdown stroke rate. All four throttle levels settled within ±0.02% of their mean.',
  '**PWM ruled out:** Rapid valve strokes violated the required pressure margin, while longer closed intervals allowed the chamber to depressurize to approximately 1 bar before the valve reopened.'
];
const LOXSIM={
  caps:[
    ['Water hammer and pressure waves','Simulate pressure surges and wave propagation using real-fluid properties from CoolProp, pipe-wall elasticity, and quasi-steady and unsteady friction.'],
    ['Cavitation and column separation','Track vapor nucleation, cavity growth and collapse, and resulting pressure spikes using separate liquid and vapor balances.'],
    ['Valves, orifices and venturis','Evaluate pressure losses, choking and cavitating-venturi behavior, including valve characteristics defined through Cv and FL tables.'],
    ['Pressurized-tank dynamics','Simulate changing feedline inlet conditions with a tank model accounting for ullage, helium pressurization, wall heat transfer and evaporation.'],
    ['Numerical verification','Assess grid and time-step sensitivity, Courant-number effects and conservation residuals with a semi-implicit θ-scheme solver.'],
    ['Interactive playback','Explore each run through interactive HTML playback visualizing heat map of properties propagation through the system and plots at different sections.'],
    ['Upcoming engineering tools','Pumps, injector, reaction mechanisms, and combustion dynamics.','soon','Currently being implemented'],
    ['Cryogenic chilldown - Research','Derive a new model and implement it in loxsim to extend the simulator’s capabilities.','soon','Currently being implemented']
  ],
  outOfScope:'Not modelled: 2D/3D flow.',
  cases:[
    {id:'case-1',n:1,status:'done',page:'case-study-1.html',
     pb:[['b1_closure_safe','Shutdown, tuned 30 ms (chamber held): 46.6 bar'],['b2_closure_at_limit','Shutdown at the limit, 17.6 ms: 54.3 bar'],['b3_closure_over_limit','Shutdown over the limit, 10 ms: column separation'],['b4_throttle_25pct','Proportional throttle to 25 % and back'],['b5_pulse_onoff_5hz_50pct','On/off pulsing, 5 Hz, 50 %']],
     title:'Main LOX valve shutdown and throttling',
     sub:'30 kN-class pressure-fed LOX/kerosene engine',
     bullets:[
       'Most of the ball valve\u2019s stroke does nothing: closing from fully open (90\u00b0) to \u03b8* = 31.3\u00b0 cuts the flow by only 1 %, and the flow stops at 9\u00b0. So the closure is designed over that 31.3\u00b0 \u2192 9\u00b0 active range, not 90\u00b0 \u2192 0\u00b0.',
       'Recommended shutdown: snap to 31.3\u00b0, then a tuned \u201cvalve stroking\u201d close to 9\u00b0 in 30 ms. Peak 44.5 bar, at least 7.5 bar under the 54 bar line limit, no vapor cavity.',
       'A constant-rate close needs about twice the time for the same margin, and a table tuned against a fixed chamber pressure reaches 57.5 bar in the engine, so the table was re-tuned with the chamber in the loop.',
       'Throttling: hold a proportional opening (settled within \u00b10.02 %, worst peak 39.3 bar).',
       'PWM pulsing ruled out for the evaluated conditions: Rapid valve strokes violated the required pressure margin, while longer closed intervals allowed the chamber to depressurize to approximately 1 bar before the valve reopened.'
     ]},
    {id:'case-2',n:2,status:'soon',title:'Second case study',sub:'In preparation',bullets:[]}
  ],
  validations:[
    {id:'01',pb:[['v01_joukowsky_instant_closure','Square wave after an instant closure']],what:'Pressure spike when a valve slams shut in a LOX line',ref:'Joukowsky theory',head:'+0.29 % on the spike, +0.03 % on the period',st:'pass'},
    {id:'02',pb:[['v02_gradual_closure_theta1','150 ms closure, θ = 1'],['v02_gradual_closure_theta06','150 ms closure, θ = 0.6']],what:'How much of the answer is numerical error',ref:'Exact method of characteristics',head:'First peak within 0.4 % on every grid',st:'pass'},
    {id:'03',pb:[['v03_adelaide_v030','V0 = 0.30 m/s']],what:'Water hammer measured in a laboratory pipe',ref:'Bergant et al. 2001',head:'First peak within 0.6 m of head at three flow speeds',st:'pass'},
    {id:'04',pb:[['v04_dlr_20200803_8','7.6 m/s'],['v04_dlr_20200805_9','11.3 m/s, the test over its limit']],what:'Cryogenic surge in liquid nitrogen, 28 to 83 bar',ref:'DLR open raw data, 9 tests',head:'Wave speed within 3 %, first peak +1 to +6 % (on the safe side)',st:'pass'},
    {id:'05',pb:[['v05_adelaide_v030_vardy_brown','Vardy-Brown, θ = 1'],['v05_adelaide_v030_vardy_brown_theta06','Vardy-Brown, θ = 0.6']],what:'How fast pressure waves die out',ref:'Bergant et al. 2001',head:'Decay within 2 to 8 % in turbulent flow, 20 % low in laminar flow',st:'partial',
     why:'Every unsteady-friction model under-damps laminar flow; the paper’s own models do too.'},
    {id:'06',pb:[['v06_ransom_faucet','Void front moving down the pipe']],what:'Liquid and gas separating under gravity',ref:'Ransom faucet, exact solution',head:'Converges; the test found and fixed a scheme weakness',st:'pass'},
    {id:'07',pb:[['v07_hem_limit','Slow pressure front in boiling oxygen']],what:'Sound speed in boiling LOX, 877 → 4 m/s',ref:'Equilibrium thermodynamics',head:'Within 0.14 %',st:'pass'},
    {id:'08',pb:[['v08_phase_appearance','Flashing front running up the line']],what:'Flashing when a LOX line is vented',ref:'Conservation laws',head:'Mass and energy conserved to 1e-15',st:'pass'},
    {id:'09',pb:[['v09_u22_v030_theta1','Calibration run, θ = 1'],['v09_u22_v030_theta06','Calibration run, θ = 0.6']],what:'Vapor cavity at a valve and the spike when it collapses',ref:'Bergant & Simpson 1999, 60 runs',head:'92.7 m against 95.6 m measured; cavity duration within 0.5 %',st:'pass'},
    {id:'10',pb:[['v10_stone_sekas_run177','Run 177, choked']],what:'Cavitating venturi as a flow controller',ref:'NASA TM X-1689, 89 runs',head:'Choked flow within 4.3 % rms on runs not used for fitting',st:'pass'},
    {id:'11',pb:[['v11_edmonds_hord_run107','Run 107, pressure along the venturi']],what:'Cavities in a cryogenic venturi',ref:'NBS TN 374',head:'No cavity forms in 1D; 6 of 6 were measured',st:'fail',
     why:'The cavities start on a curved wall where only a 2D/3D model sees the low pressure. Kept as a documented 1D limit.'},
    {id:'12',pb:[['v12_lacovic_test7','Test 7, 415 s expulsion']],what:'Helium needed to pressurize a LOX tank',ref:'NASA TM X-2013, 8 expulsions',head:'Pressure within 0.1 psi; helium 26 % low',st:'fail',
     why:'The model’s ullage is well mixed; the real one is stratified. Not used to size a helium supply.'}
  ]
};
