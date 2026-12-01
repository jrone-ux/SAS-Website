/**
 * The SAS team for /our-story ("Meet the team"), in the order and with the titles SAS gave on 2026-12-01 (this
 * replaces the list in content/site-content.md and settles its [CONFIRM] titles), plus SAS's title updates the same
 * day (Benedick, Reniel, Geraldo, Lormie, Gueen, Catherine).
 * Photos: SAS's named 2026 portraits (assets/images/team, one file per person, cropped head to waist into
 * src/assets/team).
 * TODO(confirm): Geraldo's and Lormie's title reads "Junior Talent Acquisition" as given (no "Specialist").
 */
import type { ImageMetadata } from 'astro';
import regine from '../assets/team/regine-regencia.jpg';
import ryan from '../assets/team/ryan-angott.jpg';
import reyshan from '../assets/team/reyshan-regencia.jpg';
import rhezamay from '../assets/team/rhezamay-rivera.jpg';
import gabriel from '../assets/team/gabriel-matthew-oliveros.jpg';
import gayle from '../assets/team/gayle-camille-miranda.jpg';
import benedick from '../assets/team/john-benedick-bravo.jpg';
import jheremy from '../assets/team/jheremy-regencia.jpg';
import maiko from '../assets/team/maiko-jasmin-i-yabut.jpg';
import reniel from '../assets/team/reniel-joseph-rivera.jpg';
import geraldo from '../assets/team/geraldo-yamat.jpg';
import lormie from '../assets/team/lormie-racelis.jpg';
import shella from '../assets/team/shella-lo.jpg';
import jessamay from '../assets/team/jessamay-canes.jpg';
import ranier from '../assets/team/ranier-jed-lumanlan.jpg';
import maria from '../assets/team/maria-kristina-angel.jpg';
import gueen from '../assets/team/gueen-marie-tanjente.jpg';
import raymond from '../assets/team/raymond-unay.jpg';
import catherine from '../assets/team/catherine-zetadelle-chavez.jpg';
import jayrhone from '../assets/team/jayrhone-regencia.jpg';
import emmanuel from '../assets/team/emmanuel-lulu.jpg';
import ignacio from '../assets/team/ignacio-regencia.jpg';

export interface Member { name: string; title: string; photo?: ImageMetadata }

export const leadership: Member[] = [
  { name: 'Regine Regencia', title: 'Chief Executive Officer', photo: regine },
  { name: 'Ryan Angott', title: 'President', photo: ryan },
  { name: 'Reyshan Regencia', title: 'Co-Founder & Chief Admin Officer', photo: reyshan },
  { name: 'Rhezamay Rivera', title: 'Co-Founder & Chief Financial Officer', photo: rhezamay },
];

export const team: Member[] = [
  { name: 'Gabriel Matthew Oliveros', title: 'Head of Operations', photo: gabriel },
  { name: 'Gayle Camille Miranda', title: 'CEO Executive Assistant', photo: gayle },
  { name: 'John Benedick Bravo', title: 'Operations & Data Analyst', photo: benedick },
  { name: 'Jheremy Regencia', title: 'Human Resources Head', photo: jheremy },
  { name: 'Maiko Jasmin I Yabut', title: 'Human Resources Officer', photo: maiko },
  { name: 'Reniel Joseph Rivera', title: 'Talent Acquisition Lead', photo: reniel },
  { name: 'Geraldo Yamat', title: 'Junior Talent Acquisition', photo: geraldo },
  { name: 'Lormie Racelis', title: 'Junior Talent Acquisition', photo: lormie },
  { name: 'Shella Lo', title: 'Senior Account Manager', photo: shella },
  { name: 'Jessamay Canes-Jaboli', title: 'Account Manager', photo: jessamay },
  { name: 'Ranier Jed Lumanlan', title: 'Account Manager', photo: ranier },
  { name: 'Maria Kristina Angel', title: 'Account Manager', photo: maria },
  { name: 'Gueen Marie Espejo Tanjente', title: 'Payroll Officer', photo: gueen },
  { name: 'Emmanuel Lulu', title: 'Training Manager', photo: emmanuel },
  { name: 'Raymond Unay', title: 'Growth Development Specialist', photo: raymond },
  { name: 'Catherine Zetadelle Chavez', title: 'Admin & Billing Officer', photo: catherine },
  { name: 'Ignacio Regencia', title: 'Liaison Officer', photo: ignacio },
  { name: 'Jayrhone Regencia', title: 'Social Media Manager', photo: jayrhone },
];
