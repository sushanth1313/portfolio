import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export const ARCHITECTURAL_EASE = 'power3.inOut';
export const DOOR_EASE = 'power2.inOut';

export { gsap, ScrollTrigger };
