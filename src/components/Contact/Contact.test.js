import '@testing-library/jest-dom';
import { fireEvent, render, screen } from '@testing-library/react';
import { ThemeProvider } from 'styled-components';
import emailjs from '@emailjs/browser';
import { Bio } from '../../data/constants';
import { darkTheme } from '../../utils/Themes';
import Contact from './index';

jest.mock('@emailjs/browser', () => ({ __esModule: true, default: { sendForm: jest.fn() } }));

function fillContactForm() {
  render(
    <ThemeProvider theme={darkTheme}>
      <Contact />
    </ThemeProvider>
  );
  fireEvent.change(screen.getByLabelText('Name'), { target: { value: 'Taylor Morgan' } });
  fireEvent.change(screen.getByLabelText('Email', { selector: 'input' }), { target: { value: 'taylor@example.com' } });
  fireEvent.change(screen.getByLabelText('Subject'), { target: { value: 'Data & ML?' } });
  fireEvent.change(screen.getByLabelText('Message'), { target: { value: 'Hello!\nCould we talk?' } });
  return screen.getByRole('form', { name: 'Contact form' });
}

afterEach(() => {
  jest.restoreAllMocks();
  emailjs.sendForm.mockReset();
});

test('keeps the message and offers an updated draft when EmailJS fails', async () => {
  jest.spyOn(console, 'warn').mockImplementation(() => {});
  emailjs.sendForm.mockRejectedValueOnce({ status: 403 });
  const form = fillContactForm();
  fireEvent.submit(form);

  const link = await screen.findByRole('link', { name: 'Open in email app' });
  const draft = new URL(link.href);
  expect(draft.pathname).toBe(Bio.email);
  expect(draft.searchParams.get('subject')).toBe('Data & ML?');
  expect(draft.searchParams.get('body')).toBe('From Taylor Morgan <taylor@example.com>\r\n\r\nHello!\r\nCould we talk?');
  expect(screen.getByLabelText('Message')).toHaveValue('Hello!\nCould we talk?');

  fireEvent.change(screen.getByLabelText('Message'), { target: { value: 'Updated message' } });
  expect(new URL(link.href).searchParams.get('body')).toContain('Updated message');
});

test('passes the filled form to EmailJS and clears it after successful delivery', async () => {
  emailjs.sendForm.mockImplementationOnce((_service, _template, form) => {
    expect(new FormData(form).get('from_email')).toBe('taylor@example.com');
    return Promise.resolve({ status: 200 });
  });
  const form = fillContactForm();
  fireEvent.submit(form);

  expect(await screen.findByRole('alert')).toHaveTextContent('Email sent successfully!');
  expect(emailjs.sendForm).toHaveBeenCalledTimes(1);
  expect(screen.getByLabelText('Message')).toHaveValue('');
});
