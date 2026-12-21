// EDIT HERE to change booth slides, prices or dates. Then run: npm run build
// Optional per slide: from / until (YYYY-MM-DD, inclusive) shows it only on those dates.
// QR codes are made by tools/make-assets.py.
export const SLIDE_SECONDS = 9;

export const SHOWS = {
  foundry: {
    logo: 'gkf-logo.png', logoAlt: 'Game Knight Foundry',
    qr: 'qr-foundry', qrText: 'Scan to shop', url: 'gameknightfoundry.com',
    slides: [
      { id: 'welcome', img: 'gkf-camp.jpg', alt: 'Hand placing a miniature on a forest camp battle map',
        title: '3D printed minis and terrain', text: 'More than 100 pieces for your next game night.' },
      { id: 'dungeon', img: 'gkf-dungeon.jpg', alt: 'Modular gray dungeon tiles with miniatures',
        title: 'Build the dungeon', text: 'TrueTiles base set: 30 pieces that clip together, OpenLOCK compatible.', price: '$50' },
      { id: 'undead', img: 'gkf-undead.jpg', alt: 'Undead miniatures in a foggy graveyard',
        title: 'Raise the dead', text: 'Liches, wraiths, banshees and death knights.', price: '$5 each' },
      { id: 'dwarves', img: 'gkf-dwarves.jpg', alt: 'Dwarven town terrain on a game table',
        title: 'Settle the mountain hold', text: 'Forge, brewery, bank, jeweler, mine and arena.', price: '$25 to $45' },
      { id: 'stagetop', img: 'gkf-stagetop.jpg', alt: 'Player placing a miniature on a StageTop Stronghold table',
        title: 'Give the battle its own stage', text: 'StageTop gaming tables, customized with you after you order.', price: 'From $175' },
      { id: 'arctic', img: 'gkf-arctic.jpg', alt: 'Frost giants and arctic warriors on a snowy map',
        title: 'Winter is a bad time to travel', text: 'Frost giants, winter wolves and armored bears.', price: '$7 to $8 each' },
      { id: 'tower', img: 'gkf-tower.jpg', alt: 'Hand dropping a die into a castle dice tower',
        title: 'Let the castle roll it', text: 'The StageTop dice tower.', price: '$18' },
      { id: 'desert', img: 'gkf-desert.jpg', alt: 'Desert outpost terrain with an oasis',
        title: 'Hold the desert outpost', text: 'Walls and towers, with homes, camels and an oasis sold separately.', price: 'Outpost $50' },
      { id: 'hexforge', from: '2027-01-14', img: 'gkf-hexforge.jpg', alt: 'Orange Hexforge trays, dice tower and carry case on a game table',
        title: 'Snap your table together', text: 'Hexforge trays, towers and trackers. Designed by BoardNerds.', price: '4 bowls, $15' },
    ],
  },
  levelup: {
    logo: 'lug-logo.png', logoAlt: 'Level Up Gloucester',
    qr: 'qr-lug-home', qrText: 'Scan to learn more', url: 'levelupgloucester.org',
    slides: [
      { id: 'welcome', img: 'lug-welcome.jpg', alt: 'Facilitator and kids laughing over a card game',
        title: 'Building leaders and community, one game at a time', text: 'Facilitated tabletop games for kids ages 6 to 15.' },
      { id: 'workshops', until: '2026-12-29', qr: 'qr-lug-register', qrText: 'Scan to register',
        img: 'lug-winter.jpg', alt: 'Kids in winter hats playing a board game by a snowy window',
        title: 'Winter break workshops', text: 'December 28 and 29 at the Gloucester Fraternity Club. 15 spots each day.' },
      { id: 'skills', img: 'lug-skills.jpg', alt: 'Kids leaning over a hand-drawn adventure map with dice',
        title: 'It looks like a game. It’s also practice.', text: 'Working together, losing well, speaking up and making friends.' },
      { id: 'library', img: 'lug-library.jpg', alt: 'Grown-up and two kids playing a board game in a library',
        title: 'Board Game Bonanza', text: 'Free monthly games for kids and their grown-ups at the Sawyer Free Library.' },
      { id: 'everyone', img: 'lug-everyone.jpg', alt: 'Busy community room full of kids playing games',
        title: 'Built for every kind of player', text: 'Fidgets, noise-reducing headphones and a quiet space at every session. No explanation needed.' },
      { id: 'guides', qr: 'qr-lug-guides', qrText: 'Scan for free guides',
        img: 'lug-guides.jpg', alt: 'Older man and a girl playing cards together',
        title: 'Take the coaching home', text: 'Free guides for 12 games, made for the grown-ups who play with kids.' },
      { id: 'juniors', img: 'lug-juniors.jpg', alt: 'Teen running an adventure game for younger kids',
        title: 'In high school? Help run the table.', text: 'Junior Facilitators, ages 15 to 18, mentor younger kids and earn service hours.' },
      { id: 'donate', qr: 'qr-lug-donate', qrText: 'Scan to donate',
        img: 'lug-donate.jpg', alt: 'Heart made of colorful dice and game pieces',
        title: '$40 gives a kid a half day of play', text: '$65 covers a full day. Level Up Inc. is a 501(c)(3) nonprofit.' },
    ],
  },
};
