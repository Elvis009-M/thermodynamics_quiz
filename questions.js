const QUESTION_BANK = [
  // ==========================================
  // ENERGY, ENERGY TRANSFER & FIRST-LAW ANALYSIS
  // ==========================================
  {
    chapter: "Energy, Energy Transfer & First-Law Analysis",
    type: "mcq",
    question: "Which statement best defines a thermodynamic system?",
    options: [
      "The entire universe outside a control surface",
      "The matter or region chosen for study, separated from surroundings by a boundary",
      "Only a rigid, insulated container of fixed mass",
      "Any device where mass crosses a boundary continuously"
    ],
    answer: 1,
    explanation: "A system is the matter or region selected for study, bounded by a real or imaginary surface separating it from surroundings."
  },
  {
    chapter: "Energy, Energy Transfer & First-Law Analysis",
    type: "mcq",
    question: "A closed system is characterized by which boundary condition?",
    options: [
      "Both mass and energy cross the boundary",
      "Neither mass nor energy crosses the boundary",
      "No mass crosses the boundary, but energy can cross as heat or work",
      "Mass crosses the boundary, but heat transfer is strictly zero"
    ],
    answer: 2,
    explanation: "Closed systems have fixed mass (no mass crosses the boundary), while heat and work may cross."
  },
  {
    chapter: "Energy, Energy Transfer & First-Law Analysis",
    type: "mcq",
    question: "Which of the following is an isolated system?",
    options: [
      "An open boiler feedwater heater",
      "A piston–cylinder assembly with heat addition",
      "A perfectly insulated, sealed rigid container with no work or heat interactions",
      "A steady-flow steam turbine"
    ],
    answer: 2,
    explanation: "Isolated systems permit neither mass nor energy transfer across their boundaries."
  },
  {
    chapter: "Energy, Energy Transfer & First-Law Analysis",
    type: "mcq",
    question: "Why can only a quasi-equilibrium process be drawn as a continuous solid line on a P–v diagram?",
    options: [
      "Because heat transfer is zero throughout the process",
      "Because the system remains infinitesimally close to equilibrium so properties are uniform at every instant",
      "Because work is a point function",
      "Because the volume remains constant"
    ],
    answer: 1,
    explanation: "Quasi-equilibrium processes remain near equilibrium so single-valued state properties define a continuous path on P–v."
  },
  {
    chapter: "Energy, Energy Transfer & First-Law Analysis",
    type: "mcq",
    question: "Which statement accurately distinguishes temperature from heat?",
    options: [
      "Temperature is energy in transition; heat is a state property",
      "A hot body contains heat, whereas a cold body contains internal energy",
      "Temperature is a property indicating thermal state; heat is energy crossing a boundary due to a temperature difference",
      "Both temperature and heat are path functions"
    ],
    answer: 2,
    explanation: "Temperature is an intensive state property; heat is transient energy crossing a boundary due to ΔT."
  },
  {
    chapter: "Energy, Energy Transfer & First-Law Analysis",
    type: "mcq",
    question: "Macroscopic kinetic energy differs from microscopic molecular kinetic energy because macroscopic kinetic energy is:",
    options: [
      "Disorganized and independent of outside reference frames",
      "Organized energy possessed by the system as a whole relative to an external reference frame",
      "Equal to latent internal energy",
      "Always zero for flowing fluids"
    ],
    answer: 1,
    explanation: "Macroscopic KE belongs to the bulk system relative to an external reference frame."
  },
  {
    chapter: "Energy, Energy Transfer & First-Law Analysis",
    type: "mcq",
    question: "For a stationary closed system where velocity and elevation of the center of gravity remain constant (ΔKE = ΔPE = 0), the change in total energy ΔE equals:",
    options: ["ΔH", "ΔU", "W_b", "PΔV"],
    answer: 1,
    explanation: "ΔE = ΔU + ΔKE + ΔPE; for stationary systems ΔKE = ΔPE = 0 ⇒ ΔE = ΔU."
  },
  {
    chapter: "Energy, Energy Transfer & First-Law Analysis",
    type: "mcq",
    question: "Which expression correctly represents the specific mechanical energy e_mech of a flowing fluid?",
    options: [
      "u + V^2/2 + gz",
      "P/ρ + V^2/2 + gz",
      "h + V^2/2 + gz",
      "P v + u"
    ],
    answer: 1,
    explanation: "Specific mechanical energy of a flowing fluid is flow work plus KE plus PE: P/ρ + V^2/2 + gz."
  },
  {
    chapter: "Energy, Energy Transfer & First-Law Analysis",
    type: "mcq",
    question: "Why is thermal energy NOT classified as mechanical energy?",
    options: [
      "Because thermal energy has different units than work",
      "Because the Second Law of Thermodynamics prevents complete, direct conversion of thermal energy into mechanical work",
      "Because pressure is not a form of energy",
      "Because internal energy is path-dependent"
    ],
    answer: 1,
    explanation: "By the Second Law, disorganized thermal energy cannot be converted completely and directly into mechanical work."
  },
  {
    chapter: "Energy, Energy Transfer & First-Law Analysis",
    type: "mcq",
    question: "Steady wind blows at 8.5 m/s. What is the kinetic energy per unit mass of the wind?",
    options: ["4.25 J/kg", "17.00 J/kg", "36.13 J/kg", "72.25 J/kg"],
    answer: 2,
    explanation: "ke = V^2 / 2 = 8.5^2 / 2 = 36.125 J/kg."
  },
  {
    chapter: "Energy, Energy Transfer & First-Law Analysis",
    type: "mcq",
    question: "Using the wind speed of 8.5 m/s (ke = 36.125 J/kg), what is the total wind energy for a mass of 10 kg?",
    options: ["36.13 J", "85.00 J", "361.25 J", "3612.5 J"],
    answer: 2,
    explanation: "E = m · ke = 10 × 36.125 = 361.25 J."
  },
  {
    chapter: "Energy, Energy Transfer & First-Law Analysis",
    type: "mcq",
    question: "Using the same steady wind speed of 8.5 m/s, what is the wind power potential for an air mass flow rate of 1154 kg/s?",
    options: ["9.81 kW", "41.69 kW", "83.38 kW", "416.9 kW"],
    answer: 1,
    explanation: "Ė = ṁ · ke = 1154 × 36.125 = 41,688 W ≈ 41.69 kW."
  },
  {
    chapter: "Energy, Energy Transfer & First-Law Analysis",
    type: "mcq",
    question: "Which of the following is true regarding an adiabatic process?",
    options: [
      "Temperature must remain constant (ΔT = 0)",
      "Heat transfer across the boundary is zero (Q = 0), though temperature can still change via work",
      "Both heat and work must be zero",
      "Pressure remains constant"
    ],
    answer: 1,
    explanation: "Adiabatic means Q = 0; work can still alter internal energy and temperature."
  },
  {
    chapter: "Energy, Energy Transfer & First-Law Analysis",
    type: "mcq",
    question: "Under the standard thermodynamic sign convention used in the EL/MC 267 lecture notes:",
    options: [
      "Heat to a system is negative; work done by a system is positive",
      "Heat to a system is positive; work done by a system is positive",
      "Heat from a system is positive; work done on a system is positive",
      "Both heat to a system and work done by a system are negative"
    ],
    answer: 1,
    explanation: "Standard sign convention: Q_in > 0 and W_out > 0."
  },
  {
    chapter: "Energy, Energy Transfer & First-Law Analysis",
    type: "mcq",
    question: "Why is ∫_1^2 δW written as W_12 rather than ΔW?",
    options: [
      "Because work is an exact differential",
      "Because systems do not possess work at a state; work is an inexact differential (path function)",
      "Because work is always zero in a closed system",
      "Because volume is constant"
    ],
    answer: 1,
    explanation: "Work is a path function (inexact differential δW), not a property; ΔW is meaningless."
  },
  {
    chapter: "Energy, Energy Transfer & First-Law Analysis",
    type: "mcq",
    question: "A candle burns inside a well-insulated room. Taking the room (air + candle) as the system, what are Q and ΔU?",
    options: [
      "Q > 0, ΔU > 0",
      "Q = 0, ΔU = 0",
      "Q < 0, ΔU < 0",
      "Q = 0, ΔU > 0"
    ],
    answer: 1,
    explanation: "Well-insulated room (Q = 0) with no work (W = 0) gives ΔU = 0 (chemical converts to sensible)."
  },
  {
    chapter: "Energy, Energy Transfer & First-Law Analysis",
    type: "mcq",
    question: "A well-insulated electric oven is heated by an internal heating element. If the entire oven including the heating element is chosen as the system, the energy crossing the boundary is:",
    options: ["Heat transfer", "Electrical work interaction", "Flow work", "Boundary work"],
    answer: 1,
    explanation: "Electrons cross the system boundary via electrical wires, constituting electrical work."
  },
  {
    chapter: "Energy, Energy Transfer & First-Law Analysis",
    type: "mcq",
    question: "In the same electric oven, if only the air inside the oven is chosen as the system (excluding the heating element), the energy crossing the system boundary is:",
    options: [
      "Electrical work",
      "Shaft work",
      "Heat transfer due to temperature difference",
      "Isolated energy"
    ],
    answer: 2,
    explanation: "The boundary surrounds the element surface; energy enters the air solely due to ΔT (heat transfer)."
  },
  {
    chapter: "Energy, Energy Transfer & First-Law Analysis",
    type: "mcq",
    question: "How is electrical work W_e calculated when a constant potential difference V drives a constant current I for duration Δt?",
    options: [
      "W_e = V I / Δt",
      "W_e = V I Δt",
      "W_e = I^2 R / Δt",
      "W_e = V / (I Δt)"
    ],
    answer: 1,
    explanation: "Constant electrical power Ẇ_e = VI integrated over Δt yields W_e = VIΔt."
  },
  {
    chapter: "Energy, Energy Transfer & First-Law Analysis",
    type: "mcq",
    question: "For a resistor of resistance R, the electrical power input Ẇ_e into a thermal system equals:",
    options: ["I R^2", "I^2 R", "V / R^2", "V^2 R"],
    answer: 1,
    explanation: "Using Ohm's law V = IR, Ẇ_e = VI = I^2R = V^2/R."
  },
  {
    chapter: "Energy, Energy Transfer & First-Law Analysis",
    type: "mcq",
    question: "What did J.P. Joule's paddle-wheel experiments demonstrate?",
    options: [
      "Heat cannot be converted into work",
      "A fixed amount of work per unit mass produces a proportional temperature rise, establishing the equivalence of heat and work",
      "Internal energy depends on the path taken",
      "Gases obey Pv = RT at all pressures"
    ],
    answer: 1,
    explanation: "Joule proved a direct mechanical equivalent of heat, forming the experimental basis of the First Law."
  },
  {
    chapter: "Energy, Energy Transfer & First-Law Analysis",
    type: "mcq",
    question: "For a closed system undergoing a complete thermodynamic cycle, which equation represents the First Law?",
    options: [
      "∮ δQ + ∮ δW = 0",
      "∮ δQ = ∮ δW",
      "ΔU = Q + W",
      "Q_in = 0"
    ],
    answer: 1,
    explanation: "Over a complete cycle ΔU = 0, so ∮ δQ = ∮ δW."
  },
  {
    chapter: "Energy, Energy Transfer & First-Law Analysis",
    type: "mcq",
    question: "In a steam power plant operating in a cycle, the turbine develops 2000 kW, the feed pump consumes 10 kW, boiler heat input is 3800 kJ/kg, and condenser heat rejection is 3100 kJ/kg. What is the steam mass flow rate?",
    options: ["1.42 kg/s", "2.84 kg/s", "3.15 kg/s", "5.68 kg/s"],
    answer: 1,
    explanation: "ṁ(q_in - q_out) = Ẇ_t - Ẇ_p ⇒ ṁ(3800 - 3100) = 2000 - 10 ⇒ ṁ = 1990/700 = 2.84 kg/s."
  },
  {
    chapter: "Energy, Energy Transfer & First-Law Analysis",
    type: "mcq",
    question: "Which mathematical expression represents the Non-Flow Energy Equation (NFEE) for a stationary closed system?",
    options: [
      "Q_12 + W_12 = U_2 - U_1",
      "Q_12 - W_12 = U_2 - U_1",
      "W_12 - Q_12 = H_2 - H_1",
      "Q_12 - W_12 = h_2 - h_1"
    ],
    answer: 1,
    explanation: "NFEE for stationary closed system: Q_12 - W_12 = U_2 - U_1."
  },
  {
    chapter: "Energy, Energy Transfer & First-Law Analysis",
    type: "mcq",
    question: "During the compression stroke of an IC engine, heat rejected to cooling water is 145 kJ/kg and work input is 190 kJ/kg. What is the change in specific internal energy Δu?",
    options: ["-335 kJ/kg", "-45 kJ/kg", "+45 kJ/kg", "+335 kJ/kg"],
    answer: 2,
    explanation: "Δu = q - w = (-145) - (-190) = +45 kJ/kg."
  },
  {
    chapter: "Energy, Energy Transfer & First-Law Analysis",
    type: "mcq",
    question: "In an air motor cylinder, specific internal energy drops from 4200 kJ/kg to 2050 kJ/kg while the air does 1050 kJ/kg of work. What is the specific heat transfer q?",
    options: [
      "-1100 kJ/kg (heat rejected)",
      "+1100 kJ/kg (heat supplied)",
      "-3200 kJ/kg",
      "+3200 kJ/kg"
    ],
    answer: 0,
    explanation: "q = Δu + w = (2050 - 4200) + 1050 = -2150 + 1050 = -1100 kJ/kg."
  },
  {
    chapter: "Energy, Energy Transfer & First-Law Analysis",
    type: "mcq",
    question: "An air compressor compresses air at constant internal energy (Δu = 0) while rejecting 80 kJ/kg of heat to cooling water. What is the specific work w?",
    options: ["+80 kJ/kg", "-80 kJ/kg", "0 kJ/kg", "-160 kJ/kg"],
    answer: 1,
    explanation: "q - w = Δu ⇒ -80 - w = 0 ⇒ w = -80 kJ/kg (work input)."
  },
  {
    chapter: "Energy, Energy Transfer & First-Law Analysis",
    type: "mcq",
    question: "During a gas engine compression stroke, work done on the gas is 90 kJ/kg and heat rejected is 52 kJ/kg. Calculate Δu.",
    options: ["-142 kJ/kg", "-38 kJ/kg", "+38 kJ/kg", "+142 kJ/kg"],
    answer: 2,
    explanation: "Δu = q - w = (-52) - (-90) = +38 kJ/kg."
  },
  {
    chapter: "Energy, Energy Transfer & First-Law Analysis",
    type: "mcq",
    question: "Which statement defines Corollary 2 of the First Law?",
    options: [
      "A perpetual motion machine of the first kind is impossible",
      "The internal energy of a closed system remains unchanged if the system is isolated (Q=0, W=0 ⇒ U_1 = U_2)",
      "Heat transfer is always positive",
      "Work in a cycle equals zero"
    ],
    answer: 1,
    explanation: "Corollary 2: an isolated system (Q=0, W=0) has constant internal energy (U_1 = U_2)."
  },
  {
    chapter: "Energy, Energy Transfer & First-Law Analysis",
    type: "mcq",
    question: "What is a Perpetual Motion Machine of the First Kind (PMM1)?",
    options: [
      "A device that transfers heat from cold to hot without work",
      "A machine that produces a continuous supply of work without absorbing energy from the surroundings",
      "A frictionless reversible heat engine",
      "An adiabatic turbine with 100% efficiency"
    ],
    answer: 1,
    explanation: "A PMM1 violates the First Law by creating continuous work out of nothing."
  },
  {
    chapter: "Energy, Energy Transfer & First-Law Analysis",
    type: "mcq",
    question: "In a constant-volume (isochoric) non-flow process with no paddle wheel, boundary work W_b equals:",
    options: ["P(V_2 - V_1)", "0", "mR(T_2 - T_1)", "mc_p(T_2 - T_1)"],
    answer: 1,
    explanation: "Rigid boundaries have dV = 0, so W_b = ∫ P dV = 0."
  },
  {
    chapter: "Energy, Energy Transfer & First-Law Analysis",
    type: "mcq",
    question: "For a closed system undergoing a constant-pressure quasi-equilibrium process with no other work (W_other = 0), the heat transfer Q equals:",
    options: ["ΔU", "ΔH", "0", "P_1 V_1 ln(V_2/V_1)"],
    answer: 1,
    explanation: "At constant pressure with W_other = 0, Q = ΔU + PΔV = ΔH."
  },
  {
    chapter: "Energy, Energy Transfer & First-Law Analysis",
    type: "mcq",
    question: "When a closed system undergoes a constant-pressure quasi-equilibrium process with additional shaft or electrical work W_other, the energy balance simplifies to:",
    options: [
      "Q - W_other = U_2 - U_1",
      "Q - W_other = H_2 - H_1",
      "Q + W_other = H_2 - H_1",
      "Q = W_other"
    ],
    answer: 1,
    explanation: "Q - W_other - P_0(V_2 - V_1) = U_2 - U_1 ⇒ Q - W_other = H_2 - H_1."
  },
  {
    chapter: "Energy, Energy Transfer & First-Law Analysis",
    type: "mcq",
    question: "A cylinder contains 0.4 m^3 of air at 100 kPa and 80°C, compressed isothermally to 0.1 m^3. What is the boundary work W_b? (ln(0.25) = -1.3863)",
    options: ["+55.5 kJ", "-55.5 kJ", "-30.0 kJ", "+30.0 kJ"],
    answer: 1,
    explanation: "W_b = P_1 V_1 ln(V_2/V_1) = 100(0.4)ln(0.1/0.4) = 40(-1.3863) = -55.5 kJ."
  },
  {
    chapter: "Energy, Energy Transfer & First-Law Analysis",
    type: "mcq",
    question: "For a reversible adiabatic (isentropic) process of a perfect gas, the P–v relation is:",
    options: [
      "Pv = constant",
      "Pv^γ = constant, where γ = c_p/c_v",
      "P/v^γ = constant",
      "v/T = constant"
    ],
    answer: 1,
    explanation: "Isentropic perfect gas relation is Pv^γ = constant with γ = c_p/c_v."
  },
  {
    chapter: "Energy, Energy Transfer & First-Law Analysis",
    type: "mcq",
    question: "Which formula gives the boundary work per unit mass for a reversible adiabatic expansion of a perfect gas?",
    options: [
      "w = (p_1 v_1 - p_2 v_2) / (γ - 1)",
      "w = (p_2 v_2 - p_1 v_1) / (γ - 1)",
      "w = p_1 v_1 ln(v_2/v_1)",
      "w = c_p(T_2 - T_1)"
    ],
    answer: 0,
    explanation: "Integrating P = C v^(-γ) gives w = (p_1 v_1 - p_2 v_2)/(γ - 1)."
  },
  {
    chapter: "Energy, Energy Transfer & First-Law Analysis",
    type: "mcq",
    question: "For a polytropic process PV^n = C with n ≠ 1, the boundary work W_b is:",
    options: [
      "(P_2 V_2 - P_1 V_1) / (1 - n)",
      "(P_2 V_2 - P_1 V_1) / (n - 1)",
      "P_1 V_1 ln(V_2/V_1)",
      "0"
    ],
    answer: 0,
    explanation: "W_b = ∫ P dV = (P_2 V_2 - P_1 V_1)/(1 - n) for n ≠ 1."
  },
  {
    chapter: "Energy, Energy Transfer & First-Law Analysis",
    type: "mcq",
    question: "In the polytropic relation pv^n = C for a perfect gas, what value of n corresponds to a constant-volume process?",
    options: ["0", "1", "γ", "∞"],
    answer: 3,
    explanation: "As n → ∞, v = (C/P)^(1/n) → constant (isochoric)."
  },
  {
    chapter: "Energy, Energy Transfer & First-Law Analysis",
    type: "mcq",
    question: "In the polytropic relation pv^n = C for a perfect gas, what value of n corresponds to a constant-pressure process?",
    options: ["0", "1", "γ", "∞"],
    answer: 0,
    explanation: "For n = 0, Pv^0 = P = C (isobaric)."
  },
  {
    chapter: "Energy, Energy Transfer & First-Law Analysis",
    type: "mcq",
    question: "On a P–v diagram starting from the same initial state, how does an adiabatic expansion curve compare to an isothermal expansion curve?",
    options: [
      "The adiabatic curve is flatter and lies above the isothermal curve",
      "The adiabatic curve is steeper (n = γ > 1) and falls below the isothermal curve",
      "Both curves are identical",
      "The adiabatic curve is vertical"
    ],
    answer: 1,
    explanation: "Because γ > 1, Pv^γ = C drops faster than Pv = C during expansion."
  },
  {
    chapter: "Energy, Energy Transfer & First-Law Analysis",
    type: "mcq",
    question: "5 kg of steam in a piston–cylinder expands from u_1 = 2709 kJ/kg to u_2 = 2659.6 kJ/kg. Heat transfer to the steam is 80 kJ, and a paddle wheel transfers 23 kJ of work to the steam. Determine the work transfer from the steam to the piston.",
    options: ["144.0 kJ", "247.0 kJ", "350.0 kJ", "304.0 kJ"],
    answer: 2,
    explanation: "Q - (W_b + W_pw) = m(u_2 - u_1) ⇒ 80 - (W_b - 23) = 5(2659.6 - 2709) = -247 ⇒ W_b = 350 kJ."
  },
  {
    chapter: "Energy, Energy Transfer & First-Law Analysis",
    type: "mcq",
    question: "A gas is compressed from V_1 = 0.09 m^3 to V_2 = 0.03 m^3 according to p = -14V + 2.44 (with p in bar and V in m^3). Find the work W in kJ.",
    options: ["-9.6 kJ", "+9.6 kJ", "-4.8 kJ", "-14.4 kJ"],
    answer: 0,
    explanation: "W = ∫_{0.09}^{0.03} (-14V + 2.44) dV = [-7V^2 + 2.44V]_{0.09}^{0.03} = (0.0669 - 0.1629) bar·m^3 = -9.6 kJ."
  },
  {
    chapter: "Energy, Energy Transfer & First-Law Analysis",
    type: "mcq",
    question: "A gas expands from p_1 = 500 kPa, V_1 = 0.1 m^3 to p_2 = 100 kPa with pV = constant. Determine the work done in kJ. (ln 5 = 1.6094)",
    options: ["40.0 kJ", "50.0 kJ", "80.47 kJ", "160.94 kJ"],
    answer: 2,
    explanation: "W = P_1 V_1 ln(P_1/P_2) = 500(0.1)ln(500/100) = 50(1.6094) = 80.47 kJ."
  },
  {
    chapter: "Energy, Energy Transfer & First-Law Analysis",
    type: "mcq",
    question: "5 kg of nitrogen (R = 0.2968 kJ/kg·K) at 100 kPa and 250 K is compressed slowly according to pv^1.4 = constant to 450 K. Calculate the work input.",
    options: ["371.0 kJ", "520.5 kJ", "742.0 kJ", "1038.8 kJ"],
    answer: 2,
    explanation: "W = mR(T_2 - T_1)/(1 - n) = 5(0.2968)(450 - 250)/(1 - 1.4) = 296.8/(-0.4) = -742 kJ (742 kJ input)."
  },
  {
    chapter: "Energy, Energy Transfer & First-Law Analysis",
    type: "mcq",
    question: "1.5 kg of air (R = 0.287 kJ/kg·K) at 120 kPa and 24°C (297.15 K) is compressed isothermally to 600 kPa. Calculate the work input. (ln 5 = 1.6094)",
    options: ["127.9 kJ", "205.9 kJ", "255.8 kJ", "310.4 kJ"],
    answer: 1,
    explanation: "W = mRT_0 ln(P_1/P_2) = 1.5(0.287)(297.15)ln(120/600) = 127.92(-1.6094) = -205.9 kJ."
  },
  {
    chapter: "Energy, Energy Transfer & First-Law Analysis",
    type: "mcq",
    question: "A gas expands polytropically (pv^1.5 = C) from 350 kPa and 0.03 m^3 to a final volume of 0.2 m^3. Calculate the work done.",
    options: ["12.87 kJ", "21.00 kJ", "10.50 kJ", "15.42 kJ"],
    answer: 0,
    explanation: "P_2 = 350(0.03/0.2)^1.5 = 20.33 kPa; W = (20.333×0.2 - 350×0.03)/(1 - 1.5) = 12.87 kJ."
  },
  {
    chapter: "Energy, Energy Transfer & First-Law Analysis",
    type: "mcq",
    question: "Gases in an engine cylinder expand reversibly via pv^1.4 = C from 50 bar, 0.08 m^3/kg, u_1 = 950 kJ/kg to 1.6 bar, u_2 = 180 kJ/kg. What is the specific heat transfer q?",
    options: ["+144 kJ/kg", "-144 kJ/kg", "-626 kJ/kg", "+770 kJ/kg"],
    answer: 1,
    explanation: "v_2 = 0.08(50/1.6)^(1/1.4) = 0.935 m^3/kg; w = (400 - 149.6)/0.4 = 626 kJ/kg; q = -770 + 626 = -144 kJ/kg."
  },
  {
    chapter: "Energy, Energy Transfer & First-Law Analysis",
    type: "mcq",
    question: "Which assumption is NOT valid for the Steady Flow Energy Equation (SFEE)?",
    options: [
      "Mass flow rate is constant and equal at inlet and outlet (ṁ_i = ṁ_o = ṁ)",
      "Properties at any fixed point inside the control volume remain constant with time",
      "The control volume boundary expands rapidly during the process",
      "Heat and work cross the boundary at uniform rates"
    ],
    answer: 2,
    explanation: "Steady-flow devices have fixed control volume boundaries."
  },
  {
    chapter: "Energy, Energy Transfer & First-Law Analysis",
    type: "mcq",
    question: "What is specific flow work (flow energy) required to push a unit mass of fluid across a control surface?",
    options: ["u + Pv", "Pv", "C^2 / 2", "gz"],
    answer: 1,
    explanation: "Specific flow work is w_flow = Pv."
  },
  {
    chapter: "Energy, Energy Transfer & First-Law Analysis",
    type: "mcq",
    question: "Specific enthalpy h is defined as the combination of which two terms?",
    options: ["u + C^2/2", "u + Pv", "Pv + gz", "u + gz"],
    answer: 1,
    explanation: "Specific enthalpy is defined as h = u + Pv."
  },
  {
    chapter: "Energy, Energy Transfer & First-Law Analysis",
    type: "mcq",
    question: "Which equation is the rate form of the Steady Flow Energy Equation for a single-inlet, single-outlet device?",
    options: [
      "Q̇ - Ẇ = ṁ[(h_2 - h_1) + 1/2(C_2^2 - C_1^2) + g(z_2 - z_1)]",
      "Q̇ + Ẇ = ṁ(u_2 - u_1)",
      "Q̇ - Ẇ = ṁ(P_2 v_2 - P_1 v_1)",
      "Ẇ - Q̇ = ṁ(h_2 - h_1)"
    ],
    answer: 0,
    explanation: "Rate-form SFEE: Q̇ - Ẇ = ṁ[Δh + Δ(C^2/2) + gΔz]."
  },
  {
    chapter: "Energy, Energy Transfer & First-Law Analysis",
    type: "mcq",
    question: "The steady-flow continuity equation expressed in terms of cross-sectional area A, velocity C, and specific volume v is:",
    options: [
      "A_1 C_1 v_1 = A_2 C_2 v_2",
      "(A_1 C_1) / v_1 = (A_2 C_2) / v_2",
      "(A_1 v_1) / C_1 = (A_2 v_2) / C_2",
      "A_1 / v_1 = A_2 / v_2"
    ],
    answer: 1,
    explanation: "Mass conservation: ṁ = ρ_1 A_1 C_1 = ρ_2 A_2 C_2 ⇒ A_1 C_1/v_1 = A_2 C_2/v_2."
  },
  {
    chapter: "Energy, Energy Transfer & First-Law Analysis",
    type: "mcq",
    question: "What is the primary function of a nozzle?",
    options: [
      "To increase fluid pressure by slowing the fluid down",
      "To increase fluid velocity at the expense of pressure",
      "To extract shaft work from a high-pressure fluid",
      "To transfer heat between two fluid streams"
    ],
    answer: 1,
    explanation: "A nozzle accelerates a fluid by converting enthalpy/pressure energy into kinetic energy."
  },
  {
    chapter: "Energy, Energy Transfer & First-Law Analysis",
    type: "mcq",
    question: "For a horizontal, adiabatic nozzle with negligible inlet velocity (C_1 ≈ 0), what is the exit velocity C_2?",
    options: [
      "√(h_1 - h_2)",
      "√(2(h_1 - h_2)) (with h in J/kg)",
      "2(h_1 - h_2)",
      "√(2(h_2 - h_1))"
    ],
    answer: 1,
    explanation: "With Q̇=Ẇ=Δpe = C_1 = 0, h_1 = h_2 + C_2^2/2 ⇒ C_2 = √(2(h_1-h_2))."
  },
  {
    chapter: "Energy, Energy Transfer & First-Law Analysis",
    type: "mcq",
    question: "In a subsonic diffuser, how does the cross-sectional flow area change in the direction of flow?",
    options: [
      "It decreases",
      "It increases",
      "It remains strictly constant",
      "It converges to a throat and diverges"
    ],
    answer: 1,
    explanation: "Subsonic diffusers decelerate fluid and raise pressure by increasing flow cross-sectional area."
  },
  {
    chapter: "Energy, Energy Transfer & First-Law Analysis",
    type: "mcq",
    question: "Fluid enters a horizontal adiabatic nozzle at h_1 = 2800 kJ/kg with negligible velocity at 14 kg/s, exiting at h_2 = 2250 kJ/kg and v_2 = 1.25 m^3/kg. Calculate the exit velocity C_2.",
    options: ["33.17 m/s", "741.6 m/s", "1048.8 m/s", "1100.0 m/s"],
    answer: 2,
    explanation: "C_2 = √(2(2800 - 2250)×1000) = √(1.1×10^6) = 1048.8 m/s."
  },
  {
    chapter: "Energy, Energy Transfer & First-Law Analysis",
    type: "mcq",
    question: "For the nozzle in Question 56 (C_2 = 1048.8 m/s, ṁ = 14 kg/s, v_2 = 1.25 m^3/kg), what is the required outlet area A_2?",
    options: ["0.0167 m^2", "0.0236 m^2", "0.167 m^2", "1.67 m^2"],
    answer: 0,
    explanation: "A_2 = ṁv_2/C_2 = (14 × 1.25)/1048.8 = 0.01669 m^2."
  },
  {
    chapter: "Energy, Energy Transfer & First-Law Analysis",
    type: "mcq",
    question: "Steam flows through a turbine at 17 kg/s, developing 14,000 kW. Inlet properties: h_1 = 1200 kJ/kg, C_1 = 60 m/s, v_1 = 0.5 m^3/kg. Exit properties: h_2 = 360 kJ/kg, C_2 = 150 m/s. Calculate the rate of heat rejected from the turbine.",
    options: ["119.3 kW", "280.0 kW", "440.7 kW", "0 kW"],
    answer: 0,
    explanation: "Q̇ = Ẇ + ṁ[(h_2-h_1) + 1/2(C_2^2-C_1^2)/1000] = 14000 + 17[-840 + 9.45] = -119.35 kW (119.3 kW rejected)."
  },
  {
    chapter: "Energy, Energy Transfer & First-Law Analysis",
    type: "mcq",
    question: "For the steam turbine in Question 58, what is the cross-sectional area of the inlet pipe?",
    options: ["0.071 m^2", "0.142 m^2", "0.283 m^2", "0.500 m^2"],
    answer: 1,
    explanation: "A_1 = ṁv_1/C_1 = (17 × 0.5)/60 = 0.1417 m^2."
  },
  {
    chapter: "Energy, Energy Transfer & First-Law Analysis",
    type: "mcq",
    question: "Fluid enters a horizontal adiabatic nozzle at h_1 = 3025 kJ/kg, C_1 = 60 m/s, A_1 = 0.1 m^2, v_1 = 0.19 m^3/kg, and exits at h_2 = 760 kJ/kg, v_2 = 0.5 m^3/kg. Find the exit velocity C_2.",
    options: ["2128.4 m/s", "2129.2 m/s", "1505.0 m/s", "3010.0 m/s"],
    answer: 1,
    explanation: "C_2 = √(60^2 + 2(3025 - 760)×1000) = √(3600 + 4,530,000) = 2129.2 m/s."
  },
  {
    chapter: "Energy, Energy Transfer & First-Law Analysis",
    type: "mcq",
    question: "For the nozzle in Question 60, what are the mass flow rate ṁ and exit area A_2?",
    options: [
      "ṁ = 31.58 kg/s, A_2 = 0.00742 m^2",
      "ṁ = 11.40 kg/s, A_2 = 0.0158 m^2",
      "ṁ = 31.58 kg/s, A_2 = 0.0742 m^2",
      "ṁ = 60.00 kg/s, A_2 = 0.0141 m^2"
    ],
    answer: 0,
    explanation: "ṁ = A_1 C_1 / v_1 = (0.1 × 60)/0.19 = 31.58 kg/s; A_2 = ṁv_2/C_2 = 31.58(0.5)/2129.2 = 0.00742 m^2."
  },
  {
    chapter: "Energy, Energy Transfer & First-Law Analysis",
    type: "mcq",
    question: "Air (c_p = 1.005 kJ/kg·K) at 600 kPa and 500 K enters an adiabatic nozzle at 120 m/s and leaves at 380 m/s. Determine the exit temperature T_2.",
    options: ["435.3 K", "442.5 K", "464.7 K", "564.7 K"],
    answer: 0,
    explanation: "T_2 = T_1 - (C_2^2 - C_1^2)/(2 c_p) = 500 - (380^2 - 120^2)/(2 × 1005) = 500 - 64.68 = 435.3 K."
  },
  {
    chapter: "Energy, Energy Transfer & First-Law Analysis",
    type: "mcq",
    question: "Air (c_p = 1.005 kJ/kg·K, R = 0.287 kJ/kg·K) at 80 kPa, 27°C, and 220 m/s enters a diffuser at 2.5 kg/s and leaves at 42°C through an exit area of 400 cm^2, losing heat at 18 kJ/s. Determine the exit velocity C_2.",
    options: ["45.0 m/s", "62.0 m/s", "82.1 m/s", "110.0 m/s"],
    answer: 1,
    explanation: "Q̇ = ṁ[c_p(T_2-T_1) + (C_2^2-C_1^2)/2] ⇒ -18 = 2.5[1.005(15) + (C_2^2 - 220^2)/2000] ⇒ C_2 = 62.0 m/s."
  },
  {
    chapter: "Energy, Energy Transfer & First-Law Analysis",
    type: "mcq",
    question: "For the diffuser in Question 63 (C_2 = 62.0 m/s, ṁ = 2.5 kg/s, A_2 = 0.04 m^2, T_2 = 315.15 K), determine the exit pressure P_2.",
    options: ["85.4 kPa", "91.1 kPa", "98.2 kPa", "104.5 kPa"],
    answer: 1,
    explanation: "v_2 = A_2 C_2/ṁ = 0.04(62)/2.5 = 0.992 m^3/kg; P_2 = RT_2/v_2 = 0.287(315.15)/0.992 = 91.18 kPa."
  },
  {
    chapter: "Energy, Energy Transfer & First-Law Analysis",
    type: "mcq",
    question: "Air (c_p = 1.005 kJ/kg·K, R = 0.287 kJ/kg·K) enters an adiabatic nozzle steadily at 300 kPa, 200°C (473.15 K), and 45 m/s through an inlet area of 110 cm^2, leaving at 100 kPa and 180 m/s. Find the mass flow rate ṁ.",
    options: ["0.546 kg/s", "1.094 kg/s", "1.640 kg/s", "2.188 kg/s"],
    answer: 1,
    explanation: "v_1 = RT_1/P_1 = 0.287(473.15)/300 = 0.4526 m^3/kg; ṁ = A_1 C_1/v_1 = 0.011(45)/0.4526 = 1.094 kg/s."
  },
  {
    chapter: "Energy, Energy Transfer & First-Law Analysis",
    type: "mcq",
    question: "For the nozzle in Question 65, determine the exit temperature T_2 and exit area A_2.",
    options: [
      "T_2 = 184.9°C, A_2 = 79.9 cm^2",
      "T_2 = 170.0°C, A_2 = 85.4 cm^2",
      "T_2 = 184.9°C, A_2 = 110.0 cm^2",
      "T_2 = 192.5°C, A_2 = 65.2 cm^2"
    ],
    answer: 0,
    explanation: "T_2 = 473.15 - (180^2 - 45^2)/(2 × 1005) = 458.04 K = 184.9°C; v_2 = 0.287(458.04)/100 = 1.3146 m^3/kg; A_2 = 1.094(1.3146)/180 = 0.00799 m^2 = 79.9 cm^2."
  },
  {
    chapter: "Energy, Energy Transfer & First-Law Analysis",
    type: "mcq",
    question: "Which device is specifically designed to raise the pressure of a gas significantly using shaft work input?",
    options: ["Turbine", "Fan", "Compressor", "Nozzle"],
    answer: 2,
    explanation: "Compressors raise gas pressure substantially via shaft work input."
  },
  {
    chapter: "Energy, Energy Transfer & First-Law Analysis",
    type: "mcq",
    question: "How does a pump differ from a compressor in steady-flow thermodynamics?",
    options: [
      "A pump handles liquids, whereas a compressor handles gases",
      "A pump produces shaft work, whereas a compressor consumes shaft work",
      "A pump operates only adiabatically",
      "A pump reduces fluid pressure"
    ],
    answer: 0,
    explanation: "Pumps pressurize liquids; compressors pressurize gases."
  },
  {
    chapter: "Energy, Energy Transfer & First-Law Analysis",
    type: "mcq",
    question: "For an adiabatic turbine with negligible kinetic and potential energy changes (Δke ≈ Δpe ≈ 0), the power output Ẇ_out is:",
    options: [
      "ṁ(h_2 - h_1)",
      "ṁ(h_1 - h_2)",
      "ṁ(u_1 - u_2)",
      "ṁ c_v (T_1 - T_2)"
    ],
    answer: 1,
    explanation: "From SFEE with Q̇=0, Δke=Δpe=0: Ẇ_out = ṁ(h_1 - h_2)."
  },
  {
    chapter: "Energy, Energy Transfer & First-Law Analysis",
    type: "mcq",
    question: "For a compressor with intentional cooling Q̇_out and negligible Δke and Δpe, the required shaft power input Ẇ_in is:",
    options: [
      "ṁ(h_2 - h_1) - Q̇_out",
      "ṁ(h_2 - h_1) + Q̇_out",
      "ṁ(h_1 - h_2) + Q̇_out",
      "ṁ(u_2 - u_1)"
    ],
    answer: 1,
    explanation: "Energy conservation: Ẇ_in + ṁh_1 = ṁh_2 + Q̇_out ⇒ Ẇ_in = ṁ(h_2 - h_1) + Q̇_out."
  },
  {
    chapter: "Energy, Energy Transfer & First-Law Analysis",
    type: "mcq",
    question: "Which of the following forms of energy is classified as microscopic?",
    options: [
      "Gravitational potential energy",
      "Bulk kinetic energy of a moving car",
      "Sensible and latent internal energy",
      "Rotational kinetic energy of a flywheel"
    ],
    answer: 2,
    explanation: "Microscopic energy relates to molecular structure and activity (sensible, latent, chemical, nuclear)."
  },
  {
    chapter: "Energy, Energy Transfer & First-Law Analysis",
    type: "mcq",
    question: "Why is pressure P itself NOT a form of energy?",
    options: [
      "Because pressure is an extensive property",
      "Because pressure is a force per unit area, whereas energy requires a force acting through a distance (P/ρ per unit mass)",
      "Because pressure is always zero in a vacuum",
      "Because pressure depends on path"
    ],
    answer: 1,
    explanation: "Pressure is force/area; only when acting through a volume/distance (Pv or P/ρ) does it represent flow energy."
  },
  {
    chapter: "Energy, Energy Transfer & First-Law Analysis",
    type: "mcq",
    question: "Which of the following is an exact differential?",
    options: ["δQ", "δW", "dV (differential volume)", "δW_e"],
    answer: 2,
    explanation: "Volume is a state property, so dV is an exact differential; Q and W are path functions."
  },
  {
    chapter: "Energy, Energy Transfer & First-Law Analysis",
    type: "mcq",
    question: "Which statement about path functions is correct?",
    options: [
      "They depend only on the initial and final equilibrium states",
      "They are system properties",
      "Their magnitude depends on the series of states passed through during a process",
      "They are denoted by exact differentials (dQ, dW)"
    ],
    answer: 2,
    explanation: "Path functions depend on the specific process path between end states."
  },
  {
    chapter: "Energy, Energy Transfer & First-Law Analysis",
    type: "mcq",
    question: "In the bank account analogy for the First Law of Thermodynamics, what corresponds to internal energy U?",
    options: ["Deposits", "Withdrawals", "The account balance", "Interest rate"],
    answer: 2,
    explanation: "Internal energy U is the stored balance; Q and W are boundary transactions."
  },
  {
    chapter: "Energy, Energy Transfer & First-Law Analysis",
    type: "mcq",
    question: "During a free expansion of an ideal gas into an evacuated chamber inside a rigid, insulated tank, what are Q, W, and ΔU?",
    options: [
      "Q > 0, W > 0, ΔU = 0",
      "Q = 0, W = 0, ΔU = 0",
      "Q = 0, W > 0, ΔU < 0",
      "Q < 0, W = 0, ΔU < 0"
    ],
    answer: 1,
    explanation: "Insulated (Q=0), rigid/vacuum (W=0), hence ΔU = Q - W = 0."
  },
  {
    chapter: "Energy, Energy Transfer & First-Law Analysis",
    type: "mcq",
    question: "What does the cyclic integral ∮ (δQ - δW) = 0 imply?",
    options: [
      "Heat transfer is zero at every point in the cycle",
      "Work is zero at every point in the cycle",
      "Net heat supplied during a complete cycle equals net work done by the system",
      "Internal energy increases after every cycle"
    ],
    answer: 2,
    explanation: "For any cycle, net heat transfer equals net work transfer."
  },
  {
    chapter: "Energy, Energy Transfer & First-Law Analysis",
    type: "mcq",
    question: "Which of the following is a non-mechanical work mode?",
    options: [
      "Moving boundary work",
      "Rotating shaft work",
      "Electrical polarization work",
      "Spring compression work"
    ],
    answer: 2,
    explanation: "Electrical, magnetic, and polarization work are non-mechanical work modes."
  },
  {
    chapter: "Energy, Energy Transfer & First-Law Analysis",
    type: "mcq",
    question: "In generalized work notation δW = F dx, what are the generalized force and generalized displacement for electrical work?",
    options: [
      "Pressure P and volume dV",
      "Voltage V and electric charge dN",
      "Torque τ and angle dθ",
      "Surface tension σ_s and area dA"
    ],
    answer: 1,
    explanation: "Generalized electrical work is δW_e = V dN (voltage × charge)."
  },
  {
    chapter: "Energy, Energy Transfer & First-Law Analysis",
    type: "mcq",
    question: "When a rotating solid body has moment of inertia I and angular velocity ω, its macroscopic rotational kinetic energy is:",
    options: ["Iω", "1/2 Iω^2", "Iω^2", "1/2 mω^2"],
    answer: 1,
    explanation: "Rotational kinetic energy of a rigid body is 1/2 Iω^2."
  },
  {
    chapter: "Energy, Energy Transfer & First-Law Analysis",
    type: "mcq",
    question: "If an engineer assumes work is done by a system (W > 0) and solves the energy balance to obtain W = -45 kJ, what does the negative sign indicate?",
    options: [
      "An arithmetic error occurred",
      "45 kJ of work is actually done on the system",
      "The system is isolated",
      "Heat transfer must be +45 kJ"
    ],
    answer: 1,
    explanation: "A negative sign reverses the assumed direction: work is done on the system."
  },
  {
    chapter: "Energy, Energy Transfer & First-Law Analysis",
    type: "mcq",
    question: "Which of the following processes can have ΔT = 0 while Q ≠ 0?",
    options: [
      "Adiabatic compression of an ideal gas",
      "Isothermal expansion of an ideal gas",
      "Isochoric heating of an ideal gas",
      "Free expansion into a vacuum"
    ],
    answer: 1,
    explanation: "Isothermal expansion of an ideal gas has ΔU = 0 (ΔT = 0), so Q = W_b ≠ 0."
  },
  {
    chapter: "Energy, Energy Transfer & First-Law Analysis",
    type: "mcq",
    question: "Which of the following processes has Q = 0 while ΔT ≠ 0?",
    options: [
      "Isothermal compression of an ideal gas",
      "Reversible adiabatic compression of an ideal gas",
      "Isobaric heating of an ideal gas",
      "Constant-volume cooling of a gas"
    ],
    answer: 1,
    explanation: "Reversible adiabatic compression has Q = 0, while work input raises internal energy and temperature."
  },
  {
    chapter: "Energy, Energy Transfer & First-Law Analysis",
    type: "mcq",
    question: "For an ideal gas undergoing a polytropic process Pv^n = C, which temperature-pressure relation holds?",
    options: [
      "T_2/T_1 = (P_2/P_1)^((n-1)/n)",
      "T_2/T_1 = (P_2/P_1)^(n/(n-1))",
      "T_2/T_1 = (P_1/P_2)^((n-1)/n)",
      "T_2/T_1 = (P_2/P_1)^(n-1)"
    ],
    answer: 0,
    explanation: "Combining Pv^n = C and Pv = RT gives T_2/T_1 = (P_2/P_1)^((n-1)/n)."
  },
  {
    chapter: "Energy, Energy Transfer & First-Law Analysis",
    type: "mcq",
    question: "For an ideal gas undergoing a polytropic process Pv^n = C, which temperature-volume relation holds?",
    options: [
      "T_2/T_1 = (v_2/v_1)^(n-1)",
      "T_2/T_1 = (v_1/v_2)^(n-1)",
      "T_2/T_1 = (v_1/v_2)^((n-1)/n)",
      "T_2/T_1 = (v_2/v_1)^n"
    ],
    answer: 1,
    explanation: "Combining Pv^n = C and Pv = RT gives T_2/T_1 = (v_1/v_2)^(n-1)."
  },
  {
    chapter: "Energy, Energy Transfer & First-Law Analysis",
    type: "mcq",
    question: "Why is the potential energy change term g(z_2 - z_1) typically neglected in gas turbines and compressors?",
    options: [
      "Because g = 0 inside turbines",
      "Because gas densities are low and elevation changes across the device are small compared to enthalpy changes",
      "Because turbines operate horizontally only",
      "Because potential energy is not conserved"
    ],
    answer: 1,
    explanation: "Gas density is small and Δz is tiny, making gΔz negligible compared to Δh."
  },
  {
    chapter: "Energy, Energy Transfer & First-Law Analysis",
    type: "mcq",
    question: "In steady flow, what does \"steady\" mean versus \"uniform\"?",
    options: [
      "Steady means no change with location; uniform means no change with time",
      "Steady means no change with time at a fixed point; uniform means no change with location over a specified region",
      "Both terms mean identical properties everywhere at all times",
      "Steady applies only to liquids; uniform applies only to gases"
    ],
    answer: 1,
    explanation: "Steady = invariant with time; uniform = invariant with spatial position."
  },
  {
    chapter: "Energy, Energy Transfer & First-Law Analysis",
    type: "mcq",
    question: "Which term in the SFEE accounts for the work needed to push fluid into and out of a control volume?",
    options: [
      "Shaft work Ẇ_s",
      "Flow work Pv (which combines with u to form enthalpy h)",
      "Boundary work ∫ P dV",
      "Electrical work VI"
    ],
    answer: 1,
    explanation: "Flow work Pv pushes mass across control surfaces and combines with u into h = u + Pv."
  },
  {
    chapter: "Energy, Energy Transfer & First-Law Analysis",
    type: "mcq",
    question: "In a control volume operating at steady state, what is the value of dE_cv/dt and dm_cv/dt?",
    options: [
      "Both are positive",
      "Both are zero",
      "dE_cv/dt = 0, dm_cv/dt > 0",
      "Both equal ṁh"
    ],
    answer: 1,
    explanation: "In steady flow, neither mass nor energy accumulates inside the control volume."
  },
  {
    chapter: "Energy, Energy Transfer & First-Law Analysis",
    type: "mcq",
    question: "A fan differs from a compressor primarily because a fan:",
    options: [
      "Compresses liquids to ultra-high pressures",
      "Produces only a slight pressure rise and mainly moves a gas",
      "Extracts work from a gas stream",
      "Operates with zero shaft power"
    ],
    answer: 1,
    explanation: "Fans impart small pressure rises to move large gas volumes; compressors produce high pressure ratios."
  },
  {
    chapter: "Energy, Energy Transfer & First-Law Analysis",
    type: "mcq",
    question: "What are the three fundamental mechanisms of heat transfer listed in the lecture unit?",
    options: [
      "Conduction, convection, and radiation",
      "Advection, diffusion, and expansion",
      "Compression, throttling, and mixing",
      "Evaporation, condensation, and sublimation"
    ],
    answer: 0,
    explanation: "Conduction, convection, and radiation are the three modes of heat transfer."
  },
  {
    chapter: "Energy, Energy Transfer & First-Law Analysis",
    type: "mcq",
    question: "Why does a thermodynamic analysis deal only with changes in total energy (ΔE) rather than absolute total energy?",
    options: [
      "Because absolute energy is always zero",
      "Because a convenient reference point (E = 0) can be assigned arbitrarily without affecting energy balances",
      "Because kinetic energy cannot be measured",
      "Because internal energy is infinite"
    ],
    answer: 1,
    explanation: "Only energy differences (ΔE) enter conservation equations, so the zero datum is arbitrary."
  },
  {
    chapter: "Energy, Energy Transfer & First-Law Analysis",
    type: "mcq",
    question: "Which of the following is an example of latent thermal energy?",
    options: [
      "Energy associated with molecular translation in a gas",
      "Energy associated with binding forces between molecules during a phase change",
      "Energy binding protons and neutrons in an atomic nucleus",
      "Energy stored in chemical bonds of fuel"
    ],
    answer: 1,
    explanation: "Latent energy overcomes intermolecular binding forces during phase transitions."
  },
  {
    chapter: "Energy, Energy Transfer & First-Law Analysis",
    type: "mcq",
    question: "If 200 kJ of heat is transferred from a closed system while 50 kJ of work is done on the system, what is ΔU?",
    options: ["-250 kJ", "-150 kJ", "+150 kJ", "+250 kJ"],
    answer: 1,
    explanation: "ΔU = Q - W = (-200) - (-50) = -150 kJ."
  },
  {
    chapter: "Energy, Energy Transfer & First-Law Analysis",
    type: "mcq",
    question: "A closed rigid tank contains air that is heated by an internal electric resistor carrying 5 A at 120 V for 10 minutes. If the tank loses 60 kJ of heat to the room, what is ΔU of the air?",
    options: ["+300 kJ", "+360 kJ", "+420 kJ", "-300 kJ"],
    answer: 0,
    explanation: "W_e = -VIΔt = -120(5)(600) = -360 kJ; ΔU = Q - W = -60 - (-360) = +300 kJ."
  },
  {
    chapter: "Energy, Energy Transfer & First-Law Analysis",
    type: "mcq",
    question: "Which of the following best describes Corollary 1 of the First Law?",
    options: [
      "A PMM1 is impossible",
      "There exists a property E (total energy) of a closed system whose change equals Q - W during any change of state",
      "Entropy always increases in an isolated system",
      "Two bodies in thermal equilibrium with a third are in thermal equilibrium with each other"
    ],
    answer: 1,
    explanation: "Corollary 1 defines total energy E as a system property via Q - W = ΔE."
  },
  {
    chapter: "Energy, Energy Transfer & First-Law Analysis",
    type: "mcq",
    question: "When air is heated in a sealed, rigid switchgear cabinet, the process is best modeled as:",
    options: ["Isobaric", "Isochoric (W_b = 0)", "Isothermal", "Isentropic"],
    answer: 1,
    explanation: "A rigid sealed enclosure maintains constant volume (W_b = 0)."
  },
  {
    chapter: "Energy, Energy Transfer & First-Law Analysis",
    type: "mcq",
    question: "In a turbine, why is Δke often neglected compared to Δh even though steam exit velocities may be high?",
    options: [
      "Because C_2 is always equal to C_1",
      "Because 1/2(C_2^2 - C_1^2) is typically orders of magnitude smaller than (h_1 - h_2)",
      "Because turbines operate at constant volume",
      "Because enthalpy is zero at the exit"
    ],
    answer: 1,
    explanation: "Δke in steam/gas turbines is typically a few kJ/kg compared to hundreds of kJ/kg for Δh."
  },
  {
    chapter: "Energy, Energy Transfer & First-Law Analysis",
    type: "mcq",
    question: "What is the maximum theoretical power |Ẇ_max| that an ideal hydraulic turbine can extract from a flowing fluid with mass flow rate ṁ and mechanical energy change Δe_mech?",
    options: ["ṁ|Δu|", "ṁ|Δe_mech|", "ṁ g Δz", "ṁ ΔP / ρ"],
    answer: 1,
    explanation: "Ideal reversible mechanical power extracted is ṁ|Δe_mech|."
  },
  {
    chapter: "Energy, Energy Transfer & First-Law Analysis",
    type: "mcq",
    question: "Which statement correctly summarizes the relationship between the First Law and the Second Law of Thermodynamics?",
    options: [
      "The First Law sets the limit on how much heat can be converted to work; the Second Law states energy is conserved",
      "The First Law states total energy is conserved; the Second Law sets the limit on the quality of energy and how much can be converted into work",
      "Both laws state that perpetual motion machines of the first kind are possible",
      "Neither law applies to open control volumes"
    ],
    answer: 1,
    explanation: "First Law governs energy conservation (quantity); Second Law governs direction and conversion limits (quality)."
  },

  // ==========================================
  // INTRODUCTION AND BASIC CONCEPTS
  // ==========================================
  {
    chapter: "Introduction and Basic Concepts",
    type: "mcq",
    question: "Thermodynamics is primarily defined as the science of:",
    options: [
      "Heat transfer rates in solid conductors",
      "Energy and its transformations, and the relationships among properties of matter",
      "Fluid kinematics in open channels",
      "Chemical reaction kinetics"
    ],
    answer: 1,
    explanation: "Thermodynamics is the science of energy, energy transformations, and matter properties."
  },
  {
    chapter: "Introduction and Basic Concepts",
    type: "mcq",
    question: "Which approach to thermodynamics studies the average behavior of large groups of molecules without requiring knowledge of individual particle trajectories?",
    options: [
      "Statistical thermodynamics",
      "Classical (macroscopic) thermodynamics",
      "Quantum electrodynamics",
      "Rarefied gas dynamics"
    ],
    answer: 1,
    explanation: "Classical thermodynamics takes a macroscopic, continuum view without tracking individual molecules."
  },
  {
    chapter: "Introduction and Basic Concepts",
    type: "mcq",
    question: "Which of the following is NOT one of the seven fundamental (primary) dimensions in SI?",
    options: [
      "Mass (m)",
      "Length (L)",
      "Force (F)",
      "Thermodynamic temperature (T)"
    ],
    answer: 2,
    explanation: "Force is a derived dimension (M L T^-2), not one of the seven SI base dimensions."
  },
  {
    chapter: "Introduction and Basic Concepts",
    type: "mcq",
    question: "In SI units, 1 newton (N) is defined as:",
    options: [
      "1 kg·m/s",
      "1 kg·m/s^2",
      "1 g·cm/s^2",
      "1 J/s"
    ],
    answer: 1,
    explanation: "By Newton's second law, 1 N = 1 kg·m/s^2."
  },
  {
    chapter: "Introduction and Basic Concepts",
    type: "mcq",
    question: "What is the weight in newtons of a 3 kg plastic tank filled with 0.2 m^3 of liquid water (ρ = 1000 kg/m^3) at standard gravity (g = 9.81 m/s^2)?",
    options: ["29.4 N", "1962.0 N", "1991.4 N", "203.0 N"],
    answer: 2,
    explanation: "m_total = 3 + 0.2(1000) = 203 kg; W = 203 × 9.81 = 1991.4 N."
  },
  {
    chapter: "Introduction and Basic Concepts",
    type: "mcq",
    question: "A 2 kg rock is thrown upward with a force of 200 N at a location where g = 9.79 m/s^2. What is the net upward acceleration of the rock?",
    options: ["100.0 m/s^2", "90.21 m/s^2", "109.79 m/s^2", "80.42 m/s^2"],
    answer: 1,
    explanation: "F_net = F_up - mg = 200 - 2(9.79) = 180.42 N; a = 180.42/2 = 90.21 m/s^2."
  },
  {
    chapter: "Introduction and Basic Concepts",
    type: "mcq",
    question: "A 4 kW electric resistance heater runs for 3 hours. How much electrical energy does it consume in kWh and kJ?",
    options: [
      "12 kWh and 43,200 kJ",
      "12 kWh and 720 kJ",
      "1.33 kWh and 4800 kJ",
      "12 kWh and 3600 kJ"
    ],
    answer: 0,
    explanation: "E = 4 kW × 3 h = 12 kWh = 12 × 3600 kJ = 43,200 kJ."
  },
  {
    chapter: "Introduction and Basic Concepts",
    type: "mcq",
    question: "What does the principle of dimensional homogeneity require of every valid engineering equation?",
    options: [
      "All variables must be dimensionless",
      "Every additive term in the equation must have the exact same dimensions",
      "Only SI units may be used",
      "Constants must equal unity"
    ],
    answer: 1,
    explanation: "Dimensional homogeneity requires all terms added or equated to share identical dimensions."
  },
  {
    chapter: "Introduction and Basic Concepts",
    type: "mcq",
    question: "Which unity conversion ratio is exact and equals 1?",
    options: [
      "1 N / (1 kg·m/s^2)",
      "1 bar / (10 kPa)",
      "1 kWh / (1000 kJ)",
      "1 atm / (100 kPa)"
    ],
    answer: 0,
    explanation: "1 N ≡ 1 kg·m/s^2, making their ratio identically unity."
  },
  {
    chapter: "Introduction and Basic Concepts",
    type: "mcq",
    question: "A car's radiator rejects thermal energy from circulating engine coolant to ambient air. How should the radiator be analyzed?",
    options: [
      "As a closed system",
      "As an isolated system",
      "As an open system (control volume)",
      "As a rigid stationary boundary with zero mass flow"
    ],
    answer: 2,
    explanation: "Coolant flows into and out of the radiator continuously, making it an open system (control volume)."
  },
  {
    chapter: "Introduction and Basic Concepts",
    type: "mcq",
    question: "Which of the following is an intensive property?",
    options: [
      "Total volume V",
      "Total mass m",
      "Specific volume v",
      "Total internal energy U"
    ],
    answer: 2,
    explanation: "Specific volume v = V/m is independent of system size/mass, so it is intensive."
  },
  {
    chapter: "Introduction and Basic Concepts",
    type: "mcq",
    question: "Which of the following is an extensive property?",
    options: [
      "Temperature T",
      "Pressure P",
      "Density ρ",
      "Total enthalpy H"
    ],
    answer: 3,
    explanation: "Total enthalpy H = mh scales directly with system mass, making it extensive."
  },
  {
    chapter: "Introduction and Basic Concepts",
    type: "mcq",
    question: "How can you test whether a property is intensive or extensive?",
    options: [
      "Measure it with a barometer",
      "Divide the system into two equal parts; if the property value remains unchanged in each half, it is intensive",
      "Check if it is written in lowercase letters",
      "Heat the system at constant volume"
    ],
    answer: 1,
    explanation: "Dividing a homogeneous system in half leaves intensive properties unchanged while halving extensive ones."
  },
  {
    chapter: "Introduction and Basic Concepts",
    type: "mcq",
    question: "Under what condition does the continuum idealization break down?",
    options: [
      "High-pressure liquid water flow",
      "Very high vacuum or high altitudes where the molecular mean free path becomes comparable to system dimensions",
      "Room-temperature air in a piston–cylinder",
      "Steam inside a power plant boiler"
    ],
    answer: 1,
    explanation: "When mean free path approaches characteristic length (high vacuum/altitude), continuum theory fails."
  },
  {
    chapter: "Introduction and Basic Concepts",
    type: "mcq",
    question: "Specific gravity (SG) is defined as:",
    options: [
      "The weight per unit volume of a substance",
      "The ratio of the density of a substance to the density of water at a specified temperature (1000 kg/m^3 at 4°C)",
      "The reciprocal of density",
      "Pressure divided by temperature"
    ],
    answer: 1,
    explanation: "SG = ρ / ρ_H2O@4°C (dimensionless)."
  },
  {
    chapter: "Introduction and Basic Concepts",
    type: "mcq",
    question: "What is the specific weight γ_s of a liquid with density 850 kg/m^3 where g = 9.81 m/s^2?",
    options: ["850 N/m^3", "8338.5 N/m^3", "86.6 N/m^3", "0.85 kN/m^3"],
    answer: 1,
    explanation: "γ_s = ρg = 850 × 9.81 = 8338.5 N/m^3."
  },
  {
    chapter: "Introduction and Basic Concepts",
    type: "mcq",
    question: "What does the State Postulate assert?",
    options: [
      "The state of any system requires three independent properties",
      "The state of a simple compressible system is completely specified by two independent, intensive properties",
      "Temperature and pressure are always independent properties",
      "Volume and mass completely fix the state of a gas"
    ],
    answer: 1,
    explanation: "Two independent intensive properties completely fix the state of a simple compressible system."
  },
  {
    chapter: "Introduction and Basic Concepts",
    type: "mcq",
    question: "Why are temperature and pressure NOT independent properties during a phase-change process of a pure substance?",
    options: [
      "Because pressure is zero during boiling",
      "Because boiling/condensing occurs at a fixed saturation temperature for a given saturation pressure (T_sat = f(P_sat))",
      "Because density remains constant",
      "Because the substance is no longer pure"
    ],
    answer: 1,
    explanation: "During two-phase boiling/condensation, T and P are locked together (T = T_sat(P))."
  },
  {
    chapter: "Introduction and Basic Concepts",
    type: "mcq",
    question: "A system is in thermal equilibrium when:",
    options: [
      "Pressure is uniform throughout",
      "Temperature is identical throughout the entire system so there is no driving potential for heat flow",
      "Chemical reactions occur at a steady rate",
      "The mass of liquid equals the mass of vapor"
    ],
    answer: 1,
    explanation: "Thermal equilibrium means uniform temperature everywhere in the system."
  },
  {
    chapter: "Introduction and Basic Concepts",
    type: "mcq",
    question: "What characterizes mechanical equilibrium?",
    options: [
      "Zero temperature gradient",
      "No change in pressure at any point of the system with time",
      "Constant chemical composition",
      "Zero velocity everywhere"
    ],
    answer: 1,
    explanation: "Mechanical equilibrium means no temporal change in pressure at any point in the system."
  },
  {
    chapter: "Introduction and Basic Concepts",
    type: "mcq",
    question: "A series of states through which a system passes during a change from an initial state to a final state is called a:",
    options: ["Cycle", "Process path", "Control surface", "Continuum"],
    answer: 1,
    explanation: "The locus of states traversed during a process is the process path."
  },
  {
    chapter: "Introduction and Basic Concepts",
    type: "mcq",
    question: "What defines a thermodynamic cycle?",
    options: [
      "Any process at constant temperature",
      "A sequence of processes where the system returns to its exact initial state at the end",
      "A steady-flow process through a turbine",
      "An irreversible expansion"
    ],
    answer: 1,
    explanation: "A cycle begins and ends at the identical thermodynamic state."
  },
  {
    chapter: "Introduction and Basic Concepts",
    type: "mcq",
    question: "What does the prefix \"iso-\" indicate in thermodynamic processes?",
    options: [
      "Reversible",
      "Constant value of a specified property (e.g., isothermal = constant T)",
      "Zero heat transfer",
      "Steady flow"
    ],
    answer: 1,
    explanation: "\"Iso-\" denotes constant property: isobaric (P), isothermal (T), isochoric (V)."
  },
  {
    chapter: "Introduction and Basic Concepts",
    type: "mcq",
    question: "State the Zeroth Law of Thermodynamics:",
    options: [
      "Energy is conserved in all processes",
      "If two bodies are in thermal equilibrium with a third body, they are also in thermal equilibrium with each other",
      "Absolute zero temperature cannot be reached",
      "Entropy of an isolated system never decreases"
    ],
    answer: 1,
    explanation: "The Zeroth Law establishes thermal equilibrium as a transitive relation."
  },
  {
    chapter: "Introduction and Basic Concepts",
    type: "mcq",
    question: "Why does the Zeroth Law make thermometry possible?",
    options: [
      "It proves all liquids expand linearly",
      "By replacing the third body with a thermometer, two bodies showing the same thermometer reading are in thermal equilibrium without direct contact",
      "It establishes the Kelvin scale",
      "It defines atmospheric pressure"
    ],
    answer: 1,
    explanation: "A calibrated thermometer acts as the third body to compare temperatures of separate objects."
  },
  {
    chapter: "Introduction and Basic Concepts",
    type: "mcq",
    question: "Convert a system temperature of 18°C to Kelvin (K).",
    options: ["255.15 K", "291.15 K", "18.00 K", "300.15 K"],
    answer: 1,
    explanation: "T(K) = 18 + 273.15 = 291.15 K."
  },
  {
    chapter: "Introduction and Basic Concepts",
    type: "mcq",
    question: "Convert 150°C to degrees Fahrenheit (°F).",
    options: ["270°F", "302°F", "334°F", "115.3°F"],
    answer: 1,
    explanation: "T(°F) = 1.8(150) + 32 = 270 + 32 = 302°F."
  },
  {
    chapter: "Introduction and Basic Concepts",
    type: "mcq",
    question: "Convert 150°F to degrees Celsius (°C).",
    options: ["65.56°C", "83.33°C", "101.1°C", "212.0°C"],
    answer: 0,
    explanation: "T(°C) = (150 - 32)/1.8 = 118/1.8 = 65.56°C."
  },
  {
    chapter: "Introduction and Basic Concepts",
    type: "mcq",
    question: "If the temperature of a system rises by 130°C during a heating process, what is the temperature rise in kelvins?",
    options: ["403.15 K", "130 K", "-143.15 K", "234 K"],
    answer: 1,
    explanation: "Temperature intervals in Celsius and Kelvin are identical (ΔT(K) = ΔT(°C) = 130 K)."
  },
  {
    chapter: "Introduction and Basic Concepts",
    type: "mcq",
    question: "A temperature drop of 45°F corresponds to what temperature drop in degrees Celsius?",
    options: ["45°C", "25°C", "81°C", "7.2°C"],
    answer: 1,
    explanation: "ΔT(°C) = ΔT(°F)/1.8 = 45/1.8 = 25°C."
  },
  {
    chapter: "Introduction and Basic Concepts",
    type: "mcq",
    question: "Convert 300 K to degrees Rankine (R).",
    options: ["166.7 R", "540 R", "300 R", "760 R"],
    answer: 1,
    explanation: "T(R) = 1.8 × T(K) = 1.8 × 300 = 540 R."
  },
  {
    chapter: "Introduction and Basic Concepts",
    type: "mcq",
    question: "How is pressure defined in a fluid?",
    options: [
      "Tangential shear force per unit area",
      "Normal force exerted by a fluid per unit area",
      "Total weight of fluid in a container",
      "Kinetic energy per unit volume"
    ],
    answer: 1,
    explanation: "Fluid pressure is the normal compressive force per unit area."
  },
  {
    chapter: "Introduction and Basic Concepts",
    type: "mcq",
    question: "How many kilopascals (kPa) equal 1 bar?",
    options: ["10 kPa", "100 kPa", "101.325 kPa", "1000 kPa"],
    answer: 1,
    explanation: "1 bar = 10^5 Pa = 100 kPa."
  },
  {
    chapter: "Introduction and Basic Concepts",
    type: "mcq",
    question: "What is the relationship among absolute pressure (P_abs), atmospheric pressure (P_atm), and gage pressure (P_gage)?",
    options: [
      "P_gage = P_abs + P_atm",
      "P_gage = P_abs - P_atm",
      "P_abs = P_atm - P_gage",
      "P_gage = P_atm - P_abs"
    ],
    answer: 1,
    explanation: "Gage pressure measures pressure relative to local atmosphere: P_gage = P_abs - P_atm."
  },
  {
    chapter: "Introduction and Basic Concepts",
    type: "mcq",
    question: "A vacuum gage connected to a condenser reads 65 kPa at a location where atmospheric pressure is 100 kPa. What is the absolute pressure in the condenser?",
    options: ["165 kPa", "35 kPa", "-65 kPa", "65 kPa"],
    answer: 1,
    explanation: "P_abs = P_atm - P_vac = 100 - 65 = 35 kPa."
  },
  {
    chapter: "Introduction and Basic Concepts",
    type: "mcq",
    question: "Why is the claim \"absolute pressure in a liquid of constant density doubles when depth doubles\" false?",
    options: [
      "Because liquid density increases with depth",
      "Because P_abs = P_atm + ρgh; only the gage pressure (ρgh) doubles, not P_atm",
      "Because pressure decreases with depth",
      "Because g doubles with depth"
    ],
    answer: 1,
    explanation: "P_abs = P_atm + ρgh; doubling h doubles ρgh, not P_atm."
  },
  {
    chapter: "Introduction and Basic Concepts",
    type: "mcq",
    question: "In a stationary fluid of constant density ρ, the pressure difference between two points separated by vertical depth Δz is:",
    options: [
      "ΔP = ρgΔz",
      "ΔP = ρ / (gΔz)",
      "ΔP = gΔz / ρ",
      "ΔP = 0"
    ],
    answer: 0,
    explanation: "Hydrostatic pressure difference across constant-density layer Δz is ΔP = ρgΔz."
  },
  {
    chapter: "Introduction and Basic Concepts",
    type: "mcq",
    question: "Pascal's law states that:",
    options: [
      "Pressure decreases exponentially with altitude",
      "Pressure applied to a confined fluid increases the pressure throughout by the same amount",
      "Fluid velocity is inversely proportional to area",
      "Vapor pressure depends only on temperature"
    ],
    answer: 1,
    explanation: "Pascal's principle governs hydraulic multiplication via uniform pressure transmission."
  },
  {
    chapter: "Introduction and Basic Concepts",
    type: "mcq",
    question: "A hydraulic car lift has an output piston diameter of 30 cm (A = 0.07069 m^2) and lifts a 2500 kg car (g = 9.81 m/s^2). What fluid gage pressure is required?",
    options: ["86.7 kPa", "346.9 kPa", "173.5 kPa", "693.8 kPa"],
    answer: 1,
    explanation: "P_gage = F/A = (2500 × 9.81)/(π × 0.15^2) = 24,525 / 0.070686 = 346.96 kPa."
  },
  {
    chapter: "Introduction and Basic Concepts",
    type: "mcq",
    question: "What device measures local atmospheric pressure using a column of mercury inverted into a mercury bath?",
    options: ["Bourdon tube", "Barometer", "Venturi meter", "Thermocouple"],
    answer: 1,
    explanation: "Torricelli's barometer measures P_atm = ρgh."
  },
  {
    chapter: "Introduction and Basic Concepts",
    type: "mcq",
    question: "A barometer reads 740 mmHg at the base of a building and 730 mmHg at the roof. Taking ρ_Hg = 13,600 kg/m^3 and ρ_air = 1.18 kg/m^3, what is the height of the building?",
    options: ["85.0 m", "115.3 m", "136.0 m", "57.6 m"],
    answer: 1,
    explanation: "ΔP_air = ΔP_Hg ⇒ ρ_air g H = ρ_Hg g Δh ⇒ H = 13600(0.01)/1.18 = 115.25 m."
  },
  {
    chapter: "Introduction and Basic Concepts",
    type: "mcq",
    question: "A vertical piston–cylinder device contains a gas. The piston has mass 60 kg and area 0.04 m^2. If P_atm = 0.97 bar (97 kPa) and g = 9.81 m/s^2, what is the gas pressure inside?",
    options: ["111.7 kPa", "82.3 kPa", "98.5 kPa", "155.9 kPa"],
    answer: 0,
    explanation: "P = P_atm + m_p g / A = 97 + (60 × 9.81)/(0.04 × 1000) = 97 + 14.715 = 111.7 kPa."
  },
  {
    chapter: "Introduction and Basic Concepts",
    type: "mcq",
    question: "If heat is added to the gas in Question 142 so its volume doubles while the piston moves freely without hitting stops, what happens to the cylinder pressure?",
    options: [
      "It doubles",
      "It halves",
      "It remains unchanged at 111.7 kPa because the downward forces on the piston are constant",
      "It drops to atmospheric pressure"
    ],
    answer: 2,
    explanation: "Free-floating piston maintains constant force balance (PA = P_atm A + m_p g), so P stays constant."
  },
  {
    chapter: "Introduction and Basic Concepts",
    type: "mcq",
    question: "A vertical piston–cylinder (A = 35 cm^2, m_p = 3.2 kg) has a compressed spring pushing downward on the piston with 150 N. If P_atm = 95 kPa, determine the cylinder gas pressure.",
    options: ["104.0 kPa", "137.9 kPa", "146.8 kPa", "189.2 kPa"],
    answer: 2,
    explanation: "P = 95 + [3.2(9.81) + 150]/(35×10^-4 × 1000) = 95 + 181.39/3.5 = 95 + 51.83 = 146.8 kPa."
  },
  {
    chapter: "Introduction and Basic Concepts",
    type: "mcq",
    question: "A pressure gage on a gas tank reads 80 kPa. What is the differential height h in an attached mercury manometer (ρ = 13,600 kg/m^3, g = 9.81 m/s^2)?",
    options: ["0.30 m", "0.60 m", "1.20 m", "8.15 m"],
    answer: 1,
    explanation: "h = P_gage/(ρg) = 80,000/(13,600 × 9.81) = 0.5996 m ≈ 0.60 m."
  },
  {
    chapter: "Introduction and Basic Concepts",
    type: "mcq",
    question: "If the mercury in Question 145 is replaced by water (ρ = 1000 kg/m^3), what is the differential column height h for the same 80 kPa gage pressure?",
    options: ["0.60 m", "4.08 m", "8.15 m", "16.3 m"],
    answer: 2,
    explanation: "h = 80,000/(1000 × 9.81) = 8.155 m."
  },
  {
    chapter: "Introduction and Basic Concepts",
    type: "mcq",
    question: "An oil manometer (ρ = 850 kg/m^3) attached to an air tank shows an oil-level difference of 80 cm with the open arm higher. If P_atm = 98 kPa, what is the absolute pressure in the tank?",
    options: ["91.33 kPa", "104.67 kPa", "164.7 kPa", "98.68 kPa"],
    answer: 1,
    explanation: "P_abs = 98 + 850(9.81)(0.80)/1000 = 98 + 6.67 = 104.67 kPa."
  },
  {
    chapter: "Introduction and Basic Concepts",
    type: "mcq",
    question: "A mercury manometer (ρ = 13,600 kg/m^3) attached to an air duct shows the mercury level on the duct side is 30 mm higher than on the open-atmosphere side (P_atm = 100 kPa). What is the absolute pressure in the duct?",
    options: ["104.0 kPa", "96.0 kPa", "100.4 kPa", "99.6 kPa"],
    answer: 1,
    explanation: "Duct pressure is below P_atm: P_abs = 100 - 13,600(9.81)(0.030)/1000 = 100 - 4.00 = 96.0 kPa."
  },
  {
    chapter: "Introduction and Basic Concepts",
    type: "mcq",
    question: "A person's maximum systolic blood pressure is 120 mmHg gage (ρ_Hg = 13,600 kg/m^3). If an open vertical tube is connected to a vein, how high will blood (ρ = 1050 kg/m^3) rise?",
    options: ["0.12 m", "1.55 m", "1.20 m", "0.85 m"],
    answer: 1,
    explanation: "h_blood = h_Hg(ρ_Hg/ρ_blood) = 0.120(13,600/1050) = 1.554 m."
  },
  {
    chapter: "Introduction and Basic Concepts",
    type: "mcq",
    question: "Why is a manometer fluid usually chosen to have a much higher density than the fluid whose pressure is being measured?",
    options: [
      "To increase chemical reactivity",
      "To keep the manometer column height reasonably short and manageable",
      "To eliminate atmospheric pressure effects",
      "To make the fluid compressible"
    ],
    answer: 1,
    explanation: "High-density fluid keeps h = ΔP / (ρg) compact."
  },
  {
    chapter: "Introduction and Basic Concepts",
    type: "mcq",
    question: "What is a Bourdon tube?",
    options: [
      "A digital piezoelectric pressure transducer",
      "A mechanical pressure gage consisting of a bent, hollow elliptical-cross-section tube that tends to straighten under internal pressure",
      "A U-tube filled with mercury",
      "A barometer for measuring altitude"
    ],
    answer: 1,
    explanation: "A Bourdon tube uncoils proportionally to internal gage pressure to move a dial pointer."
  },
  {
    chapter: "Introduction and Basic Concepts",
    type: "mcq",
    question: "Why do people sometimes experience nosebleeds or shortness of breath at very high elevations?",
    options: [
      "Atmospheric pressure is much higher at high altitudes",
      "Lower atmospheric pressure increases the pressure differential across delicate blood vessel walls and reduces oxygen partial pressure",
      "Gravitational acceleration increases",
      "Air density doubles"
    ],
    answer: 1,
    explanation: "Reduced P_atm lowers inspired O_2 partial pressure and increases capillary pressure differentials."
  },
  {
    chapter: "Introduction and Basic Concepts",
    type: "mcq",
    question: "Why does blood pressure measured with the arm hanging parallel to the body read higher than when held perpendicular at heart level?",
    options: [
      "Heart rate increases",
      "Hydrostatic blood column pressure ρgh adds to the pressure below heart level",
      "Blood viscosity drops",
      "Atmospheric pressure changes"
    ],
    answer: 1,
    explanation: "A hanging arm adds a hydrostatic column ρgh below heart level, raising measured pressure."
  },
  {
    chapter: "Introduction and Basic Concepts",
    type: "mcq",
    question: "Consider two closed systems A (3000 kJ at 20°C) and B (200 kJ at 50°C) brought into thermal contact. In which direction does heat flow?",
    options: [
      "From A to B because A has more total thermal energy",
      "From B to A because B has a higher temperature",
      "No heat flows",
      "Equally in both directions"
    ],
    answer: 1,
    explanation: "Heat flows spontaneously from higher temperature (50°C) to lower temperature (20°C)."
  },
  {
    chapter: "Introduction and Basic Concepts",
    type: "mcq",
    question: "Why might an alcohol thermometer and a mercury thermometer calibrated at 0°C and 100°C give slightly different readings at 60°C?",
    options: [
      "Alcohol boils below 60°C",
      "Thermal expansion coefficients of alcohol and mercury vary differently with temperature",
      "One measures Kelvin and the other measures Rankine",
      "Glass expands faster than mercury"
    ],
    answer: 1,
    explanation: "Different thermometric fluids have slightly nonlinear thermal expansion curves between calibration points."
  },
  {
    chapter: "Introduction and Basic Concepts",
    type: "mcq",
    question: "Which step comes immediately after drawing a schematic in Çengel & Boles's 7-step problem-solving technique?",
    options: [
      "Calculations",
      "Assumptions and Approximations",
      "Reasoning, Verification, and Discussion",
      "Property lookup"
    ],
    answer: 1,
    explanation: "Step 1: Problem Statement; Step 2: Schematic; Step 3: Assumptions and Approximations."
  },
  {
    chapter: "Introduction and Basic Concepts",
    type: "mcq",
    question: "How many significant digits are generally recommended in final engineering calculations in Thermodynamics: An Engineering Approach?",
    options: [
      "1 significant digit",
      "3 significant digits (retaining more during intermediate steps)",
      "8 significant digits",
      "Exact fractions only"
    ],
    answer: 1,
    explanation: "Engineering calculations typically report 3 significant digits to match experimental property accuracy."
  },
  {
    chapter: "Introduction and Basic Concepts",
    type: "mcq",
    question: "Gravitational acceleration varies with elevation z as g = 9.807 - 3.32 × 10^-6 z (m/s^2, z in m). What is the weight of an 80 kg person at the top of Mount Everest (z = 8848 m)?",
    options: ["784.6 N", "782.2 N", "750.0 N", "790.4 N"],
    answer: 1,
    explanation: "g = 9.807 - 3.32×10^-6(8848) = 9.7776 m/s^2; W = 80(9.7776) = 782.2 N."
  },
  {
    chapter: "Introduction and Basic Concepts",
    type: "mcq",
    question: "Express a jet engine thrust of 85,000 lbf in kilonewtons (kN), given 1 lbf = 4.44822 N.",
    options: ["19.11 kN", "378.1 kN", "85.00 kN", "444.8 kN"],
    answer: 1,
    explanation: "85,000 lbf × 4.44822 N/lbf = 378,099 N = 378.1 kN."
  },
  {
    chapter: "Introduction and Basic Concepts",
    type: "mcq",
    question: "What is the mass of 1 kg substance expressed in kgf under standard gravity?",
    options: ["9.807 kgf", "1 kgf", "0.102 kgf", "2.205 kgf"],
    answer: 1,
    explanation: "By definition, 1 kg mass weighs 1 kgf under standard gravitational acceleration."
  },
  {
    chapter: "Introduction and Basic Concepts",
    type: "mcq",
    question: "A 150 lbm astronaut stands on a spring scale and a beam scale on the Moon (g = 5.48 ft/s^2, standard g_0 = 32.174 ft/s^2). What do the two scales read?",
    options: [
      "Spring: 25.5 lbf; Beam: 150 lbf",
      "Spring: 150 lbf; Beam: 25.5 lbf",
      "Both read 25.5 lbf",
      "Both read 150 lbf"
    ],
    answer: 0,
    explanation: "Beam scales compare mass (150 lbf equivalent); spring scales measure local weight: 150(5.48/32.174) = 25.5 lbf."
  },
  {
    chapter: "Introduction and Basic Concepts",
    type: "mcq",
    question: "If a car's gas tank of volume V (L) is filled at constant volumetric flow rate V̇ (L/s), dimensional analysis gives the filling time Δt as:",
    options: ["V · V̇", "V / V̇", "V̇ / V", "√(V / V̇)"],
    answer: 1,
    explanation: "[L] / [L/s] = [s], so Δt = V/V̇."
  },
  {
    chapter: "Introduction and Basic Concepts",
    type: "mcq",
    question: "Why is the specific weight γ_s = ρg considered a \"pseudo-property\" rather than a true thermodynamic property?",
    options: [
      "Because density is not a property",
      "Because it depends on local gravitational acceleration g, which is an external field rather than an intrinsic state variable",
      "Because it has English units",
      "Because it varies with volume"
    ],
    answer: 1,
    explanation: "Specific weight γ_s = ρg depends on local gravity g, not solely on internal thermodynamic state."
  },
  {
    chapter: "Introduction and Basic Concepts",
    type: "mcq",
    question: "Which of the following is true for a simple compressible system?",
    options: [
      "Electrical, magnetic, gravitational, motion, and surface-tension effects are negligible",
      "The substance cannot change volume",
      "Pressure cannot vary",
      "Only ideal gases qualify"
    ],
    answer: 0,
    explanation: "A simple compressible system lacks external magnetic, electric, gravitational, motion, and surface-tension effects."
  },
  {
    chapter: "Introduction and Basic Concepts",
    type: "mcq",
    question: "What is the International Temperature Scale of 1990 (ITS-90) based on?",
    options: [
      "Mercury-in-glass expansion",
      "Reproducible fixed equilibrium states (such as triple and freezing points of pure substances) and specified interpolating instruments",
      "Earth's daily mean temperature",
      "Barometric height"
    ],
    answer: 1,
    explanation: "ITS-90 defines temperature via fixed phase-equilibrium points and standard interpolating thermometers."
  },
  {
    chapter: "Introduction and Basic Concepts",
    type: "mcq",
    question: "What is the triple-point temperature of water on the Kelvin scale?",
    options: ["0.00 K", "273.15 K", "273.16 K", "373.15 K"],
    answer: 2,
    explanation: "Water's triple point is 0.01°C = 273.16 K."
  },
  {
    chapter: "Introduction and Basic Concepts",
    type: "mcq",
    question: "Which pressure unit equals 101,325 Pa?",
    options: [
      "1 bar",
      "1 standard atmosphere (atm)",
      "1 MPa",
      "750 mmHg"
    ],
    answer: 1,
    explanation: "Standard atmospheric pressure is 1 atm = 101,325 Pa = 101.325 kPa."
  },
  {
    chapter: "Introduction and Basic Concepts",
    type: "mcq",
    question: "In a multi-fluid manometer, moving downward through a fluid layer of density ρ and height h causes the pressure to:",
    options: [
      "Decrease by ρgh",
      "Increase by ρgh",
      "Remain constant",
      "Multiply by ρgh"
    ],
    answer: 1,
    explanation: "Hydrostatic pressure increases with depth: ΔP = +ρgh downward."
  },
  {
    chapter: "Introduction and Basic Concepts",
    type: "mcq",
    question: "In a stationary interconnected fluid, two points at the same elevation in the same continuous fluid have:",
    options: [
      "Different pressures",
      "Identical pressures",
      "Zero gage pressure",
      "Equal temperatures regardless of heating"
    ],
    answer: 1,
    explanation: "Pascal's hydrostatic principle: pressure is constant along any horizontal plane in a continuous static fluid."
  },
  {
    chapter: "Introduction and Basic Concepts",
    type: "mcq",
    question: "A manometer has two immiscible fluids with SG_1 = 13.55 (height 40 cm) and SG_2 (height 28 cm), balancing air at P_abs = 69 kPa against P_atm = 100 kPa. What is SG_2?",
    options: ["1.00", "1.59", "2.45", "0.85"],
    answer: 1,
    explanation: "Balancing the multi-fluid manometer columns yields SG_2 = 1.59."
  },
  {
    chapter: "Introduction and Basic Concepts",
    type: "mcq",
    question: "What is a piezoelectric pressure transducer?",
    options: [
      "A U-tube manometer",
      "A solid-state sensor that generates an electric charge proportional to applied mechanical pressure",
      "A mercury barometer",
      "A deadweight tester"
    ],
    answer: 1,
    explanation: "Piezoelectric crystals generate voltage/charge proportional to mechanical stress/pressure."
  },
  {
    chapter: "Introduction and Basic Concepts",
    type: "mcq",
    question: "Why do two identical fans running at the same speed move the same volumetric flow rate at sea level and on a high mountain, yet move less mass flow rate on the mountain?",
    options: [
      "Gravity is weaker on the mountain",
      "Air density ρ is lower at high altitude, so ṁ = ρV̇ decreases",
      "Fan blades shrink in cold air",
      "Atmospheric pressure is higher on the mountain"
    ],
    answer: 1,
    explanation: "Lower air density at high altitude reduces mass flow rate ṁ = ρV̇ for fixed volumetric flow V̇."
  },
  {
    chapter: "Introduction and Basic Concepts",
    type: "mcq",
    question: "When a bicyclist coasts downhill without pedaling and gains speed, which energy transformation occurs?",
    options: [
      "Internal energy converts to kinetic energy",
      "Gravitational potential energy converts to kinetic energy (and some thermal energy via friction/drag)",
      "Chemical energy converts to potential energy",
      "Energy is created in violation of the First Law"
    ],
    answer: 1,
    explanation: "Elevation drop converts PE = mgz into KE = 1/2 mV^2 and friction heat, conserving total energy."
  },
  {
    chapter: "Introduction and Basic Concepts",
    type: "mcq",
    question: "How can you verify whether an apparently \"uphill\" gravity hill road actually slopes downhill?",
    options: [
      "Use a barometer",
      "Use a spirit level or GPS elevation survey",
      "Measure air temperature",
      "Weigh the car"
    ],
    answer: 1,
    explanation: "Optical illusions on \"gravity hills\" are refuted using a spirit level or GPS elevation measurements."
  },
  {
    chapter: "Introduction and Basic Concepts",
    type: "mcq",
    question: "An office worker claims a cup of cold coffee at 20°C spontaneously heated up to 80°C by absorbing heat from room air at 25°C. Which law does this violate?",
    options: [
      "First Law of Thermodynamics",
      "Second Law of Thermodynamics (heat cannot spontaneously flow from cold to hot)",
      "Zeroth Law of Thermodynamics",
      "Conservation of mass"
    ],
    answer: 1,
    explanation: "Clausius statement of the Second Law forbids spontaneous heat transfer from 25°C to 80°C."
  },
  {
    chapter: "Introduction and Basic Concepts",
    type: "mcq",
    question: "How should you define the thermodynamic system to determine the temperature rise in a lake receiving cooling water from a power plant?",
    options: [
      "Only the power plant boiler",
      "The entire lake water body as a control volume",
      "A single water molecule",
      "The atmosphere above the lake"
    ],
    answer: 1,
    explanation: "Defining the lake water as an open control volume captures thermal inflow and temperature rise."
  },
  {
    chapter: "Introduction and Basic Concepts",
    type: "mcq",
    question: "What is a moving boundary of a system?",
    options: [
      "A control surface that never changes shape",
      "A boundary that expands or contracts during a process, such as the inner face of a moving piston",
      "An imaginary boundary in an open pipe",
      "The wall of a rigid steel tank"
    ],
    answer: 1,
    explanation: "A moving boundary translates or deforms (e.g., piston face), enabling P dV boundary work."
  },
  {
    chapter: "Introduction and Basic Concepts",
    type: "mcq",
    question: "Which of the following is an imaginary boundary?",
    options: [
      "The inner metal wall of a rigid pressure vessel",
      "The cross-sectional plane at the inlet or exit of a nozzle",
      "The rubber membrane of an inflating balloon",
      "The glass wall of a thermometer"
    ],
    answer: 1,
    explanation: "Inlet/exit flow planes of open devices are imaginary control surfaces."
  },
  {
    chapter: "Introduction and Basic Concepts",
    type: "mcq",
    question: "What does the prefix \"mega-\" (M) denote in SI units?",
    options: ["10^3", "10^6", "10^9", "10^-6"],
    answer: 1,
    explanation: "Mega (M) = 10^6."
  },
  {
    chapter: "Introduction and Basic Concepts",
    type: "mcq",
    question: "What does the prefix \"giga-\" (G) denote in SI units?",
    options: ["10^6", "10^9", "10^12", "10^-9"],
    answer: 1,
    explanation: "Giga (G) = 10^9."
  },
  {
    chapter: "Introduction and Basic Concepts",
    type: "mcq",
    question: "Convert 1 MPa to kPa and Pa.",
    options: [
      "100 kPa and 10^5 Pa",
      "1000 kPa and 10^6 Pa",
      "10 kPa and 10^4 Pa",
      "10,000 kPa and 10^7 Pa"
    ],
    answer: 1,
    explanation: "1 MPa = 10^6 Pa = 1000 kPa."
  },
  {
    chapter: "Introduction and Basic Concepts",
    type: "mcq",
    question: "A steam boiler operates at 92 kgf/cm^2. Express this pressure in kPa (1 kgf = 9.80665 N).",
    options: ["902.2 kPa", "9022 kPa", "9200 kPa", "92.0 kPa"],
    answer: 1,
    explanation: "92 kgf/cm^2 × 9.80665 N/kgf × 10^4 cm^2/m^2 = 9,022,118 Pa ≈ 9022 kPa."
  },
  {
    chapter: "Introduction and Basic Concepts",
    type: "mcq",
    question: "Using P_atm = 101.325(1 - 0.02256 z)^5.256 (kPa, z in km), approximate P_atm at Denver (z = 1.610 km).",
    options: ["101.3 kPa", "83.4 kPa", "65.0 kPa", "95.2 kPa"],
    answer: 1,
    explanation: "P_atm = 101.325(1 - 0.02256 × 1.610)^5.256 = 101.325(0.96368)^5.256 = 83.4 kPa."
  },
  {
    chapter: "Introduction and Basic Concepts",
    type: "mcq",
    question: "Which equation solver technique is highlighted in Chapter 1 for solving nonlinear algebraic equations in engineering?",
    options: [
      "Hand-drawn nomographs only",
      "Numerical root-finding/iteration tools (such as EES, MATLAB, or Python solvers)",
      "Neglecting nonlinear terms completely",
      "Graphical integration on T–s charts"
    ],
    answer: 1,
    explanation: "Equation solvers (EES, MATLAB, Python) handle coupled nonlinear algebraic systems rapidly."
  },
  {
    chapter: "Introduction and Basic Concepts",
    type: "mcq",
    question: "Why is the mathematical thickness of a system boundary equal to zero?",
    options: [
      "So the boundary has no volume and contains no mass or energy of its own",
      "Because boundaries are always imaginary",
      "Because walls cannot conduct heat",
      "Because pressure is zero at the boundary"
    ],
    answer: 0,
    explanation: "A zero-thickness boundary stores neither mass nor energy."
  },
  {
    chapter: "Introduction and Basic Concepts",
    type: "mcq",
    question: "Which property is defined as the reciprocal of density (ρ^-1)?",
    options: [
      "Specific gravity",
      "Specific volume v",
      "Specific weight γ_s",
      "Specific enthalpy h"
    ],
    answer: 1,
    explanation: "Specific volume v = V/m = 1/ρ."
  },
  {
    chapter: "Introduction and Basic Concepts",
    type: "mcq",
    question: "For a differential volume element δV containing mass δm, local density is defined as:",
    options: ["δV / δm", "δm / δV", "δm · δV", "g δm / δV"],
    answer: 1,
    explanation: "Local continuum density is ρ = δm / δV."
  },
  {
    chapter: "Introduction and Basic Concepts",
    type: "mcq",
    question: "How does the density of an ideal gas vary with pressure and temperature?",
    options: [
      "Directly proportional to P and inversely proportional to T",
      "Inversely proportional to P and directly proportional to T",
      "Independent of both P and T",
      "Directly proportional to T^2"
    ],
    answer: 0,
    explanation: "From P = ρRT, ρ = P/(RT) ∝ P/T."
  },
  {
    chapter: "Introduction and Basic Concepts",
    type: "mcq",
    question: "Liquids and solids are generally modeled in basic thermodynamics as:",
    options: [
      "Ideal gases",
      "Incompressible substances (density nearly independent of pressure)",
      "Two-phase mixtures",
      "Rarefied gases"
    ],
    answer: 1,
    explanation: "Solids and liquids exhibit negligible volume change under pressure and are modeled as incompressible."
  },
  {
    chapter: "Introduction and Basic Concepts",
    type: "mcq",
    question: "In SI units, if a substance has a density of 1.35 g/cm^3, what is its specific gravity SG?",
    options: ["0.135", "1.35", "13.5", "1350"],
    answer: 1,
    explanation: "Since ρ_water = 1.00 g/cm^3, SG = 1.35/1.00 = 1.35."
  },
  {
    chapter: "Introduction and Basic Concepts",
    type: "mcq",
    question: "Which of the following is true regarding phase equilibrium?",
    options: [
      "The temperature of both phases must be 100°C",
      "When two phases are present, the mass of each phase reaches an equilibrium level and stays constant",
      "Only solid and gas phases can coexist",
      "Pressure must be 1 atm"
    ],
    answer: 1,
    explanation: "Phase equilibrium occurs when phase masses remain constant over time with no net phase transition."
  },
  {
    chapter: "Introduction and Basic Concepts",
    type: "mcq",
    question: "What is chemical equilibrium?",
    options: [
      "A state where chemical reactions proceed at maximum speed",
      "A state where the chemical composition of a system does not change with time (no net chemical reactions occur)",
      "A state where all molecules are identical",
      "A state where density is 1000 kg/m^3"
    ],
    answer: 1,
    explanation: "Chemical equilibrium means no net change in chemical composition over time."
  },
  {
    chapter: "Introduction and Basic Concepts",
    type: "mcq",
    question: "Which temperature scale is the SI thermodynamic (absolute) temperature scale?",
    options: ["Celsius", "Fahrenheit", "Kelvin", "Rankine"],
    answer: 2,
    explanation: "Kelvin (K) is the SI thermodynamic temperature scale."
  },
  {
    chapter: "Introduction and Basic Concepts",
    type: "mcq",
    question: "Which temperature scale is the English thermodynamic (absolute) temperature scale?",
    options: ["Celsius", "Fahrenheit", "Kelvin", "Rankine"],
    answer: 3,
    explanation: "Rankine (R) is the English thermodynamic temperature scale."
  },
  {
    chapter: "Introduction and Basic Concepts",
    type: "mcq",
    question: "What is absolute zero on the Celsius scale?",
    options: ["0°C", "-100°C", "-273.15°C", "-459.67°C"],
    answer: 2,
    explanation: "0 K = -273.15°C."
  },
  {
    chapter: "Introduction and Basic Concepts",
    type: "mcq",
    question: "What is absolute zero on the Fahrenheit scale?",
    options: ["0°F", "-273.15°F", "-459.67°F", "-32°F"],
    answer: 2,
    explanation: "0 R = -459.67°F."
  },
  {
    chapter: "Introduction and Basic Concepts",
    type: "mcq",
    question: "In a fluid at rest, how does pressure vary in the horizontal direction?",
    options: [
      "It increases linearly from left to right",
      "It remains constant in any horizontal plane within a continuous fluid",
      "It decreases as ρgx",
      "It oscillates sinusoidally"
    ],
    answer: 1,
    explanation: "Pressure is uniform across any horizontal plane in a continuous static fluid."
  },
  {
    chapter: "Introduction and Basic Concepts",
    type: "mcq",
    question: "Why are manometer readings in gas pipelines often simplified by neglecting the weight of the gas column?",
    options: [
      "Because gases have zero mass",
      "Because gas density is orders of magnitude smaller than liquid manometer fluid density (ρ_gas ≪ ρ_liquid)",
      "Because gases are incompressible",
      "Because atmospheric pressure cancels out"
    ],
    answer: 1,
    explanation: "ρ_gas ≪ ρ_liquid, so ρ_gas gh is negligible compared to ρ_liquid gh."
  },
  {
    chapter: "Introduction and Basic Concepts",
    type: "mcq",
    question: "A 12-oz steak (1 lbm = 16 oz = 453.59 g) costs $5.50, while a 300-g steak of identical quality costs $5.20. Which is the better buy?",
    options: [
      "The 12-oz steak (340.2 g at $16.17/kg vs. $17.33/kg)",
      "The 300-g steak",
      "Both cost the exact same per kilogram",
      "Cannot be determined without knowing local gravity"
    ],
    answer: 0,
    explanation: "12 oz = 0.75 lbm = 340.2 g; $5.50/0.3402 kg = $16.17/kg < $5.20/0.300 kg = $17.33/kg."
  },
  {
    chapter: "Introduction and Basic Concepts",
    type: "mcq",
    question: "In a differential manometer connecting two pressurized pipes A and B, if both pipes are at the same elevation and filled with water (ρ_w), what does a deflection h of mercury (ρ_Hg) measure?",
    options: [
      "Absolute pressure in pipe A",
      "The pressure difference P_A - P_B = (ρ_Hg - ρ_w)gh",
      "Local barometric pressure",
      "The flow velocity in pipe B"
    ],
    answer: 1,
    explanation: "Balancing columns of height h gives P_A - P_B = (ρ_Hg - ρ_w)gh."
  },

  // ==========================================
  // ENERGY, ENERGY TRANSFER, AND GENERAL ENERGY ANALYSIS
  // ==========================================
  {
    chapter: "Energy, Energy Transfer, and General Energy Analysis",
    type: "mcq",
    question: "Which statement accurately defines total energy E of a system?",
    options: [
      "Only the sum of kinetic and potential energies",
      "The sum of all microscopic (internal) and macroscopic (kinetic, potential, magnetic, electric, surface) forms of energy",
      "Heat plus work stored inside the system",
      "Enthalpy minus flow work"
    ],
    answer: 1,
    explanation: "Total energy E encompasses all microscopic (U) and macroscopic (KE, PE, etc.) energy forms."
  },
  {
    chapter: "Energy, Energy Transfer, and General Energy Analysis",
    type: "mcq",
    question: "Which energy components make up the internal energy U of a substance?",
    options: [
      "Bulk kinetic and gravitational potential energies",
      "Sensible, latent, chemical, and nuclear energies",
      "Flow work and shaft work",
      "Radiation and conduction"
    ],
    answer: 1,
    explanation: "Internal energy U is the sum of sensible, latent, chemical, and nuclear energies."
  },
  {
    chapter: "Energy, Energy Transfer, and General Energy Analysis",
    type: "mcq",
    question: "What is sensible energy?",
    options: [
      "Energy associated with phase change",
      "The portion of internal energy associated with the kinetic energies (translation, rotation, vibration) of molecules",
      "Energy stored in chemical bonds",
      "Gravitational potential energy"
    ],
    answer: 1,
    explanation: "Sensible energy arises from molecular kinetic motions (translation, rotation, vibration)."
  },
  {
    chapter: "Energy, Energy Transfer, and General Energy Analysis",
    type: "mcq",
    question: "Why does a hydrogen gas (H_2) molecule have more modes of molecular kinetic energy than a monatomic helium (He) atom?",
    options: [
      "Helium has higher molar mass",
      "Diatomic H_2 possesses rotational and vibrational kinetic energy modes in addition to translation",
      "Helium has nuclear spin energy",
      "Hydrogen is always a liquid"
    ],
    answer: 1,
    explanation: "Polyatomic/diatomic molecules rotate and vibrate in addition to translating; monatomic gases only translate."
  },
  {
    chapter: "Energy, Energy Transfer, and General Energy Analysis",
    type: "mcq",
    question: "What is the specific kinetic energy (in kJ/kg) of an object moving at 30 m/s?",
    options: ["0.45 kJ/kg", "0.90 kJ/kg", "15.0 kJ/kg", "450 kJ/kg"],
    answer: 0,
    explanation: "ke = V^2/2 = 30^2/2 = 450 J/kg = 0.45 kJ/kg."
  },
  {
    chapter: "Energy, Energy Transfer, and General Energy Analysis",
    type: "mcq",
    question: "A hydraulic turbine-generator sits 120 m below the free surface of a large reservoir supplying 1500 kg/s of water (g = 9.81 m/s^2). What is the maximum power generation potential?",
    options: ["180.0 kW", "1765.8 kW", "1800.0 kW", "882.9 kW"],
    answer: 1,
    explanation: "Ẇ_max = ṁ g z = 1500 × 9.81 × 120 = 1,765,800 W = 1765.8 kW."
  },
  {
    chapter: "Energy, Energy Transfer, and General Energy Analysis",
    type: "mcq",
    question: "A river flows toward a lake at 3 m/s with a volumetric flow rate of 500 m^3/s (ρ = 1000 kg/m^3) at an elevation 90 m above the lake (g = 9.81 m/s^2). What is the specific mechanical energy of the river water?",
    options: ["882.9 J/kg", "887.4 J/kg", "443.7 J/kg", "904.5 J/kg"],
    answer: 1,
    explanation: "e_mech = V^2/2 + gz = 3^2/2 + 9.81(90) = 4.5 + 882.9 = 887.4 J/kg."
  },
  {
    chapter: "Energy, Energy Transfer, and General Energy Analysis",
    type: "mcq",
    question: "For the river in Question 207, what is the total power generation potential of the entire river at that location?",
    options: ["441.5 MW", "443.7 MW", "450.0 MW", "221.8 MW"],
    answer: 1,
    explanation: "ṁ = ρV̇ = 500,000 kg/s; Ė_mech = ṁ e_mech = 500,000 × 887.4 W = 443.7 MW."
  }
];