/** General contact-form message (Contact page). Shared by the form and /api/contact. */

export const contactTopics = [
  "General question",
  "Private boat or group enquiry",
  "Deep sea fishing prices",
  "Pickup & transport",
  "Something else",
] as const;

export interface ContactData {
  name: string;
  email: string;
  phone: string;
  topic: string;
  message: string;
}

export type ContactErrors = Partial<Record<keyof ContactData, string>>;

export const emptyContact: ContactData = { name: "", email: "", phone: "", topic: "", message: "" };

export const MAX_CONTACT_MESSAGE = 2000;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_RE = /^\+?[0-9\s\-()]{7,20}$/;

export function validateContact(data: ContactData): ContactErrors {
  const errors: ContactErrors = {};
  const name = data.name.trim();
  if (name.length < 2) errors.name = "Please enter your name.";
  else if (name.length > 100) errors.name = "Name must be under 100 characters.";

  if (!data.email.trim()) errors.email = "Please enter your email address.";
  else if (!EMAIL_RE.test(data.email.trim())) errors.email = "Please enter a valid email address (e.g. you@example.com).";

  // Phone is optional, but must look like a number when given.
  if (data.phone.trim() && (!PHONE_RE.test(data.phone.trim()) || data.phone.replace(/\D/g, "").length < 7))
    errors.phone = "Please enter a valid phone number, including country code.";

  if (!(contactTopics as readonly string[]).includes(data.topic)) errors.topic = "Please choose a topic.";

  const message = data.message.trim();
  if (message.length < 10) errors.message = "Please write a message (at least 10 characters).";
  else if (message.length > MAX_CONTACT_MESSAGE) errors.message = `Message must be under ${MAX_CONTACT_MESSAGE} characters.`;

  return errors;
}
