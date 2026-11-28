import { motion, useReducedMotion } from 'motion/react'
import { ArrowUpRight, Check, Copy, FileText, Mail, Send } from 'lucide-react'
import { useState } from 'react'
import { site } from '../data/site'
import { StepHeader } from '../components/StepHeader'
import { Magnetic } from '../components/Magnetic'
import { GitHubIcon, LinkedInIcon } from '../components/BrandIcons'
import { Reveal, RevealItem } from '../components/Reveal'
import './Contact.css'

const STEPS = ['You reach out', 'I reply', 'We build something useful']

export function Contact() {
  const reduce = useReducedMotion()
  const [copied, setCopied] = useState(false)
  const { email, linkedin, github, cv } = site.links

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      window.location.href = `mailto:${email}`
    }
  }

  const channels = [
    { href: linkedin, label: 'LinkedIn', sub: 'The best place to reach me', icon: <LinkedInIcon size={22} />, primary: true },
    email ? { href: `mailto:${email}`, label: 'Email', sub: email, icon: <Mail size={22} /> } : null,
    { href: github, label: 'GitHub', sub: '@oluwadamilola', icon: <GitHubIcon size={22} /> },
  ].filter(Boolean) as { href: string; label: string; sub: string; icon: JSX.Element; primary?: boolean }[]

  return (
    <section id="contact" className="section contact" aria-labelledby="contact-title" data-anim>
      <div className="contact__glow" aria-hidden="true" />
      <div className="container">
        <StepHeader
          id="contact-title"
          step="05"
          kind="Response"
          label="Send the output to you"
          icon={Send}
          align="center"
          title={
            <>
              Have a challenge that needs a <span className="grad-text">smarter solution?</span>
            </>
          }
          lede="Whether you're hiring for Power Platform, AI automation or software roles, or you have a process that's begging to be automated, let's build something useful."
        />

        <motion.ol
          className="handshake"
          aria-label="How it works"
          initial={reduce ? false : 'hidden'}
          whileInView="show"
          viewport={{ once: true, margin: '-15% 0px' }}
          variants={{ show: { transition: { staggerChildren: 0.35 } } }}
        >
          {STEPS.map((s, i) => (
            <motion.li
              key={s}
              className="handshake__step"
              variants={{ hidden: { opacity: 0.25 }, show: { opacity: 1, transition: { duration: 0.4 } } }}
            >
              <span className="handshake__node">{i === STEPS.length - 1 ? <Check size={14} /> : i + 1}</span>
              <span>{s}</span>
            </motion.li>
          ))}
        </motion.ol>

        <Reveal className="channels" stagger={0.1} as="ul">
          {channels.map((c) => (
            <RevealItem key={c.label} as="li">
              <a href={c.href} target={c.href.startsWith('mailto:') ? undefined : '_blank'} rel="noreferrer" className={`channel${c.primary ? ' channel--primary' : ''}`}>
                <span className="channel__icon">{c.icon}</span>
                <span className="channel__text">
                  <strong>{c.label}</strong>
                  <span>{c.sub}</span>
                </span>
                <ArrowUpRight className="channel__arrow" size={20} aria-hidden="true" />
              </a>
            </RevealItem>
          ))}
        </Reveal>

        <div className="contact__ctas">
          <Magnetic>
            <a href={linkedin} target="_blank" rel="noreferrer" className="btn btn--primary">
              Let's talk on LinkedIn <ArrowUpRight size={18} aria-hidden="true" />
            </a>
          </Magnetic>
          {email && (
            <button className="btn btn--ghost" onClick={copy}>
              {copied ? <Check size={18} aria-hidden="true" /> : <Copy size={18} aria-hidden="true" />}
              <span aria-live="polite">{copied ? 'Email copied' : 'Copy email'}</span>
            </button>
          )}
          {cv && (
            <a href={cv} className="btn btn--ghost" target="_blank" rel="noreferrer">
              <FileText size={18} aria-hidden="true" /> Download CV
            </a>
          )}
        </div>
      </div>
    </section>
  )
}
