export interface FaqCategory {
  title: string;
  questions: { question: string; answer: string }[];
}

export const faqCategories: FaqCategory[] = [
  {
    title: 'Booking & Reservations',
    questions: [
      {
        question: 'How do I book GreenTulip Gardens for my event?',
        answer: 'You can book by filling out our booking enquiry form, calling us directly, or sending us a WhatsApp message. We recommend booking at least 3-6 months in advance for weddings and large events.',
      },
      {
        question: 'Is a deposit required to secure my booking?',
        answer: 'Yes, a deposit is required to confirm your booking. The deposit amount varies depending on the type of event and package selected. Full details will be provided during the booking process.',
      },
      {
        question: 'What is your cancellation policy?',
        answer: 'Cancellation terms depend on how far in advance notice is given. Please contact us for specific details. We recommend reviewing the cancellation policy when booking.',
      },
    ],
  },
  {
    title: 'Venue & Capacity',
    questions: [
      {
        question: 'What is the maximum capacity of the venue?',
        answer: 'Our venue can accommodate up to 500 guests for outdoor events. We also have an indoor hall for conferences and meetings. Contact us to talk through your event type and numbers.',
      },
      {
        question: 'Can I bring my own vendors (caterers, decorators, DJs, etc.)?',
        answer: 'Yes. Outside caterers, decorators and DJs or other entertainment are all allowed. We also have a list of preferred vendors we can recommend if needed.',
      },
      {
        question: 'Is there parking available at the venue?',
        answer: 'Yes, we have ample free parking for all guests. For larger events, we can arrange additional parking assistance.',
      },
    ],
  },
  {
    title: 'Services & Amenities',
    questions: [
      {
        question: 'Do you provide catering services?',
        answer: 'We can recommend trusted catering partners, or you may bring your own caterer. We have facilities to support on-site catering.',
      },
      {
        question: 'Are restroom facilities available?',
        answer: 'Yes. Clean water and toilets are available for big events.',
      },
      {
        question: 'What happens if it rains?',
        answer: 'You can hire tents for outdoor events, and we have an indoor space as well.',
      },
      {
        question: 'Is the venue wheelchair accessible?',
        answer: 'Yes, our main event areas are wheelchair accessible. Please let us know about any specific accessibility requirements when booking.',
      },
    ],
  },
  {
    title: 'Policies & Rules',
    questions: [
      {
        question: 'What are your operating hours?',
        answer: 'We are open Monday through Sunday, 7:00 AM to 10:00 PM. Events can be scheduled outside these hours by arrangement.',
      },
      {
        question: 'Are pets allowed at the venue?',
        answer: 'Yes, pets are allowed.',
      },
      {
        question: 'Can we bring our own alcohol?',
        answer: 'Yes. Alcohol is allowed, and guests may bring their own.',
      },
      {
        question: 'Is smoking allowed?',
        answer: 'We have a designated smoking area.',
      },
      {
        question: 'Is there a noise restriction policy?',
        answer: 'We ask that music and loud activities end by 10:00 PM out of respect for the surrounding community.',
      },
    ],
  },
];
