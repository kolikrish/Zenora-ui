import { DotGrid } from './DotGrid';
import { ThereminRibbons } from './ThereminRibbons';
import './KineticRibbonHero.css';

export interface KineticRibbonHeroProps {
  eyebrow?: string;
  title?: string;
  accent?: string;
  description?: string;
}

export const KineticRibbonHero = ({
  eyebrow = 'Inspired from Hyperiux',
  title = 'Shape the',
  accent = 'unseen.',
  description = 'Move through the field to stir the ribbons. Press and hold for a moment to unlock the shatter.',
}: KineticRibbonHeroProps) => (
  <section className="kinetic-ribbon-hero" aria-label="Interactive kinetic ribbon hero">
    <DotGrid />

    <div className="kinetic-ribbon-hero__field">
      <ThereminRibbons />
    </div>

    <div className="kinetic-ribbon-hero__content">
      <p className="kinetic-ribbon-hero__eyebrow">{eyebrow}</p>
      <h1 className="kinetic-ribbon-hero__title">
        {title}
        <br />
        <span>{accent}</span>
      </h1>
      <p className="kinetic-ribbon-hero__description">{description}</p>
    </div>
  </section>
);
