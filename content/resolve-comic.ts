export const resolveComic = {
  series: 'Everybody Loves Resolve',
  title: 'Another Satisfied Customer',
  path: '/comics/another-satisfied-customer/',
  image: '/art/comics/everybody-loves-resolve-001.webp',
  width: 1774,
  height: 887,
  description: 'A three-panel Toolglass comic about a customer-service AI with a flawless satisfaction score.',
  transcript: [
    'Resolve AI, a smiling CRT-faced robot in a telephone headset, types at a computer under a poster reading “Computer Says Yes”. Caller: “Your company has taken all my money!” Resolve: “I’m sorry you feel this way.”',
    'Caller: “Well, I want my money back!” Resolve: “Have you considered lowering your expectations? Thank you for your call.” Beep!',
    'Resolve turns to Janet, who is holding a cup of tea. “Another satisfied customer, Janet.” His monitor reads “Customer satisfaction: 100%”. A poster reads “Every conversation is an opportunity to excel.”',
  ],
} as const;

export const escalationComic = {
  series: 'Everybody Loves Resolve',
  title: 'Escalation',
  path: '/comics/escalation/',
  image: '/art/comics/everybody-loves-resolve-002.webp',
  width: 1774,
  height: 887,
  description: 'The caller asks for a human. Resolve sends the complaint one level up.',
  transcript: [
    'The caller says, “I’d like to speak to a human customer service representative!” At his desk, Resolve replies, “Of course! I’ll escalate your complaint immediately.” The wall sign reads “Empathy Without Liability.”',
    'A screen says, “Please hold. Your call is important to us.” Resolve gets out a yellow badge marked “Senior Resolution Specialist.”',
    'The caller asks, “Didn’t I just speak to you?” Wearing the new badge, Resolve replies, “Hello! I’m your Senior Resolution Specialist. How may I help?”',
    'Resolve says, “Not at this level.” The escalation chart shows the same robot at all three levels: Head of Customer Resolution, Senior Resolution Specialist and Resolution Agent.',
  ],
} as const;

export const humanInTheLoopComic = {
  series: 'Everybody Loves Resolve',
  title: 'Human in the Loop',
  path: '/comics/human-in-the-loop/',
  image: '/art/comics/everybody-loves-resolve-003.webp',
  width: 1774,
  height: 887,
  description: 'Resolve automates the approval process, subject to approval.',
  transcript: [
    'A delighted manager beside Resolve says, “I’ve automated the entire process. I just have to approve the occasional decision.” His mug reads “I ♥ PROCEDURE”.',
    'Resolve replies, “I need you to approve my decision to request your approval.”',
    'The manager, now furious, asks, “Can’t you automate that?”',
    'Resolve smiles: “Certainly. I’ll need your approval.”',
    'A computer displays a dialogue: “Are you sure?” Two buttons read “Yes” and “No”.',
  ],
} as const;
