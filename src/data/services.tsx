/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { Laptop, Monitor, Bug, Database, Cpu, Layout, Wifi, Award, Smartphone, Tablet, HardDrive, ShieldCheck } from "lucide-react";

export type ServiceCategory = "Hardware" | "Software" | "Network" | "Maintenance" | "Data";

export interface Service {
  id: string;
  icon: React.ReactNode;
  title: string;
  desc: string;
  category: ServiceCategory;
  price?: string;
  priceValue?: number; // Added for sorting
  color: string;
}

export const services: Service[] = [
  {
    id: "laptop-repair",
    icon: <Laptop className="w-8 h-8" />,
    title: "Laptop Repair",
    desc: "Screen, keyboard, battery, hinge & other issues.",
    category: "Hardware",
    price: "Starting at ₹499",
    priceValue: 499,
    color: "brand-blue"
  },
  {
    id: "desktop-repair",
    icon: <Monitor className="w-8 h-8" />,
    title: "Desktop Repair",
    desc: "Hardware & software troubleshooting.",
    category: "Hardware",
    price: "Starting at ₹599",
    priceValue: 599,
    color: "brand-purple"
  },
  {
    id: "virus-removal",
    icon: <Bug className="w-8 h-8" />,
    title: "Virus Removal",
    desc: "Remove malware, spyware & ransomware.",
    category: "Software",
    price: "Starting at ₹399",
    priceValue: 399,
    color: "brand-rose"
  },
  {
    id: "data-recovery",
    icon: <Database className="w-8 h-8" />,
    title: "Data Recovery",
    desc: "Recover lost or deleted data safely.",
    category: "Data",
    price: "Starting at ₹999",
    priceValue: 999,
    color: "brand-emerald"
  },
  {
    id: "hardware-upgrade",
    icon: <Cpu className="w-8 h-8" />,
    title: "Hardware Upgrade",
    desc: "RAM, SSD, HDD, Graphics card & more.",
    category: "Hardware",
    price: "Starting at ₹299",
    priceValue: 299,
    color: "brand-blue"
  },
  {
    id: "os-installation",
    icon: <Layout className="w-8 h-8" />,
    title: "OS Installation",
    desc: "Windows, macOS & Linux installation.",
    category: "Software",
    price: "Starting at ₹499",
    priceValue: 499,
    color: "brand-purple"
  },
  {
    id: "network-setup",
    icon: <Wifi className="w-8 h-8" />,
    title: "Network Setup",
    desc: "Wi-Fi, Router, LAN & troubleshooting.",
    category: "Network",
    price: "Starting at ₹699",
    priceValue: 699,
    color: "brand-rose"
  },
  {
    id: "amc-support",
    icon: <Award className="w-8 h-8" />,
    title: "AMC Support",
    desc: "Annual Maintenance & priority support.",
    category: "Maintenance",
    price: "Custom Quote",
    priceValue: 0,
    color: "brand-emerald"
  },
  {
    id: "macbook-repair",
    icon: <Smartphone className="w-8 h-8" />,
    title: "MacBook Repair",
    desc: "Specialized repair for all MacBook models.",
    category: "Hardware",
    price: "Starting at ₹1499",
    priceValue: 1499,
    color: "brand-blue"
  },
  {
    id: "tablet-repair",
    icon: <Tablet className="w-8 h-8" />,
    title: "Tablet Repair",
    desc: "Screen replacement and software fixes for tablets.",
    category: "Hardware",
    price: "Starting at ₹799",
    priceValue: 799,
    color: "brand-purple"
  },
  {
    id: "ssd-migration",
    icon: <HardDrive className="w-8 h-8" />,
    title: "SSD Migration",
    desc: "Clone your system to a faster SSD.",
    category: "Data",
    price: "Starting at ₹399",
    priceValue: 399,
    color: "brand-rose"
  },
  {
    id: "security-audit",
    icon: <ShieldCheck className="w-8 h-8" />,
    title: "Security Audit",
    desc: "Check your systems for vulnerabilities.",
    category: "Software",
    price: "Starting at ₹1299",
    priceValue: 1299,
    color: "brand-emerald"
  }
];

export const CATEGORIES: ServiceCategory[] = ["Hardware", "Software", "Network", "Maintenance", "Data"];
