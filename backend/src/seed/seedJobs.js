import bcrypt from 'bcryptjs';
import { Job } from '../models/Job.js';
import { Admin } from '../models/Admin.js';
import { connectDB } from '../config/db.js';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
dotenv.config({ path: path.join(__dirname, '../../.env') });

const DEFAULT_JOBS = [
  {
    id: 'senior-automation-engineer',
    field: 'Industrial Automation & PLC',
    title: 'Senior Automation Engineer',
    experience: '5+ Years Experience',
    location: 'Electronic Estate, Pune',
    preferredGender: 'Any / Equal Opportunity',
    shortDescription: 'Lead design and commissioning of PLC/SCADA control architectures, PID loop tuning, and industrial automation panels for process plant clients.',
    fullDescription: [
      'As a Senior Automation Engineer at THETA Controls, you will spearhead high-criticality automation turnkey projects for Tier-1 process plants, pharmaceutical units, and chemical facilities.',
      'You will translate user requirement specifications (URS) into robust functional design specifications (FDS), configure redundant PLC architectures, tune multi-loop PID controllers, and supervise on-site integration.',
    ],
    responsibilities: [
      'Design PLC programs (Siemens S7-1500 / TIA Portal, Rockwell ControlLogix, Mitsubishi).',
      'Develop intuitive SCADA / HMI graphics with comprehensive alarming, historical trending, and 21 CFR Part 11 compliance.',
      'Lead Factory Acceptance Testing (FAT) and Site Acceptance Testing (SAT) at customer facilities.',
      'Coordinate with electrical panel fabrication teams to ensure wiring schematics and safety interlocks match client engineering standards.',
    ],
    skills: ['Siemens TIA Portal', 'Rockwell PLC', 'SCADA / WinCC', 'PID Loop Tuning', 'Control Panel Engineering', 'FAT / SAT'],
    isActive: true,
    order: 1,
  },
  {
    id: 'embedded-systems-engineer',
    field: 'Embedded Systems & Hardware',
    title: 'Embedded Systems Engineer',
    experience: '2–4 Years Experience',
    location: 'Electronic Estate, Pune',
    preferredGender: 'Any / Equal Opportunity',
    shortDescription: 'Develop real-time embedded firmwares for tactical motor drives, robotic manipulator controllers, and high-reliability defense telemetry systems.',
    fullDescription: [
      'Join our specialized R&D division designing ruggedized electronics and firmware for defense payloads, robotic rovers, and harsh-environment telemetry nodes.',
      'You will write bare-metal and RTOS firmware for ARM Cortex microcontrollers, implement deterministic communication buses, and perform board-level bring-up and debugging.',
    ],
    responsibilities: [
      'Develop clean, deterministic C/C++ embedded firmware on STM32 / NXP ARM Cortex-M series.',
      'Implement industrial and tactical communication protocols: Modbus-RTU, CANopen, RS-485, and SPI/I2C.',
      'Collaborate with hardware design engineers to troubleshoot PCB prototypes using oscilloscopes and logic analyzers.',
      'Execute environmental qualification tests adhering to MIL-STD / industrial environmental standards.',
    ],
    skills: ['Embedded C/C++', 'ARM Cortex-M', 'FreeRTOS', 'CAN / RS-485 / Modbus', 'Hardware Bring-up', 'Oscilloscopes & Logic Analyzers'],
    isActive: true,
    order: 2,
  },
  {
    id: 'test-measurement-specialist',
    field: 'Test & Measurement / DAQ',
    title: 'Test & Measurement Specialist',
    experience: '3–5 Years Experience',
    location: 'Electronic Estate, Pune',
    preferredGender: 'Any / Equal Opportunity',
    shortDescription: 'Build automated end-of-line (EOL) test rigs, PXI instrumentation architectures, and high-speed data acquisition systems on National Instruments platforms.',
    fullDescription: [
      'THETA is a recognized National Instruments (NI) Alliance Partner. In this role, you will architect cutting-edge automated test benches (ATE) for automotive Tier-1s, defense laboratories, and aerospace subsystems.',
      'You will integrate PXIe chassis, sensor signal conditioning, automated switching matrices, and LabVIEW test sequencers.',
    ],
    responsibilities: [
      'Architect LabVIEW & TestStand automated test software suites.',
      'Interface dynamic sensors including strain gauges, accelerometers, thermocouples, LVDTs, and load cells.',
      'Design modular fixture wiring and automated test rack layouts.',
      'Generate automated test validation reports with statistical process control (SPC) analysis.',
    ],
    skills: ['NI LabVIEW', 'NI TestStand', 'PXI / cDAQ Systems', 'Sensor Signal Conditioning', 'Automated Test Rigs', 'Sensor Calibration'],
    isActive: true,
    order: 3,
  },
  {
    id: 'iot-firmware-engineer',
    field: 'Industrial IoT & Telemetry',
    title: 'IoT Firmware & Gateway Engineer',
    experience: '2–5 Years Experience',
    location: 'Electronic Estate, Pune',
    preferredGender: 'Any / Equal Opportunity',
    shortDescription: 'Design low-power wireless telemetry nodes, industrial Modbus edge gateways, and encrypted MQTT cloud pipelines for plant safety.',
    fullDescription: [
      'Build connected IoT telemetry infrastructure bridging shop-floor field instruments to edge processors and cloud analytics platforms.',
      'Focus on toxic/combustible gas detection telemetry, environmental air quality monitoring, and remote predictive maintenance systems.',
    ],
    responsibilities: [
      'Develop firmware for wireless edge nodes utilizing 4G/LTE-M, NB-IoT, and LoRaWAN.',
      'Implement secure protocols: MQTT with TLS encryption, HTTP REST, and Modbus TCP.',
      'Optimize power consumption for battery-operated remote solar telemetry stations.',
      'Coordinate with cloud backend engineers for seamless gateway-to-cloud device provisioning.',
    ],
    skills: ['MQTT / HTTPS / TLS', 'Wireless Mesh / LoRa / 4G', 'Embedded Linux / ESP32', 'Modbus Gateway', 'Low-power Design'],
    isActive: true,
    order: 4,
  },
  {
    id: 'mechanical-enclosure-designer',
    field: 'Mechanical & Enclosure Design',
    title: 'Mechanical & Enclosure Designer',
    experience: '3–6 Years Experience',
    location: 'Electronic Estate, Pune',
    preferredGender: 'Any / Equal Opportunity',
    shortDescription: 'Design MIL-grade ruggedized instrument housings, sheet metal control panel layouts, and thermal management enclosures using SolidWorks.',
    fullDescription: [
      'Responsible for the physical design and mechanical integrity of THETA’s product line, from DIN-rail mount instrumentation to IP65/67 weatherproof outdoor telemetry enclosures.',
      'Work in close synergy with electronics designers to manage thermal dissipation, vibration damping, and ingress protection.',
    ],
    responsibilities: [
      'Model 3D assemblies and generate detailed 2D fabrication drawings in SolidWorks / AutoCAD.',
      'Design precision sheet metal enclosures, CNC machined aluminum housings, and silicone gasket sealing channels.',
      'Conduct thermal dissipation simulations and mechanical shock/vibration tolerance calculations.',
      'Liaise with sheet metal laser cutting, bending, and powder-coating vendors in the Pune industrial corridor.',
    ],
    skills: ['SolidWorks 3D', 'Sheet Metal Fabrication', 'IP65/IP67 Ingress Sealing', 'Thermal Simulation', 'GD&T / DFM'],
    isActive: true,
    order: 5,
  },
];

export const seedData = async () => {
  try {
    await connectDB();

    // 1. Seed Admin
    const adminExists = await Admin.findOne({ email: 'admin@thetacontrols.com' });
    if (!adminExists) {
      const hashedPassword = await bcrypt.hash('admin123', 10);
      await Admin.create({
        username: 'admin',
        email: 'admin@thetacontrols.com',
        password: hashedPassword,
        role: 'admin',
      });
      console.log('[Seed] Admin account created: admin@thetacontrols.com / admin123');
    }

    // 2. Seed Jobs if empty
    const jobCount = await Job.countDocuments();
    if (jobCount === 0) {
      await Job.insertMany(DEFAULT_JOBS);
      console.log(`[Seed] Seeded ${DEFAULT_JOBS.length} standard job openings into MongoDB!`);
    } else {
      console.log(`[Seed] Database already contains ${jobCount} jobs.`);
    }
  } catch (error) {
    console.error('[Seed Error]:', error.message);
  }
};

// Run if called directly
if (process.argv[1] === fileURLToPath(import.meta.url)) {
  seedData().then(() => {
    console.log('[Seed] Finished.');
    process.exit(0);
  });
}
