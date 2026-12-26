# Gwent Classic v5.0

A browser remake of the original Gwent minigame from The Witcher 3: Wild Hunt. <br/>Click [here](https://ia2904.github.io/gwent-classic-v5.0/) to play.

Some factions adapt [Novigrad Tavern's](https://www.ebay.com/usr/novigrad_tavern) card designs (with some differences) but with a much deeper balance redesign. Card abilities have been tweaked to offer more complexity, and two brand-new factions have been added: Ofir and Novigrad.

🌐 **Languages / Idiomas:** English | Español *(Switch languages anytime in-game using the **EN / ES** button)*

## Screenshots
<img width="45%" alt="gameplay 1" src="https://github.com/user-attachments/assets/21a7ea13-f0b8-48f9-a3a3-147887a8117d" />
<img width="45%" alt="gameplay 2" src="https://github.com/user-attachments/assets/8c8da2e7-8349-4584-92ba-16f2f5771592" />

<img width="45%" alt="gameplay 3" src="https://github.com/user-attachments/assets/d2584df8-ad21-4af6-80d7-9d881900d594" />
<img width="45%" alt="gameplay 4" src="https://github.com/user-attachments/assets/1e1a84a1-784d-4b91-9543-9fe1e01d572d" />

## 🚀 Improvements

#### 🌐 Multi-Language Support & Spanish Localization (New)
* **Centralized Translation System (`translations.js`):** Implemented a modular localization architecture that decouples UI, card names, quotes, abilities, and faction descriptions from the core game logic, making it easy to add new languages.
* **Full Spanish Support (EN / ES):** Added a real-time language switcher (`EN` / `ES`) across menus, deck builder, card previews, in-game notifications, and end-game screens.

#### 🛡️ New Factions v5.0
* **Ofir:** This faction includes some card designs and abilities from [Novigrad Tavern](https://www.ebay.com/usr/novigrad_tavern) and [Gwent-electron](https://github.com/camerensmith/gwent-electron), sticking to character card designs based on The Witcher lore, specifically characters from the comic *The Witcher: Of Flesh and Flame*. Additionally, new abilities and various runes were incorporated that will make the gameplay more interesting.
* **Novigrad:** This faction is based on the great work of Gwent-electron, but changing or incorporating character cards from Novigrad and removing those that do not belong there. In addition, new abilities were added, and several mechanics from other factions were recycled and adapted for this deck. This completely reworks the visual identity of the deck with a curated list of high-quality character cards that strictly belong to the Novigrad lore.

#### 🛡️ Faction Identity Reworks
Addressed overlapping cards by giving each faction a unique and distinct gameplay identity:
* **Syndicate (The Gold, Hypocrisy & Crime Faction):** Focuses on criminals and corrupt religious zealots working from the shadows.
* **Novigrad (The Intellect, Resistance & Entertainment Faction):** Stripped of crime and religion, it highlights the wealthy bourgeoisie, outcast mages (Triss), dopplers (Dudu), and artists (Dandelion, Priscilla) uniting to resist the Syndicate and King Radovid.
* **Redania (The Iron & Oppression Faction):** Pure, ruthless state power and King Radovid V's unstoppable war machine, free from street and religious elements.

#### 🎨 Visuals & Customization
* **Custom Boards:** Designed new custom boards featuring an interactive **Board Selector**.
* **Interface Updates:** Changed the initial background image, added a custom Gwent logo, improved card borders, and fixed faction emblem displays.
* **Enhanced FX:** Added custom visual effects for Hero card activations and the *Clear Weather* card effect.

#### 🔊 Audio & Music
* **Local Player:** Replaced YouTube with a local music system and a shuffled skip-track button.
* **Game Audio:** Added original leader ability sound effects and integrated a coin-flip SFX.

#### 🔧 Fixes & Balance
* **Content Restored:** Recovered missing neutral cards and factions.
* **Board Reset:** Fixed the "Give Up" button to completely wipe the field and reset pending effects.
* **Bugs & Text:** Fixed multiple ability bugs and shortened text descriptions for faster reading.

#### 🎴 Deck Management
* **Internal Saving:** Added a local save/load system to store custom decks in-game without downloads.
* **Import/Export:** Fixed deck download errors on mobile devices and integrated a one-click copy-to-clipboard option.
* **Menu Cleanup:** Reorganized and streamlined the deck options menu layout.

#### 📱 Mobile & Responsive UI
* **Fully Responsive Experience:** Optimized all visual styles, layouts, and carousel positioning for mobile screens.
* **Vibration Mechanics:** Implemented vibration and a toggle switch to enable or disable it on mobile devices.
* **UI Scaling & Space:** Fixed card description styles and reduced text clutter to save screen space.
* **Android APK:** Included the standalone Android build in the **Releases** section.

### Operations included with the keyboard:
**"E"** starts the game<br />
**"X"** uses or modifies the leader card<br />
**"Q"** closes the card explanation windows<br />
**"Space"** passes the round<br />
**"Enter"** plays the cards<br />
**Arrows** select cards on the carousel
