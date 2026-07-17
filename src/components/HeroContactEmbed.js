import React from 'react';
import { ContactBento } from './Contact';

/** Contact story + form on the final hero scroll dot (`#contact` hash scrolls here). */
export default function HeroContactEmbed() {
  return (
    <div className="hero-contact-embed">
      <ContactBento idPrefix="hero-contact-" />
    </div>
  );
}
