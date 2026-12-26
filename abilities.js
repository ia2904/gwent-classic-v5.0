"use strict"

var ability_dict = {
            clear: {
        name: "Clear Weather",
        description: "Removes all Weather Cards (Biting Frost, Impenetrable Fog and Torrential Rain) effects. ",
        placed: async (card, row) => {
            if (!card || card.isLocked()) return;

            let cineOverlay = document.createElement("div");
            cineOverlay.className = "sunlight-overlay-cinema";

            let solarBeam = document.createElement("div");
            solarBeam.className = "sunlight-beam-wave";

            cineOverlay.appendChild(solarBeam);
            document.body.appendChild(cineOverlay);

            setTimeout(() => {
                if (cineOverlay) cineOverlay.remove();
            }, 2000);

            tocar("clear", false);

            if (typeof board !== "undefined" && board.row) {
                board.row.forEach(r => {
                    if (r) {
                        if (r.effects) {
                            r.effects.weather = false;
                            r.effects.weather_type = "";
                        }
                        r.weather = false;
                        r.weather_type = "";
                        
                        if (typeof r.removeOverlay === "function") {
                            r.removeOverlay("frost");
                        }
                    }
                });
            }

          
            if (typeof weather !== "undefined" && typeof weather.clearWeather === "function") {
                await weather.clearWeather();
            }

                if (card.isUnit() && (!card.row || !card.row.includes("leader"))) {
                await card.animate("clear");
            } 
            else if (card.row && card.row.includes("leader")) {
                let wCard = card.holder.deck.findCard(c => c.row === "weather" && c.abilities.includes("clear"));
                if (wCard) {
                    await wCard.autoplay(card.holder.deck);
                }
            }

            if (typeof board !== "undefined") {
                if (board.updateScores) board.updateScores(); else if (board.updateScore) board.updateScore();
            }
        }
    },

    frost: {
        name: "Biting Frost",
        description: "Sets the strength of all Close Combat cards to 1 for both players. ",
        placed: async (card, row) => {
            // If ability carried by a unit/hero card, draw the weather card from the deck
            if (card.isUnit() || card.hero) {
                let wCard = card.holder.deck.findCard(c => c.row === "weather" && c.abilities.includes("frost"));
                if (wCard) {
                    await wCard.autoplay(card.holder.deck);
                }
            }
        }
    },
    white_frost: {
        name: "White Frost",
        description: "Sets the strength of all cards on the 2 corresponding rows to 1 for both players.",
        placed: async (card, row) => {
            if(card.targetRows === "agile_cr")
                card.abilities = ["frost", "fog"];
            else if (card.targetRows === "agile_cs")
                card.abilities = ["frost", "rain"];
            else if (card.targetRows === "agile_rs")
                card.abilities = ["fog", "rain"];
            // If ability carried by a unit/hero card, draw the weather card from the deck
            if (card.isUnit() || card.hero) {
                let wCard = card.holder.deck.findCard(c => c.row === "weather" && c.abilities.includes("white_frost"));
                if (wCard) {
                    await wCard.autoplay(card.holder.deck);
                }
            }
        }
    },
    fog: {
        name: "Impenetrable Fog",
        description: "Sets the strength of all Ranged Combat cards to 1 for both players. ",
        placed: async (card, row) => {
            // If ability carried by a unit/hero card, draw the weather card from the deck
            if (card.isUnit() || card.hero) {
                let wCard = card.holder.deck.findCard(c => c.row === "weather" && c.abilities.includes("fog"));
                if (wCard) {
                    await wCard.autoplay(card.holder.deck);
                }
            }
            player_me.deck.cards.filter(c => c.abilities.includes("fog_summoning")).map(c => c.autoplay(player_me.deck));
            player_me.grave.cards.filter(c => c.abilities.includes("fog_summoning")).map(c => c.autoplay(player_me.grave));
            player_op.deck.cards.filter(c => c.abilities.includes("fog_summoning")).map(c => c.autoplay(player_op.deck));
            player_op.grave.cards.filter(c => c.abilities.includes("fog_summoning")).map(c => c.autoplay(player_op.grave));
        }
    },
    fog_summoning: {
        name: "Impenetrable Fog Summoning",
        description: "When Impenetrable Fog is played by any player, draw this card from your deck or discard pile and play it. Fog does not affect this unit."
    },
    rain: {
        name: "Torrential Rain",
        description: "Sets the strength of all Siege Combat cards to 1 for both players. ",
        placed: async (card, row) => {
            // If ability carried by a unit/hero card, draw the weather card from the deck
            if (card.isUnit() || card.hero) {
                let wCard = card.holder.deck.findCard(c => c.row === "weather" && c.abilities.includes("rain"));
                if (wCard) {
                    await wCard.autoplay(card.holder.deck);
                }
            }
        }
    },
    storm: {
        name: "Skellige Storm",
        description: "Reduces to 1 the strength of all units either in Close/Ranged rows, or Siege/Ranged rows.",
        placed: async (card, row) => {
            if (!(card.holder.controller instanceof ControllerAI)) {
                let c = await ui.popup(
                    getUIText("ab_storm_close_ranged", "Close + Ranged [E]"), (p) => p.choice = "frost",
                    getUIText("ab_storm_ranged_siege", "Ranged + Siege [Q]"), (p) => p.choice = "rain",
                    getUIText("ab_storm_title", "Which rows to target"),
                    getUIText("ab_storm_desc", "Skellige Storm can either target Close/Ranged rows or Ranged/Siege rows, which one to target?")
                );
                card.abilities = [c, "fog"];
            } else {
                if (card.holder.controller.weightWeather({ key: "spe_storm", abilities: ["frost", "fog"] }) >= card.holder.controller.weightWeather({ key: "spe_storm", abilities: ["rain", "fog"] })) {
                    card.abilities = ["frost", "fog"];
                } else {
                    card.abilities = ["rain", "fog"];
                }
            }
            // If ability carried by a unit/hero card, draw the weather card from the deck
            if (card.isUnit() || card.hero) {
                let wCard = card.holder.deck.findCard(c => c.row === "weather" && c.abilities.includes("storm"));
                if (wCard) {
                    await wCard.autoplay(card.holder.deck);
                }
            }
        }
    },
sandstorm: {
		name: "Sandstorm",
		description: "Reduces the Strength of all Close Combat and Ranged Combat Units to 1 (non-Hero units only). "
	},
    sandstorm_immunity: {
        name: "Sandstorm Inmunity",
        description: "Sandstorm does not affect this unit."
    },
spider_web: {
    name: "Giant Spider Webs",
    description: "Sets the strength of all Close Combat cards to 1 for both players. ",
    placed: async (card, row) => {
        if (card.isUnit() || card.hero) {
            let wCard = card.holder.deck.findCard(c => c.row === "weather" && c.abilities.includes("spider_web"));
            if (wCard) await wCard.autoplay(card.holder.deck);
        }
    }
},
tse_tse: {
    name: "Tse Tse Flies",
    description: "Sets the strength of all Ranged Combat cards to 1 for both players. ",
    placed: async (card, row) => {
        if (card.isUnit() || card.hero) {
            let wCard = card.holder.deck.findCard(c => c.row === "weather" && c.abilities.includes("tse_tse"));
            if (wCard) await wCard.autoplay(card.holder.deck);
        }
    }
},
dragon_wrath: {
    name: "Dragon Wrath",
    description: "Sets the strength of all Siege Combat cards to 1 for both players. ",
    placed: async (card, row) => {
        if (card.isUnit() || card.hero) {
            let wCard = card.holder.deck.findCard(c => c.row === "weather" && c.abilities.includes("dragon_wrath"));
            if (wCard) await wCard.autoplay(card.holder.deck);
        }
    }
},
    hero: {
        name: "Hero",
        description: "Not affected by any Special Cards or abilities. "
    },
    decoy: {
        name: "Decoy",
        description: "Swap with a card on the battlefield to return it to your hand. "
    },
    horn: {
        name: "Commander's Horn",
        description: "Doubles the strength of all unit cards in that row. Limited to 1 per row. ",
        placed: async card => await card.animate("horn"),
        effectAfterMove: true
    },
    mardroeme: {
        name: "Mardroeme",
        description: "Triggers transformation of all Berserker cards on the same row. ",
        placed: async (card, row) => {
            if (card.isLocked())
                return;
            let berserkers = row.findCards(c => c.abilities.includes("berserker"));
            await Promise.all(berserkers.map(async c => await ability_dict["berserker"].placed(c, row)));
        }
    },
    berserker: {
        name: "Berserker",
        description: "Transforms into a bear when a Mardroeme card is on its row. ",
        placed: async (card, row) => {
            if (row.effects.mardroeme === 0 || card.isLocked())
                return;
            await card.animate("mardroeme");
            row.removeCard(card);
            await row.addCard(new Card(card.target, card_dict[card.target], card.holder));
        }
    },
       scorch: {
        name: "Scorch",
        description: "Discard after playing. Kills the strongest card(s) on the battlefield. ",
        activated: async card => {
            await ability_dict["scorch"].placed(card);
            await board.toGrave(card, card.currentLocation || card.holder.hand);
        },
        placed: async (card, row) => {
            if (card.isLocked() || game.scorchCancelled)
                return;
            if (row !== undefined)
                row.cards.splice(row.cards.indexOf(card), 1);
            let maxUnits = board.row.map(r => [r, r.maxUnits()]).filter(p => p[1].length > 0).filter(p => !p[0].isShielded());
            if (row !== undefined)
                row.cards.push(card);
            let maxPower = maxUnits.reduce((a, p) => Math.max(a, p[1][0].power), 0);
            let scorched = maxUnits.filter(p => p[1][0].power === maxPower);
            let cards = scorched.reduce((a, p) => a.concat(p[1].map(u => [p[0], u])), []);

            await Promise.all(cards.map(async u => {
                if (u[1] && typeof u[1].animate === "function") {
                    await u[1].animate("scorch", true, false);
                }
            }));
            
            for (let i = 0; i < cards.length; i++) {
                let pair = cards[i];
                if (pair[1] && pair[0]) {
                    await board.toGrave(pair[1], pair[0]);
                }
            }
            await sleep(400);
            board.updateScores();
        }
    },

    scorch_c: {
        name: "Scorch Close",
        description: "Destroy your enemy's strongest Close Combat unit(s) if the combined strength of all his or her Close Combat units is 10 or more. ",
        placed: async (card) => await board.getRow(card, "close", card.holder.opponent()).scorch()
    },
    scorch_r: {
        name: "Scorch Ranged",
        description: "Destroy your enemy's strongest Ranged Combat unit(s) if the combined strength of all his or her Ranged Combat units is 10 or more. ",
        placed: async (card) => await board.getRow(card, "ranged", card.holder.opponent()).scorch()
    },
    scorch_s: {
        name: "Scorch Siege",
        description: "Destroys your enemy's strongest Siege Combat unit(s) if the combined strength of all his or her Siege Combat units is 10 or more. ",
        placed: async (card) => await board.getRow(card, "siege", card.holder.opponent()).scorch()
    },
    cull: {
        name: "Cull",
        description: "Kills the weakest card(s) on the battlefield.",
        activated: async card => {	
            if (card && card.key === "spe_cull") {
                await factions["velen"].factionAbilityAction ? null : null; 
                if (typeof ability_dict !== "undefined" && ability_dict["cull"] && typeof ability_dict["cull"].placed === "function") {
                    await ability_dict["cull"].placed(card);
                } else {
                    await factions["velen"].factionAbilityAction ? null : null;
                }
                if (typeof board !== "undefined" && board.toGrave) {
                    await board.toGrave(card, card.holder.hand);
                }
            } else {
                if (card && typeof card.placed === "function") {
                    await card.placed(card);
                }
            }
        },
        placed: async (card, row) => {
            if (!card || !card.holder || card.isLocked() || (typeof game !== "undefined" && game.scorchCancelled)) return;
            
           
            if (card.key === "spe_cull") {
                if (row !== undefined && row.cards) {
                    row.cards.splice(row.cards.indexOf(card), 1);
                }
                
                let allUnits = [];
                if (typeof board !== "undefined" && board.row) {
                    for (let r of board.row) {
                        if (r && typeof r.isShielded === "function" && r.isShielded()) continue;
                        if (r && r.cards) {
                            for (let u of r.cards) {
                                if (u && typeof u.isUnit === "function" && u.isUnit() && !u.hero && u !== card) {
                                    allUnits.push([r, u]);
                                }
                            }
                        }
                    }
                }
                
                if (row !== undefined && row.cards) {
                    row.cards.push(card);
                }
                if (allUnits.length === 0) return;
                
                let minPower = Math.min(...allUnits.map(u => u[1].power), Infinity);
                if (minPower === Infinity) return;
                
                let cardsToKill = allUnits.filter(u => u[1].power === minPower);
                if (cardsToKill.length === 0) return;
                
                if (typeof Promise !== "undefined" && Promise.all) {
                    await Promise.all(cardsToKill.map(async u => { if (u && u[1] && typeof u[1].animate === "function") await u[1].animate("cull", true, false); }));
                    await Promise.all(cardsToKill.map(async u => { if (u && u[1] && u[0] && typeof board.toGrave === "function") await board.toGrave(u[1], u[0]); }));
                }
                
                if (typeof board !== "undefined" && (board.updateScores || board.updateScore)) {
                    if (board.updateScores) board.updateScores(); else board.updateScore();
                }
                return; 
            }
                        
            let allUnitsUnit = [];
            if (typeof board !== "undefined" && board.row) {
                for (let r of board.row) {
                    if (r && typeof r.isShielded === "function" && r.isShielded()) continue;
                    if (r && r.cards) {
                        for (let u of r.cards) {
                           
                            if (u && typeof u.isUnit === "function" && u.isUnit() && !u.hero && u !== card) {
                                allUnitsUnit.push([r, u]);
                            }
                        }
                    }
                }
            }
            
            if (allUnitsUnit.length === 0) return;
            
            let minPowerUnit = Math.min(...allUnitsUnit.map(u => u[1].power), Infinity);
            if (minPowerUnit === Infinity) return;
            
            let cardsToKillUnit = allUnitsUnit.filter(u => u[1].power === minPowerUnit);
            if (cardsToKillUnit.length === 0) return;
            
            if (typeof Promise !== "undefined" && Promise.all) {
                await Promise.all(cardsToKillUnit.map(async u => { if (u && u[1] && typeof u[1].animate === "function") await u[1].animate("cull", true, false); }));
                await Promise.all(cardsToKillUnit.map(async u => { if (u && u[1] && u[0] && typeof board.toGrave === "function") await board.toGrave(u[1], u[0]); }));
            }
            
            if (typeof board !== "undefined" && (board.updateScores || board.updateScore)) {
                if (board.updateScores) board.updateScores(); else board.updateScore();
            }
        }
    },

     agile: {
        name: "Agile",
        description: "Can be placed in either the Close Combat or the Ranged Combat row. Cannot be moved once placed. "
    },
    agile_cr: {
        name: "Agile Close/Ranged",
        description: "Can be placed in either the Close Combat or the Ranged Combat row. Cannot be moved once placed. "
    },
    agile_cs: {
        name: "Agile Close/Siege",
        description: "Can be placed in either the Close Combat or the Siege Combat row. Cannot be moved once placed. "
    },
    agile_rs: {
        name: "Agile Ranged/Siege",
        description: "Can be placed in either the Ranged Combat or the Siege Combat row. Cannot be moved once placed. "
    },
    agile_crs: {
        name: "Agile Close/Ranged/Siege",
        description: "Can be placed in any combat row. Cannot be moved once placed. "
    },
    muster: {
        name: "Muster",
        description: "Find any cards with the same name in your deck and play them instantly. ",
        placed: async (card) => {
            if (card.isLocked())
                return;
            let pred = c => c.target === card.target;
            let units = card.holder.hand.getCards(pred).map(x => [card.holder.hand, x])
                .concat(card.holder.deck.getCards(pred).map(x => [card.holder.deck, x]));
            if (units.length === 0)
                return;
            await card.animate("muster");
            if (card.row.includes("agile")) {
                await Promise.all(units.map(async p => await board.addCardToRow(p[1], card.currentLocation, p[1].holder, p[0])));
            } else {
                await Promise.all(units.map(async p => await board.addCardToRow(p[1], p[1].row, p[1].holder, p[0])));
            }
        }
    },
    spy: {
        name: "Spy",
        description: "Place on your opponent's battlefield (counts towards your opponent's total) and draw 2 cards from your deck.",
        description_toussaint: "Place on your opponent's battlefield. Draw 3 cards from your deck. Keep one of them in your hand and shuffle the other two into the deck.",
        placed: async (card) => {
            if (!card || card.isLocked()) return;
            
            await card.animate("spy");
            
            if (card.faction === "toussaint") {
                let cards = { cards: card.holder.deck.cards.slice(0, 3) };
                let targetCard = null;
                if (card.holder.controller instanceof ControllerAI) {
                    targetCard = card.holder.controller.getHighestWeightCard(cards.cards);
                } else {
                    try { Carousel.curr.cancel(); } catch (err) {}
                    await ui.queueCarousel(cards, 1, (c, i) => targetCard = c.cards[i], c => true, true, false, getUIText("ab_spy_toussaint_choose", "Choose the card to draw and keep"));
                }
                cards.cards.forEach(c => {
                    if (c === targetCard) {
                        board.toHand(c, card.holder.deck);
                    } else {
                        card.holder.deck.removeCard(c);
                        card.holder.deck.addCard(c);
                    }
                });
            } else {
                for (let i = 0; i < 2; i++) {
                    if (card.holder.deck && card.holder.deck.cards && card.holder.deck.cards.length > 0) {
                        if (card.holder.capabilities["drawOPdeck"] > 0 && !(card.holder.controller instanceof ControllerAI)) {
                            let d = await ui.popup(
                                getUIText("ab_own_deck_btn", "Own deck [E]"), (p) => p.choice = card.holder.deck,
                                getUIText("ab_op_deck_btn", "Opponent's deck [Q]"), (p) => {
                                    p.choice = card.holder.opponent().deck;
                                    card.holder.capabilities["drawOPdeck"] -= 1;
                                },
                                getUIText("ab_choose_deck_title", "Choose deck to draw from"),
                                getUIText("ab_spy_draw_deck_desc", "From which deck to draw the next card, your own or the opponent's deck ({n} left in this battle)?", { n: card.holder.capabilities["drawOPdeck"] })
                            );
                            await d.draw(card.holder.hand);
                        } else {
                            await card.holder.deck.draw(card.holder.hand);
                        }
                    }
                }
            }
            
            const victimPlayer = card.holder.opponent();
            
            if (victimPlayer) {
                let hasSigismund2 = false;
                                
                if (victimPlayer.leader) {
                    let ld = victimPlayer.leader;
                    if (ld.key === "novigrad_sigismund2" || ld.id === "novigrad_sigismund2" || ld.filename === "novigrad_sigismund2" || ld.ability === "novigrad_sigismund2") {
                        hasSigismund2 = true;
                    }
                    if (!hasSigismund2 && ld.abilities && (ld.abilities.includes("novigrad_sigismund2") || ld.abilities.includes("novigrad_sigismund2"))) {
                        hasSigismund2 = true;
                    }
                }
                
                if (!hasSigismund2 && typeof victimPlayer.getAllRowCards === "function") {
                    hasSigismund2 = victimPlayer.getAllRowCards().some(c => c && c.abilities && (c.abilities.includes("novigrad_sigismund2") || c.ability === "novigrad_sigismund2"));
                }
                
                if (hasSigismund2 && victimPlayer.deck && victimPlayer.deck.cards && victimPlayer.deck.cards.length > 0) {
                    await sleep(400); 
                    if (typeof victimPlayer.draw === "function") {
                        await victimPlayer.draw(1);
                    } else if (typeof victimPlayer.deck.draw === "function") {
                        await victimPlayer.deck.draw(victimPlayer.hand);
                    }
                    
                    if (typeof victimPlayer.updateHandCount === "function") {
                        victimPlayer.updateHandCount();
                    } else if (typeof board !== "undefined" && board.updateLeader === "function") {
                        board.updateLeader();
                    }
                }
            }

            card.holder = card.holder.opponent();
            
            if (typeof board !== "undefined" && (board.updateScores || board.updateScore)) {
                if (board.updateScores) board.updateScores(); else board.updateScore();
            }
        }
    },

    medic: {
        name: "Medic",
        description: "Choose one card from your discard pile and play it instantly (no Heroes or Special Cards). ",
        placed: async (card) => {
            if (card.isLocked() || (card.holder.grave.findCards(c => c.isUnit()) <= 0))
                return;
            let grave = board.getRow(card, "grave", card.holder);
            let respawns = [];
            if (game.randomRespawn) {
                for (var i = 0; i < game.medicCount; i++) {
                    if (card.holder.grave.findCards(c => c.isUnit()).length > 0) {
                        let res = grave.findCardsRandom(c => c.isUnit())[0];
                        grave.removeCard(res);
                        grave.addCard(res);
                        await res.animate("medic");
                        await res.autoplay(grave);
                    }
                }
                return;
            } else if (card.holder.controller instanceof ControllerAI) {
                for (var i = 0; i < game.medicCount; i++) {
                    if (card.holder.grave.findCards(c => c.isUnit()).length > 0) {
                        let res = card.holder.controller.medic(card, grave);
                        grave.removeCard(res);
                        grave.addCard(res);
                        await res.animate("medic");
                        await res.autoplay(grave);
                    }
                }
                return;
            }

            //Player can't pick more cards than what's actually available in the graveyard
            let cardPicks = Math.min(game.medicCount, card.holder.grave.findCards(c => c.isUnit()).length);
            await ui.queueCarousel(card.holder.grave, cardPicks, (c, i) => respawns.push({
                card: c.cards[i]
            }), c => c.isUnit(), true);
            await Promise.all(respawns.map(async wrapper => {
                let res = wrapper.card;
                grave.removeCard(res);
                grave.addCard(res);
                await res.animate("medic");
                await res.autoplay(grave);
            }));
        }
    },
    morale: {
        name: "Morale Boost",
        description: "Adds +1 to all units in the row (excluding itself). ",
        placed: async card => await card.animate("morale"),
        effectAfterMove: true
    },
    bond: {
        name: "Tight Bond",
        description: "Place next to a card with the same name to double the strength of both cards. ",
        placed: async card => {
            if (card.isLocked())
                return;
            let bonds = card.currentLocation.findCards(c => c.target === card.target).filter(c => c.abilities.includes("bond")).filter(c => !c.isLocked());
            if (bonds.length > 1)
                await Promise.all(bonds.map(c => c.animate("bond")));
        },
        effectAfterMove: true
    },
    avenger: {
        name: "Avenger",
        description: "When this card is removed from the battlefield, it summons a powerful new Unit Card to take its place. ",
        removed: async (card) => {
            if (game.over || game.roundHistory.length > 2 || card.isLocked())
                return;
            // Some avengers are related to muster and should trigger it, if not already in deck
            if (card_dict[card.target]["ability"].includes("muster") && (card.holder.deck.findCards(c => c.key === card.target).length === 0 && card.holder.hand.findCards(c => c.key === card.target).length === 0)) {
                for (let i = 0; i < card_dict[card.target]["count"]; i++) {
                    let avenger = new Card(card.target, card_dict[card.target], card.holder);
                    avenger.removed.push(() => setTimeout(() => avenger.holder.grave.removeCard(avenger), 2000));
                    if (card.target != card.key)
                        await board.addCardToRow(avenger, avenger.row, card.holder);
                }
            } else if (card.target === card.key) {
                await board.moveTo(card, card.row, card.holder.grave);
            } else {
                let avenger;
                // If one copy at least in hand or deck, use it instead of creating a duplicate
                if (card.holder.deck.findCards(c => c.key === card.target).length) {
                    avenger = card.holder.deck.findCard(c => c.key === card.target);
                    await board.moveTo(avenger, avenger.row, card.holder.deck);
                } else if (card.holder.hand.findCards(c => c.key === card.target).length) {
                    avenger = card.holder.hand.findCard(c => c.key === card.target);
                    await board.moveTo(avenger, avenger.row, card.holder.hand);
                } else {
                    avenger = new Card(card.target, card_dict[card.target], card.holder);
                    await board.addCardToRow(avenger, avenger.row, card.holder);
                    if (card.target != card.key)
                        avenger.removed.push(() => setTimeout(() => avenger.holder.grave.removeCard(avenger), 2000));
                }
            }

        },
        weight: (card) => {
            if (game.roundHistory.length > 2)
                return 1;
            return Number(card_dict[card.target]["strength"]);
        }
    },
    cintra_slaughter: {
        name: "Slaughter of Cintra",
        description: "When using the Slaugther of Cintra special card, destroy all units on your side of the board having the Slaughter of Cintra ability then draw as many cards as units destroyed.",
        activated: async card => {
            let targets = board.row.map(r => [r, r.findCards(c => c.abilities.includes("cintra_slaughter")).filter(c => c.holder === card.holder).filter(c => !c.isLocked())]);
            let cards = targets.reduce((a, p) => a.concat(p[1].map(u => [p[0], u])), []);
            let nb_draw = cards.length;
            await Promise.all(cards.map(async u => await u[1].animate("scorch", true, false)));
            await Promise.all(cards.map(async u => await board.toGrave(u[1], u[0])));
            await board.toGrave(card, card.holder.hand);

            for (let i = 0; i < nb_draw; i++) {
                if (card.holder.deck.cards.length > 0)
                    await card.holder.deck.draw(card.holder.hand);
            }
        },
        weight: (card) => 30
    },
    foltest_king: {
        description: "Pick an Impenetrable Fog or Torrential Rain card from your deck and play it instantly.",
        activated: async card => {
            let fog = card.holder.deck.findCard(c => c.key === "spe_fog");
            let rain = card.holder.deck.findCard(c => c.key === "spe_rain");
            let c = null;
            if (fog && !rain) {
                c = fog;
            } else if (rain && !fog) {
                c = rain;
            } else if (rain && fog) {
                // If both weather cards are available, let the user choose
                if (!(card.holder.controller instanceof ControllerAI)) {
                    c = await ui.popup(
                        getUIText("ab_foltest_fog_btn", "Impenetrable Fog [E]"), (p) => p.choice = fog,
                        getUIText("ab_foltest_rain_btn", "Torrential Rain [Q]"), (p) => p.choice = rain,
                        getUIText("ab_foltest_weather_title", "Choose a weather card to play"),
                        getUIText("ab_foltest_weather_desc", "Which weather card to play? Impenetrable Fog or Torrential Rain?")
                    );
                } else {
                    if (card.holder.controller.weightWeatherFromDeck(card, "fog") >= card.holder.controller.weightWeatherFromDeck(card, "rain")) {
                        c = fog;
                    } else {
                        c = rain;
                    }
                }
            }
            if (c) {
                tocar("leader", false);
                await c.autoplay(card.holder.deck);
            }
        },
        weight: (card, ai) => Math.max(ai.weightWeatherFromDeck(card, "fog"), ai.weightWeatherFromDeck(card, "rain"))
    },
       foltest_lord: {
        description: "Clear any weather effects (resulting from Biting Frost, Torrential Rain or Impenetrable Fog cards) in play.",
        activated: async () => {
            let cineOverlay = document.createElement("div");
            cineOverlay.className = "sunlight-overlay-cinema";

            let solarBeam = document.createElement("div");
            solarBeam.className = "sunlight-beam-wave";

            cineOverlay.appendChild(solarBeam);
            document.body.appendChild(cineOverlay);

            setTimeout(() => {
                if (cineOverlay) cineOverlay.remove();
            }, 2000);

            tocar("leader", false);
            await sleep(500);
            
            if (typeof board !== "undefined" && board.row) {
                board.row.forEach(r => {
                    if (r) {
                        if (r.effects) {
                            r.effects.weather = false;
                            r.effects.weather_type = "";
                        }
                        r.weather = false;
                        r.weather_type = "";
                        
                        if (typeof r.removeOverlay === "function") {
                            r.removeOverlay("frost");
                        }
                    }
                });
            }

            if (typeof weather !== "undefined" && typeof weather.clearWeather === "function") {
                await weather.clearWeather();
            }

            if (typeof board !== "undefined") {
                if (board.updateScores) board.updateScores(); else if (board.updateScore) board.updateScore();
            }
        },
        weight: (card, ai) => ai.weightCard(card_dict["spe_clear"])
    },


    foltest_siegemaster: {
        description: "Doubles the strength of all your Siege units (unless a Commander's Horn is also present on that row).",
        activated: async card => {
        tocar("leader", false);
        await board.getRow(card, "siege", card.holder).leaderHorn(card);
    },
        weight: (card, ai) => ai.weightHornRow(card, board.getRow(card, "siege", card.holder))
    },
    foltest_steelforged: {
		description: "Destroy your enemy's strongest Siege unit(s) if the combined strength of all his or her Siege units is 10 or more.",
		activated: async card => {
 tocar("leader", false);
await ability_dict["scorch_s"].placed(card);
},
		weight: (card, ai, max) => ai.weightScorchRow(card, max, "siege")
	},
    foltest_son: {
        description: "Destroy your enemy's strongest Ranged Combat unit(s) if the combined strength of all his or her Ranged Combat units is 10 or more.",
        activated: async card => { 
 tocar("leader", false);
await ability_dict["scorch_r"].placed(card);
},
        weight: (card, ai, max) => ai.weightScorchRow(card, max, "ranged")
    },
    emhyr_imperial: {
        description: "Draw an opponent's discarded non-hero unit into your hand. Then put any card from your hand on the bottom of your deck.",
        activated: async card => {
            let opcards = { cards: card.holder.opponent().grave.cards.filter(c => c.isUnit()) };
            let owncards = { cards: card.holder.hand.cards };
            let drawCard = null, targetCard = null;

            if (opcards.cards.length > 0 && owncards.cards.length > 0) {
                if (card.holder.controller instanceof ControllerAI) {
                    let drawCard = card.holder.controller.medic(card, card.holder.opponent().grave);
                    // Draw card from OP grave
                    drawCard.holder = card.holder;
                    tocar("leader", false);
                    await board.toHand(drawCard, card.holder.opponent().grave);
                    // Pick lowest card and put it back in the deck
                    targetCard = card.holder.controller.getLowestWeightCard(owncards.cards);
                    await board.toDeck(targetCard, card.holder.hand);
                } else {
                    await ui.queueCarousel(opcards, 1, (c, i) => drawCard = c.cards[i], c => c.isUnit(), true, false, getUIText("ab_which_card_draw", "Which card to draw?"));
                    // Draw card from OP grave
                    drawCard.holder = card.holder;
                    tocar("leader", false);
                    await board.toHand(drawCard, card.holder.opponent().grave);
                    // Pick card to put back into deck
                    await ui.queueCarousel(owncards, 1, (c, i) => targetCard = c.cards[i], c => true, true, false, getUIText("ab_which_card_back_deck", "Which card to put back into the deck?"));
                    await board.toDeck(targetCard, card.holder.hand);
                }
            } else {
                return false;
            }
        },
        weight: (card, ai) => {
            let data = ai.countCards(card.holder.opponent().grave);
            let bestCard = card.holder.opponent().grave.cards
                .filter(c => c.isUnit())
                .sort((a, b) => b.power - a.power)[0];

            if (!bestCard) return 0;
            return data.spy.length ? 50 : data.medic.length ? 15 : bestCard.power;
        }
    },
    emhyr_emperor: {
        description: "Look at 4 random cards in your opponent's hand. Choose one. Opponent must play this card on his next turn (if he does not fold).",
        activated: async card => {
            let container = new CardContainer();
            container.cards = card.holder.opponent().hand.findCardsRandom(() => true, 4);
            try {
                Carousel.curr.cancel();
            } catch (err) { }
            let targetCard = null;
            // AI choses card with lowest weight
            if (card.holder.controller instanceof ControllerAI) {
                targetCard = card.holder.opponent().getAIController().getLowestWeightCard(container.cards);
            } else {
                await ui.queueCarousel(container, 1, (c, i) => targetCard = c.cards[i], c => true, true, false, getUIText("ab_emhyr_emperor_next_round", "Which card should your opponent play on the next round?"));
            }
            // Can't force an action if the opponent has already passed
            if (!card.holder.opponent().passed) {
                tocar("leader", false);
                card.holder.opponent().forcedActions.push(targetCard);
            }
        },
        weight: card => {
            if (card.holder.opponent().hand.cards.length > 6 || card.holder.opponent().hand.cards.length < 4) {
                return 10;
            }
            return 20;
        }
    },
    emhyr_whiteflame: {
        description: "Passive: When using Spies or Emissaries, you may draw cards from your opponent's deck instead of your own (max 3 cards per battle).",
        placed: card => {
            card.holder.disableLeader();
            card.holder.capabilities["drawOPdeck"] = 3;
        }
    },
    emhyr_relentless: {
        description: "Destroy one unit or hero card on your battlefield. Then draw any one Spy or Emissary card from your deck into your hand.",
        activated: async card => {
            // Select own cards on the board
            let owncards = {
                cards: card.holder.getAllRowCards().filter(c => c.isUnit() || c.hero)
            };
            let spyCards = {
                cards: card.holder.deck.cards.filter(c => c.abilities.includes("spy") || c.abilities.includes("emissary"))
            };
            if (owncards.cards.length === 0 || spyCards.cards.length === 0)
                return false;

            let targetCard = null;
            let drawCard = null;
            if (card.holder.controller instanceof ControllerAI) {
                targetCard = owncards.cards.sort((a, b) => a.power - b.power)[0]; // AI takes weakest card
                drawCard = spyCards.cards.sort((a, b) => a.power - b.power)[0]; // AI takes weakest spy card
            } else {
                try {
                    Carousel.curr.cancel();
                } catch (err) { }
                await ui.queueCarousel(owncards, 1, (c, i) => targetCard = c.cards[i], c => true, true, false, getUIText("ab_which_card_destroy", "Which card to destroy?"));
                await ui.queueCarousel(spyCards, 1, (c, i) => drawCard = c.cards[i], c => true, true, false, getUIText("ab_which_spy_draw", "Which Spy/Emissary card to draw?"));
            }

            await board.toGrave(targetCard, board.getRow(targetCard, targetCard.row, targetCard.holder));
            tocar("leader", false);
            await board.toHand(drawCard, card.holder.deck);
        },
        weight: (card, ai, max, data) => {
            let owncards = {
                cards: card.holder.getAllRowCards().filter(c => c.isUnit() || c.hero)
            };
            let spyCards = {
                cards: card.holder.deck.cards.filter(c => c.abilities.includes("spy") || c.abilities.includes("emissary"))
            };
            if (owncards.cards.length === 0 || spyCards.cards.length === 0)
                return 0;
            let weakestCard = owncards.cards.sort((a, b) => a.power - b.power)[0];
            if (weakestCard.power <= 7) {
                return 15;
            }
            return 0;
        }
    },
    emhyr_invader: {
        description: "Play a unit or hero card from each player's discard pile onto their respective side of the field.",
        activated: async card => {
            let opcards = { cards: card.holder.opponent().grave.cards.filter(c => c.isUnit() || c.hero) };
            let owncards = { cards: card.holder.grave.cards.filter(c => c.isUnit() || c.hero) };

            if (opcards.cards.length > 0) {
                if (card.holder.controller instanceof ControllerAI) {
                    // Pick weakest card from OP grave and play it
                    let c = card.holder.opponent().getAIController().getLowestWeightCard(opcards.cards);
                    card.holder.opponent().grave.removeCard(c);
                    card.holder.opponent().grave.addCard(c);
                    tocar("leader", false);
                    await c.autoplay(card.holder.opponent().grave);
                    if (owncards.cards.length > 0) {
                        // Pick best card from own grave and play it
                        c = card.holder.controller.getHighestWeightCard(owncards.cards);
                        card.holder.grave.removeCard(c);
                        card.holder.grave.addCard(c); 
                        await c.autoplay(card.holder.grave);
                    }
                } else {
                    let op_card = null, own_card = null;
                    let backup_mode = game.mode;
                    game.mode = 3; // Briefly set as PvP to be able to intereact with the opponent's board
                    await ui.queueCarousel(opcards, 1, (c, i) => op_card = c.cards[i], c => true, true, false, getUIText("ab_which_op_grave_restore", "Which opponent card to restore from the grave?"));
                    // Move from grave to hand
                    card.holder.opponent().grave.removeCard(op_card);
                    card.holder.opponent().hand.addCard(op_card);
                    tocar("leader", false);
                    // Enable board interaction - Force to select a destination
                    ui.showPreviewVisuals(op_card);
                    document.getElementById("click-background").classList.add("noclick");
                    card.holder.hand.cards.forEach(c => c.elem.classList.add("noclick"));
                    ui.setSelectable(op_card, true);
                    game.mode = backup_mode;
                    // When play OP card, don't end the turn but switch to the other card selection
                    if (owncards.cards.length > 0) {
                        card.holder.opponent().endturn_action = async () => {
                            card.holder.opponent().endturn_action = null;
                            await ui.queueCarousel(owncards, 1, (c, i) => own_card = c.cards[i], c => true, true, false, getUIText("ab_which_own_grave_restore", "Which card to restore from your grave?"));
                            // Move from grave to hand
                            card.holder.grave.removeCard(own_card);
                            card.holder.hand.addCard(own_card);
                            // Enable board interaction - Force to select a destination
                            ui.showPreviewVisuals(own_card);
                            document.getElementById("click-background").classList.add("noclick");
                            card.holder.hand.cards.forEach(c => c.elem.classList.add("noclick"));
                            ui.setSelectable(own_card, true);
                            ui.enablePlayer(true);
                        };
                    }
                    // Prevent the end of turn while selecting cards
                    card.holder.endturn_action = async () => {
                        card.holder.endturn_action = null;
                    }
                    ui.enablePlayer(true);
                }
            }
        },
        weight: (card, ai, max, data) => {
            let opcards = { cards: card.holder.opponent().grave.cards.filter(c => c.isUnit() || c.hero) };
            let owncards = { cards: card.holder.grave.cards.filter(c => c.isUnit() || c.hero) };

            if (opcards.cards.length == 0 || owncards.cards.length == 0)
                return 0;
            return Math.max(0, card.holder.controller.getHighestWeightCard(owncards.cards).power - card.holder.opponent().getAIController().getLowestWeightCard(opcards.cards).power)
        }
    },

    eredin_bringer_of_death: {
        name: "Eredin : Bringer of Death",
        description: "Restore a unit card from your discard pile to your hand.",
        activated: async card => {
            let newCard;
            if (card.holder.controller instanceof ControllerAI) {
                newCard = card.holder.controller.medic(card, card.holder.grave);
            } else {
                try {
                    Carousel.curr.exit();
                } catch (err) { }
                await ui.queueCarousel(card.holder.grave, 1, (c, i) => newCard = c.cards[i], c => c.isUnit(), false, false);
            }
            if (newCard) {
tocar("leader", false);
                await board.toHand(newCard, card.holder.grave);
}
        },
        weight: (card, ai, max, data) => ai.weightMedic(data, 0, card.holder)
    },
    eredin_destroyer: {
        description: "Discard 2 cards and draw 1 card of your choice from your deck.",
        activated: async (card) => {
            let hand = board.getRow(card, "hand", card.holder);
            let deck = board.getRow(card, "deck", card.holder);
            if (!(card.holder.controller instanceof ControllerAI)) {
				if (!hand || hand.cards.length < 2) {
					tocar("menu_buy", false); 
					ui.enablePlayer(true);    					return;                   
				}
			}

if (card.holder.controller instanceof ControllerAI) {
                let cards = card.holder.controller.discardOrder(card, card.holder.hand, true).splice(0, 2).filter(c => c.basePower < 7);
                await Promise.all(cards.map(async c => await board.toGrave(c, card.holder.hand)));
 tocar("leader", false);                
card.holder.deck.draw(card.holder.hand);
                return;
            } else {
                try {
                    Carousel.curr.exit();
                } catch (err) { }
            }
            await ui.queueCarousel(hand, 2, (c, i) => board.toGrave(c.cards[i], c), () => true);
 tocar("leader", false);
            await ui.queueCarousel(deck, 1, (c, i) => board.toHand(c.cards[i], deck), () => true, true);
        },
        weight: (card, ai) => {
            let cards = ai.discardOrder(card, card.holder.hand, true).splice(0, 2).filter(c => c.basePower < 7);
            if (cards.length < 2)
                return 0;
            return cards[0].abilities.includes("muster") ? 50 : 25;
        }
    },
    eredin_king: {
        description: "Pick any weather card from your deck and play it instantly.",
        activated: async card => {
tocar("leader", false);
            let deck = board.getRow(card, "deck", card.holder);
            if (card.holder.controller instanceof ControllerAI) {
                await ability_dict["eredin_king"].helper(card).card.autoplay(card.holder.deck);
            } else {
                try {
                    Carousel.curr.cancel();
                } catch (err) { }
                await ui.queueCarousel(deck, 1, (c, i) => board.toWeather(c.cards[i], deck), c => c.faction === "weather", true);
            }
        },
        weight: (card, ai, max) => ability_dict["eredin_king"].helper(card).weight,
        helper: card => {
            let weather = card.holder.deck.cards.filter(c => c.row === "weather").reduce((a, c) => a.map(c => c.name).includes(c.name) ? a : a.concat([c]), []);

            let out, weight = -1;
            weather.forEach(c => {
                let w = card.holder.controller.weightWeatherFromDeck(c, c.abilities[0]);
                if (w > weight) {
                    weight = w;
                    out = c;
                }
            });
            return {
                card: out,
                weight: weight
            };
        }
    },
    eredin_treacherous: {
        description: "Doubles the strength of all spy cards (affects both players).",
        gameStart: () => game.spyPowerMult = 2
    },
    francesca_queen: {
        description: "Destroy your enemy's strongest Close Combat unit(s) if the combined strength of all his or her Close Combat units is 10 or more.",
        activated: async card => { 
        tocar("leader", false);
await ability_dict["scorch_c"].placed(card);
},
        weight: (card, ai, max) => ai.weightScorchRow(card, max, "close")
    },
    francesca_beautiful: {
        description: "Doubles the strength of all your Ranged Combat units (unless a Commander's Horn is also present on that row).",
        activated: async card => {
        tocar("leader", false);
await board.getRow(card, "ranged", card.holder).leaderHorn(card);
},
        weight: (card, ai) => ai.weightHornRow(card, board.getRow(card, "ranged", card.holder))
    },
    francesca_daisy: {
        description: "At the start of the game, draw 13 cards. Choose 2 and shuffle them into your deck to start with an 11-card hand.",
        placed: card => game.gameStart.push(() => {
            card.holder.disableLeader();
            for (var i = 0; i < 3; i++) {
                card.holder.deck.draw(card.holder.hand);
            }
            return true;
        })
    },
francesca_pureblood: {
    description: "Choose 3 or less unit and/or hero cards, which lie on the opponent's battlefield. Move these cards to any other opponent's row (rows).",
    activated: async card => {
        tocar("leader", false);
        if (card.holder.controller instanceof ControllerAI) {
            for (var i = 0; i < 3; i++) {
                let action = card.holder.controller.weightAllCardsRowChanges(card.holder.opponent(), false);
                if (action && action.card && action.row) {
                    await board.moveToNoEffects(action.card, action.row, action.card.currentLocation);
                }
            }
        } else {
            card.holder.endTurnAfterAbilityUse = false;
            ui.enableBoardRearrangement(card.holder.opponent(), 3);
        }
    },
    weight: (card, ai) => {
        if (card.holder.opponent().getAllRowCards().length < 3) return 0;
        return ai.weightAllCardsRowChanges(card.holder.opponent(), false).slice(0, 3).reduce((t, v) => t - v.score, 0);
    }
},

francesca_hope: {
    description: "Choose 4 or less unit and/or hero cards, which lie on your battlefield. Move these cards to your any other row (rows).",
    activated: async card => {
        tocar("leader", false);
        if (card.holder.controller instanceof ControllerAI) {
            for (var i = 0; i < 4; i++) {
                let action = card.holder.controller.weightAllCardsRowChanges(card.holder, true);
                if (action && action.card && action.row) {
                    await board.moveToNoEffects(action.card, action.row, action.card.currentLocation);
                }
            }
        } else {
            card.holder.endTurnAfterAbilityUse = false;
            ui.enableBoardRearrangement(card.holder, 4);
        }
    },
    weight: (card, ai) => {
        if (card.holder.getAllRowCards().length < 4) return 0;
        return ai.weightAllCardsRowChanges(card.holder, true).slice(0, 4).reduce((t, v) => t + v.score, 0);
    }
},

    crach_an_craite: {
        description: "Shuffle all cards from each player's graveyard back into their decks. You can keep one of the cards in the graveyard.",
        activated: async card => {
            let targetCard = null;
            if (card.holder.controller instanceof ControllerAI) {
                let medics = card.holder.hand.findCard(c => c.abilities.includes("medic"));
                if (medics !== undefined) {
                    let spies = card.holder.grave.findCard(c => c.abilities.includes("spy"));
                    if (spies !== undefined) {
                        targetCard = spies;
                    } else {
                        targetCard = card.holder.controller.getHighestWeightCard(card.holder.grave.cards);
                    }
                }
            } else {
                let c = await ui.popup(
                    getUIText("ab_crach_keep_btn", "Keep a card [E]"), (p) => p.choice = true,
                    getUIText("ab_crach_shuffle_btn", "Shuffle them all [Q]"), (p) => p.choice = false,
                    getUIText("ab_crach_title", "Keep one card in the grave?"),
                    getUIText("ab_crach_desc", "Would you like to select a card to keep in your graveyard?")
                );
                if (c) {
                    try {
                        Carousel.curr.cancel();
                    } catch (err) { }
                    await ui.queueCarousel(card.holder.grave, 1, (c, i) => targetCard = c.cards[i], c => true, true);
                }
            }
            tocar("leader", false);
            Promise.all(card.holder.grave.cards.filter(c => c !== targetCard).map(c => board.toDeck(c, card.holder.grave)));
            await Promise.all(card.holder.opponent().grave.cards.map(c => board.toDeck(c, card.holder.opponent().grave)));
        },
        weight: (card, ai, max, data) => {
            if (game.roundCount < 2)
                return 0;
            let medics = card.holder.hand.findCard(c => c.abilities.includes("medic"));
            if (medics !== undefined)
                return 0;
            let spies = card.holder.hand.findCard(c => c.abilities.includes("spy"));
            if (spies !== undefined)
                return 0;
            if (card.holder.hand.findCard(c => c.abilities.includes("decoy")) !== undefined && (data.medic.length || data.spy.length && card.holder.deck.findCard(c => c.abilities.includes("medic")) !== undefined))
                return 0;
            return 15;
        }
    },

    king_bran: {
        description: "Once per game, at the start of any round: draw a Skellige Storm from your deck. This round, halve all weather effects on your cards.",
        placed: card => {
            card.holder.disableLeader();
            game.roundStart.push(async () => {
                let activate = false;
                if (card.holder.controller instanceof ControllerAI) {
                    let rand = randomInt(1);
                    if (rand > 0 || game.roundCount > 2) {
                        activate = true;
                    }
                } else {
                    activate = await ui.popup(
                        getUIText("ab_bran_yes_btn", "Bring the Storm [E]"), (p) => p.choice = true,
                        getUIText("ab_bran_no_btn", "Maybe later [Q]"), (p) => p.choice = false,
                        getUIText("ab_bran_title", "Bring the Skellige Storm?"),
                        getUIText("ab_bran_desc", "Would you like to draw a Skellige Storm card from your deck and halve weather effects over your units?")
                    );
                }
                if (activate) {
                    tocar("leader", false);
                    // Set half weather effect
                    card.holder.getAllRows().forEach(r => r.halfWeather = true);
                    game.roundStart.push(async () => {
                        card.holder.getAllRows().forEach(r => r.halfWeather = false);
                        return true;
                    });
                    // Now draw the card
                    let targetCard = card.holder.deck.findCard(c => c.key == "spe_storm");
                    if (targetCard) {
                        await board.toHand(targetCard, card.holder.deck);
                    }
                    return true;
                }
                return false;
            });
        }
    },

    birna: {
    description: "Draw from your deck any card with Mardroeme or Werewolf ability. Units are played immediately, specials are added to your hand.",
    activated: async card => {
        tocar("leader", false);
        let targetCard = null;

        if (card.holder.controller instanceof ControllerAI) {
            let berserkers = card.holder.deck.cards.filter(c => c.abilities.includes("berserker"));
            let mard = card.holder.deck.cards.filter(c => c.abilities.includes("mardroeme"));

            let ownedberserkers = card.holder.hand.cards.filter(c => c.abilities.includes("berserker"))
                .concat(card.holder.getAllRowCards().filter(c => c.abilities.includes("berserker")));

            let ownedmard = card.holder.hand.cards.filter(c => c.abilities.includes("mardroeme"))
                .concat(card.holder.getAllRowCards().filter(c => c.abilities.includes("mardroeme")))
                .concat(card.holder.getAllSpecialRowCards().filter(c => c.abilities.includes("mardroeme")));

            // Selección de carta según lo que falte
            if (ownedberserkers.length > 0 && ownedmard.length == 0 && mard.length > 0) {
                targetCard = mard[0];
            } else if (ownedberserkers.length == 0 && ownedmard.length > 0 && berserkers.length > 0) {
                targetCard = berserkers.sort((a, b) => b.basePower - a.basePower)[0];
            } else if (berserkers.length > 0) {
                targetCard = berserkers.sort((a, b) => b.basePower - a.basePower)[0];
            } else if (mard.length > 0) {
                targetCard = mard[0];
            }

            if (targetCard) {
                // Mover de deck a mano
                card.holder.deck.removeCard(targetCard);
                card.holder.hand.addCard(targetCard);

                if (targetCard.isUnit && targetCard.isUnit()) {
                    let rows = card.holder.getAllRows();
                    let row = rows.find(r => r.key === targetCard.row) || rows[0];
                    if (row) {
                        await card.holder.playCardToRow(targetCard, row, false);
                    }
                }
            }
        } else {
            try {
                Carousel.curr.cancel();
            } catch (err) { }
            await ui.queueCarousel(
                card.holder.deck,
                1,
                (c, i) => targetCard = c.cards[i],
                c => c.abilities.includes("berserker") || c.abilities.includes("mardroeme"),
                true
            );

            if (targetCard) {
                if (targetCard.isUnit && targetCard.isUnit()) {
                    card.holder.selectCardDestination(targetCard, card.holder.deck);
                } else {
                    card.holder.deck.removeCard(targetCard);
                    card.holder.hand.addCard(targetCard);
                }
            }
        }
    },
    weight: (card, ai) => {
        return 10;
    }
},

    madman_lugos: {
        description: "Once per game at the beginning of any round your opponent must show you 2 random cards in his hand. Pick one of them and discard it.",
        placed: card => {
            card.holder.disableLeader();
            game.roundStart.push(async () => {
                let activate = false;
                if (card.holder.controller instanceof ControllerAI) {
                    let rand = randomInt(1);
                    if (rand > 0 || game.roundCount > 2) {
                        activate = true;
                    }
                } else {
                    activate = await ui.popup(
                        getUIText("ab_lugos_yes_btn", "Discard a card [E]"), (p) => p.choice = true,
                        getUIText("ab_lugos_no_btn", "Maybe later [Q]"), (p) => p.choice = false,
                        getUIText("ab_lugos_title", "Discard a card from the hand of the opponent?"),
                        getUIText("ab_lugos_desc", "Would you like to see 2 random cards from the hand of your opponent and discard one of them?")
                    );
                }
                if (activate) {
                    // Get 2 random cards
                    let candidates = { cards: card.holder.opponent().hand.findCardsRandom(c => true, 2) };
                    let targetCard = null;
                    if (card.holder.controller instanceof ControllerAI) {
                        // Lazy approach, not weighting the cards
                        if (candidates.cards.length > 0)
                            targetCard = candidates.cards[0];
                    } else {
                        await ui.queueCarousel(candidates, 1, (c, i) => targetCard = c.cards[i], c => true, true, false, getUIText("ab_which_card_discard", "Which card to discard?"));
                    }
                    if (targetCard) {
                        tocar("leader", false);
                        await board.toGrave(targetCard, card.holder.opponent().hand);
                    }
                    return true;
                }
                return false;
            });
        },
        weight: (card, ai) => {
            if (card.holder.opponent().hand.cards.length < 2 || card.holder.opponent().hand.cards.length > 5)
                return 8;
            return 12;
        }
    },

	holger_blakhand: {
		description: "Set a card's strength up to 10. Resets after round. (2 uses/battle).",
		placed: card => {
			card.holder.disableLeader();
			card.holder.capabilities["cardEdit"] = 2;
			
			game.turnEnd.push(async () => {
				if (card.holder.passed || game.currPlayer !== card.holder || card.holder.getAllRowCards().length == 0)
					return false;
				if (card.holder.capabilities["cardEdit"] < 1)
					return true;
				let activate = false;
				if (card.holder.controller instanceof ControllerAI) {
					if (card.holder.opponent().passed)
						return false;
					let targetCard = null;
					let targetValue = 0;
					let avengers = card.holder.getAllRowCards().filter(c => c.abilities.includes("avenger"));
					if (avengers.length > 0) {
						targetCard = avengers;
						targetValue = 10;
					}
					
					let maxCards = card.holder.getAllRowCards().filter(c => c.isUnit()).reduce((a, c) => (!a.length || a.power < c.power) ? [c] : a.power === c.power ? a.concat([c]) : a, []);
					if (!targetCard && maxCards.length > 0) {
						if (maxCards.length > 1 && maxCards.reduce((a, c) => a += c.power, 0) > 9) {
							targetCard = card.holder.getAllRowCards().filter(c => c.isUnit()).sort((a, b) => a.power - b.power);
							targetValue = 10;
						} else if (maxCards.length == 1 && maxCards.power > 9) {
							targetCard = card.holder.getAllRowCards().filter(c => c.isUnit()).sort((a, b) => a.power - b.power);
							if (targetCard.power < 6) {
								targetValue = 10;
							} else {
								targetCard = maxCards;
								targetValue = 0;
							}
						}
					}
					if (targetCard) {
						if (!targetCard.originalBasePower)
							targetCard.originalBasePower = targetCard.basePower;
						tocar("leader", false);
						targetCard.basePower = targetValue;
						targetCard.temporaryPower = true;
						card.holder.capabilities["cardEdit"] -= 1;
					}
					if (card.holder.capabilities["cardEdit"] < 1)
						return true;
				} else {
					activate = await ui.popup(
						getUIText("ab_holger_yes_btn", "Change a card's strength [E]"), (p) => p.choice = true,
						getUIText("ab_holger_no_btn", "Maybe later [Q]"), (p) => p.choice = false,
						getUIText("ab_holger_title", "Change the strength of a card?"),
						getUIText("ab_holger_desc", "Would you like to change the strength of a card? It will be reset at the end of the round before scoring. (Max 2 uses per battle. Max strength: 10).")
					);
				}
				
				if (activate && !(card.holder.controller instanceof ControllerAI)) {
					tocar("leader", false);				
					let inputPopupMovel = document.getElementById("number-popup-value");
					if (inputPopupMovel) {
						inputPopupMovel.setAttribute("max", "10");
					}

					let botonConfirmarMovel = document.querySelector("#number-popup button");
					if (botonConfirmarMovel) {
						botonConfirmarMovel.onclick = null;
						
						botonConfirmarMovel.onclick = function() {
							if (inputPopupMovel) {
								let valorIngresado = parseInt(inputPopupMovel.value, 10);
								if (!isNaN(valorIngresado) && valorIngresado > 10) {
									inputPopupMovel.value = "10";
								}
								if (!isNaN(valorIngresado) && valorIngresado < 0) {
									inputPopupMovel.value = "0";
								}
							}

							if (typeof NumberValuePopup !== "undefined" && NumberValuePopup.curr) {
								NumberValuePopup.curr.done();
								
								if (inputPopupMovel) inputPopupMovel.setAttribute("max", "999");
								botonConfirmarMovel.onclick = function() { NumberValuePopup.curr.done(); };
							}
						};
					}

					ui.enableCardPowerEdit(card.holder);
					
					setTimeout(() => {
						let cartasModificadas = card.holder.getAllRowCards().filter(c => c.basePower > 10 && c.temporaryPower);
						cartasModificadas.forEach(c => {
							if (c.basePower > 10) {
								c.basePower = 10;
								if (typeof c.update === "function") c.update();
							}
						});
						if (typeof ui !== "undefined" && typeof ui.update === "function") ui.update();
					}, 50);
				}
				return false;
			});
		},
		weight: (card, ai) => {
			let maxCards = card.holder.getAllRowCards().filter(c => c.isUnit()).reduce((a, c) => (!a.length || a.power < c.power) ? [c] : a.power === c.power ? a.concat([c]) : a, []);
			let sum = maxCards.reduce((a, c) => a += c.power, 0);
			if (sum > 9)
				return sum;
			return 0;
		}
	},


    radovid_king_redania: {
        description: "Draw three cards from your deck (excluding special cards, spies, and envoys). Play one of them immediately, shuffle the other two back into the deck.",
        activated: async (card) => {
            if (!card || !card.holder) return;
            const player = card.holder;
            
            if (!player.deck || !player.deck.cards || player.deck.cards.length === 0) return;

            let validUnitsInDeck = player.deck.cards.filter(c => {
                if (!c || typeof c.isUnit !== "function" || !c.isUnit()) return false;
                
                let isSpyOrEnvoy = false;
                if (c.ability === "spy" || c.ability === "ofiri_envoy") isSpyOrEnvoy = true;
                if (c.abilities && (c.abilities.includes("spy") || c.abilities.includes("ofiri_envoy"))) isSpyOrEnvoy = true;
                
                return !isSpyOrEnvoy;
            });
            
            if (validUnitsInDeck.length === 0) return;

            let maxCards = Math.min(3, validUnitsInDeck.length);
            let drawnCards = validUnitsInDeck.slice(0, maxCards);
            
            const tempContainer = new CardContainer();
            drawnCards.forEach(c => {
                if (c) {
                    player.deck.removeCard(c);
                    c.currentLocation = tempContainer;
                    tempContainer.cards.push(c);
                }
            });
            
            let targetCard = null;
            if (player.controller instanceof ControllerAI) {
                if (typeof player.controller.getHighestWeightCard === "function") {
                    targetCard = player.controller.getHighestWeightCard(tempContainer.cards);
                }
                if (!targetCard) targetCard = tempContainer.cards[0]; 
            } else {
                try { Carousel.curr.cancel(); } catch (err) {}
                await ui.queueCarousel(tempContainer, 1, async (container, index) => {
                    targetCard = container.cards[index];
                }, c => true, false, true, getUIText("ab_radovid_play_unit", "Choose a unit to play immediately"));
            }
            
            if (targetCard) {
                tempContainer.removeCard(targetCard);
                targetCard.holder = player;
                tocar("leader", false);
                
                if (player.controller instanceof ControllerAI) {
                    
                    let targetRowName = targetCard.row || "close";
                    
                    if (typeof board !== "undefined" && typeof board.addCardToRow === "function") {
                        await board.addCardToRow(targetCard, targetRowName, player);
                    } else if (typeof board !== "undefined" && typeof board.toRow === "function") {
                        let allRows = player.getAllRows ? player.getAllRows() : [];
                        let filaDestino = Array.isArray(allRows) ? allRows.find(r => r && r.row === targetRowName) : null;
                        if (!filaDestino && board.row) filaDestino = board.row;
                        if (filaDestino) await board.toRow(targetCard, filaDestino);
                    } else {
                        let allRows = player.getAllRows ? player.getAllRows() : [];
                        let filaDestino = Array.isArray(allRows) ? allRows.find(r => r && r.row === targetRowName) : null;
                        if (!filaDestino && board.row) filaDestino = board.row;
                        if (filaDestino) {
                            filaDestino.addCard(targetCard);
                            if (typeof game.addCardElement === "function") game.addCardElement(targetCard);
                            if (typeof targetCard.placed === "function") await targetCard.placed(targetCard, filaDestino);
                        }
                    }
                } else {
                    await player.selectCardDestination(targetCard, player.deck);
                }
                await sleep(400);
            }
            
            while (tempContainer.cards.length > 0) {
                const remainingCard = tempContainer.cards[0];
                if (remainingCard) {
                    tempContainer.removeCard(remainingCard);
                    player.deck.addCard(remainingCard);
                }
            }
            
            if (typeof player.deck.shuffle === "function") {
                player.deck.shuffle();
            }
            
            if (typeof board !== "undefined" && (board.updateScores || board.updateScore)) {
                if (board.updateScores) board.updateScores(); else board.updateScore();
            }
        },
        weight: (card, ai) => {
            if (!ai || !ai.player || !ai.player.deck || !ai.player.deck.cards) return 0;
            let validUnits = ai.player.deck.cards.filter(c => {
                if (!c || typeof c.isUnit !== "function" || !c.isUnit()) return false;
                return c.ability !== "spy" && c.ability !== "ofiri_envoy" && (!c.abilities || (!c.abilities.includes("spy") && !c.abilities.includes("ofiri_envoy")));
            });
            if (validUnits.length === 0) return 0;
            return validUnits.length >= 3 ? 15 : 5;
        }
    },

    radovid_mad_king: {
        description: "Destroy the strongest card on the battlefield (it must be a unit or a hero). If there are several strongest cards, choose and destroy only one of them.",
        activated: async card => {
            let maxCards = card.holder.getAllRowCards().filter(c => c.hero || c.isUnit())
                .concat(card.holder.opponent().getAllRowCards().filter(c => c.hero || c.isUnit()))
                .reduce((a, c) => (!a.length || a[0].power < c.power) ? [c] : a[0].power === c.power ? a.concat([c]) : a, []);
            if (maxCards.length == 0)
                return false;
            let targetCard = null;
            if (card.holder.controller instanceof ControllerAI) {
                let opMax = maxCards.filter(c => c.holder === card.holder.opponent());
                if (opMax.length == 0)
                    return false;
                targetCard = opMax[0];
            } else {
                if (maxCards.length == 1) {
                    targetCard = maxCards[0];
                } else {
                    try {
                        Carousel.curr.cancel();
                    } catch (err) { }
                    await ui.queueCarousel({ cards: maxCards }, 1, (c, i) => targetCard = c.cards[i], c => true, true, false, getUIText("ab_radovid_destroy_card", "Choose the card to destroy"));
                }
            }
            if (targetCard) {
                tocar("leader", false);
                await targetCard.animate("scorch", true, false);
                await board.toGrave(targetCard, targetCard.currentLocation);
            }
        },
        weight: (card, ai) => {
            let maxCards = card.holder.getAllRowCards().filter(c => c.hero || c.isUnit())
                .concat(card.holder.opponent().getAllRowCards().filter(c => c.hero || c.isUnit()))
                .reduce((a, c) => (!a.length || a[0].power < c.power) ? [c] : a[0].power === c.power ? a.concat([c]) : a, []);
            if (maxCards.length < 1)
                return 0;
            for (var i = 0; i < maxCards.length; i++) {
                if (maxCards[i].holder === card.holder.opponent())
                    return maxCards[i].power;
            }
            return 0;
        }
    },

    radovid_strategist: {
        description: "Choose one hero card on your battlefield. Take it back to your hand.",
        activated: async card => {
            let heros = { cards: card.holder.getAllRowCards().filter(c => c.hero) };
            if (heros.cards.length == 0)
                return false;
            let targetCard = null;
            if (card.holder.controller instanceof ControllerAI) {
                targetCard = heros.cards[0];
            } else {
                try {
                    Carousel.curr.cancel();
                } catch (err) { }
                await ui.queueCarousel(heros, 1, (c, i) => targetCard = c.cards[i], c => true, true, false, getUIText("ab_radovid_hero_hand", "Choose the hero to take back into your hand"));
            }
            if (targetCard) {
                tocar("leader", false);
                board.toHand(targetCard, targetCard.currentLocation);
            }
            return true;
        },
        weight: (card, ai) => {
            let heros = card.holder.getAllRowCards().filter(c => c.hero);
            if (heros.length < 1)
                return 0;
            return 5;
        }
    },

	anna_henrietta_duchess: {
		description: "Pick one hero card from your grave and play it immediately.",
		activated: async (card) => {
			let heros = card.holder.grave.cards.filter(c => c.hero).sort((a, b) => b.power - a.power);
			
			if (heros.length == 0) {
				if (card.holder.controller instanceof ControllerAI) {
					return true;
				}
				return false;
			}
			
			let targetCard = null;
			if (card.holder.controller instanceof ControllerAI) {
				targetCard = heros[0];
				if (targetCard && typeof targetCard.autoplay === "function") {
					tocar("leader", false);				
					targetCard.autoplay(card.holder.grave);
				}
			} else {
				await ui.queueCarousel({ cards: heros }, 1, (c, i) => targetCard = c.cards[i], c => true, true, false, getUIText("ab_anna_hero_play", "Choose the hero to play"));
				if (targetCard) {
					tocar("leader", false);
					card.holder.selectCardDestination(targetCard, card.holder.grave);
				}
			}
			return true;
		},
		weight: (card, ai) => {
			if (!ai || !ai.player || !ai.player.grave || !ai.player.grave.cards) {
				return 0;
			}
			
			let herosDisponibles = ai.player.grave.cards.filter(c => c.hero);
			if (herosDisponibles.length == 0) {
				return 0;
			}
			
			let heroeMasFuerte = herosDisponibles.sort((a, b) => b.power - a.power)[0];
			let puntuacionBase = 12 + (heroeMasFuerte ? heroeMasFuerte.power : 0);
			
			return Math.min(puntuacionBase, 30);
		}
	},


    anna_henrietta_ladyship: {
        description: "Choose a second-form Toussaint Monster on the battlefield to play its weaker form. You can transform it back later.",
        activated: async card => {
            let l2monsters = card.holder.getAllRowCards().filter(c => c.meta.includes("toussaint_monster_level_2"));
            if (l2monsters.length == 0)
                return false;
            let targetCard = null;
            if (card.holder.controller instanceof ControllerAI) {
                targetCard = l2monsters[0]; 
            } else {
                await ui.queueCarousel({ cards: l2monsters }, 1, (c, i) => targetCard = c.cards[i], c => true, true, false, getUIText("ab_anna_revert_monster", "Choose the monster to revert to its primal form."));
            }
            if (targetCard) {
                let newCard = new Card(targetCard.target, card_dict[targetCard.target], card.holder);
                targetCard.currentLocation.removeCard(targetCard);
                card.holder.deck.addCard(newCard);
                tocar("leader", false);
                if (card.holder.controller instanceof ControllerAI) {
                    newCard.autoplay(card.holder.deck);
                } else {
                    // let player select where to play the card
                    card.holder.selectCardDestination(newCard, card.holder.deck);
                }
                return true;
            }
            return false;
        },
        weight: (card, ai) => {
            let l2monsters = card.holder.getAllRowCards().filter(c => c.meta.includes("toussaint_monster_level_2"));
            if (l2monsters.length == 0)
                return 0;
            return 10;
        }
    },

anna_henrietta_little_weasel: {
    description: "Choose an enemy hero card and remove its Hero status.",
    activated: async card => {
        let heros = card.holder.opponent().getAllRowCards()
            .filter(c => c.hero)
            .sort((a, b) => b.power - a.power);

        if (heros.length === 0) {
            return;
        }

        let targetCard = null;

        if (card.holder.controller instanceof ControllerAI) {
            targetCard = heros[0]; // strongest
        } else {
            await ui.queueCarousel(
                { cards: heros },
                1,
                (c, i) => targetCard = c.cards[i],
                c => true,
                true,
                false,
                getUIText("ab_anna_demote_hero", "Choose the enemy hero to demote.")
            );
        }

        if (targetCard) {
            tocar("leader", false);
            targetCard.hero = false;
            let el = targetCard.createCardElem(targetCard);
            targetCard.elem.replaceWith(el);
            targetCard.elem = el;
        }

        return true;
    },
    weight: (card, ai) => {
        let heros = card.holder.opponent().getAllRowCards().filter(c => c.hero);
        if (heros.length === 0) return 0; 
        return heros.sort((a, b) => b.power - a.power)[0].power;
    }
},


    lady_wood_whispess: {
        description: "Take from your discard pile in your hand 3 or less unit cards, that died in the current round.",
        activated: async card => {
            tocar("leader", false);
            let units = card.holder.grave.cards.filter(c => c.isUnit() && c.destructionRound == game.roundCount);
            if (units.length == 0)
                return false;
            let cardsCount = Math.min(3, units.length);
            let targetCards = [];
            if (card.holder.controller instanceof ControllerAI) {
                targetCards = card.holder.controller.getWeights(units).sort((a, b) => (b.weight - a.weight)).slice(0, cardsCount).map(c => c.card);
            } else {
                await ui.queueCarousel(
                    { cards: units },
                    cardsCount,
                    (c, i) => targetCards.push(c.cards[i]),
                    c => true,
                    true,
                    true,
                    getUIText("ab_whispess_choose", "Choose up to {n} to bring back to your hand.", { n: cardsCount })
                );
            }
            targetCards.forEach(async card => {
                await board.toHand(card, card.holder.grave);
            });
        },
        weight: card => {
            let units = card.holder.grave.cards.filter(c => c.isUnit() && c.destructionRound == game.roundCount);
            return Math.min(15, units.length * 5);
        }
    },
    lady_wood_brewess: {
        description: "When your faction ability triggers: draw 2 cards instead of 1. Play one and shuffle the other back into your deck.",
        placed: card => {
            card.holder.disableLeader();
            game.gameStart.push(async () => {
                card.holder.velenCardDraw = 2;
            });
        }
    },
    lady_wood_weavess: {
        description: "Draw a Curse card from your deck and play it immediatly.",
        activated: async card => {
            let cards = card.holder.deck.cards.filter(c => c.key == "spe_curse");
            if (cards.length == 0)
                return false;
            let targetCard = cards[0];
            if (card.holder.controller instanceof ControllerAI) {
            tocar("leader", false);                
targetCard.autoplay(card.holder.deck);
            } else {
                // let player select where to play the card
            tocar("leader", false);                
card.holder.selectCardDestination(targetCard, card.holder.deck);
            }
        },
        weight: card => {
            if (card.holder.opponent().passed)
                return 0;
            return 8;
        }
    },
    ghost_tree: {
        description: "Destroy the weakest unit card on the battlefield (any player). If there are several, choose one.",
        activated: async card => {
            let rows = board.row.filter(row => !row.isShielded());
            let units = rows.reduce((a, r) => a.concat(r.minUnits()), [])
                .reduce((a, c) => (!a.length || a[0].power > c.power) ? [c] : a[0].power === c.power ? a.concat([c]) : a, []);
            let targetCard = null;
            if (units.length > 0) {
                if (card.holder.controller instanceof ControllerAI) {
                    targetCard = units.filter(c => c.holder !== card.holder)[0];
                } else {
                    if (units.length == 1) {
                        targetCard = units[0];
                    } else {
                        await ui.queueCarousel(
                            { cards: units },
                            1,
                            (c, i) => targetCard = c.cards[i],
                            () => true,
                            true,
                            false,
                            getUIText("ab_destroy_enemy_card", "Choose which enemy card to destroy")
                        );
                    }
                }
            } else {
                return false;
            }
            if (targetCard) {
                tocar("leader", false);
                await targetCard.animate("scorch", true, false);
                await board.toGrave(targetCard, targetCard.currentLocation);
            }
        },
        weight: card => {
            let rows = board.row.filter(row => !row.isShielded());
            let units = rows.reduce((a, r) => a.concat(r.minUnits()), [])
                .reduce((a, c) => (!a.length || a[0].power > c.power) ? [c] : a[0].power === c.power ? a.concat([c]) : a, [])
                .filter(c => c.holder !== card.holder);
            if (units.length == 0)
                return 0;
            return 5 + units[0].power;
        }
    },
eredin_commander: {
    description: "Choose on your battlefield two or less unit and/or hero cards and take them into your hand.",
    activated: async card => {
        let cartasValidas = card.holder.getAllRowCards().filter(c => c.hero || c.isUnit());
        if (cartasValidas.length === 0) return false;

        let targetCards = [];
        let cardsCount = Math.min(2, cartasValidas.length);

        if (card.holder.controller instanceof ControllerAI) {
            targetCards = cartasValidas.slice(0, cardsCount);
        } else {
            await ui.queueCarousel(
                { cards: cartasValidas },
                cardsCount,
                (c, i) => targetCards.push(c.cards[i]),
                c => true,
                true,
                true,
                getUIText("ab_eredin_cmd_choose", "Choose up to {n} cards to take back into your hand.", { n: cardsCount })
            );
        }

        if (targetCards.length > 0) {
            tocar("leader", false);
            for (const c of targetCards) {
                let origen = (c && c.currentLocation) ? c.currentLocation : card.holder.board;
                await board.toHand(c, origen);
            }
            return true;
        }
        return false;
    },
    weight: card => {
        let cartasValidas = card.holder.getAllRowCards().filter(c => c.hero || c.isUnit());
        if (cartasValidas.length === 0) return 0;
        return 5;
    }
},

    auberon_king: {
        description: "Draw from your deck or graveyard any number of Navigator cards. Then choose in your hand the same number of cards and put them back in any place of the deck.",
        activated: async card => {
            let navigators = card.holder.deck.cards.filter(c => c.abilities.includes("door_o"))
                .concat(card.holder.grave.cards.filter(c => c.abilities.includes("door_o")))
                .sort((a, b) => b.basePower - a.basePower);
            if (navigators.length < 1)
                return false;
                
            if (card.holder.controller instanceof ControllerAI) {
                let aiTarget = navigators[0];
                if (aiTarget) {
                    if (card.holder.grave.cards.includes(aiTarget)) {
                        await board.toHand(aiTarget, card.holder.grave);
                    } else {
                        await board.toHand(aiTarget, card.holder.deck);
                    }
                    
                    let targetCard = card.holder.controller.getLowestWeightCard(card.holder.hand.cards);
                    if (targetCard)
                        await board.toDeck(targetCard, card.holder.hand);
                    tocar("leader", false);
                }
            } else {
                let targetCards = [];
                let limiteManoMax = Math.min(card.holder.hand.cards.length, navigators.length);

                if (limiteManoMax === 0) {
                    await ui.notification(getUIText("ab_auberon_no_hand", "You have no cards in hand to exchange!"), 2000);
                    return false;
                }

                await ui.queueCarousel(
                    { cards: navigators }, 
                    limiteManoMax, 
                    (c, i) => targetCards.push(c.cards[i]), 
                    c => true, 
                    true, 
                    true, 
                    getUIText("ab_auberon_draw", "Choose up to {n} cards to draw. You must put back an equal amount from your hand.", { n: limiteManoMax })
                );
                
                if (targetCards.length === 0) return true;

                let cartasParaDevolver = [];
                
                await ui.queueCarousel(
                    card.holder.hand, 
                    targetCards.length, 
                    (c, i) => cartasParaDevolver.push(c.cards[i]), 
                    c => true, 
                    true, 
                    false, 
                    getUIText("ab_auberon_back", "Choose {n} cards from your hand to put back into your deck.", { n: targetCards.length })
                );

                for (let i = 0; i < cartasParaDevolver.length; i++) {
                    if (cartasParaDevolver[i]) {
                        await board.toDeck(cartasParaDevolver[i], card.holder.hand);
                    }
                }

                for (let i = 0; i < targetCards.length; i++) {
                    let cartaActual = targetCards[i];
                    if (cartaActual) {
                        if (card.holder.grave.cards.includes(cartaActual)) {
                            await board.toHand(cartaActual, card.holder.grave);
                        } else {
                            await board.toHand(cartaActual, card.holder.deck);
                        }
                    }
                }
                tocar("leader", false);
            }
            return true;
        },

        weight: card => {
            let navigators = card.holder.deck.cards.filter(c => c.abilities.includes("door_o")).concat(card.holder.grave.cards.filter(c => c.abilities.includes("door_o")));
            if (navigators.length < 1 || card.holder.deck.cards.length < 4)
                return 0;
            if (card.holder.hand.cards.filter(c => c.abilities.includes("door_o")).length > 0)
                return 0;
            if (game.roundCount < 3)
                return 15;
            if (game.roundCount > 2) {
                navigators = card.holder.getAllRowCards().filter(c => c.abilities.includes("door_o"));
                if (navigators.length == 0 || (navigators.length == 1 && card.holder.leader.key == "wh_caranthir_navigator"))
                    return 15;
            }
            return 0;
        }
    },
    winter_queen: {
        description: "Draw any special card from your deck and play it immediatly.",
        activated: async card => {
            let specials = card.holder.deck.cards.filter(c => !(c.hero || c.isUnit()));
            if (specials.length < 1)
                return false;
            let targetCard = null;
            if (card.holder.controller instanceof ControllerAI) {
                let highestCardResult = card.holder.controller.getHighestWeightCard(specials);
                if (highestCardResult) {
                    targetCard = Array.isArray(highestCardResult) ? highestCardResult : highestCardResult;
                }
                if (!targetCard && specials.length > 0) {
                    targetCard = specials;
                }
                if (targetCard) {
                    tocar("leader", false);
                    await targetCard.autoplay(card.holder.deck);
                    await sleep(400);
                    board.updateScores();
                }
            } else {
                await ui.queueCarousel(
                    { cards: specials },
                    1,
                    (c, i) => targetCard = c.cards[i],
                    c => true,
                    true,
                    false,
                    getUIText("ab_winter_queen_play", "Choose a special card to play immediatly.")
                );
                if (targetCard) {
                    tocar("leader", false);
                    let choiceDone = false;
                    card.holder.selectCardDestination(targetCard, card.holder.deck, async () => {
                        choiceDone = true;
                        ui.enablePlayer(true);
                    });
                    await sleepUntil(() => choiceDone, 100);
                }
            }
        },
        weight: card => {
            let specials = card.holder.deck.cards.filter(c => !(c.hero || c.isUnit()));
            if (specials.length < 1)
                return 0;
            let sortedWeights = card.holder.controller.getWeights(specials).sort((a, b) => b.weight - a.weight);
            return sortedWeights.weight > 0 ? sortedWeights.weight : 0;
        }
    },
    caranthir_navigator: {
        description: "You can open two Dimensional Doors at the same time (but only if there is at least one navigator in each of these 2 rows).",
        placed: card => {
            card.holder.disableLeader();
        }
    },
    imlerith_general: {
        description: "Passive: Imlerith will shield Navigators from destruction.",
        placed: card => {
            card.holder.disableLeader();
        }
    },
    queen_calanthe: {
        description: "Play a unit then draw a card from you deck.",
        activated: async card => {
            let units = card.holder.hand.cards.filter(c => c.isUnit());
            if (units.length === 0)
                return;
            let wrapper = {
                card: null
            };
            if (card.holder.controller instanceof ControllerAI) {
                wrapper.card = units[randomInt(units.length)];
            } else {
                await ui.queueCarousel(board.getRow(card, "hand", card.holder), 1, (c, i) => wrapper.card = c.cards[i], c => c.isUnit(), true);
            }
            wrapper.card.autoplay();
            card.holder.hand.removeCard(wrapper.card);
            if (card.holder.deck.cards.length > 0)
                await card.holder.deck.draw(card.holder.hand);
        },
        weight: (card, ai) => {
            let units = card.holder.hand.cards.filter(c => c.isUnit());
            if (units.length === 0)
                return 0;
            return 15;
        }
    },
    fake_ciri: {
        description: "Discard a card from your hand and then draw two cards from your deck.",
        activated: async card => {
            if (card.holder.hand.cards.length === 0)
                return;
            let hand = board.getRow(card, "hand", card.holder);
            if (card.holder.controller instanceof ControllerAI) {
                let cards = card.holder.controller.discardOrder(card, card.holder.hand, true).splice(0, 1).filter(c => c.basePower < 7);
                await Promise.all(cards.map(async c => await board.toGrave(c, card.holder.hand)));
            } else {
                try {
                    Carousel.curr.exit();
                } catch (err) { }
                await ui.queueCarousel(hand, 1, (c, i) => board.toGrave(c.cards[i], c), () => true);
            }

            for (let i = 0; i < 2; i++) {
                if (card.holder.deck.cards.length > 0)
                    await card.holder.deck.draw(card.holder.hand);
            }
        },
        weight: (card, ai) => {
            if (card.holder.hand.cards.length === 0)
                return 0;
            return 15;
        }
    },
    radovid_stern: {
		description: "Discard 2 cards and draw 1 card of your choice from your deck.",
		activated: async (card) => {
			let hand = board.getRow(card, "hand", card.holder);
			let deck = board.getRow(card, "deck", card.holder);
			
			if (!(card.holder.controller instanceof ControllerAI)) {
				if (!hand || hand.cards.length < 2) {
					tocar("menu_buy", false); 
					ui.enablePlayer(true);    
					return;                 
				}
			}

			if (card.holder.controller instanceof ControllerAI) {
				let cards = card.holder.controller.discardOrder(card).splice(0, 2).filter(c => c.basePower < 7);
				await Promise.all(cards.map(async c => await board.toGrave(c, card.holder.hand)));
				card.holder.deck.draw(card.holder.hand);
				return;
			} else {
				try {
					Carousel.curr.exit();
				} catch (err) { }
			}
			await ui.queueCarousel(hand, 2, (c, i) => board.toGrave(c.cards[i], c), () => true);
			await ui.queueCarousel(deck, 1, (c, i) => board.toHand(c.cards[i], deck), () => true, true);
		},
		weight: (card, ai) => {
			let cards = ai.discardOrder(card).splice(0, 2).filter(c => c.basePower < 7);
			if (cards.length < 2)
				return 0;
			return cards[0].abilities.includes("muster") ? 50 : 25;
		}
	},
    radovid_ruthless: {
        description: "Cancel the scorch ability for one round",
        activated: async card => {
            game.scorchCancelled = true;
            await ui.notification("north-scorch-cancelled", 1200);
            game.roundStart.push(async () => {
                game.scorchCancelled = false;
                return true;
            });
        }
    },
    vilgefortz_magician_kovir: {
        description: "Halves the strength of all spy cards (affects both players).",
        gameStart: () => game.spyPowerMult = 0.5
    },
    cosimo_malaspina: {
        description: "Destroy your enemy's strongest Melee unit(s) if the combined strength of all his or her Melee units is 10 or more.",
        activated: async card => await ability_dict["scorch_c"].placed(card),
        weight: (card, ai, max) => ai.weightScorchRow(card, max, "close")
    },
    resilience: {
        name: "Resilience",
        description: "Stays on the board next round if another allied unit has an ability in common.",
        placed: async card => {
            game.roundEnd.push(async () => {
                if (card.isLocked())
                    return;
                let units = card.holder.getAllRowCards().filter(c => c.abilities.includes(card.abilities.at(-1)));
                if (units.length < 2)
                    return;
                card.noRemove = true;
                await card.animate("resilience");
                game.roundStart.push(async () => {
                    delete card.noRemove;
                    let school = card.abilities.at(-1);
                    if (!card.holder.effects["witchers"][school])
                        card.holder.effects["witchers"][school] = 0
                    card.holder.effects["witchers"][school]++;
                    return true;
                });
            });
        }
    },
    witcher_wolf_school: {
        name: "Wolf School",
        description: "Boost each unit of this school by 2 for each card of the same school.",
        placed: async card => {
            let school = card.abilities.at(-1);
            if (!card.holder.effects["witchers"][school])
                card.holder.effects["witchers"][school] = 0
            card.holder.effects["witchers"][school]++;
        },
        removed: async card => {
            let school = card.abilities.at(-1);
            card.holder.effects["witchers"][school]--;
        }
    },
    witcher_viper_school: {
        name: "Viper School",
        description: "Boost each unit of this school by 2 for each card of the same school.",
        placed: async card => {
            let school = card.abilities.at(-1);
            if (!card.holder.effects["witchers"][school])
                card.holder.effects["witchers"][school] = 0
            card.holder.effects["witchers"][school]++;
        },
        removed: async card => {
            let school = card.abilities.at(-1);
            card.holder.effects["witchers"][school]--;
        }
    },
    witcher_bear_school: {
        name: "Bear School",
        description: "Boost each unit of this school by 2 for each card of the same school.",
        placed: async card => {
            let school = card.abilities.at(-1);
            if (!card.holder.effects["witchers"][school])
                card.holder.effects["witchers"][school] = 0
            card.holder.effects["witchers"][school]++;
        },
        removed: async card => {
            let school = card.abilities.at(-1);
            card.holder.effects["witchers"][school]--;
        }
    },
    witcher_cat_school: {
        name: "Cat School",
        description: "Boost each unit of this school by 2 for each card of the same school.",
        placed: async card => {
            let school = card.abilities.at(-1);
            if (!card.holder.effects["witchers"][school])
                card.holder.effects["witchers"][school] = 0
            card.holder.effects["witchers"][school]++;
        },
        removed: async card => {
            let school = card.abilities.at(-1);
            card.holder.effects["witchers"][school]--;
        }
    },
    witcher_griffin_school: {
        name: "Griffin School",
        description: "Boost each unit of this school by 2 for each card of the same school.",
        placed: async card => {
            let school = card.abilities.at(-1);
            if (!card.holder.effects["witchers"][school])
                card.holder.effects["witchers"][school] = 0
            card.holder.effects["witchers"][school]++;
        },
        removed: async card => {
            let school = card.abilities.at(-1);
            card.holder.effects["witchers"][school]--;
        }
    },
    shield: {
        name: "Shield",
        description: "Protects units in the row from all abilities except weather effects.",
        weight: (card) => 30
    },
    seize: {
        name: "Seize",
        description: "Move the Melee unit(s) with the lowest strength on your side of the board/ Their abilities won't work anymore.",
        activated: async card => {
            let opCloseRow = board.getRow(card, "close", card.holder.opponent());
            let meCloseRow = board.getRow(card, "close", card.holder);
            if (opCloseRow.isShielded())
                return;
            let units = opCloseRow.minUnits();
            if (units.length === 0)
                return;
            await Promise.all(units.map(async c => await c.animate("seize")));
            units.forEach(async c => {
                c.holder = card.holder;
                await board.moveToNoEffects(c, meCloseRow, opCloseRow);
            });
            await board.toGrave(card, card.holder.hand);
        },
        weight: (card) => {
            if (card.holder.opponent().getAllRows()[0].isShielded())
                return 0;
            return card.holder.opponent().getAllRows()[0].minUnits().reduce((a, c) => a + c.power, 0) * 2
        }
    },
    lock: {
        name: "Lock",
        description: "Lock/cancels the ability of the next unit played in that row (ignores units without abilities and heroes).",
        weight: (card) => 20
    },
       knockback: {
        name: "Knockback",
        description: "Pushes all units of the selected row (Melee or Ranged) or row back towards the Siege row, ignores shields.",
        activated: async (card, row) => {
            let units = row.findCards(c => c.isUnit());
            if (units.length > 0) {
                let targetRow;
                for (var i = 0; i < board.row.length; i++) {
                    if (board.row[i] === row) {
                        if (i < 3)
                            targetRow = board.row[Math.max(0, i - 1)];
                        else
                            targetRow = board.row[Math.min(5, i + 1)];
                    }
                }
                
                await Promise.all(units.map(async c => await c.animate("knockback")));
                
                
                for (let i = 0; i < units.length; i++) {
                    let c = units[i];
                    if (c) {
                        if (c.abilities.includes("bond") || c.abilities.includes("morale") || c.abilities.includes("horn")) {
                            await board.moveTo(c, targetRow, row);
                        } else {
                            await board.moveToNoEffects(c, targetRow, row);
                        }
                    }
                }
            }
            await board.toGrave(card, card.holder.hand);
        },
        weight: (card) => {
            if (board.getRow(card, "close", card.holder.opponent()).cards.length + board.getRow(card, "ranged", card.holder.opponent()).cards.length === 0)
                return 0;
            let score = 0;
            if (board.getRow(card, "close", card.holder.opponent()).cards.length > 0 && (board.getRow(card, "close", card.holder.opponent()).effects.horn > 0 || board.getRow(card, "ranged", card.holder.opponent()).effects.weather || Object.keys(board.getRow(card, "close", card.holder.opponent()).effects.bond).length > 1 || board.getRow(card, "close", card.holder.opponent()).isShielded()))
                score = Math.floor(board.getRow(card, "close", card.holder.opponent()).cards.filter(c => c.isUnit()).reduce((a, c) => a + c.power, 0) * 0.5);
            if (board.getRow(card, "ranged", card.holder.opponent()).cards.length > 0 && (board.getRow(card, "ranged", card.holder.opponent()).effects.horn > 0 || board.getRow(card, "siege", card.holder.opponent()).effects.weather || Object.keys(board.getRow(card, "ranged", card.holder.opponent()).effects.bond).length > 1 || board.getRow(card, "ranged", card.holder.opponent()).isShielded()))
                score = Math.floor(board.getRow(card, "close", card.holder.opponent()).cards.filter(c => c.isUnit()).reduce((a, c) => a + c.power, 0) * 0.5);
            return Math.max(1, score);
        }
    },

    alzur_maker: {
        description: "Destroy one of your units on the board and summon a Koshchey.",
        activated: (card, player) => {
            player.endTurnAfterAbilityUse = false;
            ui.showPreviewVisuals(card);
            ui.enablePlayer(true);
            if (!(player.controller instanceof ControllerAI))
                ui.setSelectable(card, true);
tocar("leader", false);
        },
        target: "wu_koshchey",
        weight: (card, ai, max) => {
            if (ai.player.getAllRowCards().filter(c => c.isUnit()).length === 0)
                return 0;
            return ai.weightScorchRow(card, max, "close");
        }
    },
    vilgefortz_sorcerer: {
        description: "Clear all weather effects in play.",
        activated: async () => {
            let cineOverlay = document.createElement("div");
            cineOverlay.className = "sunlight-overlay-cinema";

            let solarBeam = document.createElement("div");
            solarBeam.className = "sunlight-beam-wave";

            cineOverlay.appendChild(solarBeam);
            document.body.appendChild(cineOverlay);

            setTimeout(() => {
                if (cineOverlay) cineOverlay.remove();
            }, 2000);

            tocar("leader", false);
            
            if (typeof board !== "undefined" && board.row) {
                board.row.forEach(r => {
                    if (r) {
                        if (r.effects) {
                            r.effects.weather = false;
                            r.effects.weather_type = "";
                        }
                        r.weather = false;
                        r.weather_type = "";
                        
                        if (typeof r.removeOverlay === "function") {
                            r.removeOverlay("frost");
                        }
                    }
                });
            }

            if (typeof weather !== "undefined" && typeof weather.clearWeather === "function") {
                await weather.clearWeather();
            }

            if (typeof board !== "undefined") {
                if (board.updateScores) board.updateScores(); else if (board.updateScore) board.updateScore();
            }
        },
        weight: (card, ai) => ai.weightCard(card_dict["spe_clear"])
    },
    toussaint_wine: {
        name: "Toussaint Wine",
        description: "Placed on Melee or Ranged row, boosts all units of the selected row by two. Limited to one per row.",
        placed: async card => await card.animate("morale")
    },
    meve_princess: {
        description: "If the opponent has a total of 10 or higher on one row, destroy that row's strongest card(s) (affects only the opponent's side of the battle field).",
        activated: async (card, player) => {
            player.endTurnAfterAbilityUse = false;
            ui.showPreviewVisuals(card);
            ui.enablePlayer(true);
            if (!(player.controller instanceof ControllerAI))
                ui.setSelectable(card, true);
        tocar("leader", false);
        },
        weight: (card, ai, max) => {
            return Math.max(ai.weightScorchRow(card, max, "close"), ai.weightScorchRow(card, max, "ranged"), ai.weightScorchRow(card, max, "siege"));
        }
    },
    shield_c: {
        name: "Melee Shield",
        description: "Protects units in the Melee row from all abilities except weather effects.",
        weight: (card) => 20
    },
    shield_r: {
        name: "Ranged Shield",
        description: "Protects units in the Ranged row from all abilities except weather effects.",
        weight: (card) => 20
    },
    shield_s: {
        name: "Siege Shield",
        description: "Protects units in the Siege row from all abilities except weather effects.",
        weight: (card) => 20
    },
    meve_white_queen: {
        description: "All medic cards can choose two unit cards from the discard pile (affects both players).",
        gameStart: () => game.medicCount = 2
    },
    carlo_varese: {
        description: "If the opponent has a total of 10 or higher on one row, destroy that row's strongest card(s) (affects only the opponent's side of the battle field).",
        activated: async (card, player) => {
            player.endTurnAfterAbilityUse = false;
            ui.showPreviewVisuals(card);
            ui.enablePlayer(true);
            if (!(player.controller instanceof ControllerAI))
                ui.setSelectable(card, true);
        tocar("leader", false);
        },
        weight: (card, ai, max) => {
            return Math.max(ai.weightScorchRow(card, max, "close"), ai.weightScorchRow(card, max, "ranged"), ai.weightScorchRow(card, max, "siege"));
        }
    },
    francis_bedlam: {
        description: "Send all spy unit cards to the grave of the side they are on.",
        activated: async (card, player) => {
            tocar("leader", false);
            let op_spies = card.holder.opponent().getAllRowCards().filter(c => c.isUnit() && c.abilities.includes("spy"));
            let me_spies = card.holder.getAllRowCards().filter(c => c.isUnit() && c.abilities.includes("spy"));
            await op_spies.map(async c => await board.toGrave(c, c.currentLocation));
            await me_spies.map(async c => await board.toGrave(c, c.currentLocation));
        },
        weight: (card, ai, max) => {
            let op_spies = card.holder.opponent().getAllRowCards().filter(c => c.isUnit() && c.abilities.includes("spy")).reduce((a, c) => a + c.power, 0);
            let me_spies = card.holder.getAllRowCards().filter(c => c.isUnit() && c.abilities.includes("spy")).reduce((a, c) => a + c.power, 0);
            return Math.max(0, op_spies - me_spies);
        }
    },
    cyprian_wiley: {
        description: "Seize the unit(s) with the lowest strength of the opponents melee row.",
        activated: async card => {
        tocar("leader", false);
            let opCloseRow = board.getRow(card, "close", card.holder.opponent());
            let meCloseRow = board.getRow(card, "close", card.holder);
            if (opCloseRow.isShielded())
                return;
            let units = opCloseRow.minUnits();
            if (units.length === 0)
                return;
            await Promise.all(units.map(async c => await c.animate("seize")));
            units.forEach(async c => {
                c.holder = card.holder;
                await board.moveToNoEffects(c, meCloseRow, opCloseRow);
            });
        },
        weight: (card) => {
            if (card.holder.opponent().getAllRows()[0].isShielded())
                return 0;
            return card.holder.opponent().getAllRows()[0].minUnits().reduce((a, c) => a + c.power, 0) * 2
        }
    },
    gudrun_bjornsdottir: {
        description: "Summon Flyndr's Crew",
        activated: async (card, player) => {
            let new_card = new Card("sy_flyndr_crew", card_dict["sy_flyndr_crew"], player);
                 tocar("leader", false);   
await board.addCardToRow(new_card, new_card.row, card.holder);
        },
        weight: (card, ai, max) => {
            return card.holder.getAllRows()[0].cards.length + Number(card_dict["sy_flyndr_crew"]["strength"]);
        }
    },
    cyrus_hemmelfart: {
        description: "Play a Dimeritum Shackles card in any of the opponent's row.",
        activated: async (card, player) => {
            player.endTurnAfterAbilityUse = false;
            ui.showPreviewVisuals(card);
            ui.enablePlayer(true);
            if (!(player.controller instanceof ControllerAI))
                ui.setSelectable(card, true);
        tocar("leader", false);
        },
        weight: (card) => 20
    },
cyrus_hemmelfart1: {
		description: "Once per game: Play an Inquisitional Pyres card on the appropriate row.",
		activated: async (card, player) => {
			// Check if ability has already been used
			if (player.cyrusHemmelfartUsed) {
				return; // Already used once per game
			}
			player.cyrusHemmelfartUsed = true;
			player.endTurnAfterAbilityUse = true;
			
			// Create and play Inquisitional Pyres card on its appropriate row (on player's own side)
			const pyresCard = new Card("nv_inquisitional_pyres", card_dict["nv_inquisitional_pyres"], player);
        tocar("leader", false);
			// Use addCardToRow which will automatically resolve the row based on card's row designation (agile)
			await board.addCardToRow(pyresCard, pyresCard.row, player);
		},
		weight: (card) => {
			// Don't use if already used
			if (card.holder.cyrusHemmelfartUsed) return 0;
			return 20;
		}
	},
    azar_javed: {
        description: "Destroy the enemy's weakest hero card (max 1 card).",
        activated: async (card, player) => {
            let heroes = player.opponent().getAllRowCards().filter(c => c.hero);
            if (heroes.length === 0)
                return;
            let target = heroes.sort((a, b) => a.power - b.power)[0];
        tocar("leader", false);
            await target.animate("scorch", true, false)
            await board.toGrave(target, target.currentLocation);
        },
        weight: (card, ai, max) => {
            let heroes = card.holder.opponent().getAllRowCards().filter(c => c.hero);
            if (heroes.length === 0)
                return 0;
            return heroes.sort((a, b) => a.power - b.power)[0].power;
        }
    },
    bank: {
        name: "Bank",
        description: "Draw a card from your deck.",
        activated: async card => {
            card.holder.deck.draw(card.holder.hand);
            await board.toGrave(card, card.holder.hand);
        },
        weight: (card) => 20
    },
    witch_hunt: {
        name: "Witch Hunt",
        description: "Destroy the weakest unit on the opposite row. If there are several, choose one.",
        placed: async card => {
            let row = card.currentLocation.getOppositeRow();
            if (row.isShielded() || game.scorchCancelled)
                return;
            let units = row.minUnits();
            let targetCard = null;
            if (units.length > 0) {
                if (units.length == 1 || card.holder.controller instanceof ControllerAI) {
                    targetCard = units[0];
                } else {
                    try {
                        Carousel.curr.exit();
                    } catch (err) { }
                    await ui.queueCarousel(
                        { cards: units },
                        1,
                        (c, i) => targetCard = c.cards[i],
                        () => true,
                        true,
                        false,
                        getUIText("ab_destroy_enemy_card", "Choose which enemy card to destroy")
                    );
                }
            }
            if (targetCard) {
                await targetCard.animate("scorch", true, false);
                await board.toGrave(targetCard, row);
            }
        }
    },
    zerrikanterment: {
        description: "Amount of worshippers boost is doubled.",
        gameStart: () => game.whorshipBoost *= 2
    },
    baal_zebuth: {
        description: "Select 2 cards from your opponent's discard pile and shuffle them back into his/her deck.",
        activated: async (card) => {
                    tocar("leader", false);
            let grave = card.holder.opponent().grave;
            if (card.holder.controller instanceof ControllerAI) {
                let cards = grave.findCardsRandom(false, 2);
                await Promise.all(cards.map(async c => await board.toDeck(c, c.holder.grave)));
                return;
            } else {
                try {
                    Carousel.curr.exit();
                } catch (err) { }
                await ui.queueCarousel(grave, 2, (c, i) => board.toDeck(c.cards[i], c), () => true);
            }
            
        },
        weight: (card) => {
            if (card.holder.opponent().grave.cards.length < 5)
                return 0;
            else
                return 20;
        }
    },
    rarog: {
        description: "Draw a random card from the discard pile to your hand (any card) and then shuffle the rest back into the deck.",
        activated: async (card) => {
            tocar("leader", false);
            if (card.holder.grave.cards.length === 0)
                return;
            let grave = card.holder.grave;
            let c = grave.findCardsRandom(false, 1)[0];
            await board.toHand(c, c.holder.grave);
            Promise.all(card.holder.grave.cards.map(c => board.toDeck(c, card.holder.grave)));
        },
        weight: (card) => {
            let medics = card.holder.hand.cards.filter(c => c.abilities.includes("medic"));
            if (medics.length > 0 || card.holder.grave.cards.length == 0)
                return 0;
            else
                return 15;
        }
    },
    whorshipper: {
        name: "Whorshipper",
        description: "Boost by 1 all whorshipped units on your side of the board.",
        placed: async card => {
            if (card.isLocked())
                return;
            card.holder.effects["whorshippers"]++;
        },
        removed: async card => {
            if (card.isLocked())
                return;
            card.holder.effects["whorshippers"]--;
        },
        weight: (card) => {
            let wcards = card.holder.getAllRowCards().filter(c => c.abilities.includes("whorshipped"));
            return wcards.length * game.whorshipBoost;
        }
    },
    whorshipped: {
        name: "Whorshipped",
        description: "Boosted by 1 by all whorshippers present on your side of the board.",
    },
    inspire: {
        name: "Inspire",
        description: "All units with Inspire ability take the highest base strength of the Inspire units on your side of the board. Still affected by weather.",
    },

comrade: {
    name: "Comrade",
    description: "Once per round, this card can prevent the destruction of another card on its side of the board, including itself.",
    placed: async card => {
        if (card.isLocked()) return;

        let units = card.holder.getAllRowCards().filter(c => c.isUnit());
        if (units.length === 0) return;

        let target = null; 
        if (card.holder.controller instanceof ControllerAI) {
            target = units.sort((a, b) => Number(b.power) - Number(a.power))[0];
        } else {
            try { Carousel.curr.cancel(); } catch (err) {}
            const chooseTitle = getUIText("comrade_choose", "Choose a card to protect with Comrade.");
            await ui.queueCarousel({ cards: units }, 1, (container, index) => {
                target = container.cards[index];
            }, c => true, true, false, chooseTitle);
        }

        if (target) {
            target.comradeShield = true; 
            target.protectedBy = card;   
            
            if (!(card.holder.controller instanceof ControllerAI)) {
                const targetName = (typeof getCardText === "function" && target.key) ? (getCardText(target.key).name || target.name) : target.name;
                const cardName = (typeof getCardText === "function" && card.key) ? (getCardText(card.key).name || card.name) : card.name;

                let choice = await ui.popup(
                    getUIText("comrade_save_btn", "Save it [E]"), () => true,
                    getUIText("comrade_die_btn", "Let it die [Q]"), () => false,
                    getUIText("comrade_popup_title", "Do you want to save Comrade too?"),
                    getUIText("comrade_popup_desc", "You protected {target}. Do you also want to use the ability to save this Comrade card ({card}) from going to grave?", { target: targetName, card: cardName })
                );

                if (choice) {
                    card.comradeShield = true; // ¡Blindamos también la Carta 1 (Comrade)!
                }
            } else {
                if (card.power > 5) {
                    card.comradeShield = true;
                }
            }
            
            card.protects = false; // Desactivamos el disparador ya que procesamos la habilidad
        }
    }
},

        invoke: {
        name: "Invoke",
        description: "Invokes one of the available associated cards from the deck.",
        placed: async (card) => {
            if (card.isLocked())
                return;
            
            let units = card.holder.deck.findCards(c => card.target && c.key.startsWith(card.target) && c.key !== card.key);
            
            if (units.length === 0)
                return;
                
            await card.animate("invoke");
            await units[0].autoplay(card.holder.deck);
        }
    },
    emissary: {
        name: "Emissary",
        description: "Play on your opponent's battlefield. Draw 1 card, or look at the top 4 cards of your deck to reorder or bottom them. Once per round.",
        placed: async card => {
            if (card.isLocked())
                return;
            let c = 1; // AI choses 1
            if (!(card.holder.controller instanceof ControllerAI)) {
                c = await ui.popup(
                    getUIText("ab_emissary_draw_btn", "Draw 1 card [E]"), (p) => p.choice = 1,
                    getUIText("ab_emissary_look_btn", "Look at Top 4 [Q]"), (p) => p.choice = 2,
                    getUIText("ab_emissary_title", "Choose the effect of the emissary"),
                    getUIText("ab_emissary_desc", "Draw the top card of your deck, or look at the top 4 and place them on the top or bottom in any order.")
                );
            }

            await card.animate("emissary");
            if (c == 1) {
                // Option 1 - Draw 1 card
                if (card.holder.deck.cards.length > 0) {
                    // If can draw from opponent's deck and not AI
                    if (card.holder.capabilities["drawOPdeck"] > 0 && !(card.holder.controller instanceof ControllerAI)) {
                        let d = await ui.popup(
                            getUIText("ab_own_deck_btn", "Own deck [E]"), (p) => p.choice = card.holder.deck,
                            getUIText("ab_op_deck_btn", "Opponent's deck [Q]"), (p) => {
                                p.choice = card.holder.opponent().deck;
                                card.holder.capabilities["drawOPdeck"] -= 1;
                            },
                            getUIText("ab_choose_deck_title", "Choose deck to draw from"),
                            getUIText("ab_spy_draw_deck_desc", "From which deck to draw the next card, your own or the opponent's deck ({n} left in this battle)?", { n: card.holder.capabilities["drawOPdeck"] })
                        );
                        await d.draw(card.holder.hand);
                    } else {
                        await card.holder.deck.draw(card.holder.hand);
                    }
                }
            } else {
                if (card.holder.deck.cards.length > 0) {
                    await ui.startDeckSorter(
                        card.holder.deck.cards.slice(0, Math.min(4, card.holder.deck.cards.length)),
                        card.holder,
                        null,
                        getUIText("ab_reorder_deck", "Reorder cards to the top or bottom of your deck"),
                        true
                    );
                }
            }
            card.holder = card.holder.opponent();
        }
    },
    necrophage: {
        name: "Necrophage",
        description: "Choose up to 2 unit cards from your discard pile and shuffle them back into your deck.",
        placed: async card => {
            if (card.isLocked())
                return;
            let grave_units = { cards: card.holder.grave.cards.filter(c => c.isUnit()) };
            if (grave_units.cards.length == 0)
                return;
            if (card.holder.controller instanceof ControllerAI) {
                let musters = grave_units.cards.filter(c => c.abilities.includes("muster"));
                if (musters.length > 1) {
                    let groups = {};
                    // Grouping Musters together
                    musters.forEach(curr => {
                        let name = curr.target;
                        if (!groups[name])
                            groups[name] = [];
                        groups[name].push(curr);
                    });
                    //Pick the strongest muster group with at least 3 cards (1 to keep in grave, 2 to send to deck)
                    let candidates = Object.keys(groups).filter(n => groups[n].length > 2).sort((a, b) => groups[b][0].power - groups[a][0].power);
                    if (candidates.length > 0) {
                        await card.animate("necrophage");
                        board.toDeck(groups[candidates[0]][0], card.holder.grave);
                        board.toDeck(groups[candidates[0]][1], card.holder.grave);
                    }
                }
                
            } else {
                let c = await ui.popup(
                    getUIText("ab_yes_btn", "Yes [E]"), (p) => p.choice = true,
                    getUIText("ab_no_btn", "No [Q]"), (p) => p.choice = false,
                    getUIText("ab_necrophage_title", "Put unit cards from grave back to deck?"),
                    getUIText("ab_necrophage_desc", "Do you want to put up to 2 cards from your grave back to your deck?")
                );
                if (c) {
                    await card.animate("necrophage");
                    await ui.queueCarousel(
                        grave_units,
                        2,
                        async (c, i) => await board.toDeck(c.cards[i], card.holder.grave),
                        c => true,
                        true,
                        true,
                        getUIText("ab_necrophage_choose", "Choose up to 2 cards to take from your grave back to your deck.")
                    );
                }
            }
        },
        // TODO: Make weightCard function call this
        weight: (card) => {
            let musters = card.holder.grave.cards.filter(c => c.isUnit() && c.abilities.includes("muster"));
            if (musters.length > 2)
                return 5;
            return 0;
        }
    },
    goetia: {
        name: "Goetia",
        description: "Place on your battlefield and take 1 card from your deck to your hand, then choose any 1 card from your hand and shuffle it into your deck.",
        placed: async card => {
            if (card.isLocked())
                return;
            if (card.holder.deck.cards.length > 0) {
                if (card.holder.controller instanceof ControllerAI) {
                    card.holder.deck.draw(card.holder.hand);
                    let targetCard = card.holder.controller.discardOrder(card, card.holder.hand, true)[0];
                    if (!targetCard) {
                        targetCard = card.holder.controller.getLowestWeightCard(card.holder.hand.cards);
                    }
                    board.toDeck(targetCard, card.holder.hand);
                } else {
                    await ui.queueCarousel(
                        card.holder.deck,
                        1,
                        async (c, i) => await board.toHand(c.cards[i], card.holder.deck),
                        () => true,
                        true,
                        false,
                        getUIText("ab_goetia_draw", "Choose a card to draw from your deck.")
                    );
                    await ui.queueCarousel(
                        card.holder.hand,
                        1,
                        async (c, i) => await board.toDeck(c.cards[i], card.holder.hand),
                        () => true,
                        true,
                        false,
                        getUIText("ab_goetia_back", "Which card to put back into your deck?")
                    );
                }
            }
        },
        weight: (card) => {
            if (card.holder.deck.cards.length > 0)
                return 5;
            return 0;
        }
    },
    ambush: {
        name: "Ambush",
        description: "Place on any row. If the opponent plays a unit or hero on this row, draw 2 cards and send this card to the discard pile.",
        placed: async card => {
            if (card.isLocked())
                return;
            card.currentLocation.effects.ambush = true;
        },
        weight: (card) => {
            if (card.holder.passed)
                return 0;
            return 10;
        }
    },
    skellige_fleet: {
        name: "Skellige Fleet",
        description: "Place on your battlefield and either draw from your deck 1 top card instantly OR draw 2 top cards at the end of this round. In one round you can draw by Skellige Fleet no more than 3 cards.",
        activated: async card => {
            let c = 0;
            if (!(card.holder.controller instanceof ControllerAI)) {
                c = await ui.popup(
                    getUIText("ab_skellige_now_btn", "Draw 1 now [E]"), (p) => p.choice = 0,
                    getUIText("ab_skellige_later_btn", "Draw 2 later [Q]"), (p) => p.choice = 1,
                    getUIText("ab_skellige_title", "Draw now or more later?"),
                    getUIText("ab_skellige_desc", "Either draw the first card of the deck now or first 2 at the end of the round.")
                );
            } else {
                c = randomInt(1);
            }
            if (c == 0) {
                if (card.holder.deck.cards.length > 0) {
                    card.holder.deck.draw(card.holder.hand);
                }
            } else {
                game.roundEnd.push(async () => {
                    for (var i = 0; i < 2; i++) {
                        if (card.holder.deck.cards.length > 0) {
                            card.holder.deck.draw(card.holder.hand);
                        }
                    }
                    return true;
                });
            }
            await board.toGrave(card, card.holder.hand);
        },
        weight: (card) => 20
    },
    royal_decree: {
        name: "Royal Decree",
        description: "Use your leader's ability",
        activated: async card => {
            let leaderEnabled = card.holder.leaderAvailable;
            if (!card.holder.leaderAvailable)
                card.holder.leaderAvailable = true;
            await card.holder.activateLeader(false,false); // do not end turn and disable leader now
            card.holder.leaderAvailable = leaderEnabled;
            await board.toGrave(card, card.holder.hand);
        },
        weight: (card) => {
            let data_max = card.holder.controller.getMaximums();
            let data_board = card.holder.controller.getBoardData();
            return card.holder.controller.weightLeader(card.holder.leader, data_max, data_board);
        }
    },
summon_one_of: {
    name: "Summon One Of",
    description: "Summons from anywhere (deck, grave or hand) one of the associated card of choice",
    placed: async card => {
        let targets = [];
        if (card.isLocked())
            return;
        if (card.target) {
            if (Array.isArray(card.target))
                targets = card.target;
            else
                targets = card.target.split(" ");
        }
        let cards = card.holder.deck.cards.filter(c => targets.includes(c.key))
            .concat(card.holder.hand.cards.filter(c => targets.includes(c.key)))
            .concat(card.holder.grave.cards.filter(c => targets.includes(c.key)));

        if (cards.length > 0) {
            let targetCard = null;
            if (cards.length > 1) {
                if (card.holder.controller instanceof ControllerAI) {
                    let chosen = card.holder.controller.getHighestWeightCard(cards);
                    if (Array.isArray(chosen)) {
                        targetCard = chosen[0]; 
                    } else {
                        targetCard = chosen;
                    }
                } else {
                    await ui.queueCarousel(
                        { cards: cards },
                        1,
                        async (c, i) => targetCard = c.cards[i],
                        () => true,
                        true,
                        false,
                        getUIText("ab_choose_one_play", "Choose one card to play.")
                    );
                }
            } else {
                targetCard = cards[0];
            }

            if (targetCard) {
                await targetCard.autoplay(targetCard.currentLocation);
            }
        }
    },
    weight: (card) => {
        let targets = [];
        if (card.target) {
            if (Array.isArray(card.target))
                targets = card.target;
            else
                targets = card.target.split(" ");
        }
        let cards = card.holder.deck.cards.filter(c => targets.includes(c.key))
            .concat(card.holder.hand.cards.filter(c => targets.includes(c.key)))
            .concat(card.holder.grave.cards.filter(c => targets.includes(c.key)));

        if (cards.length > 0)
            return 10;
        return 0;
    }
},

    immortal: {
        name: "Immortal",
        description: "Card stays on the battlefield for 2 rounds and cannot be destroyed by another ability",
        placed: async card => {
            if (card.isLocked())
                return;
            game.roundEnd.push(async () => {
                card.noRemove = true;
                await card.animate("immortal");
                game.roundStart.push(async () => {
                    delete card.noRemove;
                    return true;
                });
                return true;
            });
        },
        weight: (card) => {
            return card.basePower;
        }
    },
    monster_toussaint: {
        name: "Monster of Toussaint",
        description: "From the next turn onward you can discard this card from the board to instantly play its second strongest form.",
        placed: async card => {
        },
        weight: (card) => {
            return 5;
        }
    },
    aerondight: {
        name: "Aerondight",
        description: "Place this card on the board, then move the unit with the highest original strength to the siege row. While there, triple its strength.",
        placed: async card => {
            if (card.isLocked())
                return;
            let maxCards = card.holder.getAllRowCards().filter(c => c.isUnit())
                .reduce((a, c) => (!a.length || a[0].basePower < c.basePower) ? [c] : a[0].basePower === c.basePower ? a.concat([c]) : a, []);
            if (maxCards.length > 0) {
                let targetCard = null;
                if (maxCards.length == 1 || card.holder.controller instanceof ControllerAI) {
                    targetCard = maxCards[0];
                } else {
                    await ui.queueCarousel(
                        { cards: maxCards },
                        1,
                        async (c, i) => targetCard = c.cards[i],
                        () => true,
                        true,
                        false,
                        getUIText("ab_aerondight_choose", "Choose which card to equip with Aerondight.")
                    );
                }
                if (targetCard) {
                    let targetRow = board.getRow(card, "siege", card.holder);
                    if (targetCard.currentLocation !== targetRow) {
                        await board.moveToNoEffects(targetCard, targetRow, targetCard.currentLocation);
                    }
                    targetCard.multiplier = 3;
                    targetRow.updateScore();
                    await targetCard.animate("aerondight");
                }
            }
        },
        weight: (card) => {
            let maxCards = card.holder.getAllRowCards().filter(c => c.isUnit())
                .reduce((a, c) => (!a.length || a[0].basePower < c.basePower) ? [c] : a[0].basePower === c.basePower ? a.concat([c]) : a, []);
            if (maxCards.length == 0)
                return 0;
            return 3 * maxCards[0].basePower;
        }
    },
    bait: {
        name: "Bait",
        description: "Place on your battlefield and draw from your deck one card with Tight Bond ability. Play it immediatly.",
        placed: async card => {
            if (card.isLocked())
                return;
            let cards = card.holder.deck.cards.filter(c => c.abilities.includes("bond"));
            if (cards.length > 0) {
                let targetCard = null;
                if (cards.length > 1) {
                    if (card.holder.controller instanceof ControllerAI) {
                        targetCard = card.holder.controller.getHighestWeightCard(cards);
                    } else {
                        await ui.queueCarousel(
                            { cards: cards },
                            1,
                            async (c, i) => targetCard = c.cards[i],
                            () => true,
                            true,
                            false,
                            getUIText("ab_choose_one_play", "Choose one card to play.")
                        );
                    }
                } else {
                    targetCard = cards;
                }
                if (targetCard) {
                    if (card.holder.controller instanceof ControllerAI) {
                        targetCard.autoplay(card.holder.deck);
                    } else {
                        // let player select where to play the card
                        card.holder.selectCardDestination(targetCard, card.holder.deck);
                    }
                }
            }
        },
        weight: (card) => {
            return 10;
        }
    },
    soothsayer: {
        name: "Soothsayer",
        description: "Place on your battlefield. For each soothsayer card on your side of the battlefield, you can draw one more card to choose from.",
        weight: (card) => {
            return 10;
        }
    },
    curse: {
        name: "Curse",
        description: "Place on your or opponent's battlefield on any row. Next unit card (not hero) that will be placed on this row will be destroyed and it's abilities will not work",
        weight: (card) => 20
    },
    door: {
        name: "Dimensional Door",
        description: "While active, draw 1 card from your deck at the end of each of your turns. If its row matches this door's row, play it immediately; otherwise, shuffle it back into your deck. If it has no row, you may play it or return it to your deck.",
        weight: (card) => 0
    },
    door_o: {
        name: "Dimensional Door Opening",
        description: "Opens the dimensional door of the row it is in, if none other is opened",
        weight: (card) => 0,
        placed: async card => {
            if (card.isLocked())
                return;
            let openedDoors = card.holder.getAllRows().map(r => r.special).reduce((a, c) => a.concat(c.cards.filter(c => c.key === "spe_dimensional_door" && c.faceUp)), []);
            if (openedDoors.length == 0 || (card.holder.leader.key === "wh_caranthir_navigator" && openedDoors.length < 2)) {
                let door = card.currentLocation.special.findCard(c => c.key === "spe_dimensional_door");
                if (door && !door.faceUp)
                    door.flip();
            }
        },
        removed: async (card) => {
            // If last navigator in row, close the door
            let navigators = card.currentLocation.cards.filter(c => c.abilities.includes("door_o"));
            if (navigators.length == 0) {
                let door = card.currentLocation.special.findCard(c => c.key === "spe_dimensional_door");
                if (door && door.faceUp)
                    door.flip();
            }
        }
    },
    sage: {
        name: "Sage",
        description: "Place on your battlefield and draw 4 cards from your deck. Look at them and put them back at the top or bottom of the deck in the order of your choice.",
        weight: (card) => 20,
        placed: async card => {
            if (card.isLocked())
                return;
            if (card.holder.controller instanceof ControllerAI)
                return; // Meh, too tricky to implement for the AI, just skip
            if (card.holder.deck.cards.length > 0) {
                await ui.startDeckSorter(
                    card.holder.deck.cards.slice(0, Math.min(4, card.holder.deck.cards.length)),
                    card.holder,
                    null,
                    getUIText("ab_reorder_deck", "Re-order the cards back into the deck"),
                    true
                );
            }
        }
    },
    zirael: {
        name: "Zirael",
        description: "Place on your battlefield. Reveal 5 cards from your deck and choose up to 2 to add to your hand. Shuffle the rest back into the deck.",
        weight: (card) => 20,
        placed: async (card) => {
            if (!card || !card.holder || card.isLocked()) return;
            
            if (card.ziraelTriggered) return;
            card.ziraelTriggered = true;

            tocar("game_buy", false);
            const player = card.holder;

            if (player.controller instanceof ControllerAI) {
                for (let i = 0; i < 2; i++) {
                    if (player.deck && player.deck.cards && player.deck.cards.length > 0) {
                        if (typeof player.deck.draw === "function") {
                            await player.deck.draw(player.hand);
                        } else {
                            let aiCard = player.deck.cards.shift();
                            if (aiCard) {
                                aiCard.holder = player;
                                player.hand.addCard(aiCard);
                                if (aiCard.elem) aiCard.elem.remove();
                            }
                        }
                    }
                }

                if (typeof player.updateHandCount === "function") {
                    player.updateHandCount();
                } else if (typeof board !== "undefined" && board.updateLeader) {
                    board.updateLeader();
                }

                if (typeof player.deck.shuffle === "function") {
                    player.deck.shuffle();
                }
            } else {
                if (!player.deck || player.deck.cards.length === 0) return;

                let maxPool = Math.min(5, player.deck.cards.length);
                let cards = { cards: player.deck.cards.slice(0, maxPool) };
                let targetCards = [];
                
                try { Carousel.curr.cancel(); } catch (err) {}
                
                await ui.queueCarousel(cards, 2, (container, index) => {
                    targetCards.push(container.cards[index]);
                }, c => true, true, false, getUIText("ab_zirael_choose", "Choose up to 2 cards to draw and keep in your hand"));

                for (let i = 0; i < cards.cards.length; i++) {
                    let c = cards.cards[i];
                    if (c) {
                        if (targetCards.includes(c)) {
                            c.holder = player;
                            if (typeof board !== "undefined" && typeof board.toHand === "function") {
                                await board.toHand(c, player.deck);
                            } else {
                                player.deck.removeCard(c);
                                player.hand.addCard(c);
                                if (c.elem) c.elem.remove();
                            }
                            await sleep(400);
                        } else {
                            player.deck.removeCard(c);
                            player.deck.addCard(c);
                        }
                    }
                }

                if (typeof player.deck.shuffle === "function") {
                    player.deck.shuffle();
                }

                if (typeof ui.enablePlayer === "function") {
                    ui.enablePlayer(true);
                }
            }

            if (typeof board !== "undefined" && board.updateScore) {
                board.updateScore();
            }
        }
    },
    naglfar: {
        name: "Naglfar",
        description: "Place on your battlefield and draw 2 cards or less from your deck with the word 'Naglfar' in their name and play them immediatly.",
        weight: (card) => 20,
        placed: async card => {
            if (card.isLocked())
                return;

            let cards = card.holder.deck.cards.filter(c => c.name.toLowerCase().includes("naglfar"));
            if (cards.length == 0)
                return;

            let targetCards = [];

            if (card.holder.controller instanceof ControllerAI) {
                targetCards = card.holder.controller.getWeights(cards).sort((a, b) => b.weight - a.weight).slice(0, Math.min(2, cards.length)).map(c => c.card);
                
                for (var i = 0; i < targetCards.length; i++) {
                    let c = targetCards[i];
                    card.holder.deck.removeCard(c);
                    
                    let filaDestino = card.currentLocation;
                    if (filaDestino) {
                        filaDestino.addCard(c);
                        c.currentLocation = filaDestino;
                        
                        if (typeof game.addCardElement === "function") {
                            game.addCardElement(c);
                        } else if (typeof filaDestino.addCardElement === "function") {
                            filaDestino.addCardElement(c);
                        }
                        
                        if (typeof c.placed === "object" && c.placed.length > 0) {
                            for (let x of c.placed) {
                                await x(c, filaDestino);
                            }
                        }
                    }
                }
                await sleep(500);
                board.updateScores();
                if (typeof game.resize === "function") game.resize();
            } else {
                await ui.queueCarousel(
                    { cards: cards },
                    Math.min(2, card.holder.deck.cards.length),
                    (c, i) => targetCards.push(c.cards[i]),
                    c => true,
                    true,
                    true,
                    getUIText("ab_naglfar_choose", "Choose up to 2 cards to play right away.")
                );
                
                for (var i = 0; i < targetCards.length; i++) {
                    let c = targetCards[i];
                    let choiceDone = false;
                    card.holder.selectCardDestination(c, card.holder.deck, async () => {
                        choiceDone = true;
                        ui.enablePlayer(true);
                    });
                    await sleepUntil(() => choiceDone, 100);
                }
            }
        }
    },
    
omen: {
		name: "Omen",
		description: "Create a copy of Cat and Dog and add it to your hand.",
		placed: async (card) => {
			if (card.isLocked()) return;
			const player = card.holder;
			const targetKey = "nv_catanddog";

			// Play omen animation 
			await card.animate("omen");

			// Create a new card instance and add to hand
			const catAndDogData = card_dict[targetKey];
			if (!catAndDogData) {
				console.error("Cat and Dog card data not found for omen ability.");
				return;
			}
			const newCard = new Card(targetKey, catAndDogData, player);
			player.hand.addCard(newCard);
		},
		weight: (card, ai, max) => {
			// Value based on getting Cat and Dog (0 power agile unit)
			// Generally useful for hand size and potential synergies
			return card.power + 8; // Moderate value for card advantage
		}
	},
    trade: {
        name: "Trade",
        description: "Choose 1 card from the enemy's deck. Trade 1 of your runes from your deck to their hand.",
        placed: async (card) => {
            if (!card || !card.holder || card.isLocked()) return;
            
            const player = card.holder;
            const opponent = player.opponent();
            
            const runeKeys = [
                "ofir_perun", "ofir_triglav", "ofir_veles", "ofir_zoria", 
                "ofir_morana", "ofir_stribog", "ofir_chernobog", 
                "ofir_svarog", "ofir_dazhbog", "ofir_devana"
            ];
            
            let myRunes = player.deck.cards.filter(c => c && c.key && runeKeys.includes(c.key));
            
            if (!myRunes || myRunes.length === 0) {
                return; 
            }
            
            let enemyCards = opponent.deck.cards.filter(c => c && (c.isUnit() || c.hero || c.type === "unit" || c.type === "hero"));
            
            if (!enemyCards || enemyCards.length === 0) return;
            
            let stolenCard = null;
            if (player.controller instanceof ControllerAI) {
                stolenCard = enemyCards.sort((a, b) => Number(b.basePower) - Number(a.basePower))[0];
            } else {
                try { Carousel.curr.cancel(); } catch (err) {}
                await ui.queueCarousel(
                    { cards: enemyCards },
                    1,
                    (container, index) => {
                        stolenCard = container.cards[index];
                    },
                    c => true,
                    true,
                    false,
                    getUIText("ab_trade_buy", "Select a card from the opponent's deck to buy.")
                );
            }
            
            if (stolenCard) {
        
                await card.animate("trade");
                
                let paymentRune = myRunes[Math.floor(Math.random() * myRunes.length)];
                
                if (typeof board !== "undefined" && typeof board.toHand === "function") {
                    paymentRune.holder = opponent;
                    await board.toHand(paymentRune, player.deck);
                } else {
                    player.deck.removeCard(paymentRune);
                    paymentRune.holder = opponent;
                    opponent.hand.addCard(paymentRune);
                    if (paymentRune.elem) paymentRune.elem.remove();
                }
                
                if (typeof board !== "undefined" && typeof board.toHand === "function") {
                    stolenCard.holder = player;
                    await board.toHand(stolenCard, opponent.deck);
                } else {
                    opponent.deck.removeCard(stolenCard);
                    stolenCard.holder = player;
                    player.hand.addCard(stolenCard);
                    if (stolenCard.elem) stolenCard.elem.remove();
                }
                
                if (typeof opponent.deck.shuffle === "function") {
                    opponent.deck.shuffle();
                }
            }
            
            if (typeof board !== "undefined" && board.updateScore) {
                board.updateScore();
            }
        },
        weight: (card, ai) => {
            const runeKeys = [
                "ofir_perun", "ofir_triglav", "ofir_veles", "ofir_zoria", 
                "ofir_morana", "ofir_stribog", "ofir_chernobog", 
                "ofir_svarog", "ofir_dazhbog", "ofir_devana"
            ];
            let myRunes = ai.player.getDeckCards().filter(c => c && c.key && runeKeys.includes(c.key));
            if (!myRunes || myRunes.length === 0) return 0;
            return 14; 
        }
    },

	adaptive: {
		name: "Adaptive",
		description: "When affected by Weather, this unit's base Strength is 2 (not 1).",
	},
    morale_c: {
        name: "Close Combat Morale Boost",
        description: "Grants a morale boost to the Close Combat row from the special slot."
    },
    morale_r: {
        name: "Ranged Combat Morale Boost",
        description: "Grants a morale boost to the Ranged Combat row from the special slot."
    },
    morale_s: {
        name: "Siege Combat Morale Boost",
        description: "Grants a morale boost to the Siege row from the special slot."
    },
   
ofiri_envoy: {
    name: "Ofiri Envoy",
    description: "Place on the opponent's field. Draw 1 card from the opponent's deck and 1 from yours, or draw 2 cards from your deck.",
    placed: async (card) => {
        if (!card || card.isLocked()) return;
        await card.animate("ofiri_envoy");
        if (typeof card._usedOpponentDraw === "undefined") {
            card._usedOpponentDraw = false;
        }
        for (let i = 0; i < 2; i++) {
            if (card.holder.deck && card.holder.deck.cards && card.holder.deck.cards.length > 0) {
                if (!card._usedOpponentDraw && !(card.holder.controller instanceof ControllerAI)) {
                    let d = await ui.popup(
                        getUIText("ab_own_deck_btn", "Own deck [E]"), (p) => p.choice = card.holder.deck,
                        getUIText("ab_op_deck_btn", "Opponent's deck [Q]"), (p) => {
                            p.choice = card.holder.opponent().deck;
                            card._usedOpponentDraw = true; 
                        },
                        getUIText("ab_choose_deck_title", "Choose deck to draw from"),
                        getUIText("ab_ofiri_envoy_desc", "From which deck to draw the next card? (Ofiri Envoy can draw from opponent's deck only once)")
                    );
                    await d.draw(card.holder.hand);
                } else {
                    await card.holder.deck.draw(card.holder.hand);
                }
            }
        }
        card.holder = card.holder.opponent();
        if (typeof board !== "undefined" && (board.updateScores || board.updateScore)) {
            if (board.updateScores) board.updateScores(); else board.updateScore();
        }
    },
    weight: (card, ai) => {
        if (!ai || !ai.player) return 0;
        let oppDeckSize = ai.player.opponent().deck.cards.length;
        let ownDeckSize = ai.player.deck.cards.length;
        let baseValue = 10;
        if (!card._usedOpponentDraw && oppDeckSize > 0) {
            baseValue += Math.min(oppDeckSize, 10);
        }
        baseValue += Math.min(ownDeckSize, 5);
        return baseValue;
    }
},

        ofir_aamad: {
        name: "Aamad, the Wise",
        description: "Whenever you draw a card, you gain +1 total power for this round permanently (resets upon round completion back to 0).",
        gameStart: (card, player) => {
            if (player_me && player_me.leader && player_me.leader.abilities && player_me.leader.abilities.includes("ofir_aamad")) {
                if (!player_me.aamadBonus) player_me.aamadBonus = 0;
                
                if (player_me.deck && typeof player_me.deck.draw === "function" && !player_me.deck.draw._isPatched) {
                    const originalDrawMe = player_me.deck.draw.bind(player_me.deck);
                    player_me.deck.draw = async function(hand) {
                        const result = await originalDrawMe(hand);
                        player_me.aamadBonus = (player_me.aamadBonus || 0) + 1;
                        player_me.total += 1;
                        if (typeof board !== "undefined" && board.updateLeader) board.updateLeader();
                        else if (player_me.updateTotal) player_me.updateTotal(0);
                        return result;
                    };
                    player_me.deck.draw._isPatched = true; // Candado anti-duplicación
                }
            }

            if (player_op && player_op.leader && player_op.leader.abilities && player_op.leader.abilities.includes("ofir_aamad")) {
                if (!player_op.aamadBonus) player_op.aamadBonus = 0;
                
                if (player_op.deck && typeof player_op.deck.draw === "function" && !player_op.deck.draw._isPatched) {
                    const originalDrawOp = player_op.deck.draw.bind(player_op.deck);
                    player_op.deck.draw = async function(hand) {
                        const result = await originalDrawOp(hand);
                        player_op.aamadBonus = (player_op.aamadBonus || 0) + 1;
                        player_op.total += 1;
                        if (typeof board !== "undefined" && board.updateLeader) board.updateLeader();
                        else if (player_op.updateTotal) player_op.updateTotal(0);
                        return result;
                    };
                    player_op.deck.draw._isPatched = true; 
                }
            }
            
            game.roundStart.push(async () => {
                if (player_me && player_me.aamadBonus && player_me.aamadBonus > 0) {
                    player_me.total -= player_me.aamadBonus;
                    player_me.aamadBonus = 0;
                }
                if (player_op && player_op.aamadBonus && player_op.aamadBonus > 0) {
                    player_op.total -= player_op.aamadBonus;
                    player_op.aamadBonus = 0;
                }
                if (typeof board !== "undefined" && board.updateLeader) {
                    board.updateLeader();
                }
                return false;
            });
        }
    },
    nibras: {
        description: "Draw 3 cards from your deck, except special cards, spies, or envoys. Play one and shuffle the other 2 back into your deck.",
        activated: async (card) => {
            if (!card || !card.holder) return;
            const player = card.holder;
            
            if (!player.deck || !player.deck.cards || player.deck.cards.length === 0) return;

            let validUnitsInDeck = player.deck.cards.filter(c => {
                if (!c || typeof c.isUnit !== "function" || !c.isUnit()) return false;
                
                let isSpyOrEnvoy = false;
                if (c.ability === "spy" || c.ability === "ofiri_envoy") isSpyOrEnvoy = true;
                if (c.abilities && (c.abilities.includes("spy") || c.abilities.includes("ofiri_envoy"))) isSpyOrEnvoy = true;
                
                return !isSpyOrEnvoy; 
            });
            
            if (validUnitsInDeck.length === 0) return;

            let maxCards = Math.min(3, validUnitsInDeck.length);
            let drawnCards = validUnitsInDeck.slice(0, maxCards);
            
            const tempContainer = new CardContainer();
            drawnCards.forEach(c => {
                if (c) {
                    player.deck.removeCard(c);
                    c.currentLocation = tempContainer;
                    tempContainer.cards.push(c);
                }
            });
            
            let targetCard = null;
            if (player.controller instanceof ControllerAI) {
                if (typeof player.controller.getHighestWeightCard === "function") {
                    targetCard = player.controller.getHighestWeightCard(tempContainer.cards);
                }
                if (!targetCard) targetCard = tempContainer.cards[0]; 
            } else {
                try { Carousel.curr.cancel(); } catch (err) {}
                await ui.queueCarousel(
                    tempContainer,
                    1,
                    async (container, index) => {
                        targetCard = container.cards[index];
                    },
                    c => true,
                    false,
                    true,
                    getUIText("ab_radovid_play_unit", "Choose a unit to play immediately")
                );
            }
            
            if (targetCard) {
                tempContainer.removeCard(targetCard);
                targetCard.holder = player;
                tocar("leader", false);
                
                if (player.controller instanceof ControllerAI) {
                    let targetRowName = targetCard.row || "close";
                    
                    if (typeof board !== "undefined" && typeof board.addCardToRow === "function") {
                        await board.addCardToRow(targetCard, targetRowName, player);
                    } else if (typeof board !== "undefined" && typeof board.toRow === "function") {
                        let allRows = player.getAllRows ? player.getAllRows() : [];
                        let filaDestino = Array.isArray(allRows) ? allRows.find(r => r && r.row === targetRowName) : null;
                        if (!filaDestino && board.row) filaDestino = board.row;
                        if (filaDestino) await board.toRow(targetCard, filaDestino);
                    } else {
                        let allRows = player.getAllRows ? player.getAllRows() : [];
                        let filaDestino = Array.isArray(allRows) ? allRows.find(r => r && r.row === targetRowName) : null;
                        if (!filaDestino && board.row) filaDestino = board.row;
                        if (filaDestino) {
                            filaDestino.addCard(targetCard);
                            if (typeof game.addCardElement === "function") game.addCardElement(targetCard);
                            if (typeof targetCard.placed === "function") await targetCard.placed(targetCard, filaDestino);
                        }
                    }
                } else {
                    await player.selectCardDestination(targetCard, player.deck);
                }
                await sleep(400);
            }
            
            while (tempContainer.cards.length > 0) {
                const remainingCard = tempContainer.cards[0];
                if (remainingCard) {
                    tempContainer.removeCard(remainingCard);
                    player.deck.addCard(remainingCard);
                }
            }
            
            if (typeof player.deck.shuffle === "function") {
                player.deck.shuffle();
            }
            
            if (typeof board !== "undefined" && (board.updateScores || board.updateScore)) {
                if (board.updateScores) board.updateScores(); else board.updateScore();
            }
        },
        weight: (card, ai) => {
            if (!ai || !ai.player || !ai.player.deck || !ai.player.deck.cards) return 0;
            let validUnits = ai.player.deck.cards.filter(c => {
                if (!c || typeof c.isUnit !== "function" || !c.isUnit()) return false;
                return c.ability !== "spy" && c.ability !== "ofiri_envoy" && (!c.abilities || (!c.abilities.includes("spy") && !c.abilities.includes("ofiri_envoy")));
            });
            if (validUnits.length === 0) return 0;
            return validUnits.length >= 3 ? 15 : 5;
        }
    },
ofir_aamad_crown: {
    description: "Starts the game with Ofieri Prince on the board.",
    placed: card => {
        card.holder.disableLeader();
        
        if (typeof game !== "undefined" && game.gameStart) {
            game.gameStart.push(async () => {
                const player = card.holder;
                
                if (typeof card_dict !== "undefined" && card_dict["ofir_ofieri_prince"]) {
                    let princeCard = new Card("ofir_ofieri_prince", card_dict["ofir_ofieri_prince"], player);
                    
                    if (typeof board !== "undefined" && typeof board.addCardToRow === "function") {
                        await board.addCardToRow(princeCard, princeCard.row, princeCard.holder);
                        
                        
                        if (typeof ui !== "undefined" && typeof ui.update === "function") {
                            ui.update();
                        }
                    }
                }
            });
        }
    },
    weight: (card, ai, max) => {
        return 0;
    }
},
	nibras_gale: {
		description: "Once per game, you may look at the top 3 cards of your opponent's deck. Add one to your hand and put the remaining cards into their discard pile.",
		activated: async (card) => {
			const player = card.holder;
			const opponent = player.opponent();
			
			const drawnCards = [];
			for (let i = 0; i < 3 && opponent.deck.cards.length > 0; i++) {
				const drawnCard = opponent.deck.cards[0];
				opponent.deck.removeCard(drawnCard);
				drawnCards.push(drawnCard);
			}
			
			if (drawnCards.length === 0) return;
			
			if (player.controller instanceof ControllerAI) {
				drawnCards.sort((a, b) => {
					const weightA = player.controller.weightCard(a, player.controller.getMaximums(), player.controller.getBoardData());
					const weightB = player.controller.weightCard(b, player.controller.getMaximums(), player.controller.getBoardData());
					return weightB - weightA;
				});
				
				drawnCards[0].holder = player;
				player.hand.addCard(drawnCards[0]);
				tocar("leader", false);
				
				const tempContainerAI = new CardContainer();
				for (let i = 1; i < drawnCards.length; i++) {
					drawnCards[i].currentLocation = tempContainerAI;
					tempContainerAI.cards.push(drawnCards[i]);
					await board.toGrave(drawnCards[i], tempContainerAI);
				}
			} else {
				player.endTurnAfterAbilityUse = false;
				const tempContainer = new CardContainer();
				drawnCards.forEach(c => {
					c.currentLocation = tempContainer;
					tempContainer.cards.push(c);
				});
				await ui.queueCarousel(tempContainer, 1, async (container, index) => {
					const selectedCard = container.cards[index];
					const otherCards = drawnCards.filter(c => c !== selectedCard);
					container.removeCard(selectedCard);
					
					selectedCard.holder = player;
					player.hand.addCard(selectedCard);
					tocar("leader", false);
					for (let otherCard of otherCards) {
						await board.toGrave(otherCard, container);
					}
					player.endTurnAfterAbilityUse = true;
				}, () => true, false, true, getUIText("ab_nibras_gale_choose", "Choose a card to add to your hand (others will be discarded)"));
			}
		},
		weight: (card, ai, max) => {
			const opponent = ai.player.opponent();
			return Math.min(opponent.deck.cards.length * 3, 30);
		}
	},
	chernobog: {
		name: "Chernobog",
		description: "Double the strength of any unit card in your Close combat row. Discard after playing.",
		activated: async function(card) {
			if (typeof abilities !== "undefined" && abilities["chernobog"] && typeof abilities["chernobog"].placed === "function") {
				await abilities["chernobog"].placed(card);
			} else if (typeof ability_dict !== "undefined" && ability_dict["chernobog"]) {
				await ability_dict["chernobog"].placed(card);
			}
			if (typeof board !== "undefined" && typeof board.toGrave === "function") {
				await board.toGrave(card, card.currentLocation || card.holder.hand);
			}
		},
		placed: async function(card) {
			if (!card || !card.holder || card.isLocked()) return;
			
			tocar("moral", false);
			
			if (typeof board !== "undefined" && board.row) {
				let myCloseRow = board.row[3];
				
				let isAI = (card.holder.controller && card.holder.controller instanceof ControllerAI);
				let isEnemyPlayer = (typeof player_op !== "undefined" && card.holder === player_op);
				
				if (isAI || isEnemyPlayer) {
					myCloseRow = board.row[2];
				}
				
				if (myCloseRow && myCloseRow.cards) {
					let validUnits = myCloseRow.cards.filter(c => c && c.isUnit() && !c.hero);
					
					if (validUnits.length > 0) {
						let targetCard = null;
						if (validUnits.length === 1 || card.holder.controller instanceof ControllerAI) {
							targetCard = validUnits.sort((a, b) => Number(b.power) - Number(a.power))[0];
						} else {
							try { Carousel.curr.cancel(); } catch (err) {}
							
							await new Promise((resolve) => {
								ui.queueCarousel({ cards: validUnits }, 1, (container, index) => {
									targetCard = container.cards[index];
									resolve();
								}, c => true, true, false, getUIText("ab_chernobog_choose", "Choose which unit to double with Chernobog runestone"));
							});
						}
						
						if (targetCard) {
							targetCard.multiplier = 2; 
							await targetCard.animate("chernobog", true, true);
						}
					}
				}
				
				if (board.updateScore) {
					board.updateScore();
				}
			}
		},
		weight: (card, ai) => {
			if (typeof board === "undefined" || !board.row) return 0;
			
			let myRow = board.row[2];
			if (!myRow || !myRow.cards) return 0;
			
			let validUnits = myRow.cards.filter(c => c && c.isUnit() && !c.hero);
			if (validUnits.length === 0) return 0;
			
			let strongest = validUnits.sort((a, b) => Number(b.power) - Number(a.power))[0];
			return Number(strongest.power);
		}
	},
	perun: {
		name: "Perun",
		description: "Add +5 strength to any unit card in your Ranged row. Discard after playing.",
		activated: async function(card) {
			if (typeof abilities !== "undefined" && abilities["perun"] && typeof abilities["perun"].placed === "function") {
				await abilities["perun"].placed(card);
			} else {
				await this.placed(card);
			}
			if (typeof board !== "undefined" && typeof board.toGrave === "function") {
				await board.toGrave(card, card.currentLocation || card.holder.hand);
			}
		},
		placed: async function(card) {
			if (!card || !card.holder || card.isLocked()) return;
			
			tocar("moral", false);
			
			if (typeof board !== "undefined" && board.row) {
				let myRangedRow = board.row[4];
				
				let isAI = (card.holder.controller && card.holder.controller instanceof ControllerAI);
				let isEnemyPlayer = (typeof player_op !== "undefined" && card.holder === player_op);
				
				if (isAI || isEnemyPlayer) {
					myRangedRow = board.row[1];
				}
				
				if (myRangedRow && myRangedRow.cards) {
					let validUnits = myRangedRow.cards.filter(c => c && c.isUnit() && !c.hero);
					
					if (validUnits.length > 0) {
						let targetCard = null;
						if (validUnits.length === 1 || card.holder.controller instanceof ControllerAI) {
							targetCard = validUnits.sort((a, b) => Number(b.power) - Number(a.power))[0];
						} else {
							try { Carousel.curr.cancel(); } catch (err) {}
							
							await new Promise((resolve) => {
								ui.queueCarousel({ cards: validUnits }, 1, (container, index) => {
									targetCard = container.cards[index];
									resolve();
								}, c => true, true, false, getUIText("ab_perun_choose", "Choose which unit to grant +5 strength with Perun runestone"));
							});
						}
						
						if (targetCard) {
							let poderBaseActual = Number(targetCard.basePower || targetCard.power || 1);
							if (poderBaseActual > 0) {
								targetCard.multiplier = (poderBaseActual + 5) / poderBaseActual;
								await targetCard.animate("perun", true, true);
							}
						}
					}
				}
				
				if (board.updateScore) {
					board.updateScore();
				}
			}
		},
		weight: (card, ai) => {
			if (typeof board === "undefined" || !board.row) return 0;
			
			let myRow = board.row[1];
			if (!myRow || !myRow.cards) return 0;
			
			let validUnits = myRow.cards.filter(c => c && c.isUnit() && !c.hero);
			if (validUnits.length === 0) return 0;
			
			return 5;
		}
	},
 triglav: {
    name: "Triglav's Weaken",
    description: "Choose an enemy hero card and weaken it by removing its Hero status. Discard after playing.",
    activated: async (card) => {
        if (typeof abilities !== "undefined" && abilities["triglav"] && typeof abilities["triglav"].placed === "function") {
            await abilities["triglav"].placed(card);
        } else if (typeof ability_dict !== "undefined" && ability_dict["triglav"]) {
            await ability_dict["triglav"].placed(card);
        }
        if (typeof board !== "undefined" && typeof board.toGrave === "function") {
            await board.toGrave(card, card.currentLocation || card.holder.hand);
        }
    },
    placed: async (card) => {
        if (!card || !card.holder) return;
        let heros = card.holder.opponent().getAllRowCards().filter(c => c && c.hero).sort((a, b) => Number(b.basePower) - Number(a.basePower));
        if (heros.length === 0) return;    
        let validTargets = heros.filter(c => {
            let row = c.currentLocation;
            if (!row) return false;
            if (typeof row.isShielded === "function" && row.isShielded()) return false;
            if (row.shielded) return false;
            return true;
        });    
        if (validTargets.length === 0) return;    
        let targetCard = null;
        if (card.holder.controller instanceof ControllerAI) {
            targetCard = validTargets[0];
        } else {
            try { Carousel.curr.cancel(); } catch (err) {}
            await ui.queueCarousel(
                { cards: validTargets },
                1,
                (container, index) => {
                    targetCard = container.cards[index];
                },
                c => true,
                true,
                false,
                getUIText("ab_triglav_choose", "Choose the enemy hero to weaken.")
            );
        }    
        if (targetCard) {
            tocar("triglav", false);
            await targetCard.animate("triglav", true, true);
            targetCard.hero = false;

            if (targetCard.elem && typeof targetCard.createCardElem === "function") {
                let el = targetCard.createCardElem(targetCard);
                targetCard.elem.replaceWith(el);
                targetCard.elem = el;
            }
            
            if (typeof board !== "undefined" && board.updateScore) {
                board.updateScore();
            }
        }
    },
    weight: (card, ai) => {
        if (!ai || !ai.player || typeof board === "undefined" || !board.row) return 0;        
        let heros = ai.player.opponent().getAllRowCards().filter(c => c && c.hero);
        if (heros.length === 0) return 0;        
        let validTargets = heros.filter(c => {
            let row = c.currentLocation;
            if (!row) return false;
            if (typeof row.isShielded === "function" && row.isShielded()) return false;
            if (row.shielded) return false;
            return true;
        });        
        if (validTargets.length === 0) return 0;        
        let strongest = validTargets.sort((a, b) => Number(b.basePower) - Number(a.basePower))[0];
        return Number(strongest.basePower);
    }
},
veles: {
    name: "Veles",
    description: "Move your strongest unit card to the Siege row. While there, its strength is doubled. Discard after playing.",
    activated: async (card) => {
        if (typeof abilities !== "undefined" && abilities["veles"] && typeof abilities["veles"].placed === "function") {
            await abilities["veles"].placed(card);
        } else if (typeof ability_dict !== "undefined" && ability_dict["veles"]) {
            await ability_dict["veles"].placed(card);
        }
        if (typeof board !== "undefined" && typeof board.toGrave === "function") {
            await board.toGrave(card, card.currentLocation || card.holder.hand);
        }
    },
    placed: async (card) => {
        if (!card || !card.holder || card.isLocked()) return;               
        let maxCards = card.holder.getAllRowCards()
            .filter(c => c && c.isUnit() && c !== card)
            .reduce((a, c) => (!a.length || a[0].basePower < c.basePower) ? [c] : a[0].basePower === c.basePower ? a.concat([c]) : a, []);            
        if (maxCards.length > 0) {
            let targetCard = null;
            if (maxCards.length == 1 || card.holder.controller instanceof ControllerAI) {
                targetCard = maxCards[0];
            } else {
                try { Carousel.curr.cancel(); } catch (err) {}
                await ui.queueCarousel(
                    { cards: maxCards },
                    1,
                    async (container, index) => {
                        targetCard = container.cards[index];
                    },
                    () => true,
                    true,
                    false,
                    getUIText("ab_veles_choose", "Choose which unit to channel the Veles magic onto.")
                );
            }            
            if (targetCard) {
                let targetRow = board.getRow(card, "siege", card.holder);
                if (targetRow && targetCard.currentLocation !== targetRow) {
                    tocar("veles", false);
                    await targetCard.animate("veles", true, true);     
                    await board.moveToNoEffects(targetCard, targetRow, targetCard.currentLocation);
                }                
                targetCard.multiplier = 2;
                if (targetRow && typeof targetRow.updateScore === "function") {
                    targetRow.updateScore();
                }
            }
        }
    },
    weight: (card, ai) => {
        if (!ai || !ai.player) return 0;     
        let maxCards = ai.player.getAllRowCards()
            .filter(c => c && c.isUnit() && c !== card)
            .reduce((a, c) => (!a.length || a[0].basePower < c.basePower) ? [c] : a[0].basePower === c.basePower ? a.concat([c]) : a, []);        
        if (maxCards.length == 0) return 0;        
        return 2 * maxCards[0].basePower;
    }
},
morana: {
    name: "Morana",
    description: "Choose an enemy unit in the Close row and reduce its strength to 1. Discard after playing.",
    activated: async function(card) {
        if (typeof abilities !== "undefined" && abilities["morana"] && typeof abilities["morana"].placed === "function") {
            await abilities["morana"].placed(card);
        } else {
            await this.placed(card);
        }
        if (typeof board !== "undefined" && typeof board.toGrave === "function") {
            await board.toGrave(card, card.currentLocation || card.holder.hand);
        }
    },
    placed: async function(card) {
        if (!card || !card.holder || card.isLocked()) return;
        
        tocar("cull", false); 
        
        if (typeof board !== "undefined" && board.row) {
            let enemyCloseRow = board.row[2];
            
            if (typeof game !== "undefined" && typeof player_op !== "undefined" && game.isPvP && game.isPvP()) {
                if (card.holder.tag === player_op.tag) {
                    enemyCloseRow = board.row[3];
                }
            } else if (card.holder.controller instanceof ControllerAI) {
                enemyCloseRow = board.row[3];
            }
            
            if (enemyCloseRow) {
                if (typeof enemyCloseRow.isShielded === "function" && enemyCloseRow.isShielded()) return;
                if (enemyCloseRow.shielded) return;
                
                if (enemyCloseRow.cards) {
                    let targets = enemyCloseRow.cards.filter(c => c && c.isUnit() && !c.hero);
                    
                    if (targets.length > 0) {
                        let targetCard = null;
                        if (targets.length === 1 || card.holder.controller instanceof ControllerAI) {
                            targetCard = targets.sort((a, b) => Number(b.power) - Number(a.power))[0];
                        } else {
                            try { Carousel.curr.cancel(); } catch (err) {}
                            
                            await new Promise((resolve) => {
                                ui.queueCarousel(
                                    { cards: targets },
                                    1,
                                    (container, index) => {
                                        targetCard = container.cards[index];
                                        resolve();
                                    },
                                    c => true,
                                    true,
                                    false,
                                    getUIText("ab_morana_choose", "Choose which enemy close unit to reduce to 1 with Morana.")
                                );
                            });
                        }
                        
                        if (targetCard) {
                            let poderBaseActual = Number(targetCard.basePower || targetCard.power || 1);
                            if (poderBaseActual > 0) {
                                targetCard.multiplier = 1 / poderBaseActual; 
                                await targetCard.animate("morana", true, true);
                            }
                        }
                    }
                }
            }
            
            if (board.updateScore) {
                board.updateScore();
            }
        }
    },
    weight: (card, ai) => {
        if (typeof board === "undefined" || !board.row) return 0;        
        let enemyRow = board.row[3];
        if (!enemyRow) return 0;        
        if (typeof enemyRow.isShielded === "function" && enemyRow.isShielded()) return 0;
        if (enemyRow.shielded) return 0;        
        if (!enemyRow.cards) return 0;        
        let validUnits = enemyRow.cards.filter(c => c && c.isUnit() && !c.hero);
        if (validUnits.length === 0) return 0;       
        let strongest = validUnits.sort((a, b) => Number(b.power) - Number(a.power))[0];
        return Number(strongest.power);
    }
},
svarog: {
    name: "Svarog",
    description: "Choose an enemy unit in the Siege row and reduce its strength to 1. Discard after playing.",
    activated: async function(card) {
        if (typeof abilities !== "undefined" && abilities["svarog"] && typeof abilities["svarog"].placed === "function") {
            await abilities["svarog"].placed(card);
        } else {
            await this.placed(card);
        }
        if (typeof board !== "undefined" && typeof board.toGrave === "function") {
            await board.toGrave(card, card.currentLocation || card.holder.hand);
        }
    },
    placed: async function(card) {
        if (!card || !card.holder || card.isLocked()) return;
        
        if (typeof board !== "undefined" && board.row) {
            let enemySiegeRow = board.row[0];
            
            if (typeof game !== "undefined" && typeof player_op !== "undefined" && game.isPvP && game.isPvP()) {
                if (card.holder.tag === player_op.tag) {
                    enemySiegeRow = board.row[5];
                }
            } else if (card.holder.controller instanceof ControllerAI) {
                enemySiegeRow = board.row[5];
            }
            
            if (enemySiegeRow) {
                if (typeof enemySiegeRow.isShielded === "function" && enemySiegeRow.isShielded()) return;
                if (enemySiegeRow.shielded) return;
                
                if (enemySiegeRow.cards) {
                    let targets = enemySiegeRow.cards.filter(c => c && c.isUnit() && !c.hero);
                    
                    if (targets.length > 0) {
                        let targetCard = null;
                        if (targets.length === 1 || card.holder.controller instanceof ControllerAI) {
                            targetCard = targets.sort((a, b) => Number(b.power) - Number(a.power))[0];
                        } else {
                            try { Carousel.curr.cancel(); } catch (err) {}
                            
                            await new Promise((resolve) => {
                                ui.queueCarousel(
                                    { cards: targets },
                                    1,
                                    (container, index) => {
                                        targetCard = container.cards[index];
                                        resolve();
                                    },
                                    c => true,
                                    true,
                                    false,
                                    getUIText("ab_svarog_choose", "Choose which enemy siege unit to reduce to 1 with Svarog.")
                                );
                            });
                        }
                        
                        if (targetCard) {
                            let poderBaseActual = Number(targetCard.basePower || targetCard.power || 1);
                            if (poderBaseActual > 0) {
                                targetCard.multiplier = 1 / poderBaseActual;
                                tocar("cull", false); 
                                await targetCard.animate("svarog", true, true);
                            }
                        }
                    }
                }
            }
            
            if (board.updateScore) {
                board.updateScore();
            }
        }
    },
    weight: (card, ai) => {
        if (typeof board === "undefined" || !board.row) return 0;
        
        let enemyRow = board.row[5];
        if (!enemyRow) return 0;
        
        if (typeof enemyRow.isShielded === "function" && enemyRow.isShielded()) return 0;
        if (enemyRow.shielded) return 0;
        
        if (!enemyRow.cards) return 0;
        
        let validUnits = enemyRow.cards.filter(c => c && c.isUnit() && !c.hero);
        if (validUnits.length === 0) return 0;
        
        let strongest = validUnits.sort((a, b) => Number(b.power) - Number(a.power))[0];
        return Number(strongest.power);
    }
},



devana: {
    name: "Devana",
    description: "Reduce the strength of all non-hero enemy units in the Ranged row to 2. Discard after playing.",
    activated: async function(card) {
        if (typeof abilities !== "undefined" && abilities["devana"] && typeof abilities["devana"].placed === "function") {
            await abilities["devana"].placed(card);
        } else {
            await this.placed(card);
        }
        if (typeof board !== "undefined" && typeof board.toGrave === "function") {
            await board.toGrave(card, card.currentLocation || card.holder.hand);
        }
    },
    placed: async function(card) {
        if (!card || !card.holder || card.isLocked()) return;        
        tocar("cull", false);         
        if (typeof board !== "undefined" && board.row) {
            let enemyRangedRow = board.row[1];            
            if (typeof game !== "undefined" && typeof player_op !== "undefined" && game.isPvP && game.isPvP()) {
                if (card.holder.tag === player_op.tag) {
                    enemyRangedRow = board.row[4];
                }
            } else if (card.holder.controller instanceof ControllerAI) {
                enemyRangedRow = board.row[4];
            }
            
            if (enemyRangedRow) {
                if (typeof enemyRangedRow.isShielded === "function" && enemyRangedRow.isShielded()) return;
                if (enemyRangedRow.shielded) return;                
                if (enemyRangedRow.cards) {
                    let targets = enemyRangedRow.cards.filter(c => c && c.isUnit() && !c.hero);                    
                    for (let i = 0; i < targets.length; i++) {
                        let targetCard = targets[i];
                        if (targetCard) {
                            let poderBaseActual = Number(targetCard.basePower || targetCard.power || 1);
                            if (poderBaseActual > 0) {
                                targetCard.multiplier = 2 / poderBaseActual;
                            }
                        }
                    }
                }
            }
            
            if (board.updateScore) {
                board.updateScore();
            }
        }
    },
    weight: (card, ai) => {
        if (typeof board === "undefined" || !board.row) return 0;        
        let enemyRow = board.row[4];
        if (!enemyRow) return 0;        
        if (typeof enemyRow.isShielded === "function" && enemyRow.isShielded()) return 0;
        if (enemyRow.shielded) return 0;        
        if (!enemyRow.cards) return 0;        
        let validUnits = enemyRow.cards.filter(c => c && c.isUnit() && !c.hero);
        if (validUnits.length === 0) return 0;        
        let puntosReducidos = 0;
        validUnits.forEach(c => {
            let powerActual = Number(c.power);
            if (powerActual > 2) {
                puntosReducidos += (powerActual - 2);
            }
        });        
        return puntosReducidos;
    }
},
    zoria: {
    name: "Zoria",
    description: "Freeze the opponent's Close combat row. Discard after playing.",
    activated: async function(card) {
        if (typeof abilities !== "undefined" && abilities["zoria"] && typeof abilities["zoria"].placed === "function") {
            await abilities["zoria"].placed(card);
        } else {
            await this.placed(card);
        }
        if (typeof board !== "undefined" && typeof board.toGrave === "function") {
            await board.toGrave(card, card.currentLocation || card.holder.hand);
        }
    },
    placed: async function(card) {
        if (!card || !card.holder || card.isLocked()) return;
        
        tocar("cold", false);
        
        if (typeof board !== "undefined" && board.row) {
            let enemyCloseRow = board.row[2];
            
            if (typeof game !== "undefined" && typeof player_op !== "undefined" && game.isPvP && game.isPvP()) {
                if (card.holder.tag === player_op.tag) {
                    enemyCloseRow = board.row[3];
                }
            } else if (card.holder.controller instanceof ControllerAI) {
                enemyCloseRow = board.row[3];
            }
            
            if (enemyCloseRow) {
                if (typeof enemyCloseRow.isShielded === "function" && enemyCloseRow.isShielded()) return;
                if (enemyCloseRow.shielded) return;
                
                if (enemyCloseRow.effects) {
                    enemyCloseRow.effects.weather = true;
                    enemyCloseRow.effects.weather_type = "frost";
                } else {
                    enemyCloseRow.weather = true;
                    enemyCloseRow.weather_type = "frost";
                }
                
                if (typeof enemyCloseRow.addOverlay === "function") {
                    enemyCloseRow.addOverlay("frost");
                } else if (board.weather && typeof board.weather.addOverlay === "function") {
                    board.weather.addOverlay("frost");
                }
            }
            
            if (board.updateScore) {
                board.updateScore();
            }
        }
    },
    weight: (card, ai) => {
        if (typeof board === "undefined" || !board.row) return 0;        
        let enemyRow = board.row[3];
        if (!enemyRow) return 0;        
        if (typeof enemyRow.isShielded === "function" && enemyRow.isShielded()) return 0;
        if (enemyRow.shielded) return 0;        
        if (!enemyRow.cards) return 0;        
        let validUnits = enemyRow.cards.filter(c => c && c.isUnit() && !c.hero);
        if (validUnits.length === 0) return 0;       
        return validUnits.reduce((a, c) => a + Number(c.power), 0);
    }
},


    	stribog: {
    name: "Stribog",
    description: "Move the enemy Ranged unit(s) with the lowest strength to your side of the board. Discard after playing.",
    activated: async function(card) {
        if (typeof abilities !== "undefined" && abilities["stribog"] && typeof abilities["stribog"].placed === "function") {
            await abilities["stribog"].placed(card);
        } else {
            await this.placed(card);
        }
        if (typeof board !== "undefined" && typeof board.toGrave === "function") {
            await board.toGrave(card, card.currentLocation || card.holder.hand);
        }
    },
    placed: async function(card) {
        if (!card || !card.holder || card.isLocked()) return;
        
        tocar("seize", false); 
        
        if (typeof board !== "undefined" && board.row) {
            let opRangedRow = board.row[1]; 
            let meRangedRow = board.row[4]; 
            
            let isAI = (card.holder.controller && card.holder.controller instanceof ControllerAI);
            let isEnemyPlayer = (typeof player_op !== "undefined" && card.holder === player_op);
            
            if (isAI || isEnemyPlayer) {
                opRangedRow = board.row[4]; 
                meRangedRow = board.row[1]; 
            }
            
            if (opRangedRow && meRangedRow) {
                if (typeof opRangedRow.isShielded === "function" && opRangedRow.isShielded()) return;
                if (opRangedRow.shielded) return;
                
                let validUnits = [];
                if (opRangedRow.cards) {
                    validUnits = opRangedRow.cards.filter(c => c && c.isUnit() && !c.hero);
                }
                
                if (validUnits.length > 0) {
                    let minPower = Math.min(...validUnits.map(c => Number(c.power)));
                    let targets = validUnits.filter(c => Number(c.power) === minPower);
                    
                    for (let i = 0; i < targets.length; i++) {
                        let c = targets[i];
                        if (c) {
await c.animate("stribog", true, true);
                            c.holder = card.holder;
                            if (typeof board.moveToNoEffects === "function") {
                                await board.moveToNoEffects(c, meRangedRow, opRangedRow);
                            } else if (typeof board.moveTo === "function") {
                                await board.moveTo(c, meRangedRow, opRangedRow);
                            }
                        }
                    }
                }
            }
            
            if (board.updateScore) {
                board.updateScore();
            }
        }
    },
    weight: (card, ai) => {
        if (typeof board === "undefined" || !board.row) return 0;
        
        let targetRow = board.row[4]; 
        if (!targetRow || (typeof targetRow.isShielded === "function" && targetRow.isShielded()) || targetRow.shielded) return 0;
        
        let validUnits = [];
        if (targetRow.cards) {
            validUnits = targetRow.cards.filter(c => c && c.isUnit() && !c.hero);
        }
        if (validUnits.length === 0) return 0;
        
        let minPower = Math.min(...validUnits.map(c => Number(c.power)));
        let targets = validUnits.filter(c => Number(c.power) === minPower);
        
        return targets.reduce((a, c) => a + Number(c.power), 0) * 2;
    }
},


    rune_call: {
        name: "Rune Crafting",
        description: "Choose and add a Rune card from your deck to your hand.",
        weight: (card, ai) => {
            const runeKeys = ["ofir_perun", "ofir_triglav", "ofir_veles", "ofir_zoria", "ofir_morana", "ofir_stribog", "ofir_chernobog", "ofir_svarog", "ofir_dazhbog", "ofir_devana"];
            let availableRunes = ai.player.getDeckCards().filter(c => c && c.key && runeKeys.includes(c.key));
            if (!availableRunes || availableRunes.length === 0) return 0;
            return 12; 
        },
        placed: async (card) => {
            if (!card || !card.holder || card.isLocked()) return;

            const player = card.holder;

            const runeKeys = [
                "ofir_perun", "ofir_triglav", "ofir_veles", "ofir_zoria", 
                "ofir_morana", "ofir_stribog", "ofir_chernobog", 
                "ofir_svarog", "ofir_dazhbog", "ofir_devana"
            ];

            if (player.controller instanceof ControllerAI) {
                if (!player.deck || player.deck.cards.length === 0) return;

                let availableRunes = player.deck.cards.filter(c => c && c.key && runeKeys.includes(c.key));
                if (availableRunes.length === 0) return;

                await card.animate("rune_call");

                let maxToAI = Math.min(1, availableRunes.length);
                let targetCards = availableRunes.slice(0, maxToAI);

                for (let i = 0; i < targetCards.length; i++) {
                    let rune = targetCards[i];
                    if (rune) {
                        player.deck.removeCard(rune);
                        player.deck.cards.unshift(rune);
                    }
                }

                for (let i = 0; i < targetCards.length; i++) {
                    if (typeof player.draw === "function") {
                        await player.draw(1);
                    } else if (typeof player.deck.draw === "function") {
                        await player.deck.draw(player.hand);
                    } else {
                        let aiCard = player.deck.cards.shift();
                        if (aiCard) {
                            aiCard.holder = player;
                            player.hand.addCard(aiCard);
                            if (aiCard.elem) aiCard.elem.remove();
                        }
                    }
                    await sleep(300);
                }

                if (typeof player.updateHandCount === "function") {
                    player.updateHandCount();
                } else if (typeof board !== "undefined" && board.updateLeader === "function") {
                    board.updateLeader();
                }

                if (typeof player.deck.shuffle === "function") {
                    player.deck.shuffle();
                }
            } else {
                if (!player.deck || player.deck.cards.length === 0) return;

                let availableRunes = player.deck.cards.filter(c => c && c.key && runeKeys.includes(c.key));
                if (availableRunes.length === 0) return;

                await card.animate("rune_call");

                let cardsContainer = { cards: availableRunes };
                let targetCards = [];
                
                try { Carousel.curr.cancel(); } catch (err) {}
                
                await ui.queueCarousel(
                    cardsContainer,
                    1,
                    (container, index) => {
                        targetCards.push(container.cards[index]);
                    },
                    c => true,
                    true,
                    false,
                    getUIText("ab_rune_call_choose", "Choose 1 runestone from your deck to add to your hand.")
                );

                for (let i = 0; i < cardsContainer.cards.length; i++) {
                    let c = cardsContainer.cards[i];
                    if (c) {
                        if (targetCards.includes(c)) {
                            c.holder = player;
                            if (typeof board !== "undefined" && typeof board.toHand === "function") {
                                await board.toHand(c, player.deck);
                            } else {
                                player.deck.removeCard(c);
                                player.hand.addCard(c);
                                if (c.elem) c.elem.remove();
                            }
                            await sleep(400);
                        } else {
                            player.deck.removeCard(c);
                            player.deck.addCard(c);
                        }
                    }
                }

                if (typeof player.deck.shuffle === "function") {
                    player.deck.shuffle();
                }

                if (typeof ui.enablePlayer === "function") {
                    ui.enablePlayer(true);
                }
            }

            if (typeof board !== "undefined" && board.updateScore) {
                board.updateScore();
            }
        }
    },


	clairvoyance: {
		name: "Clairvoyance",
		description: "Choose to either look at the top 3 cards of your deck OR look at 3 random cards in your opponent's hand.",
		placed: async (card) => {
			if (card.isLocked()) return;
			const player = card.holder;
			
			tocar("clairvoyance", false);
			await card.animate("clairvoyance");
			
			let choice = 0;
			if (!(player.controller instanceof ControllerAI)) {
				try { Carousel.curr.cancel(); } catch (err) {}
				choice = await ui.popup(
					getUIText("ab_clairvoyance_deck_btn", "View Deck [E]"), (p) => p.choice = 0, 
					getUIText("ab_clairvoyance_hand_btn", "Spy Enemy [Q]"), (p) => p.choice = 1, 
					getUIText("ab_clairvoyance_title", "Clairvoyance Options"), 
					getUIText("ab_clairvoyance_desc", "Do you want to see the top 3 cards of your deck or 3 random cards in your opponent's hand?")
				);
			} else {
				choice = (player.opponent().hand.cards.length >= 3) ? 1 : 0;
			}
			
			const tempContainer = new CardContainer();
			
			if (choice === 0) {
				const topCards = [];
				for (let i = 0; i < 3 && player.deck.cards.length > 0; i++) {
					topCards.push(player.deck.cards[i]);
				}
				if (topCards.length === 0) return;
				
				topCards.forEach(c => {
					c.currentLocation = tempContainer;
					tempContainer.cards.push(c);
				});
			} else {
				const enemyHandCards = player.opponent().hand.findCardsRandom(() => true, 3);
				if (enemyHandCards.length === 0) return;
				
				enemyHandCards.forEach(c => {
					c.currentLocation = tempContainer;
					tempContainer.cards.push(c);
				});
			}
			
			if (player.controller instanceof ControllerAI) {
				return;
			}
			
			player.endTurnAfterAbilityUse = false;
			let titleText = choice === 0
				? getUIText("ab_clairvoyance_deck_title", "Clairvoyance: Top 3 cards of your deck (click to close)")
				: getUIText("ab_clairvoyance_hand_title", "Clairvoyance: 3 random cards of enemy hand (click to close)");
			
			await ui.queueCarousel(tempContainer, 1, async (container, index) => {
				player.endTurnAfterAbilityUse = true;
			}, () => true, false, true, titleText);
		}
	},

wish1: {
    name: "Malicious Wish 1",
    description: "Choose 1 of 3 random cards from the enemy hand. Cost: Destroy your strongest non-hero unit (Strength ≥ 6).",
    placed: async function(card) {
        if (!card || !card.holder || card.isLocked()) return;
        const player = card.holder;
        const opponent = player.opponent();
        
        let enemyHandCards = opponent.hand.findCardsRandom(() => true, 3);
        let myBoardCards = player.getAllRowCards().filter(c => c && c.isUnit() && !c.hero && c !== card && Number(c.power) >= 6);
        
        if (enemyHandCards.length === 0 || myBoardCards.length === 0) return;
        
        tocar("clairvoyance", false); 
        await card.animate("wish");
        
        let stolenCard = null;
        const tempContainer = new CardContainer();
        enemyHandCards.forEach(c => {
            c.currentLocation = tempContainer;
            tempContainer.cards.push(c);
        });
        
        if (player.controller instanceof ControllerAI) {
            stolenCard = player.getAIController().getLowestWeightCard(tempContainer.cards);
        } else {
            try { Carousel.curr.cancel(); } catch (err) {}
            await new Promise((resolve) => {
                ui.queueCarousel(
                    tempContainer,
                    1,
                    (container, index) => {
                        stolenCard = container.cards[index];
                        resolve();
                    },
                    c => true,
                    true,
                    false,
                    getUIText("ab_wish1_choose", "The Djinn grants your wish: Choose 1 enemy card to steal.")
                );
            });
        }
        
        if (stolenCard) {
            stolenCard.holder = player;
            await board.toHand(stolenCard, opponent.hand);
            
            if (typeof ui !== "undefined" && typeof ui.update === "function") {
                ui.update();
            }
        }
        
        let strongestCards = myBoardCards.sort((a, b) => Number(b.power) - Number(a.power));
        let sacrificeCard = strongestCards[0];
        
        if (sacrificeCard) {
            if (typeof sacrificeCard.animate === "function") {
                await sacrificeCard.animate("scorch", true, false);
            }
            
            let currentRow = board.getRow(sacrificeCard, sacrificeCard.row, player);
            
            if (currentRow && currentRow.cards.includes(sacrificeCard)) {
                await board.toGrave(sacrificeCard, currentRow);
            } else {
                await board.toGrave(sacrificeCard, sacrificeCard.currentLocation || null);
            }
        }
        
        if (board.updateScore) {
            board.updateScore();
        }
    },
    weight: (card, ai) => {
        if (!ai || !ai.player) return 0;
        let myBoardCards = ai.player.getAllRowCards().filter(c => c && c.isUnit() && !c.hero && c !== card && Number(c.power) >= 6);
        if (myBoardCards.length === 0) return 0;
        
        let strongest = myBoardCards.sort((a, b) => Number(b.power) - Number(a.power));
        let loss = Number(strongest[0].power);
        
        if (loss > 15) return 0; 
        return Math.max(1, 20 - loss);
    }
},


wish2: {
    name: "Malicious Wish 2",
    description: "Choose 1 of the top 3 cards from your deck. Cost: Destroy your strongest non-hero unit (Strength ≥ 6). This card is immune.",
    placed: async function(card) {
        if (!card || !card.holder || card.isLocked()) return;
        const player = card.holder;
        
        let myDeckCards = [];
        for (let i = 0; i < 3 && player.deck.cards.length > 0; i++) {
            myDeckCards.push(player.deck.cards[i]);
        }
        
        let myBoardCards = player.getAllRowCards().filter(c => c && c.isUnit() && !c.hero && c !== card && Number(c.power) >= 6);
        
        if (myDeckCards.length === 0 || myBoardCards.length === 0) return;
        
        tocar("clairvoyance", false);
        await card.animate("wish");
        
        let chosenCard = null;
        const tempContainer = new CardContainer();
        myDeckCards.forEach(c => {
            c.currentLocation = tempContainer;
            tempContainer.cards.push(c);
        });
        
        if (player.controller instanceof ControllerAI) {
            chosenCard = myDeckCards.sort((a, b) => Number(b.power) - Number(a.power))[0];
        } else {
            try { Carousel.curr.cancel(); } catch (err) {}
            await new Promise((resolve) => {
                ui.queueCarousel(
                    tempContainer,
                    1,
                    (container, index) => {
                        chosenCard = container.cards[index];
                        resolve();
                    },
                    c => true,
                    true,
                    false,
                    getUIText("ab_wish2_choose", "The Djinn grants your second wish: Choose 1 card from your deck to draw.")
                );
            });
        }
        
        if (chosenCard) {
            await board.toHand(chosenCard, player.deck);
            
            if (typeof ui !== "undefined" && typeof ui.update === "function") {
                ui.update();
            }
        }
        
        let strongestCards = myBoardCards.sort((a, b) => Number(b.power) - Number(a.power));
        let sacrificeCard = strongestCards[0];
        
        if (sacrificeCard) {
            if (typeof sacrificeCard.animate === "function") {
                await sacrificeCard.animate("scorch", true, false);
            }
            
            let currentRow = board.getRow(sacrificeCard, sacrificeCard.row, player);
            
            if (currentRow && currentRow.cards.includes(sacrificeCard)) {
                await board.toGrave(sacrificeCard, currentRow);
            } else {
                await board.toGrave(sacrificeCard, sacrificeCard.currentLocation || null);
            }
        }
        
        if (board.updateScore) {
            board.updateScore();
        }
    },
    weight: (card, ai) => {
        if (!ai || !ai.player) return 0;
        if (ai.player.deck.cards.length === 0) return 0;
        
        let myBoardCards = ai.player.getAllRowCards().filter(c => c && c.isUnit() && !c.hero && c !== card && Number(c.power) >= 6);
        if (myBoardCards.length === 0) return 0;
        
        let strongest = myBoardCards.sort((a, b) => Number(b.power) - Number(a.power))[0];
        let loss = Number(strongest.power);
        
        if (loss > 12) return 0;
        return Math.max(1, 16 - loss);
    }
},


wish3: {
    name: "Malicious Wish 3",
    description: "Destroy 1 non-hero enemy unit. Cost: Destroy your strongest non-hero unit (Strength ≥ 7). This card is immune.",
    placed: async function(card) {
        if (!card || !card.holder || card.isLocked()) return;
        const player = card.holder;
        const opponent = player.opponent();
        
        let enemyBoardCards = opponent.getAllRowCards().filter(c => c && c.isUnit() && !c.hero);
        let myBoardCards = player.getAllRowCards().filter(c => c && c.isUnit() && !c.hero && c !== card && Number(c.power) >= 7);
        
        if (enemyBoardCards.length === 0 || myBoardCards.length === 0) return;
        
        tocar("clairvoyance", false);
        await card.animate("wish");
        
        let enemyTarget = null;
        const tempContainer = new CardContainer();
        enemyBoardCards.forEach(c => {
            c.currentLocation = tempContainer;
            tempContainer.cards.push(c);
        });
        
        if (player.controller instanceof ControllerAI) {
            enemyTarget = enemyBoardCards.sort((a, b) => Number(b.power) - Number(a.power));
        } else {
            try { Carousel.curr.cancel(); } catch (err) {}
            await new Promise((resolve) => {
                ui.queueCarousel(
                    tempContainer,
                    1,
                    (container, index) => {
                        enemyTarget = container.cards[index];
                        resolve();
                    },
                    c => true,
                    true,
                    false,
                    getUIText("ab_wish3_choose", "The Djinn grants your third wish: Choose 1 enemy unit to destroy.")
                );
            });
        }
        
        if (enemyTarget) {
            let enemyRow = board.getRow(enemyTarget, enemyTarget.row, opponent);
            if (enemyRow && ((typeof enemyRow.isShielded === "function" && enemyRow.isShielded()) || enemyRow.shielded)) {
                return; 
            }

            if (typeof enemyTarget.animate === "function") {
                await enemyTarget.animate("scorch", true, false);
            }
            if (enemyRow && enemyRow.cards.includes(enemyTarget)) {
                await board.toGrave(enemyTarget, enemyRow);
            } else {
                await board.toGrave(enemyTarget, enemyTarget.currentLocation || null);
            }
        }
        
        let strongestCards = myBoardCards.sort((a, b) => Number(b.power) - Number(a.power));
        let sacrificeCard = strongestCards;
        
        if (sacrificeCard) {
            if (typeof sacrificeCard.animate === "function") {
                await sacrificeCard.animate("scorch", true, false);
            }
            let currentRow = board.getRow(sacrificeCard, sacrificeCard.row, player);
            if (currentRow && currentRow.cards.includes(sacrificeCard)) {
                await board.toGrave(sacrificeCard, currentRow);
            } else {
                await board.toGrave(sacrificeCard, sacrificeCard.currentLocation || null);
            }
        }
        
        if (board.updateScore) {
            board.updateScore();
        }
    },
    weight: (card, ai) => {
        if (!ai || !ai.player) return 0;
        const opponent = ai.player.opponent();
        
        let enemyBoardCards = opponent.getAllRowCards().filter(c => c && c.isUnit() && !c.hero);
        if (enemyBoardCards.length === 0) return 0;
        
        let myBoardCards = ai.player.getAllRowCards().filter(c => c && c.isUnit() && !c.hero && c !== card && Number(c.power) >= 7);
        if (myBoardCards.length === 0) return 0;
        
        let bestEnemy = enemyBoardCards.sort((a, b) => Number(b.power) - Number(a.power));
        let strongestOwn = myBoardCards.sort((a, b) => Number(b.power) - Number(a.power));
        
        let enemyPower = Number(bestEnemy.power);
        let ownLoss = Number(strongestOwn.power);
        
        if (enemyPower <= ownLoss) return 0;
        return Math.max(1, (enemyPower - ownLoss) * 2);
    }
},


doppler: {
    name: "Doppler",
    description: "Choose an enemy unit (not hero or special) from the opposite row and transform into a basic copy of it (stats only, no abilities).",
    placed: async function(card, row) {
        if (!card || !card.holder || card.isLocked()) return;

        let enemyRow = card.currentLocation.getOppositeRow();
        if (!enemyRow || !enemyRow.cards) return;

        let units = enemyRow.cards.filter(c => c && c.isUnit() && !c.hero && c.faction !== "special");
        if (units.length === 0) return;

        let targetCard = null;

        if (card.holder.controller instanceof ControllerAI) {
            targetCard = units.sort((a, b) => b.basePower - a.basePower);
        } else {
            try { Carousel.curr.cancel(); } catch (err) {}
            await new Promise(resolve => {
                ui.queueCarousel(
                    { cards: units },
                    1,
                    (container, index) => {
                        targetCard = container.cards[index];
                        resolve();
                    },
                    c => true,
                    true,
                    false,
                    getUIText("ab_doppler_choose", "Choose an enemy unit from the opposite row to transform Doppler into.")
                );
            });
        }

        if (targetCard) {
            tocar("doppler", false);
            await card.animate("doppler");

            row.removeCard(card);

            let copyData = { ...card_dict[targetCard.key] };
            copyData.abilities = [];   // limpiar array
            copyData.ability = "";     // limpiar string

            let copy = new Card(targetCard.key, copyData, card.holder);
            copy.basePower = targetCard.basePower;
            copy.power = targetCard.basePower;

            await row.addCard(copy);

            if (board.updateScore) {
                board.updateScore();
            }
        }
    },
    weight: (card, ai) => {
        let enemyRow = card.currentLocation.getOppositeRow();
        if (!enemyRow || !enemyRow.cards) return 0;

        let validUnits = enemyRow.cards.filter(c => c && c.isUnit() && !c.hero && c.faction !== "special");
        if (validUnits.length === 0) return 0;

        let strongest = validUnits.sort((a, b) => b.basePower - a.basePower);
        return strongest.basePower;
    }
},



decoration: {
    name: "Decoration",
    description: "Promote a friendly unit to Hero status",
    activated: async (card) => {
        if (typeof abilities !== "undefined" && abilities["decoration"] && typeof abilities["decoration"].placed === "function") {
            await abilities["decoration"].placed(card);
        } else if (typeof ability_dict !== "undefined" && ability_dict["decoration"]) {
            await ability_dict["decoration"].placed(card);
        }

        if (typeof board !== "undefined" && typeof board.toGrave === "function") {
            await board.toGrave(card, card.holder.hand);
        }
    },
    placed: async (card) => {
        if (!card || !card.holder) return;

        let units = card.holder.getAllRowCards().filter(c => c && !c.hero);
        if (units.length === 0) return;

        let targetCard = null;
        if (card.holder.controller instanceof ControllerAI) {
            targetCard = units.sort((a, b) => Number(b.basePower) - Number(a.basePower))[0];
        } else {
            try { Carousel.curr.cancel(); } catch (err) {}
            await ui.queueCarousel(
                { cards: units },
                1,
                (container, index) => {
                    targetCard = container.cards[index];
                },
                c => true,
                true,
                false,
                getUIText("ab_decoration_choose", "Choose a unit to promote to Hero.")
            );
        }

        if (targetCard) {
            tocar("decoration", false);
            await targetCard.animate("decoration", true, true);
            targetCard.hero = true;

            if (targetCard.elem && typeof targetCard.createCardElem === "function") {
                let el = targetCard.createCardElem(targetCard);
                targetCard.elem.replaceWith(el);
                targetCard.elem = el;
            }

            if (typeof board !== "undefined" && board.updateScore) {
                board.updateScore();
            }
        }
    },
    weight: (card) => {
        if (!card.holder || typeof board === "undefined" || !board.row) return 0;
        let units = card.holder.controller.player.getAllRowCards().filter(c => c && !c.hero);
        if (units.length === 0) return 0;
        let strongest = units.sort((a, b) => Number(b.basePower) - Number(a.basePower))[0];
        return Number(strongest.basePower) + 8;
    }
},


novigrad_sigismund: {
		name: "Sigismund Dijkstra",
		description: "Once per game, prevent the first death of a friendly unit.",
		        gameStart: (card, player) => {
            let actualPlayer = player || (card ? card.holder : null);
            if (!actualPlayer) return;

            actualPlayer.sigismundDeathPreventionUsed = false;
        }

	},
	novigrad_sigismund2: {
		name: "Sigismund Dijkstra",
		description: "If an opponent plays a spy on you, draw 1 card.",
		placed: async (card) => {
			// This ability is passive - it triggers when a spy is placed on this player's side
			// The actual logic is handled in the spy ability's placed function
		}
	},
};