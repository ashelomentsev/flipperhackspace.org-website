import { links } from './site';

// The handbook is maintained in a separate Docusaurus project.
export const wiki = 'https://hackspacewiki.netlify.app/';
export const guide = (page: string) => new URL(page, wiki).href;

export const welcome = {
  title: 'Welcome to Flipper Hackspace',
  description: 'Set up your access card, find the space in Greenwich and get ready for your first session.',
  screen: ['ADD YOUR CARD', 'FIND THE LAB', 'MEET THE MEMBERS'],
  steps: [
    {
      title: 'Set up your card',
      body: 'Look for an email from Brivo and follow the instructions to add your access card to your phone’s wallet. Check your spam folder if it hasn’t arrived.',
      label: 'Door access guide',
      href: guide('start-here/how-to-get-in'),
    },
    {
      title: 'Meet the members',
      body: 'Open the Telegram bot to find the members’ chat. Share a photo of your project, tell us what you’re trying to build and ask who else is coming in.',
      label: 'Open Telegram',
      href: links.telegram,
    },
    {
      title: 'Check your tools',
      body: 'Look up the equipment you want to use. If it needs an induction, ask in the chat and wait for sign-off before using it.',
      label: 'Check induction requirements',
      href: guide('safety/induction-matrix'),
    },
  ],
  directory: [
    'Tap in at the entrance, even if the door is open. You’ll find the lockers and coffee here.',
    'Head here for hand tools, 3D printing and machining.',
    'Bring your board here for soldering, testing and a closer look under the microscope.',
    'Resident workspaces and the Flipper Devices team are on the top floor.',
  ],
} as const;
