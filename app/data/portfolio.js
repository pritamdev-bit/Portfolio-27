import { FaGithub, FaLinkedin, FaXTwitter } from "react-icons/fa6";
import { PiEnvelopeLight } from "react-icons/pi";
import portrait from "../portrait.png";

export const profile = {
  name: "Pritam Mandal",
  role: "Software Developer",
  bio: "I build web apps and desktop tools.",
  portrait,
};

export const experience = [
  { company: "SpaceBuilder", description: "Web and mobile development" },
];

export const quote = {
  text: "Well done is better than well said.",
  author: "Benjamin Franklin",
};

export const navigation = [
  { href: "#home", label: "Home" },
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
];

const email = process.env.NEXT_PUBLIC_EMAIL;

export const contacts = [
  { label: "GitHub", icon: FaGithub, color: "#8957d7", href: process.env.NEXT_PUBLIC_GITHUB },
  {
    label: "LinkedIn",
    icon: FaLinkedin,
    color: "#0a72cb",
    href: process.env.NEXT_PUBLIC_LINKEDIN,
  },
  { label: "X", icon: FaXTwitter, color: "#158dcc", href: process.env.NEXT_PUBLIC_X },
  { label: "Email", icon: PiEnvelopeLight, color: "#df4735", href: email && `mailto:${email}` },
];
