import { useRef, useState } from 'react';
import styled, { css } from 'styled-components';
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

const ContactSection = styled(Section)`
  padding-top: 0;
`;

const Panel = styled(SectionInner)`
  display: grid;
  grid-template-columns: minmax(0, 0.9fr) minmax(0, 1.1fr);
  gap: clamp(2.5rem, 6vw, 6rem);
  padding: clamp(1.25rem, 5vw, 4.5rem);
  border: 1px solid rgba(112, 246, 207, 0.24);
  border-radius: clamp(1rem, 3vw, 1.6rem);
  background:
    radial-gradient(ellipse at 0% 0%, rgba(112, 246, 207, 0.11), transparent 58%),
    radial-gradient(ellipse at 100% 100%, rgba(162, 169, 255, 0.08), transparent 50%),
    ${({ theme }) => theme.card};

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
  text-decoration-color: rgba(112, 246, 207, 0.5);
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
  border: 1px solid rgba(112, 246, 207, 0.25);
  border-radius: 0.5rem;
  background: rgba(112, 246, 207, 0.07);
  color: ${({ theme }) => theme.primary};
  font-size: 0.875rem;
  font-weight: 700;
  cursor: pointer;
  transition: background-color 180ms ease;

  &:hover {
    background: rgba(112, 246, 207, 0.15);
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
  border: 1px solid rgba(170, 185, 221, 0.26);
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
  background: ${({ theme }) => theme.primary};
  color: ${({ theme }) => theme.bg};
  font-size: 0.9375rem;
  font-weight: 800;
  cursor: pointer;
  transition: background-color 180ms ease;

  &:hover:enabled {
    background: #a4ffe5;
  }

  &:disabled {
    cursor: wait;
    opacity: 0.7;
  }
`;

const Contact = () => {
  const [feedback, setFeedback] = useState(null);
  const [copyStatus, setCopyStatus] = useState('');
  const [isSending, setIsSending] = useState(false);
  const form = useRef(null);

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
    setIsSending(true);
    setFeedback(null);

    try {
      await emailjs.sendForm(
        'service_j2ijg8o',
        'template_9jzmeqa',
        form.current,
        'Szn9ggGW_R36Yg0As',
      );
      form.current?.reset();
      setFeedback({ message: 'Email sent successfully!', severity: 'success' });
    } catch (error) {
      console.error('Unable to send contact form:', error);
      setFeedback({ message: 'Email could not be sent. Please try again later.', severity: 'error' });
    } finally {
      setIsSending(false);
    }
  };

  return (
    <ContactSection id="contact" aria-labelledby="contact-title">
      <Panel>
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

        <ContactForm ref={form} onSubmit={handleSubmit} aria-label="Contact form">
          <FieldGrid>
            <Field>
              Name
              <ContactInput name="from_name" autoComplete="name" required />
            </Field>
            <Field>
              Email
              <ContactInput
                type="email"
                name="from_email"
                autoComplete="email"
                placeholder="you@example.com"
                required
              />
            </Field>
          </FieldGrid>
          <Field>
            Subject
            <ContactInput name="subject" placeholder="What’s on your mind?" required />
          </Field>
          <Field>
            Message
            <ContactMessage name="message" placeholder="Tell me a little about it" rows={4} required />
          </Field>
          <SendButton type="submit" disabled={isSending}>
            {isSending ? 'Sending…' : 'Send message'}
          </SendButton>
          {feedback && <Alert severity={feedback.severity}>{feedback.message}</Alert>}
        </ContactForm>
      </Panel>
    </ContactSection>
  );
};

export default Contact;
