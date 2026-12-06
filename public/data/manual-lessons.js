// Bite-size lessons that follow the order of the RSGB Intermediate Licence Manual (3rd edition).
// Original text written for the app, keyed to syllabus v1.6b. Each lesson is followed straight away by
// the questions whose syllabus codes are listed in `codes` (plus any calculation generators in `gens`).
// Those cards then join the daily spaced-repetition sessions.
window.LESSONS.push(
  // ── CHAPTER 1: LICENCE CONDITIONS ──
  { id: "c1-1", track: "manual", ch: 1, title: "What your licence is for, and where it works", codes: ["1A1"],
    body: [
      "Your amateur licence exists for one purpose: self-training in radio communication. It is strictly non-commercial. You can't advertise a business on air, and you can't be paid to pass messages.",
      "It covers the United Kingdom, the Channel Islands and the Isle of Man, including their territorial seas.",
      "It also travels with you on UK-registered ships and aircraft. But on a ship flying another country's flag, your UK licence gives you no right to transmit at all, even well out at sea.",
      "The Intermediate licence isn't routinely recognised abroad, so don't assume you can take your radio on holiday and use it."
    ] },
  { id: "c1-2", track: "manual", ch: 1, title: "Callsigns, regional letters and suffixes", codes: ["1A2"],
    body: [
      "New Intermediate licensees are now issued callsigns beginning M8 or M9. Older Intermediate callsigns begin with 2, such as 2E0 or 2E1. Foundation callsigns begin M7.",
      "The regional secondary locator, or RSL, is a letter added after the first character to show where the station is. D is the Isle of Man, E England, I Northern Ireland, J Jersey, M Scotland, U Guernsey and W Wales.",
      "For most callsigns the RSL is now optional. But if you hold a 2-series callsign, using the RSL is still mandatory.",
      "You may add a suffix such as slash P for portable or slash M for mobile. Suffixes are optional, but they must not be offensive and must not make your callsign hard to identify."
    ] },
  { id: "c1-3", track: "manual", ch: 1, title: "Keeping your licence valid", codes: ["1A3"],
    body: [
      "If you change your name or move house, tell Ofcom straight away. Your licence must always show the right details.",
      "At least once every five years you must confirm to Ofcom that your details are still correct. That's called revalidation, and it's done online.",
      "When you get your Intermediate callsign, your Foundation callsign is revoked. You keep one personal callsign at your highest licence level.",
      "Ofcom can revoke a licence for breaking the licence conditions, so these rules matter."
    ] },
  { id: "c1-4", track: "manual", ch: 1, title: "Identifying your station", codes: ["1A4", "1D2"],
    body: [
      "Other stations must always be able to tell who is transmitting. Give your callsign at the start and end of a contact.",
      "You must also identify again whenever something changes: a new frequency, a new mode such as switching from SSB to FM or to data, a new supervisor, or a different regional letter.",
      "Logs: you don't have to log every contact in normal operating, but Ofcom can direct you to keep a log for a period it specifies. Check your manual for any other occasions when a log is compulsory."
    ] },
  { id: "c1-5", track: "manual", ch: 1, title: "Operating with a supervisor", codes: ["1B1"],
    body: [
      "Only you, or someone under your direct supervision, may use your radio equipment.",
      "Now flip it round. When you operate a Full licensee's station beyond your own limits, for example at 400 watts, you're operating under their licence. They must directly supervise you, and you use their callsign, not yours.",
      "The regional letter follows where the station is, not where the licensee comes from. A Welsh Full licensee supervising you in England would sign with the English version of their callsign.",
      "If a friend lets you use their radio unsupervised and you stay within your own licence limits, it simply becomes your station for that time, and you use your own callsign."
    ] },
  { id: "c1-6", track: "manual", ch: 1, title: "Who you can talk to, and secret messages", codes: ["1C1", "1C2"],
    body: [
      "Amateur messages go to other amateur stations only. A group of three or more amateurs talking together is called a net.",
      "You can't make general broadcasts to the public. Calling CQ is fine, because that's an invitation to any amateur to reply.",
      "User services are the emergency responders and local authorities: police, fire, ambulance, coastguard and councils. A member of a user service may use your station to send messages, and you can pass messages on their behalf.",
      "Encryption is banned, with two exceptions: messages sent at the direct request of a user service, and commands used to control an amateur satellite."
    ] },
  { id: "c1-7", track: "manual", ch: 1, title: "Interference, and what Ofcom can do", codes: ["1D1"],
    body: [
      "Your station must not cause undue interference to other radio users. Watch for that word, undue, in exam answers: the rule isn't that you must never cause any interference to anything.",
      "A person authorised by Ofcom can inspect your station. They can require you to modify it, reduce your power, or close it down altogether.",
      "Your neighbour, the police or the council can't order you off the air under the licence. That power belongs to Ofcom."
    ] },
  { id: "c1-8", track: "manual", ch: 1, title: "Remote control and unattended stations", codes: ["1E1"],
    body: [
      "You can operate your station by remote control, but the control link must be secure, so nobody else can take it over. And you must be able to stop transmissions promptly.",
      "If the control link uses amateur frequencies, it must be above 30 megahertz and it must not be encrypted.",
      "Equipment left running unattended somewhere other than your licensed address must have your licence number displayed on it or next to it."
    ] },
  { id: "c1-9", track: "manual", ch: 1, title: "EMF: keeping people safe from RF", codes: ["1G1"],
    body: [
      "Strong radio-frequency fields can heat body tissue, so your licence includes limits based on the ICNIRP guidelines, which protect the general public.",
      "The key numbers: if your station can exceed 10 watts EIRP average, or 100 watts EIRP peak, you need a full EMF assessment and you must keep a record of it.",
      "10 watts EIRP is the same as about 6.1 watts ERP, because a dipole has 2.15 decibels gain over an isotropic source.",
      "Redo the assessment whenever something changes the field: a new antenna, a new location, or more power."
    ] },
  { id: "c1-10", track: "manual", ch: 1, title: "Schedule 1: an open-book question", codes: ["1H1"],
    gens: [], extra: ["x:status", "x:power", "x:ism"],
    body: [
      "Schedule 1 lists every band you can use, its status, your power limit and any special notes. It's printed in the EX308 booklet you have in the exam, so don't memorise it. Practise finding things fast.",
      "Primary means the amateur service has priority. Secondary means you must not interfere with primary users and must accept interference from them. 30 metres, at 10.1 megahertz, is secondary.",
      "Most bands allow 100 watts. Watch for the exceptions in the notes: 1 watt ERP at 136 kilohertz, 32 watts at the top of 160 metres, and 40 watts ERP from 430 to 432 megahertz.",
      "Some bands say you must accept interference from ISM users: industrial, scientific and medical equipment. 2.4 gigahertz, where microwave ovens and Wi-Fi live, is the classic one."
    ] },

  // ── CHAPTER 2: OPERATING TECHNIQUES ──
  { id: "c2-1", track: "manual", ch: 2, title: "Q codes", codes: ["7E1"],
    body: [
      "Q codes are three-letter shortcuts from the days of Morse. The exam expects you to know a handful.",
      "QRM is man-made interference, QRN natural noise. QRO means increase power, QRP low power. QRT means stop sending, and QSY means change frequency.",
      "QSB is fading, QSL a confirmation, QSO a contact, and QTH your location.",
      "Most can be a question too: QTH? means where are you?"
    ] },
  { id: "c2-2", track: "manual", ch: 2, title: "Prefixes and contests", codes: ["7A3", "7A4"],
    body: [
      "The start of a callsign tells you the country. Learn these: EI Ireland, F France, I Italy, JA Japan, PA the Netherlands, VE Canada, VK Australia, W the USA, and ZL New Zealand.",
      "Contests are about making as many contacts as possible in a set time. Each contact needs the correct exchange: usually a signal report plus a serial number or a locator square.",
      "Get the exchange wrong and the contact doesn't count."
    ] },
  { id: "c2-3", track: "manual", ch: 2, title: "Band plans", codes: ["7B1"],
    body: [
      "Band plans divide each band into sections for CW, data, SSB, FM, beacons and so on. They're agreed through the IARU, and the RSGB publishes the UK version.",
      "They aren't licence conditions, but every amateur is expected to follow them.",
      "Below 10 megahertz, voice SSB normally uses lower sideband. Above it, upper sideband. 60 metres is the exception, using upper sideband.",
      "30 metres is CW and data only: no SSB. And there are no contests on 30, 17, 12 or 60 metres.",
      "On 2 metres, the FM calling channel is 145.500 megahertz. Your booklet's band plan pages will confirm details in the exam."
    ] },
  { id: "c2-4", track: "manual", ch: 2, title: "Data modes and satellites", codes: ["7F2", "7G1", "7G2", "7G3", "7G4"],
    body: [
      "A computer sound card can send and receive data modes through your radio. Set the audio level carefully: too much drive distorts the signal and spreads it across neighbouring frequencies. And turn off the computer's system sounds, or you'll transmit them.",
      "Most amateur satellites are in low orbits, so each one is only in view for a few minutes at a time as it passes over.",
      "The uplink and downlink are usually in different bands, for example up on 2 metres and down on 70 centimetres.",
      "The satellite's speed causes Doppler shift, so the frequency drifts during the pass. And use only enough power to hear your own signal coming back down: satellites run on limited solar power."
    ] },

  // ── CHAPTER 3: TOOLS, CONSTRUCTION & SAFE PRACTICE ──
  { id: "c3-1", track: "manual", ch: 3, title: "Electrical safety", codes: ["8A1", "8A4", "8A6", "8A8"], gens: ["fuse"],
    body: [
      "Avoid working on equipment while it's powered. Switch off, unplug, and only work live if there's no alternative and you understand the risk.",
      "Large capacitors in power supplies can hold a dangerous charge after switch-off. A bleed resistor across them drains it away, but always check before touching.",
      "Fuse equipment just above the current it draws. Current equals power divided by 230 volts: a 460 watt device draws 2 amps, so it gets a 3 amp fuse.",
      "A 12 volt car battery can't give you a fatal shock, but it can deliver huge currents that burn and start fires. Charging it gives off explosive hydrogen, so ventilate well."
    ] },
  { id: "c3-2", track: "manual", ch: 3, title: "Tools, and working safely", codes: ["8B2", "8B3", "8B4", "8B5", "8D1"],
    body: [
      "In safety questions, the RSGB answer is almost always the one about avoiding injury.",
      "Clamp work in a vice before drilling: a drill can grab loose work and spin it. Remove the chuck key before switching on, and make a small dent with a centre punch first so the bit doesn't wander.",
      "Wear safety glasses when drilling, cutting or soldering. Keep fingers behind a screwdriver's blade.",
      "Transmitting from a parked car? Think about people nearby, who may be within the EMF compliance distance of your antenna."
    ] },
  { id: "c3-3", track: "manual", ch: 3, title: "Reading component markings", codes: ["9C1"], gens: ["colour"],
    body: [
      "Resistor colour bands give two digits and then a multiplier. Yellow, violet, orange means 4, 7, then times a thousand: 47 kilohms. The colour code is printed in EX308, so practise reading it.",
      "A fourth band shows the tolerance: gold is plus or minus 5 percent, silver 10.",
      "On circuit diagrams and small parts, the letter R or k marks the decimal point. 4R7 is 4.7 ohms; 3k3 is 3.3 kilohms.",
      "Small capacitors often carry three digits: two figures and then the number of zeros, in picofarads. 103 is 10 followed by three zeros: 10,000 picofarads, or 10 nanofarads."
    ] },
  { id: "c3-4", track: "manual", ch: 3, title: "Construction and soldering", codes: ["9D1", "9E1", "9E2", "9E4"],
    body: [
      "Soldering joins parts by melting a low-melting-point alloy around them. The parts themselves don't melt.",
      "Flux, inside the solder, stops the metal oxidising and helps the solder flow. Clean surfaces and enough heat give a bright, smooth joint. A dull, grainy one is a bad joint.",
      "Keep the iron's tip tinned: clean it, then coat it with a little fresh solder. That stops it oxidising and helps the heat get into the joint.",
      "Inside equipment, thin metal screens between stages stop signals coupling where they shouldn't, and cut unwanted radiation."
    ] }
);

window.LESSONS.push(
  // ── CHAPTER 4: BASIC ELECTRONICS ──
  { id: "c4-1", track: "manual", ch: 4, title: "Current, voltage, resistance and power", codes: ["2A1", "2B1"], gens: ["power"],
    body: [
      "Current is a flow of electric charge, measured in amps. Voltage, measured in volts, is the push that drives it. Resistance, in ohms, is how strongly something opposes the flow.",
      "Conductors such as copper let current flow easily. Insulators such as plastic and glass hardly let any through. Resistors sit in between, made to a chosen value.",
      "Every component is made to a tolerance. A 100 ohm resistor with 5 percent tolerance could measure anywhere from 95 to 105 ohms, and that's perfectly normal.",
      "Power, in watts, is how fast energy is being used: volts times amps. It can also be worked out as current squared times resistance, or volts squared divided by resistance. All three are on the EX308 formula page."
    ] },
  { id: "c4-2", track: "manual", ch: 4, title: "Ohm's law", ids: ["2C1-1", "2C1-5", "2C1-6"], gens: ["ohmsI", "ohmsV"],
    body: [
      "Ohm's law ties the three together: voltage equals current times resistance. V equals I R.",
      "Use the triangle: V on top, I and R underneath. Cover the one you want. Current is V over R; resistance is V over I.",
      "Convert to plain units first: milliamps to amps, kilohms to ohms. Or use the short cut: volts divided by kilohms gives milliamps.",
      "With the resistance fixed, current follows voltage. Double the voltage and the current doubles."
    ] },
  { id: "c4-3", track: "manual", ch: 4, title: "Resistors in series and parallel", ids: ["2C1-2", "2C1-3", "2C1-4"], gens: ["series", "parallel2", "parallel3"],
    body: [
      "In series, one after another, resistances simply add. The same current flows through each.",
      "In parallel, side by side, the total is always less than the smallest one, because each extra path lets more current through.",
      "For two in parallel, use product over sum: multiply them, then divide by their total. Two equal resistors in parallel give half of one.",
      "For three or more, add up one divided by each, then take one divided by the answer. The formula's in your booklet."
    ] },
  { id: "c4-4", track: "manual", ch: 4, title: "Potential dividers", codes: ["2C2"], gens: ["divider"],
    body: [
      "Two resistors in series across a supply share the voltage between them, in proportion to their values. That's a potential divider.",
      "The output across the bottom resistor is the supply times the bottom resistor, divided by the total.",
      "Equal resistors split it equally. If the bottom one is twice the top one, it takes two thirds of the voltage.",
      "Quick check: the bigger resistor always takes the bigger share."
    ] },
  { id: "c4-5", track: "manual", ch: 4, title: "Batteries and internal resistance", codes: ["2C3"], gens: ["internalR"],
    body: [
      "Every battery or power supply behaves as if it has a small resistor hidden inside it: its internal resistance.",
      "With nothing connected, you measure the full voltage, called the EMF. Draw current and some voltage is lost across that hidden resistor, so the terminal voltage sags.",
      "To find the EMF from two readings: the extra drop divided by the extra current gives the internal resistance. Then add back what's lost at either reading.",
      "That's why a heavy transmitter load can pull a weak supply's voltage down."
    ] },
  { id: "c4-6", track: "manual", ch: 4, title: "Capacitors", codes: ["2D1", "2D2", "2D3"], gens: ["capPar"],
    body: [
      "A capacitor is two conducting plates separated by an insulator, the dielectric. It stores energy in the electric field between the plates. Capacitance is measured in farads, though real values are microfarads, nanofarads or picofarads.",
      "Bigger plates, closer together, and a better dielectric all give more capacitance.",
      "Capacitors combine the opposite way to resistors. In parallel they add. In series, use product over sum, and the total is less than the smallest.",
      "Electrolytic capacitors are polarised. Fit one the wrong way round and it can overheat, vent or even burst."
    ] },
  { id: "c4-7", track: "manual", ch: 4, title: "Inductors", codes: ["2D4", "2D5", "2D6"], gens: ["indSer"],
    body: [
      "Current through a coil creates a magnetic field, and the coil stores energy in it. That's an inductor, measured in henries.",
      "When a conductor and a magnetic field move relative to each other, a voltage is induced. That's how generators and transformers work.",
      "More turns, a bigger diameter, closer spacing, or a core of iron or ferrite all increase inductance. Moving a ferrite slug in or out is a neat way to tune a coil.",
      "Inductors combine like resistors: in series they add, and in parallel the total is smaller."
    ] },
  { id: "c4-8", track: "manual", ch: 4, title: "AC: frequency, period and RMS", codes: ["2E2", "2E3"], gens: ["period", "rms"],
    body: [
      "Alternating current swings back and forth. Frequency is how many complete cycles happen each second, in hertz. Period is the time for one cycle: one divided by the frequency.",
      "Kilohertz pairs with milliseconds, megahertz with microseconds. 1 megahertz has a period of 1 microsecond.",
      "The difference in timing between two waves is their phase, measured in degrees. One whole cycle is 360 degrees.",
      "RMS is the heating value of AC: the DC voltage that would warm a resistor just as much. For a sine wave it's 0.707 times the peak. Peak-to-peak is twice the peak."
    ] },
  { id: "c4-9", track: "manual", ch: 4, title: "Reactance and impedance", codes: ["2E1", "2E4", "2E5", "2E6"],
    body: [
      "Capacitors and inductors resist AC in a way that depends on frequency. That's called reactance, and like resistance it's measured in ohms, because it's a ratio of volts to amps.",
      "A capacitor passes AC but blocks DC. Its reactance falls as frequency rises.",
      "An inductor does the opposite: it passes DC, and its reactance rises with frequency. That's why a coil can be used as an RF choke.",
      "Reactance stores energy and gives it back, rather than turning it into heat. Impedance is the overall ratio of voltage to current when resistance and reactance are combined."
    ] },
  { id: "c4-10", track: "manual", ch: 4, title: "Wavelength", codes: ["2E7", "2E8"], gens: ["wavelength"],
    body: [
      "Radio waves travel at the speed of light, 300 million metres a second. So wavelength in metres is 300 divided by the frequency in megahertz.",
      "7 megahertz is about 43 metres. 145 megahertz is about 2 metres. A half-wave dipole is half the wavelength long.",
      "Working backwards: a 10 metre dipole is half of 20 metres, and 300 divided by 20 is 15 megahertz.",
      "Along a feeder at one instant, the wave repeats every wavelength. A quarter wave along is 90 degrees, so a peak becomes zero. Half a wave along is 180 degrees: the opposite peak."
    ] },
  { id: "c4-11", track: "manual", ch: 4, title: "Transformers", codes: ["2G1"], gens: ["turns"],
    body: [
      "A transformer is two coils sharing a magnetic field, usually wound on an iron or ferrite core that concentrates the field.",
      "The voltage ratio equals the turns ratio. Fewer turns on the secondary steps the voltage down; more turns steps it up.",
      "1000 primary turns, 50 secondary turns, 230 volts in: 230 times 50 over 1000 is 11.5 volts out.",
      "It only works with a changing current. Steady DC makes no changing field, so nothing is induced."
    ] },
  { id: "c4-12", track: "manual", ch: 4, title: "Tuned circuits", codes: ["2H1", "2H2", "2H3", "2H4"],
    body: [
      "Put an inductor and a capacitor together and you have a tuned circuit. At one frequency, the resonant frequency, their reactances are equal, and energy swaps back and forth between the capacitor's electric field and the coil's magnetic field.",
      "A series tuned circuit has minimum impedance at resonance. A parallel one has maximum impedance. Series small, parallel peak.",
      "More inductance or more capacitance lowers the resonant frequency. Less raises it.",
      "Q describes how sharp the response is. High Q gives a narrow peak and good selectivity. Low Q gives a broad, flat response."
    ] },
  { id: "c4-13", track: "manual", ch: 4, title: "Filters", codes: ["2H5"],
    body: [
      "Filters are named after what they let through. A low-pass filter passes frequencies below its cut-off. A high-pass filter passes those above.",
      "A band-pass filter passes one range of frequencies and rejects those either side. A band-stop, or notch, filter does the opposite: it cuts out one narrow band.",
      "You'll meet these again. A low-pass filter after a transmitter removes harmonics. A high-pass filter on a TV aerial keeps HF signals out."
    ] },
);

window.LESSONS.push(
  // ── CHAPTER 5: SEMICONDUCTORS ──
  { id: "c5-1", track: "manual", ch: 5, title: "Diodes: one-way valves", codes: ["2I1"],
    body: [
      "Semiconductors such as silicon conduct somewhere between a metal and an insulator. Adding tiny amounts of other elements makes P-type or N-type material, and where the two meet you get a PN junction: a diode.",
      "Right at the junction is a thin region with no free charges, the depletion layer. It acts as a barrier.",
      "Make the anode more positive than the cathode, forward bias, and once about 0.6 volts has overcome the depletion layer, a silicon diode conducts. Reverse it and the layer widens, so almost no current flows.",
      "Conducting one way only is how a diode turns AC into DC. That's called rectification."
    ] },
  { id: "c5-2", track: "manual", ch: 5, title: "Varicap diodes", codes: ["2I2"],
    body: [
      "A reverse-biased diode behaves like a small capacitor. The depletion layer is the insulator, with conducting material either side.",
      "Turn up the reverse voltage and the depletion layer gets wider, like moving capacitor plates apart. So the capacitance falls.",
      "A varicap, or varactor, diode is made to do exactly this. A voltage sets the capacitance, so a tuned circuit can be tuned by a voltage instead of a knob.",
      "Feed audio onto a varicap in an oscillator and the frequency wobbles in step: that's one way to make FM."
    ] },
  { id: "c5-3", track: "manual", ch: 5, title: "Transistors and current gain", codes: ["2I3"],
    body: [
      "A bipolar transistor has three connections: base, collector and emitter. It comes in two types, NPN and PNP; they work the same way with the polarities reversed.",
      "A small current into the base controls a much larger current flowing from collector to emitter. That's amplification.",
      "The current gain, beta, is collector current divided by base current. With beta at 100, 20 microamps into the base allows 2 milliamps through the collector.",
      "Both currents leave by the emitter, so emitter current is base current plus collector current."
    ] },
  { id: "c5-4", track: "manual", ch: 5, title: "Biasing a transistor amplifier", codes: ["2I4"], gens: ["beta"],
    body: [
      "Before a transistor can amplify, it needs the right steady DC voltages and currents to sit at. Setting those up is called biasing.",
      "In a common emitter amplifier, the collector usually rests at about half the supply voltage. Then the signal has room to swing both up and down without clipping.",
      "Working out the collector resistor: the voltage it has to drop, divided by the collector current. On a 12 volt supply with 2 milliamps flowing, dropping 6 volts needs 3 kilohms.",
      "And if you know the base current and beta, the collector current is simply beta times the base current."
    ] },
  { id: "c5-5", track: "manual", ch: 5, title: "Integrated circuits", codes: ["2I6"],
    body: [
      "An integrated circuit, or IC, puts many transistors, diodes and resistors onto a single slice of silicon in one package.",
      "One IC can be a complete amplifier, an oscillator, a voltage regulator, or a whole digital processor.",
      "Some parts can't be squeezed onto a chip: big inductors, transformers and large capacitors stay outside as separate components."
    ] },
  { id: "c5-6", track: "manual", ch: 5, title: "Batteries", codes: ["2J1"],
    body: [
      "A battery's capacity is given in ampere-hours. A 7 amp-hour battery could supply about 1 amp for 7 hours, or half an amp for about 14.",
      "In practice you get less at high currents, so treat the rating as a guide.",
      "Batteries in series add their voltages: two 6 volt batteries make 12 volts. In parallel, the voltage stays the same and the capacity adds up.",
      "Remember the safety side from chapter 3: car batteries can deliver huge currents, and give off hydrogen when charging."
    ] },
  { id: "c5-7", track: "manual", ch: 5, title: "Rectifiers", codes: ["2J2"], ids: ["2I1-1"],
    body: [
      "A mains power supply starts with a transformer to bring 230 volts down to a safer level, then a rectifier to turn the AC into DC.",
      "A half-wave rectifier is a single diode. It uses only one half of each cycle, so you get 50 pulses a second, with gaps between.",
      "A full-wave rectifier uses both halves. One version uses two diodes and a centre-tapped transformer; the bridge rectifier uses four diodes. Either way, you get 100 pulses a second from 50 hertz mains.",
      "Because the gaps are shorter, full-wave and bridge rectifiers need a smaller smoothing capacitor than half-wave for the same result."
    ] },
  { id: "c5-8", track: "manual", ch: 5, title: "Smoothing and regulation", codes: ["2J3"], ids: ["2J4-2", "2J4-3"],
    body: [
      "Straight out of the rectifier, DC is lumpy. A large reservoir capacitor charges up on each peak and feeds the load in between, filling in the gaps.",
      "What's left is a small up-and-down called ripple. A bigger capacitor, or full-wave rectification, means less ripple.",
      "A regulator then holds the output steady, even when the load current or the mains voltage changes.",
      "In a linear supply, most of the regulating is often done by a single IC, such as the familiar three-legged regulator chips."
    ] },
  { id: "c5-9", track: "manual", ch: 5, title: "Switch-mode power supplies", ids: ["2J4-1", "2J4-4"],
    body: [
      "A switch-mode supply chops the power on and off at a high frequency, tens of kilohertz or more, instead of working at 50 hertz.",
      "At that speed a small ferrite transformer does the job of a heavy iron one. So switch-mode supplies are smaller, lighter and more efficient than linear ones, and run cooler.",
      "The catch: all that fast switching can radiate RF noise, which can cause interference on the bands. Good filtering and a well-made supply matter in the shack."
    ] }
);

window.LESSONS.push(
  // ── CHAPTER 6: RF OSCILLATORS ──
  { id: "c6-1", track: "manual", ch: 6, title: "How an oscillator works", codes: ["2I5"],
    body: [
      "An oscillator makes a steady signal, at audio or radio frequency, out of a DC supply. Every transmitter and receiver has at least one.",
      "The recipe: an amplifier, with some of its output fed back to its input in step, so it keeps itself going. That's positive feedback.",
      "The feedback goes through something frequency-selective, usually a tuned circuit or a crystal, so the circuit only sustains one frequency.",
      "The Colpitts oscillator is the one to know. Its tuned circuit has two capacitors in series across the coil, and the junction between them provides the feedback."
    ] },
  { id: "c6-2", track: "manual", ch: 6, title: "Crystals and VFOs", codes: ["3C1"],
    body: [
      "Quartz is piezoelectric: it flexes when a voltage is applied, and produces a voltage when it flexes. A thin slice vibrates at one very precise frequency set by its size.",
      "A crystal oscillator is therefore extremely stable, but its frequency is fixed. It can only be pulled a tiny amount.",
      "A variable frequency oscillator, or VFO, uses a tuned circuit with a variable capacitor or inductor. You can tune it across a band, but it's far less stable than a crystal.",
      "So the trade-off is simple: crystal for stability, VFO for tuning."
    ] },
  { id: "c6-3", track: "manual", ch: 6, title: "Keeping an oscillator stable", codes: ["3C2"],
    body: [
      "Oscillators drift. As components warm up, their values change slightly, and so does the frequency. Vibration and changes in supply voltage move it too.",
      "On a transmitter that matters: drift near a band edge could take you outside your allocation.",
      "The cures: rigid mechanical construction, temperature-stable components, screening, a regulated power supply, and a buffer amplifier after the oscillator.",
      "The buffer isolates the oscillator from later stages, so changes in their load can't pull its frequency about."
    ] },
  { id: "c6-4", track: "manual", ch: 6, title: "Digital synthesis", codes: ["3C3"],
    body: [
      "Modern radios often make their signals digitally. In direct digital synthesis, or DDS, the values of a waveform are held in a lookup table.",
      "Those numbers are read out at high speed into a digital-to-analogue converter, which builds the waveform up step by step.",
      "A low-pass filter after the converter smooths the steps and removes unwanted products.",
      "Change the numbers and you change the frequency instantly, and the result is as stable as the crystal clock driving it."
    ] },

  // ── CHAPTER 7: TRANSMITTERS & RECEIVERS ──
  { id: "c7-1", track: "manual", ch: 7, title: "Modulation: AM, SSB and CW", codes: ["3A3"],
    body: [
      "Modulation is how information is put onto a radio signal. CW, or Morse, simply switches the carrier on and off.",
      "AM varies the carrier's strength with the audio. The result is a carrier plus two sidebands, one either side, each carrying the same information.",
      "SSB removes the carrier and one sideband, keeping just one. All the power goes into what carries the information, and it needs only about half the bandwidth of AM.",
      "From narrowest to widest: CW, then SSB at about 3 kilohertz, AM at about 6, and FM widest of all."
    ] },
  { id: "c7-2", track: "manual", ch: 7, title: "FM and deviation", codes: ["3A2", "3E3"],
    body: [
      "FM keeps the carrier's strength constant and wobbles its frequency in step with the audio.",
      "How far the frequency swings is the deviation. Louder audio gives more deviation; the pitch of the audio sets how often it swings.",
      "Too much deviation widens the signal and spills into neighbouring channels.",
      "A simple way to make FM: feed the audio to a varicap diode in the oscillator's tuned circuit. As its capacitance changes, the frequency follows."
    ] },
  { id: "c7-3", track: "manual", ch: 7, title: "A CW transmitter and its amplifier", codes: ["3B1", "3F1"], gens: ["efficiency"],
    body: [
      "The simplest transmitter is for CW: an oscillator, often a buffer, then a power amplifier to drive the antenna, with a key to switch the signal on and off.",
      "The power amplifier, or PA, turns DC power from the supply into RF power. It's never perfect: some always becomes heat.",
      "Efficiency is RF out divided by DC in. A PA taking 100 watts of DC at 60 percent efficiency gives 60 watts of RF, and 40 watts of heat for the heatsink to get rid of."
    ] },
  { id: "c9-2", track: "manual", ch: 7, title: "Key clicks and chirp", codes: ["3G4", "3G5"],
    body: [
      "Switch a carrier on and off with perfectly sharp edges and you create sidebands spreading well either side. They're heard as clicks on nearby frequencies: key clicks.",
      "The cure is shaping: give each Morse element gently sloped rise and fall. That keeps the signal narrow.",
      "Chirp is a different fault. The frequency slides each time you key, because the oscillator is being disturbed, often by its supply voltage dipping.",
      "The cure for chirp: a stable supply, a buffer stage, and keying a later stage rather than the oscillator itself."
    ] },
  { id: "c7-4", track: "manual", ch: 7, title: "Generating SSB", codes: ["3E1", "3E2"],
    body: [
      "SSB starts in a balanced modulator, which mixes the audio with a carrier but balances the carrier out. What comes out is two sidebands and no carrier.",
      "A sideband filter then keeps just one. It's a sharp band-pass filter, usually made with quartz crystals.",
      "Keep the sideband above the suppressed carrier and you have upper sideband, USB. Keep the one below and it's lower sideband, LSB.",
      "The result is mixed up to the operating frequency and amplified."
    ] },
  { id: "c7-5", track: "manual", ch: 7, title: "What makes a good receiver", codes: ["3H2", "3H3", "3H4"],
    body: [
      "A basic receiver: the antenna feeds an RF amplifier, then a detector recovers the audio, then an audio amplifier drives the speaker.",
      "Sensitivity is how well it picks up weak signals. Selectivity is how well it separates the wanted signal from others on nearby frequencies.",
      "Tuned circuits with high Q give good selectivity. Low Q lets neighbouring stations through.",
      "A very strong signal can overload a receiver and distort what you hear."
    ] },
  { id: "c7-6", track: "manual", ch: 7, title: "The superhet", codes: ["3I1", "3I2", "3I3"],
    body: [
      "Simple tuned circuits aren't selective enough at HF. The superhet solves that by converting every signal to one fixed frequency, the intermediate frequency, or IF.",
      "A mixer combines the incoming signal with a local oscillator, producing their sum and difference. One of them is chosen as the IF. For a 14.2 megahertz signal and a 9 megahertz IF, the local oscillator could be at 5.2 megahertz.",
      "The RF stage is broadly tuned and just selects a range including the wanted signal.",
      "Because the IF never changes, very sharp fixed filters can be used there. That's where most of the selectivity comes from."
    ] },
  { id: "c7-7", track: "manual", ch: 7, title: "Detectors: getting the audio back", codes: ["3K1"], gens: ["bfo"],
    body: [
      "Each mode needs its own detector. AM uses a simple diode detector.",
      "CW has no audio in it, just a carrier, so a beat frequency oscillator, or BFO, is set about a kilohertz away from the IF. The two beat together to give an audible tone.",
      "SSB has no carrier, so one is put back in by a carrier insertion oscillator and combined in a product detector.",
      "FM is recovered by a discriminator, which turns changes in frequency back into changes in voltage: the audio."
    ] },
  { id: "c7-8", track: "manual", ch: 7, title: "AGC, S-meters and RIT", codes: ["3L1", "3N1"],
    body: [
      "Signals arrive at wildly different strengths. Automatic gain control, AGC, measures the signal level and turns the receiver's gain down for strong signals and up for weak ones, keeping the audio fairly steady.",
      "The same AGC voltage usually drives the S-meter, so it shows signal strength.",
      "RIT, receiver incremental tuning, shifts your receive frequency slightly without moving your transmit frequency. It's handy when the other station is a little off frequency."
    ] },
  { id: "c4-14", track: "manual", ch: 7, title: "Sampling: analogue into digital", codes: ["2F1"],
    body: [
      "To process a signal digitally, it's measured, or sampled, many times a second, and each sample is stored as a number.",
      "To capture a signal properly, you must sample at more than twice its highest frequency. That minimum is the Nyquist rate. A 3 kilohertz audio signal needs more than 6 kilohertz sampling.",
      "More bits per sample means finer steps in level. A higher sampling rate means finer steps in time. Both make the copy more accurate; the error left over is a form of distortion."
    ] },
  { id: "c7-9", track: "manual", ch: 7, title: "Software defined radio", codes: ["3M1", "3M2", "3M3"],
    body: [
      "A software defined radio, or SDR, digitises the signal and does most of the work in software.",
      "Before the analogue-to-digital converter there's a low-pass filter. Anything above half the sampling rate would otherwise alias, appearing as a false signal on the wrong frequency.",
      "A Fourier transform breaks the sampled signal into its separate frequencies. That gives the spectrum display, and the waterfall, which shows signals across a band scrolling over time.",
      "In the frequency domain, a pure sine wave is a single line. Add a third harmonic and you see two lines: one at the fundamental and one at three times it."
    ] },

  // ── CHAPTER 8: GOOD RADIO HOUSEKEEPING ──
  { id: "c8-1", track: "manual", ch: 8, title: "What EMC means", codes: ["6A1", "6A2", "6A4"],
    body: [
      "EMC, electromagnetic compatibility, is about all electronic equipment working properly side by side.",
      "All electronic equipment can give out RF, its emissions, and can be affected by RF, which tests its immunity.",
      "Immunity can be improved by screening and by filtering the power, signal and control leads.",
      "Even equipment that meets the EMC standards can suffer if it's badly installed, for example with long, unscreened leads."
    ] },
  { id: "c8-2", track: "manual", ch: 8, title: "Recognising interference", codes: ["6B1", "6B2", "6B3"],
    body: [
      "If something misbehaves only while you transmit, your signal is getting into it.",
      "SSB and AM are the usual culprits for speech appearing on hi-fis, phones and baby monitors. FM tends to cause clicks or a drop in volume instead.",
      "Digital TV doesn't show patterning: it freezes, breaks into blocks, or the picture disappears. DAB radio tends to mute.",
      "Interference coming the other way has its own sound. A brushed motor, such as a vacuum cleaner or drill, gives a rough buzzing noise."
    ] },
  { id: "c8-3", track: "manual", ch: 8, title: "How RF gets into equipment", codes: ["6C2"],
    body: [
      "RF usually gets in along the leads. Speaker wires, mains leads and aerial cables all act as accidental antennas.",
      "Inside, a transistor or diode junction can rectify the RF, acting as a detector and turning your SSB into audible speech.",
      "TV masthead amplifiers are a classic problem. They amplify everything they receive, including a nearby amateur signal, and overload.",
      "Knowing the route in tells you where to fit the cure."
    ] },
  { id: "c8-4", track: "manual", ch: 8, title: "Curing breakthrough", codes: ["6D1", "6D2", "6D4"],
    body: [
      "Cures go at the affected equipment, where the RF gets in.",
      "Wind the offending lead several turns through a ferrite ring, close to the equipment. That chokes common-mode currents flowing on the outside of the leads.",
      "For a TV picking up your HF signal, fit a high-pass filter at the TV's aerial socket: it passes the TV signals and blocks your lower frequencies.",
      "Testing into a dummy load, a non-reactive resistor of the right power rating, tells you whether the problem is radiated by the antenna or travelling along wires. And always be courteous with neighbours: that solves more EMC problems than any filter."
    ] },
  { id: "c8-5", track: "manual", ch: 8, title: "Earths, leads and antennas at home", codes: ["6E1", "6E2", "6E3"],
    body: [
      "Use screened cable between microphone and transmitter, so RF can't get into the audio.",
      "A good RF earth is a short, thick connection to an earth rod close to the station. Never use gas or water pipes. A long earth lead has impedance at RF and can act as an antenna itself.",
      "Many homes have PME wiring, protective multiple earthing. With PME, an outside earth rod connected to your equipment could carry dangerous currents if the supply's neutral fails. Follow the safe method in your manual's PME appendix.",
      "Keep antennas away from the house wiring. Indoor and loft antennas couple strongly into it and are a common cause of EMC problems."
    ] },
  { id: "c8-6", track: "manual", ch: 8, title: "Mobile stations", codes: ["6F3"],
    body: [
      "In a car, connect the transceiver's power lead directly to the battery, with a fuse, rather than through the car's other circuits.",
      "Check the car maker's guidance first. Strong RF could affect engine management, ABS or airbag systems.",
      "A roof-mounted antenna in the centre of the roof gives the lowest RF field inside the car, because the metal roof screens the occupants."
    ] },

  // ── CHAPTER 9: HARMONICS AND SPURIOUS EMISSIONS ──
  { id: "c9-1", track: "manual", ch: 9, title: "Harmonics", codes: ["3G2", "3G3"],
    body: [
      "Harmonics are whole-number multiples of your signal's frequency. A 7.1 megahertz transmitter can produce harmonics at 14.2, 21.3, 28.4 megahertz and beyond.",
      "They can land in other amateur bands, or on frequencies used by other services, causing interference.",
      "They're worse when an amplifier is overdriven into distortion.",
      "The cure is a low-pass filter at the transmitter output. It passes the wanted frequency and blocks everything above it, including the harmonics. Any unwanted output like this is called a spurious emission."
    ] },
  { id: "c9-3", track: "manual", ch: 9, title: "Checking your own signal", codes: ["6D3"], ids: ["6D4-1"],
    body: [
      "The best way to see harmonics is a spectrum analyser. It shows strength against frequency, so each harmonic appears as its own line.",
      "A general coverage receiver, or an SDR, can also listen for them on the harmonic frequencies.",
      "An absorption wavemeter, a tuned circuit with a meter, quickly shows which band a signal is in, including harmonics.",
      "A frequency counter is no use for this: it shows only one frequency, the strongest. Do these tests into a dummy load, so you're not radiating while you adjust."
    ] },

  // ── CHAPTER 10: ANTENNA MATCHING ──
  { id: "c10-1", track: "manual", ch: 10, title: "Standing waves and SWR", codes: ["4E1"],
    body: [
      "If the antenna doesn't match the feeder's impedance, some of the power arriving at it is reflected back down the feeder.",
      "The forward and reflected waves combine, adding in some places and cancelling in others, to form standing waves along the line.",
      "SWR, standing wave ratio, measures the mismatch. 1 to 1 is perfect, with no reflected power. The higher the number, the more is reflected.",
      "An SWR meter goes in the feeder between transmitter and antenna. Many transceivers cut their power when the SWR is high, to protect their output stage."
    ] },
  { id: "c10-2", track: "manual", ch: 10, title: "Antenna tuning units", codes: ["4F1"],
    body: [
      "An antenna tuning unit, or ATU, sits between the transmitter and the feeder. You adjust it for minimum reflected power at the transmitter.",
      "It lets the transmitter see the load it wants, so you can use one antenna on bands where it isn't naturally resonant.",
      "The catch: an ATU at the transmitter does nothing to the mismatch beyond it. The SWR on the feeder between the ATU and the antenna is unchanged.",
      "In short, the ATU fools the transmitter, not the feeder."
    ] },

  // ── CHAPTER 11: FEEDERS AND BALUNS ──
  { id: "c11-1", track: "manual", ch: 11, title: "Coax and twin feeder", codes: ["4A1", "4A3"],
    body: [
      "Coaxial cable has an inner conductor surrounded by a braid screen. The signal flows on the inner and on the inside of the braid, so the field stays inside the cable.",
      "Amateur coax is normally 50 ohms. TV and satellite coax is 75 ohms.",
      "Twin feeder, or ladder line, has two parallel wires. It doesn't radiate because the currents in the two wires are equal and opposite, so their fields cancel. Keep it clear of metal objects, which unbalance it.",
      "A feeder's characteristic impedance depends on the size and spacing of its conductors, not on its length. At microwave frequencies, hollow metal waveguides can be used instead."
    ] },
  { id: "c14-3", track: "manual", ch: 11, title: "Decibels", codes: ["9B1"], gens: ["dbRatio", "dbW"],
    body: [
      "Decibels describe ratios of power. You only need two facts: 3 decibels doubles the power, and 10 decibels multiplies it by ten.",
      "Build the rest from those. 6 decibels is times 4; 13 is times 20; 20 is times 100. A loss works the other way: minus 3 halves, minus 10 is a tenth.",
      "In a system, gains and losses simply add up. 10 decibels of gain then 3 of loss is 7 decibels overall, about 5 times.",
      "dBW is relative to 1 watt: 10 watts is 10 dBW, 100 watts is 20 dBW, and each doubling adds 3."
    ] },
  { id: "c11-2", track: "manual", ch: 11, title: "Feeder losses", codes: ["4A2"], gens: ["feeder"],
    body: [
      "Every feeder loses some power along the way, as heat. Loss increases with length, and with frequency.",
      "Twin feeder has much lower loss than coax, one of its big advantages.",
      "Losses are given in decibels. 3 decibels of loss halves the power: 100 watts in, 50 watts at the antenna. 10 decibels leaves just a tenth.",
      "At VHF and UHF, use good low-loss cable and keep runs short."
    ] },
  { id: "c11-3", track: "manual", ch: 11, title: "Baluns and connectors", codes: ["4B1", "4H1"],
    body: [
      "A dipole is balanced; coax is unbalanced. Connect them directly and current can flow on the outside of the braid. The feeder then radiates, distorting the antenna pattern and causing EMC problems.",
      "A balun, short for balanced to unbalanced, stops this. A choke balun, such as coax wound through ferrite, blocks current on the outside of the braid.",
      "Use proper coax connectors, PL259 and SO239 on HF, or N-type for lower loss at UHF, so the screen stays continuous and the RF stays inside.",
      "Seal outdoor joints well. Water in coax increases its losses."
    ] },

  // ── CHAPTER 12: ANTENNA CONCEPTS ──
  { id: "c12-1", track: "manual", ch: 12, title: "Gain, ERP and EIRP", codes: ["4C3"], gens: ["erp"],
    body: [
      "An antenna doesn't create power. Gain means it concentrates power in some directions at the expense of others.",
      "Gain is compared with a reference. An isotropic radiator is an imaginary point radiating equally in every direction: gain against it is in dBi. A half-wave dipole is the other reference: gain against it is in dBd.",
      "A dipole has 2.15 decibels of gain over isotropic, so dBi is dBd plus 2.15.",
      "ERP is the power reaching the antenna times its gain over a dipole. EIRP is the same against isotropic, so it's always 2.15 decibels higher."
    ] },
  { id: "c12-2", track: "manual", ch: 12, title: "Beams: beamwidth and front-to-back", codes: ["4C2"],
    body: [
      "A directional antenna, or beam, sends most of its power one way, in its main lobe.",
      "Beamwidth is the angle between the half-power points either side of the main lobe: the points 3 decibels down from the maximum.",
      "Front-to-back ratio compares the signal in the forward direction with the signal off the back, in decibels. A good beam also rejects signals from behind when receiving."
    ] },
  { id: "c12-3", track: "manual", ch: 12, title: "Dipoles and radiation angle", codes: ["4C4", "4C5"],
    body: [
      "The half-wave dipole is the basic antenna: two quarter-wave halves, fed in the centre.",
      "In free space its feed impedance is about 73 ohms. Near the ground, in practice, it's often close to 50 ohms, a good match for coax.",
      "For long-distance HF contacts you want a low angle of radiation, sending the signal towards the horizon rather than up into the sky.",
      "Raising an HF antenna higher above ground generally lowers its angle of radiation."
    ] },
  { id: "c12-4", track: "manual", ch: 12, title: "The Yagi", codes: ["4D1"],
    body: [
      "A Yagi has one driven element, the only one connected to the feeder, plus parasitic elements that aren't connected.",
      "Behind it is the reflector, slightly longer than the driven element. In front are one or more directors, slightly shorter.",
      "Remember: the reflector is roomier, the director diminutive.",
      "More directors on a longer boom give more gain and a narrower beam."
    ] },
  { id: "c12-5", track: "manual", ch: 12, title: "Traps and multiband antennas", codes: ["4D2"],
    body: [
      "A trap is a parallel tuned circuit placed in an antenna element.",
      "At its resonant frequency it has a very high impedance, so it effectively cuts the element off at that point. On other bands, signals pass through it.",
      "So a trap dipole has a different electrical length on each band, letting one antenna work on several.",
      "Count the bands: a dipole with one trap each side works on two bands; two traps each side gives three."
    ] },

  // ── CHAPTER 13: PROPAGATION ──
  { id: "c13-1", track: "manual", ch: 13, title: "Radio waves and polarisation", codes: ["5A4"],
    body: [
      "A radio wave is an electric field and a magnetic field, at right angles to each other, and both at right angles to the direction the wave travels.",
      "Polarisation is the direction of the electric field. A horizontal dipole gives horizontal polarisation; a vertical antenna gives vertical.",
      "At VHF and UHF, matching the other station's polarisation matters. Get it wrong and the signal drops a lot. FM mobiles usually use vertical; SSB stations usually horizontal."
    ] },
  { id: "c13-2", track: "manual", ch: 13, title: "Ground wave and the skip zone", codes: ["5A2", "5A3"],
    body: [
      "Ground wave follows the curve of the Earth. It's what you're using when a station a few kilometres away is heard steadily.",
      "Losses rise with frequency, so ground wave goes furthest on the low bands, and over sea water, which conducts well.",
      "Sky wave goes up to the ionosphere and comes back down a long way off.",
      "In between is the skip zone: too far for ground wave, too near for the sky wave to come down. Nothing is heard there."
    ] },
  { id: "c13-3", track: "manual", ch: 13, title: "The ionosphere and the sun", codes: ["5B1", "5B2"],
    body: [
      "The ionosphere is a set of layers high in the atmosphere, ionised by radiation from the sun. From the bottom up: D, E, F1 and F2.",
      "Ionised layers bend HF signals back towards Earth. The highest frequency that comes back over a given path is the maximum usable frequency, the MUF. Above it, signals go straight through.",
      "The sun runs in a roughly 11-year sunspot cycle. More sunspots mean more ionisation and a higher MUF, so the higher HF bands like 10 metres open up."
    ] },
  { id: "c13-4", track: "manual", ch: 13, title: "Layers, hops, day and night", codes: ["5B3", "5B4"],
    body: [
      "One hop off the E layer reaches up to about 2,000 kilometres. One hop off the F2 layer, much higher, reaches about 4,000. Several hops can take a signal around the world.",
      "The D layer, lowest of all, forms in daylight and absorbs the lower HF bands. At night it disappears, which is why 80 and 160 metres open up for long distances after dark.",
      "F1 and F2 merge into a single F layer at night.",
      "The lowest usable frequency, the LUF, is set by absorption. If the LUF rises above the MUF, no sky-wave path is possible on that route."
    ] },
  { id: "c13-5", track: "manual", ch: 13, title: "Sporadic E and VHF", codes: ["5B5", "5C3"],
    body: [
      "VHF and UHF aren't normally returned by the ionosphere, so range is roughly line of sight, a little beyond the horizon. Height is everything.",
      "In summer, patches of intense ionisation called sporadic E can suddenly open 10 metres, 6 metres and sometimes 2 metres over a single hop of up to about 2,000 kilometres.",
      "High-pressure weather with a temperature inversion can bend or duct VHF far beyond the horizon. That's tropospheric propagation, or a lift.",
      "Reflections off buildings, hills and aircraft cause multipath: delayed copies of the signal that make it fade or flutter."
    ] },

  // ── CHAPTER 14: MEASUREMENTS ──
  { id: "c14-1", track: "manual", ch: 14, title: "Using a multimeter", codes: ["9A1", "9A2", "9A3"],
    body: [
      "Set the multimeter's function and range before connecting it.",
      "To measure voltage, connect it across the component, in parallel. A voltmeter has a high resistance so it barely disturbs the circuit.",
      "To measure current, break the circuit and put the meter in series. An ammeter has a very low resistance, so connecting it across a supply would short it out.",
      "Measure resistance with the power off. And for tuning to a peak, an analogue meter's needle beats flickering digits."
    ] },
  { id: "c14-2", track: "manual", ch: 14, title: "Power from meter readings", codes: ["9A5"], gens: ["power"],
    body: [
      "With a voltmeter and an ammeter you can work out power: watts equals volts times amps.",
      "12 volts at 2.5 amps is 30 watts.",
      "That's a handy check on how much a transceiver or amplifier is drawing from its supply, and, together with the RF output, its efficiency."
    ] }
);
