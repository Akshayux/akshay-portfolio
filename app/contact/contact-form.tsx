'use client';

import type {FormEvent} from 'react';

export default function ContactForm({email}:{email:string}){
  function prepareEmail(event:FormEvent<HTMLFormElement>){
    event.preventDefault();
    const form = event.currentTarget;
    if(!form.reportValidity()) return;
    const data = new FormData(form);
    const name = String(data.get('name') || '').trim();
    const sender = String(data.get('email') || '').trim();
    const subject = String(data.get('subject') || '').trim();
    const message = String(data.get('message') || '').trim();
    const body = `From: ${name} <${sender}>\n\n${message}`;
    window.location.href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }

  return <form className="contact-form" onSubmit={prepareEmail}>
    <div className="contact-form-row">
      <label htmlFor="contact-name">Name<input id="contact-name" name="name" type="text" autoComplete="name" maxLength={100} required placeholder="Your name"/></label>
      <label htmlFor="contact-email">Email<input id="contact-email" name="email" type="email" autoComplete="email" maxLength={254} required placeholder="you@example.com"/></label>
    </div>
    <label htmlFor="contact-subject">Subject<input id="contact-subject" name="subject" type="text" maxLength={120} required placeholder="What would you like to discuss?"/></label>
    <label htmlFor="contact-message">Message<textarea id="contact-message" name="message" rows={6} maxLength={1500} required placeholder="Tell me about the opportunity or your question..."/></label>
    <button type="submit">Open email draft <span aria-hidden="true">↗</span></button>
    <p className="contact-form-note">This opens your email app with your message filled in. You can also email me directly.</p>
  </form>;
}
