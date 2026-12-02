type ContactLink = { label: string; href: string; email: string };

export const profile: { github: string; contact: ContactLink } = {
  github: 'https://github.com/PatrolRaven',
  contact: { label: 'Написать на почту', href: 'mailto:patrolraven.contact@gmail.com', email: 'patrolraven.contact@gmail.com' },
};
