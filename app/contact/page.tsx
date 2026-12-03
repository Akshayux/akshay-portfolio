import type {Metadata} from 'next';
import {Arrow,Button,SiteFooter,SiteHeader} from '../components';
import {profile,socials} from '../data';
import RecruiterBrief from '../recruiter-brief';
import ContactForm from './contact-form';
import './contact.css';

export const metadata:Metadata={title:'Contact',description:'Contact Akshay about product design roles, UX projects and meaningful collaborations.'};

export default function ContactPage(){return <main id="top" className="contact-page">
  <SiteHeader/>
  <section className="contact-intro shell reveal" aria-labelledby="contact-title">
    <span className="eyebrow">Get in touch</span>
    <h1 id="contact-title">Contact me.</h1>
    <p>Have a Product or UX role, a project, or a question about my work? I&apos;d like to hear from you.</p>
  </section>

  <section className="contact-main shell" aria-label="Contact options">
    <div className="contact-methods reveal">
      <h2>Let&apos;s start a conversation.</h2>
      <p>I&apos;m looking for a Product or UX Design role where I can stay close to the work and improve what ships. I&apos;m also open to selected freelance projects.</p>
      <div className="contact-method">
        <span>Email</span>
        <a href={`mailto:${profile.email}`} data-cursor-label="Email">{profile.email} <Arrow/></a>
        <small>I usually reply within two working days.</small>
      </div>
      <div className="contact-method">
        <span>Based in</span>
        <strong>United Kingdom</strong>
        <small>Open to on-site, hybrid and remote roles.</small>
      </div>
      <div className="contact-socials" aria-label="Elsewhere online">{socials.map(item=><a key={item.label} href={item.href} target="_blank" rel="noreferrer" data-cursor-label="Open">{item.label} <Arrow/></a>)}</div>
    </div>
    <div className="contact-form-panel reveal">
      <div className="contact-form-heading"><span>Send a message</span><h2>Tell me what&apos;s on your mind.</h2><p>Share a little about the role, project or question and I&apos;ll take it from there.</p></div>
      <ContactForm email={profile.email}/>
    </div>
  </section>

  <section className="contact-next shell reveal">
    <div><span>Hiring for a design role?</span><p>You can also review my experience and the work behind it.</p></div>
    <div className="contact-next-actions"><Button href="/resume" secondary cursorLabel="View">View résumé</Button><RecruiterBrief/></div>
  </section>
  <SiteFooter/>
</main>}
