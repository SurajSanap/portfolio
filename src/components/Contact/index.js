import { useEffect, useRef, useState } from 'react';
import styled, { css, keyframes } from 'styled-components';
import emailjs from '@emailjs/browser';
import { Alert } from '@mui/material';
import ContentCopyRounded from '@mui/icons-material/ContentCopyRounded';
import { Bio } from '../../data/constants';
import {
  Section,
  SectionHeading,
  SectionInner,
  SectionLabel,
  SectionSummary,
  SectionTitle,
} from '../SectionLayout';

const serviceId = process.env.REACT_APP_EMAILJS_SERVICE_ID?.trim() || 'service_j2ijg8o';
const templateId = process.env.REACT_APP_EMAILJS_TEMPLATE_ID?.trim() || 'template_9jzmeqa';
const publicKey = process.env.REACT_APP_EMAILJS_PUBLIC_KEY?.trim() || '5CV0b7ULdOw_IJtzc';

const resumeRequestId = 'request-resume';
const resumeRequestMessage = `Hi Suraj,

I’m [your name] from [company or organization]. I’m reaching out about a [role or team] opportunity and would love to see your résumé. Would you be open to a quick conversation?

Thanks,
[your name]`;

function draftEmail(form) {
  const fields = new FormData(form);
  const subject = String(fields.get('subject') ?? '').replace(/[\r\n]+/g, ' ').trim();
  const message = String(fields.get('message') ?? '').replace(/\r?\n/g, '\r\n');
  const body = `From ${fields.get('from_name')} <${fields.get('from_email')}>\r\n\r\n${message}`;

  return `mailto:${Bio.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

const ContactSection = styled(Section)`
  padding-top: 0;

  [data-theme='default'] & {
    padding-top: 0;
  }
`;

const orbitFrame = keyframes`
  from { --contact-frame-angle: 25deg; }
  to { --contact-frame-angle: 385deg; }
`;

const Panel = styled(SectionInner)`
  position: relative;
  display: grid;
  grid-template-columns: minmax(0, 0.9fr) minmax(0, 1.1fr);
  gap: clamp(2.5rem, 6vw, 6rem);
  padding: clamp(1.25rem, 5vw, 4.5rem);
  border: 1px solid color-mix(in srgb, var(--coral) 27%, transparent);
  border-radius: clamp(1rem, 3vw, 1.6rem);
  background:
    radial-gradient(ellipse at 0% 0%, color-mix(in srgb, var(--coral) 14%, transparent), transparent 62%),
    radial-gradient(ellipse at 92% 8%, color-mix(in srgb, var(--orchid) 9%, transparent), transparent 52%),
    radial-gradient(ellipse at 100% 110%, color-mix(in srgb, var(--mint) 8%, transparent), transparent 55%),
    ${({ theme }) => theme.card};

  [data-theme='default'] & {
    border-color: var(--line);
    background: linear-gradient(145deg, var(--layer), var(--surface) 65%);
    box-shadow: var(--shadow-soft);

    &:not(:focus-within)::before {
      opacity: 0;
    }
  }

  @supports (mask-composite: exclude) {
    &::before {
      position: absolute;
      inset: -1px;
      z-index: 1;
      padding: 1px;
      border-radius: inherit;
      background: conic-gradient(
        from var(--contact-frame-angle, 25deg),
        transparent 12%, var(--coral) 26%, var(--gold) 37%, transparent 57%,
        var(--orchid) 73%, var(--mint) 84%, transparent 97%
      );
      mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0);
      mask-composite: exclude;
      opacity: 0.48;
      pointer-events: none;
      content: '';
      transition: opacity 240ms ease;
    }

    &:focus-within::before {
      opacity: 0.95;
    }

    @media (prefers-reduced-motion: no-preference) {
      &:focus-within::before {
        animation: ${orbitFrame} 1.8s cubic-bezier(0.22, 0.68, 0.27, 1) both;
      }
    }
  }

  @media (max-width: 860px) {
    grid-template-columns: 1fr;
  }
`;

const Email = styled.a`
  justify-self: start;
  margin-top: 0.7rem;
  color: ${({ theme }) => theme.text_primary};
  font-size: clamp(0.95rem, 1.8vw, 1.15rem);
  font-weight: 700;
  overflow-wrap: anywhere;
  text-decoration-color: color-mix(in srgb, var(--gold) 50%, transparent);
  text-underline-offset: 0.28em;

  &:hover {
    color: ${({ theme }) => theme.primary};
  }
`;

const CopyButton = styled.button`
  display: inline-flex;
  justify-self: start;
  align-items: center;
  gap: 0.55rem;
  padding: 0.6rem 0.7rem;
  border: 1px solid color-mix(in srgb, var(--gold) 26%, transparent);
  border-radius: 0.5rem;
  background: color-mix(in srgb, var(--gold) 7%, transparent);
  color: ${({ theme }) => theme.primary};
  font-size: 0.875rem;
  font-weight: 700;
  cursor: pointer;
  transition: background-color 180ms ease;

  &:hover {
    background: color-mix(in srgb, var(--gold) 15%, transparent);
  }

  svg {
    font-size: 1rem;
  }
`;

const CopyStatus = styled.p`
  color: ${({ theme }) => theme.text_secondary};
  font-size: 0.875rem;
  line-height: 1.5;
`;

const ContactForm = styled.form`
  display: grid;
  gap: 1rem;
  min-width: 0;
`;

const FieldGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0.75rem;

  @media (max-width: 560px) {
    grid-template-columns: 1fr;
  }
`;

const Field = styled.label`
  display: grid;
  gap: 0.4rem;
  color: ${({ theme }) => theme.text_primary};
  font-size: 0.875rem;
  font-weight: 700;
`;

const fieldStyles = css`
  width: 100%;
  min-width: 0;
  padding: 0.75rem 0.85rem;
  border: 1px solid color-mix(in srgb, var(--muted) 66%, transparent);
  border-radius: 0.55rem;
  background: ${({ theme }) => theme.bg};
  color: ${({ theme }) => theme.text_primary};
  font: inherit;
  font-size: 1rem;
  font-weight: 500;
  line-height: 1.45;
  transition: border-color 180ms ease;

  &::placeholder {
    color: ${({ theme }) => theme.text_secondary};
    opacity: 0.83;
  }

  &:focus {
    border-color: ${({ theme }) => theme.primary};
    outline: 1px solid ${({ theme }) => theme.primary};
    outline-offset: 1px;
  }
`;

const ContactInput = styled.input`
  ${fieldStyles}
`;

const ContactMessage = styled.textarea`
  ${fieldStyles}
  resize: vertical;
`;

const SendButton = styled.button`
  justify-self: start;
  padding: 0.8rem 1.2rem;
  border: 1px solid transparent;
  border-radius: 0.55rem;
  background: var(--spectrum) left center / 180% 100%;
  color: ${({ theme }) => theme.bg};
  font-size: 0.9375rem;
  font-weight: 800;
  cursor: pointer;
  transition: background-position 450ms ease;

  &:hover:enabled {
    background-position: right center;
  }

  &:disabled {
    cursor: wait;
    opacity: 0.7;
  }
`;

const EmailDraft = styled.a`
  display: block;
  margin-top: 0.35rem;
  color: inherit;
  font-weight: 700;
  text-underline-offset: 0.2em;
`;

const Contact = () => {
  const contactForm = useRef(null);
  const [feedback, setFeedback] = useState(null);
  const [copyStatus, setCopyStatus] = useState('');
  const [isSending, setIsSending] = useState(false);

  useEffect(() => {
    const prepareResumeRequest = () => {
      if (window.location.hash !== `#${resumeRequestId}`) return;

      const form = contactForm.current;
      const { from_name: name, subject, message } = form.elements;

      if (subject.disabled) return;
      if (!subject.value.trim()) subject.value = 'Résumé request';
      if (!message.value.trim()) message.value = resumeRequestMessage;
      setFeedback((current) => current?.draftHref ? { ...current, draftHref: draftEmail(form) } : null);
      name.focus({ preventScroll: true });
      form.scrollIntoView?.();
    };

    prepareResumeRequest();
    window.addEventListener('hashchange', prepareResumeRequest);
    return () => window.removeEventListener('hashchange', prepareResumeRequest);
  }, []);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(Bio.email);
      setCopyStatus('Email address copied.');
    } catch {
      setCopyStatus('Copy is unavailable. You can select the address or open it in your mail app.');
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (isSending) return;

    const form = event.currentTarget;
    const draftHref = draftEmail(form);
    setIsSending(true);
    setFeedback(null);

    try {
      await emailjs.sendForm(serviceId, templateId, form, publicKey);
      form.reset();
      if (window.location.hash === `#${resumeRequestId}`) {
        window.history.replaceState(window.history.state, '', '#contact');
      }
      setFeedback({ message: 'Email sent successfully!', severity: 'success' });
    } catch (error) {
      console.warn('EmailJS contact delivery failed:', error?.status ?? 'network or configuration error');
      setFeedback({
        message: 'The contact service couldn’t deliver your message. You can open it as an email draft.',
        severity: 'error',
        draftHref,
      });
    } finally {
      setIsSending(false);
    }
  };

  return (
    <ContactSection id="contact" aria-labelledby="contact-title">
      <Panel data-snap-target>
        <SectionHeading>
          <SectionLabel>Contact</SectionLabel>
          <SectionTitle id="contact-title">Let’s talk.</SectionTitle>
          <SectionSummary>Reach out with questions, project ideas, or opportunities.</SectionSummary>
          <Email href={`mailto:${Bio.email}`}>{Bio.email}</Email>
          <CopyButton type="button" onClick={handleCopy}>
            <ContentCopyRounded aria-hidden="true" />
            Copy email
          </CopyButton>
          <CopyStatus role="status">{copyStatus}</CopyStatus>
        </SectionHeading>

        <ContactForm
          ref={contactForm}
          id={resumeRequestId}
          onSubmit={handleSubmit}
          onChange={(event) => {
            if (feedback?.draftHref) setFeedback({ ...feedback, draftHref: draftEmail(event.currentTarget) });
          }}
          aria-label="Contact form"
          aria-busy={isSending}
        >
          <FieldGrid>
            <Field>
              Name
              <ContactInput name="from_name" autoComplete="name" required disabled={isSending} />
            </Field>
            <Field>
              Email
              <ContactInput
                type="email"
                name="from_email"
                autoComplete="email"
                placeholder="you@example.com"
                required
                disabled={isSending}
              />
            </Field>
          </FieldGrid>
          <Field>
            Subject
            <ContactInput name="subject" placeholder="What’s on your mind?" required disabled={isSending} />
          </Field>
          <Field>
            Message
            <ContactMessage name="message" placeholder="Tell me a little about it" rows={4} required disabled={isSending} />
          </Field>
          <SendButton type="submit" disabled={isSending}>
            {isSending ? 'Sending…' : 'Send message'}
          </SendButton>
          {feedback && (
            <Alert severity={feedback.severity}>
              {feedback.message}
              {feedback.draftHref && <EmailDraft href={feedback.draftHref}>Open in email app</EmailDraft>}
            </Alert>
          )}
        </ContactForm>
      </Panel>
    </ContactSection>
  );
};

export default Contact;
