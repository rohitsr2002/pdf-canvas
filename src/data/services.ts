import {
  Wind,
  Zap,
  Droplets,
  Flame,
  Cog,
  Cpu,
  Sparkles,
  FileSearch,
} from "lucide-react";

export interface ServiceData {
  slug: string;
  icon: typeof Wind;
  title: string;
  description: string;
  features: string[];
  longDescription: string;
  keyPoints: string[];
}

export const services: ServiceData[] = [
  {
    slug: "hvac",
    icon: Wind,
    title: "HVAC Systems",
    description:
      "Complete air conditioning solutions including water/air cooled chillers, VRV systems, air handling units, and ventilation systems.",
    features: ["Cooling Towers", "Chilled Water Piping", "Staircase Pressurization", "Basement Ventilation"],
    longDescription:
      "ABL Hospitech provides comprehensive HVAC design and consultancy services covering the full spectrum of heating, ventilation, and air conditioning systems. Our expertise includes designing efficient cooling and heating solutions for hospitals, hotels, commercial complexes, and residential projects. We specialize in water-cooled and air-cooled chiller systems, Variable Refrigerant Volume (VRV) systems, precision air conditioning, and clean room HVAC for critical environments.",
    keyPoints: [
      "Water & Air Cooled Chiller Systems",
      "VRV/VRF System Design",
      "Air Handling Units & Fan Coil Units",
      "Cooling Tower Design & Selection",
      "Chilled Water Piping & Insulation",
      "Staircase & Lobby Pressurization",
      "Basement Ventilation Systems",
      "Clean Room HVAC Design",
      "Energy Recovery Systems",
      "BMS Integration for HVAC",
    ],
  },
  {
    slug: "electrical",
    icon: Zap,
    title: "Electrical Works",
    description:
      "Comprehensive electrical design from transformers to distribution systems with power backup solutions.",
    features: ["Power Distribution", "DG Sets", "LT Panels", "Low Voltage Systems"],
    longDescription:
      "Our electrical engineering team delivers comprehensive power distribution and low voltage system designs for all types of buildings. From high-tension transformer installations to intricate low-voltage cabling, we ensure reliable, efficient, and safe electrical infrastructure. Our designs comply with Indian and international electrical codes and standards.",
    keyPoints: [
      "HT & LT Power Distribution",
      "Transformer & DG Set Sizing",
      "Main & Sub Distribution Panels",
      "Cable Routing & Tray Systems",
      "Earthing & Lightning Protection",
      "Emergency Lighting Systems",
      "UPS & Power Backup Design",
      "Structured Cabling & IT Infrastructure",
      "Building Management Systems",
      "Energy Metering & Monitoring",
    ],
  },
  {
    slug: "plumbing",
    icon: Droplets,
    title: "Public Health Engineering",
    description:
      "Complete plumbing and sanitation solutions including water treatment and sewage management.",
    features: ["Water Distribution", "Drainage Systems", "Rain Water Harvesting", "STP & WTP"],
    longDescription:
      "ABL Hospitech delivers complete public health engineering solutions encompassing water supply, drainage, sewage treatment, and rainwater harvesting. Our PHE designs ensure sustainable water management while meeting all regulatory requirements. We design systems for potable water distribution, hot water generation, waste water treatment, and efficient drainage for all building types.",
    keyPoints: [
      "Internal & External Water Supply",
      "Hot & Cold Water Distribution",
      "Soil, Waste & Vent Piping",
      "Rainwater Harvesting Systems",
      "Sewage Treatment Plants (STP)",
      "Water Treatment Plants (WTP)",
      "Swimming Pool Filtration",
      "Solar Water Heating Systems",
      "Grey Water Recycling",
      "Water Storage & Pump Sizing",
    ],
  },
  {
    slug: "fire-fighting",
    icon: Flame,
    title: "Fire Fighting Systems",
    description:
      "Life safety systems design including fire pumps, hydrants, sprinklers, and extinguishers.",
    features: ["Fire Hydrants", "Sprinkler Systems", "Fire Pumps", "Suppression Systems"],
    longDescription:
      "Safety is paramount in building design, and our fire fighting consultancy ensures comprehensive fire protection systems. We design fire detection, alarm, and suppression systems that comply with NBC, TAC, and international fire safety standards. Our solutions cover wet and dry sprinkler systems, fire hydrant networks, gas-based suppression, and fire pump installations.",
    keyPoints: [
      "Fire Hydrant Systems",
      "Automatic Sprinkler Systems",
      "Fire Alarm & Detection Systems",
      "Fire Pump Room Design",
      "Gas-Based Suppression Systems",
      "Wet & Dry Riser Systems",
      "Fire Extinguisher Planning",
      "Kitchen Hood Suppression",
      "NBC & TAC Compliance",
      "Fire Safety Audit Services",
    ],
  },
  {
    slug: "mechanical",
    icon: Cog,
    title: "Mechanical Works",
    description:
      "Industrial mechanical systems including steam boilers, compressed air, and hot water generation.",
    features: ["Steam Boilers", "HSD Storage", "Vacuum Systems", "Hot Water Systems"],
    longDescription:
      "Our mechanical engineering services cover a wide range of industrial and building mechanical systems. We design efficient steam generation, compressed air, vacuum, and hot water systems for hospitals, hotels, and industrial facilities. Our designs focus on energy efficiency, safety, and long-term reliability.",
    keyPoints: [
      "Steam Boiler Systems",
      "Hot Water Generation Plants",
      "Compressed Air Systems",
      "Vacuum Systems for Hospitals",
      "HSD/LDO Storage & Distribution",
      "LPG/PNG Gas Distribution",
      "Laundry Equipment Planning",
      "Kitchen Equipment Layout",
      "Central Sterile Supply Systems",
      "Waste Management Systems",
    ],
  },
  {
    slug: "building-automation",
    icon: Cpu,
    title: "Building Automation Services",
    description:
      "Intelligent building management and automation systems for energy efficiency and operational control.",
    features: ["BMS Integration", "Energy Management", "Smart Controls", "IoT Solutions"],
    longDescription:
      "ABL Hospitech offers cutting-edge Building Automation Services (BAS) that integrate all building systems into a centralized intelligent control platform. Our BAS solutions enable real-time monitoring, automated control, and optimization of HVAC, lighting, power, fire safety, and security systems. We help buildings achieve superior energy efficiency, reduced operational costs, and enhanced occupant comfort through smart automation.",
    keyPoints: [
      "Building Management Systems (BMS)",
      "HVAC Automation & Controls",
      "Energy Monitoring & Analytics",
      "Smart Lighting Controls",
      "IoT Sensor Integration",
      "Remote Monitoring Solutions",
      "Predictive Maintenance Systems",
      "Occupancy-Based Controls",
      "Dashboard & Reporting Systems",
      "Green Building Compliance",
    ],
  },
  {
    slug: "specialist",
    icon: Sparkles,
    title: "Specialist Services",
    description:
      "Spa design, pollution control, and specialized engineering solutions for unique requirements.",
    features: ["Spa Design", "Water Body Design", "Pollution Control", "Facility Planning"],
    longDescription:
      "Beyond core MEP services, ABL Hospitech provides specialist engineering consultancy for unique project requirements. Our expertise extends to spa and wellness facility design, water body design, pollution control systems, and specialized facility planning for hospitality and healthcare sectors.",
    keyPoints: [
      "Spa & Wellness Facility Design",
      "Swimming Pool Engineering",
      "Water Body Design",
      "Pollution Control Systems",
      "Kitchen Ventilation Design",
      "Specialized Exhaust Systems",
      "Water Feature Engineering",
      "Acoustic Treatment Planning",
      "Waste Heat Recovery",
      "Sustainable Design Solutions",
    ],
  },
  {
    slug: "mep-audit",
    icon: FileSearch,
    title: "MEP Audit Services",
    description:
      "Comprehensive MEP design audits providing value engineering insights and design appraisal.",
    features: ["Design Audit", "Value Engineering", "System Appraisal", "Cost Optimization"],
    longDescription:
      "Our MEP Audit Services provide comprehensive design reviews and value engineering assessments for ongoing and completed projects. We evaluate MEP systems for efficiency, compliance, cost-effectiveness, and sustainability. Our audit reports include actionable recommendations for system optimization and performance improvement.",
    keyPoints: [
      "MEP Design Review & Audit",
      "Value Engineering Analysis",
      "Energy Audit & Assessment",
      "System Performance Evaluation",
      "Code Compliance Review",
      "Cost Optimization Recommendations",
      "Equipment Selection Review",
      "Sustainability Assessment",
      "Commissioning Support",
      "Post-Occupancy Evaluation",
    ],
  },
];
