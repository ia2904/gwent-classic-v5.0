const TRANSLATIONS = {
  es: {
    ui: {
      // Pantalla inicial
      loading: "Cargando v5.0...",
      lets_play: "JUGAR",

      // Tablero y partida (main)
      opponent: "Rival",
      passed: "Pasa",
      arrangement_title: "Reordenamiento de tablero activo",
      arrangement_moves: "Movimientos restantes:",
      pass_btn: "Pasar",
      giveup_btn: "Rendirse",
      leader_ability: "Habilidad de Líder",
      random_deck_title: "Mazo aleatorio",
      random_deck_desc: "Mazo aleatorio que cambiará en cada partida.",
      confirm_change_faction: "Cambiar de facción borrará el mazo actual. ¿Continuar?",
      redraw_p1_put_back: "Jugador 1 - Elige {n} cartas para devolver al mazo.",
      redraw_p1_swap: "Jugador 1 - Elige hasta {n} cartas para cambiar.",
      redraw_p2_put_back: "Jugador 2 - Elige {n} cartas para devolver al mazo.",
      redraw_p2_swap: "Jugador 2 - Elige hasta {n} cartas para cambiar.",
      redraw_put_back: "Elige {n} cartas para devolver al mazo.",
      redraw_swap: "Elige hasta {n} cartas para cambiar.",
      comrade_choose: "Elige una carta para proteger con Camarada.",
      comrade_save_btn: "Salvarla [E]",
      comrade_die_btn: "Dejarla morir [Q]",
      comrade_popup_title: "¿Quieres salvar también a Camarada?",
      comrade_popup_desc: "Protegiste a {target}. ¿También quieres usar la habilidad para evitar que esta carta ({card}) vaya al cementerio?",
      // --- HABILIDADES INTERACTIVAS (abilities.js) ---
      ab_choose_weather: "Elige una carta de clima de tu mazo para jugarla.",
      ab_choose_card_play: "Elige una carta para jugar.",
      ab_choose_unit_hand: "Elige una unidad para devolver a tu mano.",
      ab_choose_unit_deck: "Elige una unidad para devolver al mazo.",
      ab_choose_unit_discard: "Elige una unidad de la pila de descarte.",
      ab_choose_2_units_discard: "Elige hasta 2 unidades de tu pila de descarte.",
      ab_choose_hero_discard: "Elige una carta de héroe de tu pila de descarte para jugarla.",
      ab_choose_special_deck: "Elige una carta especial de tu mazo para jugarla.",
      ab_choose_card_deck: "Elige una carta de tu mazo.",
      ab_choose_card_hand_discard: "Elige una carta de tu mano para descartar.",
      ab_choose_card_hand_deck: "Elige una carta de tu mano para devolver al mazo.",
      ab_choose_target_destroy: "Elige una unidad para destruir.",
      ab_choose_hero_weaken: "Elige una carta de héroe rival para debilitarla.",
      ab_choose_hero_promote: "Elige una unidad aliada para ascenderla a Héroe.",
      ab_choose_unit_move: "Elige una unidad para mover.",
      ab_choose_row: "Elige una fila.",
      ab_row_close: "Cuerpo a cuerpo",
      ab_row_ranged: "A distancia",
      ab_row_siege: "Asedio",

      // Líderes específicos
      ab_emhyr_imperial_hand: "Elige una carta de tu mano para poner al fondo de tu mazo.",
      ab_emhyr_emperor: "Elige una carta de la mano de tu rival (que deberá jugarla en su próximo turno).",
      ab_emhyr_relentless_board: "Elige una carta de tu campo de batalla para destruir.",
      ab_emhyr_relentless_deck: "Elige una carta de espía o emisario de tu mazo.",
      ab_eredin_destroyer_discard: "Elige 2 cartas de tu mano para descartar.",
      ab_francesca_pureblood: "Elige hasta 3 cartas del campo de batalla rival para moverlas a otra fila.",
      ab_francesca_hope: "Elige hasta 4 cartas aliadas para moverlas a otra fila.",
      ab_crach_keep: "Elige 1 carta para conservar en el cementerio (el resto volverá al mazo).",
      ab_birna: "Elige una carta con Mardroeme u Hombre lobo de tu mazo.",
      ab_madman_lugos: "Elige una carta de la mano de tu rival para descartarla.",
      ab_holger: "Elige una carta para establecer su fuerza en 10.",
      ab_radovid_king: "Elige 1 de estas 3 cartas para jugarla al instante.",
      ab_radovid_strategist: "Elige una carta de héroe de tu campo de batalla para devolverla a tu mano.",
      ab_anna_ladyship: "Elige un monstruo de Toussaint en segunda forma de tu campo de batalla para devolverlo a su forma inicial.",
      ab_lady_whispess: "Elige hasta 3 unidades que hayan muerto en esta ronda.",
      ab_lady_brewess: "Elige 1 de estas 2 cartas para jugarla al instante.",
      ab_eredin_commander: "Elige hasta 2 cartas en tu campo de batalla para devolverlas a tu mano.",
      ab_auberon: "Elige cartas Navegante de tu mazo o cementerio.",
      ab_auberon_return: "Elige el mismo número de cartas de tu mano para devolverlas al mazo.",
      ab_fake_ciri_discard: "Elige 1 carta de tu mano para descartar.",
      ab_radovid_stern_discard: "Elige 2 cartas de tu mano para descartar.",
      ab_alzur: "Elige una de tus unidades para destruir e invocar un Koshchey.",
      ab_francis_bedlam_none: "No hay cartas de espía en el tablero.",
      ab_cyprian_none: "No hay unidades válidas en la fila cuerpo a cuerpo del rival.",
      ab_cyrus_row: "¿En qué fila del rival quieres jugar Grilletes de dimerita?",
      ab_baal_zebuth: "Elige hasta 2 cartas del cementerio enemigo para barajarlas en su mazo.",

      // Habilidades de unidades y especiales
      ab_invoke: "Elige una carta asociada para invocar desde tu mazo.",
      ab_summon_one_of: "Elige una carta para invocar.",
      ab_emissary_title: "Habilidad de Emisario",
      ab_emissary_desc: "¿Qué deseas hacer?",
      ab_emissary_draw: "Robar 1 carta",
      ab_emissary_scry: "Mirar 4 primeras cartas",
      ab_necrophage: "Elige hasta 2 unidades de tu cementerio para barajarlas en tu mazo.",
      ab_goetia_return: "Elige 1 carta de tu mano para barajarla en tu mazo.",
      ab_skellige_fleet_title: "Flota de Skellige",
      ab_skellige_fleet_desc: "¿Cuándo quieres robar las cartas?",
      ab_skellige_fleet_now: "Robar 1 carta ahora",
      ab_skellige_fleet_end: "Robar 2 al final de ronda",
      ab_bait: "Elige una carta con Lazo estrecho de tu mazo.",
      ab_zirael: "Elige hasta 2 cartas para añadir a tu mano.",
      ab_naglfar: "Elige hasta 2 cartas 'Naglfar' de tu mazo para jugarlas.",
      ab_trade_enemy: "Elige 1 carta del mazo de tu rival.",
      ab_trade_rune: "Elige 1 carta de Runa de tu mazo para darle a tu rival.",
      ab_ofiri_envoy_title: "Enviado de Ofir",
      ab_ofiri_envoy_desc: "Elige cómo robar tus 2 cartas:",
      ab_ofiri_envoy_both: "1 del rival y 1 tuya",
      ab_ofiri_envoy_own: "2 de tu propio mazo",
      ab_nibras_gale: "Elige 1 de las 3 cartas superiores del mazo rival para añadirla a tu mano.",
      ab_chernobog: "Elige una unidad cuerpo a cuerpo para duplicar su fuerza.",
      ab_perun: "Elige una unidad a distancia para darle +5 de fuerza.",
      ab_morana: "Elige una unidad enemiga cuerpo a cuerpo para reducir su fuerza a 1.",
      ab_svarog: "Elige una unidad enemiga de asedio para reducir su fuerza a 1.",
      ab_rune_call: "Elige una carta de Runa de tu mazo.",
      ab_clairvoyance_title: "Clarividencia",
      ab_clairvoyance_desc: "¿Qué cartas deseas mirar?",
      ab_clairvoyance_deck: "3 superiores de tu mazo",
      ab_clairvoyance_hand: "3 al azar de mano rival",
      ab_wish_enemy_hand: "Elige 1 carta de la mano del rival.",
      ab_wish_top_deck: "Elige 1 de las 3 cartas superiores de tu mazo.",
      ab_doppler: "Elige una unidad enemiga en la fila opuesta para copiarla.",
      ab_lock_none: "No hay objetivos válidos en la fila opuesta.",
      ab_seize_none: "No hay unidades válidas para someter.",
      ab_which_card_draw: "¿Qué carta robar?",
      ab_which_card_back_deck: "¿Qué carta devolver al mazo?",
      ab_emhyr_emperor_next_round: "¿Qué carta debe jugar tu rival en la siguiente ronda?",
      ab_which_card_destroy: "¿Qué carta destruir?",
      ab_which_spy_draw: "¿Qué carta de espía o emisario robar?",
      ab_which_op_grave_restore: "¿Qué carta del rival restaurar desde el cementerio?",
      ab_which_own_grave_restore: "¿Qué carta restaurar desde tu cementerio?",
      // --- POPUPS Y CARRUSELES RESTANTES DE abilities.js ---
      ab_storm_close_ranged: "Cuerpo a cuerpo + Distancia [E]",
      ab_storm_ranged_siege: "Distancia + Asedio [Q]",
      ab_storm_title: "¿Qué filas atacar?",
      ab_storm_desc: "La Tormenta de Skellige puede afectar a las filas Cuerpo a cuerpo/Distancia o Distancia/Asedio, ¿cuál eliges?",

      ab_spy_toussaint_choose: "Elige la carta para robar y quedarte",
      ab_own_deck_btn: "Mazo propio [E]",
      ab_op_deck_btn: "Mazo rival [Q]",
      ab_choose_deck_title: "Elige de qué mazo robar",
      ab_spy_draw_deck_desc: "¿De qué mazo quieres robar la siguiente carta, del tuyo o del mazo del rival (quedan {n} en esta batalla)?",

      ab_foltest_fog_btn: "Niebla impenetrable [E]",
      ab_foltest_rain_btn: "Lluvia torrencial [Q]",
      ab_foltest_weather_title: "Elige una carta de clima para jugar",
      ab_foltest_weather_desc: "¿Qué carta de clima deseas jugar? ¿Niebla impenetrable o Lluvia torrencial?",

      ab_crach_keep_btn: "Conservar carta [E]",
      ab_crach_shuffle_btn: "Barajar todas [Q]",
      ab_crach_title: "¿Conservar una carta en el cementerio?",
      ab_crach_desc: "¿Te gustaría seleccionar una carta para conservarla en tu cementerio?",

      ab_bran_yes_btn: "Traer la Tormenta [E]",
      ab_bran_no_btn: "Quizá más tarde [Q]",
      ab_bran_title: "¿Traer la Tormenta de Skellige?",
      ab_bran_desc: "¿Quieres robar una Tormenta de Skellige de tu mazo y reducir a la mitad los efectos de clima sobre tus unidades?",

      ab_lugos_yes_btn: "Descartar carta [E]",
      ab_lugos_no_btn: "Quizá más tarde [Q]",
      ab_lugos_title: "¿Descartar una carta de la mano del rival?",
      ab_lugos_desc: "¿Quieres ver 2 cartas al azar de la mano de tu rival y descartar una de ellas?",
      ab_which_card_discard: "¿Qué carta descartar?",

      ab_holger_yes_btn: "Cambiar fuerza [E]",
      ab_holger_no_btn: "Quizá más tarde [Q]",
      ab_holger_title: "¿Cambiar la fuerza de una carta?",
      ab_holger_desc: "¿Quieres cambiar la fuerza de una carta? Se reiniciará al final de la ronda antes del recuento. (Máx. 2 usos por batalla. Fuerza máx.: 10).",

      ab_radovid_play_unit: "Elige una unidad para jugar de inmediato",
      ab_radovid_destroy_card: "Elige la carta a destruir",
      ab_radovid_hero_hand: "Elige el héroe para devolver a tu mano",
      ab_anna_hero_play: "Elige el héroe para jugar",
      ab_anna_revert_monster: "Elige el monstruo para devolver a su forma inicial.",
      ab_anna_demote_hero: "Elige el héroe enemigo para degradar.",
      ab_whispess_choose: "Elige hasta {n} para devolver a tu mano.",
      ab_destroy_enemy_card: "Elige qué carta enemiga destruir",
      ab_eredin_cmd_choose: "Elige hasta {n} cartas para devolver a tu mano.",
      ab_auberon_no_hand: "¡No tienes cartas en la mano para intercambiar!",
      ab_auberon_draw: "Elige hasta {n} cartas para robar. Debes devolver la misma cantidad de tu mano.",
      ab_auberon_back: "Elige {n} cartas de tu mano para devolver a tu mazo.",
      ab_winter_queen_play: "Elige una carta especial para jugar de inmediato.",

      ab_emissary_draw_btn: "Robar 1 carta [E]",
      ab_emissary_look_btn: "Mirar primeras 4 [Q]",
      ab_emissary_title: "Elige el efecto del emisario",
      ab_emissary_desc: "Roba la primera carta de tu mazo o mira las 4 primeras y colócalas arriba o abajo en el orden que desees.",
      ab_reorder_deck: "Reordena las cartas de vuelta en el mazo",

      ab_yes_btn: "Sí [E]",
      ab_no_btn: "No [Q]",
      ab_necrophage_title: "¿Devolver unidades del cementerio al mazo?",
      ab_necrophage_desc: "¿Quieres devolver hasta 2 cartas de tu cementerio a tu mazo?",
      ab_necrophage_choose: "Elige hasta 2 cartas de tu cementerio para devolver a tu mazo.",

      ab_goetia_draw: "Elige una carta para robar de tu mazo.",
      ab_goetia_back: "¿Qué carta devolver a tu mazo?",
      ab_skellige_now_btn: "Robar 1 ahora [E]",
      ab_skellige_later_btn: "Robar 2 después [Q]",
      ab_skellige_title: "¿Robar ahora o más después?",
      ab_skellige_desc: "Roba la primera carta del mazo ahora o las 2 primeras al final de la ronda.",
      ab_choose_one_play: "Elige una carta para jugar.",
      ab_aerondight_choose: "Elige qué carta equipar con Aerondight.",
      ab_zirael_choose: "Elige hasta 2 cartas para robar y conservar en tu mano",
      ab_naglfar_choose: "Elige hasta 2 cartas para jugar de inmediato.",
      ab_trade_buy: "Selecciona una carta del mazo del rival para comprar.",
      ab_ofiri_envoy_desc: "¿De qué mazo robar la siguiente carta? (El Enviado de Ofir solo puede robar del mazo rival una vez)",
      ab_nibras_gale_choose: "Elige una carta para añadir a tu mano (las demás se descartarán)",
      ab_chernobog_choose: "Elige qué unidad duplicar con la piedra rúnica de Chernobog",
      ab_perun_choose: "Elige a qué unidad otorgar +5 de fuerza con la piedra rúnica de Perun",
      ab_triglav_choose: "Elige el héroe enemigo para debilitar.",
      ab_veles_choose: "Elige sobre qué unidad canalizar la magia de Veles.",
      ab_morana_choose: "Elige qué unidad enemiga cuerpo a cuerpo reducir a 1 con Morana.",
      ab_svarog_choose: "Elige qué unidad enemiga de asedio reducir a 1 con Svarog.",
      ab_rune_call_choose: "Elige 1 piedra rúnica de tu mazo para añadir a tu mano.",

      ab_clairvoyance_deck_btn: "Ver mazo [E]",
      ab_clairvoyance_hand_btn: "Espiar rival [Q]",
      ab_clairvoyance_title: "Opciones de Clarividencia",
      ab_clairvoyance_desc: "¿Quieres ver las 3 cartas superiores de tu mazo o 3 cartas al azar de la mano de tu rival?",
      ab_clairvoyance_deck_title: "Clarividencia: 3 cartas superiores de tu mazo (clic para cerrar)",
      ab_clairvoyance_hand_title: "Clarividencia: 3 cartas al azar de la mano enemiga (clic para cerrar)",

      ab_wish1_choose: "El Djinn concede tu deseo: Elige 1 carta enemiga para robar.",
      ab_wish2_choose: "El Djinn concede tu segundo deseo: Elige 1 carta de tu mazo para robar.",
      ab_wish3_choose: "El Djinn concede tu tercer deseo: Elige 1 unidad enemiga para destruir.",
      ab_doppler_choose: "Elige una unidad enemiga de la fila opuesta para transformar al Doppler.",
      ab_decoration_choose: "Elige una unidad para ascender a Héroe.",
      // --- TEXTOS RESTANTES DE gwent.js ---
      gw_forced_play_btn: "Jugar carta [E]",
      gw_forced_pass_btn: "Pasar [Q]",
      gw_forced_title: "¿Jugar carta o pasar?",
      gw_forced_desc: "Estás obligado a jugar esta carta o pasar en esta ronda, ¿qué opción eliges?",

      gw_faction_use_btn: "Usar habilidad de facción [E]",
      gw_faction_cancel_btn: "Cancelar [Q]",
      gw_faction_title: "¿Quieres usar tu habilidad de facción?",
      gw_faction_desc: "Habilidad de facción: {desc}",

      gw_select_card_board: "Selecciona una carta en tu lado del campo de batalla.",
      gw_edit_power_title: "Selecciona una nueva fuerza base",
      gw_edit_power_desc: "Selecciona la nueva fuerza base (antes de otros efectos) para la carta elegida. Actual: {n}",
      gw_done_btn: "Listo",

      gw_player_1: "Jugador 1",
      gw_player_2: "Jugador 2",
      gw_err_min_units: "Tu mazo debe tener al menos 22 cartas de unidad.",
      gw_err_max_specials: "Tu mazo no puede tener más de 10 cartas especiales.",

      gw_deck_copied_title: "¡Mazo copiado al portapapeles!",
      gw_deck_copied_desc: "Pégalo en cualquier aplicación de notas y guárdalo como archivo .json.",
      gw_upload_format_err: "¡El mazo subido no tiene el formato correcto!",
      gw_upload_parse_err: "¡El archivo de mazo subido no se puede leer!",
      gw_import_confirm: "¿Continuar importando el mazo?",

      gw_invalid_deck_title: "¡Mazo inválido!",
      gw_deck_saved_title: "¡Mazo guardado!",
      gw_deck_saved_as: "Guardado como:",
      gw_no_decks_title: "No se encontraron mazos",
      gw_no_decks_desc: "Aún no has guardado ningún mazo personalizado internamente.",
      gw_load_saved_deck: "Cargar mazo guardado",
      gw_select_enemy_deck: "Seleccionar mazo enemigo",
      gw_delete_btn: "Eliminar",
      gw_close_btn: "Cerrar",
      // --- HABILIDADES DE FACCIÓN (factions.js) ---
      fac_monsters_retake_btn: "Recuperar carta [E]",
      fac_monsters_not_yet_btn: "Aún no [Q]",
      fac_monsters_title: "¿Quieres recuperar una de tus cartas?",
      fac_monsters_desc: "Una vez por batalla, puedes devolver una de tus cartas de tu campo de batalla a tu mano.",
      fac_monsters_choose: "¿Qué carta recuperar?",

      fac_scoiatael_first_btn: "Ir primero [E]",
      fac_scoiatael_opp_btn: "Que empiece el rival [Q]",
      fac_scoiatael_title: "¿Quieres ir primero?",
      fac_scoiatael_p1_btn: "Jugador 1 primero [E]",
      fac_scoiatael_p2_btn: "Jugador 2 primero [Q]",
      fac_scoiatael_pvp_title: "¿Quién debe ir primero?",
      fac_scoiatael_desc: "La ventaja de facción de Scoia'tael te permite decidir en cada ronda quién empieza.",

      fac_toussaint_transform: "Elige qué monstruo transformar.",

      fac_wh_door_cant_play: "La carta robada no se puede jugar en una fila con un portal abierto.",
      fac_wh_play_btn: "Jugar [E]",
      fac_wh_discard_btn: "Descartar [Q]",
      fac_wh_play_title: "¿Jugar la carta?",
      fac_wh_play_desc: "¿Quieres jugar esta carta especial o devolverla al mazo?",
      fac_wh_next_leader: "Selecciona el siguiente líder para comenzar la ronda",

      fac_ofir_weather: "Elige una carta de clima para jugar",


      // Reordenador de mazo
      sorter_title: "Reordena las cartas de tu mazo",
      sorter_bank: "Banco",
      sorter_top: "Superior",
      sorter_bottom: "Inferior",

      // Pantalla final (end-screen)
      round_1: "Ronda 1",
      round_2: "Ronda 2",
      round_3: "Ronda 3",
      you: "Tú",
      draw_msg: "No puede haber empate. Puedes jugar otra partida con la misma baraja o rendirte",
      customize_btn: "Personalizar",
      replay_btn: "Repetir",

      // Menú de personalización de mazo
      rules_link: "Reglas de Gwent",
      releases_link: "Versiones",
      select_board: "Elegir Tablero",
      select_deck: "Mazos Prearmados",
      change_faction: "Cambiar Facción",
      select_op_deck: "Elegir Mazo Enemigo",
      random_deck: "Aleatorio",
      manage_deck: "Gestionar Mazo",
      import_deck: "Importar",
      export_deck: "Exportar",
      save_deck: "Guardar",
      load_deck: "Cargar",
      load_enemy: "Cargar Rival",

      // Colección y estadísticas
      card_collection: "Colección de Cartas",
      cards_in_deck: "Cartas en el Mazo",
      leader: "Líder",
      stat_total_cards: "Total de cartas en mazo",
      stat_unit_cards: "Cartas de unidad",
      stat_special_cards: "Cartas especiales",
      stat_total_strength: "Fuerza total de unidades",
      stat_hero_cards: "Cartas de héroe",

      // Botones de inicio
      start_game: "Iniciar partida",
      start_ai_game: "Partida IA vs. IA",
      start_pvp_game: "Partida JcJ (PvP)"
    },
    notifications: {
      "notif-nilfgaard-wins-draws": "Habildad de Nilfgaard activada. Nilgaard gana el empate",
      "notif-op-white-flame": "El líder rival cancela la habilidad de tu líder",
      "notif-op-leader": "El rival usó su líder",
      "notif-me-first": "Empiezas tú",
      "notif-op-first": "Tu rival empieza",
      "notif-me-coin": "Empiezas tú",
      "notif-op-coin": "Tu rival empieza",
      "notif-round-start": "Comienzo de la Ronda",
      "notif-me-pass": "Has pasado la ronda",
      "notif-op-pass": "Tu rival ha pasado",
      "notif-win-round": "¡Has ganado la ronda!",
      "notif-lose-round": "Tu rival ha ganado la ronda",
      "notif-draw-round": "La ronda terminó en empate",
      "notif-me-turn": "Tu turno",
      "notif-op-turn": "Turno del rival",
      "notif-north": "Habilidad de Reinos del Norte activada. El Norte roba una carta adicional.",
      "notif-monsters": "Habilidad de Monstruos activada. Recupera una carta de su mano.",
      "notif-scoiatael": "El rival usó la ventaja de Scoia'tael para empezar.",
      "notif-skellige-op": "Habilidad de Skellige enemiga activada",
      "notif-skellige-me": "Habilidad de Skellige activada",
      "notif-witcher_universe": "Habilidad de Universo Witcher activada. Saltó un turno",
      "notif-toussaint": "Habilidad de facción activada. Toussaint roba una carta adicional.",
      "notif-toussaint-decoy-cancelled": "Habilidad de líder de Toussaint usada - Efecto de Señuelo cancelado para el resto de la ronda.",
      "notif-lyria_rivia": "Habilidad de Lyria y Rivia activada. Aumento de Moral aplicado a una fila.",
      "notif-meve_white_queen": "La líder de Lyria y Rivia permite a ambos restaurar 2 unidades al usar la habilidad de médico.",
      "notif-north-scorch-cancelled": "Habilidad de líder de Reinos del Norte usada - Efecto de Quemadura cancelado para el resto de la ronda.",
      "notif-zerrikania": "Habilidad de Zerrikania activada. Una unidad se restauró desde la pila de descarte.",
      "notif-ofir": "Habilidad de Ofir activada. Carta de clima jugada desde el mazo.",
      "notif-novigrad-sigismund": "Sigismund Dijkstra evitó la muerte de una unidad aliada.",
      "notif-redania": "Habilidad de Redania activada. Saltó un turno",
      "notif-velen": "Habilidad de Velen activada. El jugador roba una carta"
    },
        cards: {
      // --- NEUTRALES, ESPECIALES Y CLIMAS ---
      spe_decoy: { name: "Señuelo", quote: "Si se te acaban los campesinos, los señuelos también sirven como blanco." },
      spe_frost: { name: "Escarcha heladora", quote: "Lo mejor de la escarcha es que los cadáveres tardan más en pudrirse" },
      spe_clear: { name: "Tiempo despejado", quote: "¡Luce el sol, Dromle! ¡Luce el sol! Quizá, afin de cuentas, haya esperanza..." },
      spe_horn: { name: "Cuerno de comandante", quote: "Más uno a la moral, menos tres al oído." },
      ntr_geralt: { name: "Geralt de Rivia", quote: "Si eso es lo que hace falta para salvar el mundo, es mejor dejar que sucumba." },
      ntr_roach: { name: "Sardinilla", quote: "¡Vamos, Sardinilla! ¡Más rápido!" },
      ntr_ciri: { name: "Cirilla Fiona Elen Riannon", quote: "¿Sabes cuándo los cuentos de hadas dejan de ser cuentos? Cuando la gente empieza a creer en ellos." },
      ntr_mysterious_elf: { name: "Avallac'h", quote: "Los humanos tienen... gustos peculiares." },
      ntr_dandelion: { name: "Jaskier", quote: "Jaskier, eres un cínico, un lujurioso, un putero, un mentiroso... y mi mejor amigo." },
      ntr_triss: { name: "Triss Merigold", quote: "Créeme: puedo cuidarme solita." },
      ntr_vesemir: { name: "Vesemir", quote: "Si te condenan a la horca, pide agua. Puede pasar de todo mientras la traen." },
      ntr_yennefer: { name: "Yennefer de Vengerberg", quote: "La magia es Caos, Arte y Ciencia. Es una maldición, una bendición y un progreso." },
      spe_fog: { name: "Niebla impenetrable", quote: "El sueño de un buen comandante... la pesadilla de uno malo." },
      spe_scorch: { name: "Quemadura", quote: "Las llamas reducen a cenizas a los más poderosos. Los demás tiemblan de miedo." },
      spe_cull: { name: "Purga", quote: "No toda muerte es heroica. La mayoría son solo cuellos frágiles encontrándose con acero afilado." },
      spe_rain: { name: "Lluvia torrencial", quote: "En este país, hasta la lluvia huele a pis." },

      // --- REINOS DEL NORTE ---
      nr_villen: { name: "Villentretenmerth", quote: "También se hace llamar Borkh Tres Grajos... no se le dan muy bien los nombres." },
      nr_zoltan: { name: "Zoltan Chivay", quote: "Dicen que un enano se dejaría colgar por un amigo. Zoltan no es una excepción." },
      nr_dethmold: {
        name: "Dethmold",
        quote: "Una vez hice que un prisionero vomitara sus entrañas. Ah, qué tiempos..."
      },
      nr_siegfried: {
        name: "Siegfried de Denesle",
        quote: "Estamos en el mismo bando, brujo. Algún día te darás cuenta."
      },
      nr_sabrina: {
        name: "Sabrina Glevissig",
        quote: "La hija de los bosques kaedwenis."
      },
      nr_yarpen: {
        name: "Yarpen Zigrin",
        quote: "El mundo pertenece a quienes mejor parten cráneos y preñan mozas."
      },
      nr_foltest_king: { name: "Foltest: Rey de Temeria", quote: "Es natural y hermoso que un hombre ame a su hermana." },
      nr_foltest_lord: { name: "Foltest: Lord Comandante del Norte", quote: "Dichosos consejeros y sus planes. Yo solo confío en la espada de mi criado" },
      nr_foltest_siegemaster: { name: "Foltest: Maestro de los Asedios", quote: "Una balista no solo arrasa las murallas enemigas, sino también su moral." },
      nr_foltest_steelforged: { name: "Foltest: Forjado en Acero", quote: "Un día precioso para combatir." },
      nr_foltest_son_of_medell: { name: "Foltest: Hijo de Medell", quote: "Yo gobierno este reino. No voy a quedarme temblando en sus rincones." },
      nr_blue_stripes_1: { name: "Comando Franjas Azules", quote: "Haría lo que sea por Temeria. Principalmente, matar por ella." },
      nr_blue_stripes_2: { name: "Comando Franjas Azules", quote: "Haría lo que sea por Temeria. Principalmente, matar por ella." },
      nr_blue_stripes_3: { name: "Comando Franjas Azules", quote: "Haría lo que sea por Temeria. Principalmente, matar por ella." },
      nr_olgierd: { name: "Olgierd von Everec", quote: "Al menos ahora sabes que no pierdo la cabeza fácilmente." },
      nr_catapult_1: { name: "Catapulta", quote: "Los dioses ayudan a quienes tienen mejores catapultas." },
      nr_catapult_2: { name: "Catapulta", quote: "Los dioses ayudan a quienes tienen mejores catapultas." },
      nr_crinfrid_1: { name: "Segadores de Crinfrid cazadragones", quote: "Nos alistamos porque últimamente no hemos tenido suerte con los monstruos." },
      nr_crinfrid_2: { name: "Segadores de Crinfrid cazadragones", quote: "Nos alistamos porque últimamente no hemos tenido suerte con los monstruos." },
      nr_crinfrid_3: { name: "Segadores de Crinfrid cazadragones", quote: "Nos alistamos porque últimamente no hemos tenido suerte con los monstruos." },
      nr_ballista_1: { name: "Balista", quote: "Nunca logra acertar dos veces en el mismo sitio, lo que podría ser un verdadero problema." },
      nr_ballista_2: { name: "Balista", quote: "Nunca logra acertar dos veces en el mismo sitio, lo que podría ser un verdadero problema." },
      nr_banner_nurse: { name: "Médico del estandarte Dun", quote: "Une el rojo con el rojo, el blanco con el blanco y todo estará bien." },
      nr_esterad: { name: "Esterad Thyssen", quote: "Como todos los hombres de Thyssen, era alto, fuerte y peligrosamente bello." },
      nr_natalis: { name: "John Natalis", quote: "Esa plaza debería llevar los nombres de mis soldados fallecidos, no el mío." },
      nr_kaedwen_siege_1: { name: "Experto en asedios kaedweni", quote: "'Tienes que recalibrar el arma cinco grados.' '¿Qué haga qué con qué?'" },
      nr_kaedwen_siege_2: { name: "Experto en asedios kaedweni", quote: "'Tienes que recalibrar el arma cinco grados.' '¿Qué haga qué con qué?'" },
      nr_keira: { name: "Keira Metz", quote: "Si tengo que morir hoy, quiero estar fantástica para la ocasión." },
      nr_philippa: { name: "Philippa Eilhart", quote: "Pronto el poder de los reyes se marchitará, y la Logia ocupará el lugar que le corresponde." },
      nr_poor_infantry_1: { name: "Puta infantería pobre", quote: "¿Una corona para un veterano de guerra?" },
      nr_poor_infantry_2: { name: "Puta infantería pobre", quote: "¿Una corona para un veterano de guerra?" },
      nr_poor_infantry_3: { name: "Puta infantería pobre", quote: "¿Una corona para un veterano de guerra?" },
      nr_stennis: { name: "Príncipe Stennis", quote: "Por Dios!, lleva una armadura de oro. ¡De oro! Está claro que es un idiota." },
      nr_sheldon: { name: "Sheldon Skaggs", quote: "¡Yo estaba allí, en el frente, donde la lucha era más intensa!" },
      nr_siege_tower: { name: "Torre de asedio", quote: "Me encanta el clamor de las torres de asedio por la mañana. Suenan a victoria." },
      nr_dijkstra: { name: "Sigismund Dijkstra", quote: "El Gwent es como la política, pero más honrado." },
      nr_sheala: { name: "Síle de Tansarville", quote: "La Logia carece de humildad. La sed de poder de Phillipa podría ser el fin." },
      nr_thaler: { name: "Thaler", quote: "¡Qué mierda! No todos somos meros libertinos. Algunos tenemos sentimientos..." },
      nr_vernon: { name: "Vernon Roche", quote: "Un patriota... y un verdadero hijo de puta." },
      nr_ves: { name: "Ves", quote: "Mejor vivir un solo día como un rey que toda la vida como un mendigo." },
      nr_trebuchet: { name: "Trabuquete", quote: "El castillo no se va a demoler solito. ¡Alisten los trabuquetes!" },
      // --- NILFGAARD ---
      ne_emhyr_imperial: { name: "Emhyr var Emreis: Su Majestad Imperial", quote: "Los cielos lloraron cuando murió mi Pavetta. Por mí no llorarán." },
      ne_emhyr_emperor: { name: "Emhyr var Emreis: Emperador de Nilfgaard", quote: "Tus motivos no me interesan. Solo los resultados." },
      ne_emhyr_whiteflame: { name: "Emhyr var Emreis: La Llama Blanca", quote: "La espada solo es una de las herramientas de las que dispone un soberano." },
      ne_emhyr_relentless: { name: "Emhyr var Emreis: El Implacable", quote: "No me llaman el Paciente. Cuida que a ti no te llamen el Descabezado." },
      ne_emhyr_invader_of_the_north: { name: "Emhyr var Emreis: Invasor del Norte", quote: "Los emperadores gobiernan imperios, pero hay dos cosas que no pueden dominar: su corazón y su tiempo." },
      ne_sweers: {
        name: "Sweers",
        quote: "Si te pica la verga de no coger y tienes ganas de golpear a alguien, alístate."  },
      ne_rainfarn: {
        name: "Rainfarn",
        quote: "Morirás sufriendo tanto como ese traidor de Windhalm."
      },
      ne_rotten: {
        name: "Mangana podrida",
        quote: "El olor a podredumbre me recuerda a mi niñez."
      },
      ne_siege_eng: {
        name: "Ingeniero de asedio",
        quote: "Si se usa de forma adecuada, un compás puede ser un arma mortífera."
      },
      ne_siege_tec: {
        name: "Apoyo de asedio",
        quote: "Nunca fallo dos veces."
      },
      ne_vanhemar: {
        name: "Vanhemar",
        quote: "Los magos de fuego viven de manera espectacular... y mueren del mismo modo."
      },
      ne_zerri: {
        name: "Escorpión de fuego de Zerrikania",
        quote: "El desierto de Zerrikania solía ser un jardín exuberante... hasta su llegada."
      },
      ne_heavy_zerri: {
        name: "Escorpión de fuego pesado de Zerrikania",
        quote: "No es ideal para tomar ciudades, pero sí para reducirlas a cenizas."
      },
      ne_cahir: { name: "Cahir Mawr Dyffryn aep Ceallach", quote: "Sus ojos brillaban bajo el casco alado. Las llamas de su hoja relucían en la noche." },
      ne_shilard: { name: "Shilard Fitz-Oesterlen", quote: "La guerra solo es ruido y furia. La diplomacia es lo que forja la historia." },
      ne_renuald: { name: "Renuald aep Matsen", quote: "Dicen que la Impera no tiene miedo a nada. No es cierto. Con Renuald se cagan." },
      ne_impera_brigade_1: { name: "Brigada Impera", quote: "La Brigada Impera nunca se rinde." },
      ne_impera_brigade_2: { name: "Brigada Impera", quote: "La Brigada Impera nunca se rinde." },
      ne_impera_brigade_3: { name: "Brigada Impera", quote: "La Brigada Impera nunca se rinde." },
      ne_impera_brigade_4: { name: "Guardia de la Brigada Impera", quote: "La Brigada Impera nunca se rinde. Jamás." },
      ne_nauzicaa_1: { name: "Brigada de caballería de Nausicaa", quote: "El emperador le enseñará disciplina al Norte." },
      ne_nauzicaa_2: { name: "Brigada de caballería de Nausicaa", quote: "El emperador le enseñará disciplina al Norte." },
      ne_nauzicaa_3: { name: "Brigada de caballería de Nausicaa", quote: "El emperador le enseñará disciplina al Norte." },
      ne_stefan: { name: "Stefan Skellen", quote: "Marqué el rostro de la futura emperatriz. Ese es mi mayor logro." },
      ne_vreemde: { name: "Vreemde", quote: "La disciplina es el arma más letal del Imperio." },
      ne_morteisen: { name: "Morteisen", quote: "Ni los piqueros norteños ni los lanceros enanos podrán compararse nunca a la mejor caballería." },
      ne_letho: { name: "Letho de Guleta", quote: "Los brujos nunca mueren en sus camas." },
      ne_menno: { name: "Menno Coehoorn", quote: "Prefiero una unidad de reconocimiento atenta a una brigada de caballería." },
      ne_vattier: { name: "Vattier de Rideaux", quote: "No hay problema que no pueda resolverse mediante un asesinato bien planeado." },
      ne_tibor: { name: "Tibor Eggebracht", quote: "¡Albaaaa! ¡Adelante! ¡Alba! ¡Larga vida al Emperador!" },
      ne_assire: { name: "Assire var Anahid", quote: "Los magos nilfgaardianos pueden elegir entre la sumisión o la horca." },
      ne_cynthia: { name: "Cynthia", quote: "Los talentos de Cynthia pueden ser mortales. Necesita una correa corta." },
      ne_fringilla: { name: "Fringilla Vigo", quote: "La ceguera es un castigo adecuado para las hechiceras. Afecta su vanidad." },
      ne_black_archer: { name: "Arquero de la Infantería Negra", quote: "Siempre apunta a la rodilla." },
      ne_black_archer_1: { name: "Arquero de la Infantería Negra", quote: "Apunto a la rodilla. Siempre." },
      ne_albrich: { name: "Albrich", quote: "¿Una bola de fuego? Claro. Los deseos de Su Majestad Imperial son órdenes." },
      ne_young_emissary_1: { name: "Emisario Joven", quote: "Si cumplo bien mi cometido, quizá la próxima vez me destinen a un lugar más civilizado." },
      ne_young_emissary_2: { name: "Emisario Joven", quote: "Si salgo airoso, tal vez me manden a algún lugar civilizado." },
      ne_puttkammer: { name: "Puttkammer", quote: "Aprendí mucho en la Academia Militar de Braibant. A pelar papas, por ejemplo." },
      ne_archer_support: { name: "Arqueros auxiliares etolianos", quote: "Doble o nada, apunta a su verga." },
      ne_archer_support_1: { name: "Arqueros auxiliares etolianos", quote: "Doble o nada, apunta a su verga." },
      ne_moorvran: { name: "Morvran Voorhis", quote: "El sol del estío relejado en las aguas calmas del Alba. Eso es Nilfgaard." },

      // --- MONSTRUOS ---
      mo_eredin_commander: { name: "Eredin: Comandante de los jinetes rojos", quote: "Ten un poco de dignidad. Ya sabes cómo termina esto." },
      mo_eredin_bringer_of_death: { name: "Eredin: Portador de la muerte", quote: "Adelante. Muéstrame tus giros, tus piruetas y tus fintas. No quiero perderme el espectáculo." },
      mo_eredin_destroyer: { name: "Eredin: Destructor de mundos", quote: "Es inevitable." },
      mo_eredin_king: { name: "Eredin: Rey de la Cacería Salvaje", quote: "He esperado esto durante mucho tiempo…" },
      mo_eredin_the_treacherous: { name: "Eredin Bréacc Glas: El Traicionero", quote: "Lo estoy disfrutando. Eres mi juguete." },
      mo_ghoul: { name: "Ghul", quote: "Si los ghuls son parte del ciclo de la vida, qué cruel resulta esta." },
      mo_cow: { name: "Vaca", quote: "¡Muuu!" },
      mo_bovine_defense: { name: "Fuerza de Defensa Bovina", quote: "Un demonio se parecen a un ciervo. Un ciervo enorme y maligno." },
      mo_forktail: { name: "Colihendido", quote: "¿Colas hendidas? ¡Ja! Las colas de esas mierdas más bien parecen cuchillas." },
      mo_werewolf: { name: "Hombre lobo", quote: "Los lobos no son tan malos como dicen. Los hombres lobo… esos sí son peores." },
      mo_witch_velen: { name: "Moira: Guisadora", quote: "Te cortaremos en trocitos, muchacho. Haremos un buen caldo contigo." },
      mo_witch_velen_1: { name: "Moira: Tejedora", quote: "Percibo tu dolor. Veo tu miedo…" },
      mo_witch_velen_2: { name: "Moira: Susurradora", quote: "Sería tu media naranja... y la última." },
      mo_bruxa: { name: "Vampiro: Lamia", quote: "Una vieja vil, devorahombres y sedienta de sangre. Se parece bastante a mi suegra." },
      mo_ekkima: { name: "Vampiro: Ekimmara", quote: "¿Quién iba a decir que a los murciélagos gigantes les gustara la bisutería?" },
      mo_fleder: { name: "Vampiro: Fleder", quote: "Los vampiros supremos abrazan a sus víctimas. Los fleder las hacen pedazos." },
      mo_garkain: { name: "Vampiro: Garkain", quote: "Bebedores de sangre y devoradores de cuerpos tan viles que repugnan por su fealdad." },
      mo_katakan: { name: "Vampiro: Katakan", quote: "Bebiendo la sangre del continente desde la Conjunción." },
      mo_imlerith: { name: "Imlerith", quote: "¡Ladd nahw! ¡Mátenlos! ¡Ensucien el suelo con sus entrañas!" },
      mo_celaeno_harpy: { name: "Arpía celaeno", quote: "Las arpías comunes se alimentan de carroña. Las arpías celaeno, de sueños." },
      mo_kayran: { name: "Kairán", quote: "¿Cómo se mata a un kayran? Fácil. Vende tu mejor espada y contrata a un brujo." },
      mo_gaunter_odimm: { name: "Gaunter O'Dimm", quote: "Siempre te concede exactamente lo que has deseado. Ese es el problema." },
      mo_gaunter_odimm_darkness: { name: "Gaunter O'Dimm: Oscuridad", quote: "No temas a las sombras, sino a la luz." },
      mo_nekker: { name: "Nekker", quote: "Esas malditas cosas resultan casi adorables si ignoras su aspecto asesino." },
      mo_nekker_1: { name: "Nekker", quote: "Esas malditas cosas resultan casi adorables si ignoras su aspecto asesino." },
      mo_nekker_2: { name: "Nekker", quote: "Esas malditas cosas resultan casi adorables si ignoras su aspecto asesino." },
      mo_foglet: { name: "Boira", quote: "La niebla llega con mullidas pisadas de gato. Los boiras se arrastran como el gusano sobre la tierra." },
      mo_plague_maiden: { name: "Doncella de la peste", quote: "Los enfermos hablan maravillas de una mujer verrugosa rodeada de ratas rabiosas." },
      mo_toad: { name: "Sapo", quote: "Grande. Malo. Feo. Vive en las cloacas." },
      mo_gravehag: { name: "Bruja sepulcral", quote: "Usan la larga lengua para sorber el tuétano y fustigar a sus presas." },
      mo_leshen: { name: "Leshen", quote: "Nunca cazamos en este bosque. Aunque el pueblo entero se muera de hambre." },
      mo_caranthir: { name: "Caranthir Ar-Feiniel", quote: "¡Zirael! Aguardo." },
      mo_wyvern: { name: "Wyverno", quote: "Imagina un cruce entre una serpiente alada y una pesadilla. Bueno, los wyvernos son peores." },
      mo_gryffin: { name: "Grifo", quote: "Los grifos suelen jugar con sus presas. Se las comen vivas, pedazo a pedazo." },
      mo_arachas: { name: "Arachas", quote: "Fealdad: forma que tiene la naturaleza de decirnos que nos vayamos al carajo." },
      mo_arachas_1: { name: "Arachas", quote: "Fealdad: forma que tiene la naturaleza de decirnos que nos vayamos al carajo." },
      mo_arachas_2: { name: "Arachas", quote: "Fealdad: forma que tiene la naturaleza de decirnos que nos vayamos al carajo." },
      mo_arachas_behemoth: { name: "Arachas descomunal", quote: "Un cruce entre un cangrejo, una araña... ¡y una puta montaña!" },
      mo_draug: { name: "Draug", quote: "Algunos jamás admiten la derrota. Otros siguen luchando desde la tumba." },
      mo_botchling: {
        name: "Malogrado",
        quote: "Admite tus errores y entiérralos bien hondo o volverán para atormentarte."
      },
      mo_cockatrice: {
        name: "Gallotriz",
        quote: "Nace del huevo de un gallo... si uno se cree las bobadas de los campesinos."
      },
      mo_earth_elem: {
        name: "Elemental de tierra",
        quote: "¿La mejor estrategia contra un elemental de tierra? Correr como un loco."
      },
      mo_endrega: {
        name: "Endriago",
        quote: "¡El nido! ¡Destruye el nido o esos hijos de puta seguirán apareciendo!"
      },
      mo_fire_elemental: {
        name: "Elemental de fuego",
        quote: "El fuego es tan agradable."
      },
      mo_frightener: {
        name: "Espanto",
        quote: "¿Qué he hecho?, gritó el mago, asustado por su propia creación."
      },
      mo_gargoyle: {
        name: "Gárgola",
        quote: "Fantasías horripilantes esculpidas por artistas olvidados, y a quienes los magos han dotado vida."
      },
      mo_harpy: {
        name: "Arpía",
        quote: "Existen muchas especies de arpías, y todas son cleptómanas."
      },
      mo_ice_giant: {
        name: "Gigante de hielo",
        quote: "Solo huí una vez en mi vida. Fue del gigante de hielo, y no me avergüenzo en absoluto."
      },
      mo_ghoul_1: {
        name: "Ghul", quote: "Si los ghuls son parte del ciclo de la vida, qué cruel resulta esta."
      },
      mo_ghoul_2: {
        name: "Ghul", quote: "Si los ghuls son parte del ciclo de la vida, qué cruel resulta esta."
      },

      // --- SCOIA'TAEL ---
      sc_francesca_queen: { name: "Francesca Findabair: Reina de Dol Blathanna", quote: "Las cenizas fertilizarán la tierra. En primavera, el valle florecerá una vez más." },
      sc_francesca_beautiful: { name: "Francesca Findabair: La Bella", quote: "¡No dejes que mi belleza te distraiga mientras apuntas!" },
      sc_francesca_daisy: { name: "Francesca Findabair: Margarita del Valle", quote: "Las razas antiguas han olvidado más de lo que los humanos sabrán jamás." },
      sc_francesca_pureblood: { name: "Francesca Findabair: Elfa de Sangre Pura", quote: "Dol Blathanna puede y debe seguir siendo un refugio para los Aen Seidhe." },
      sc_francesca_hope_of_the_aen_seidhe: { name: "Francesca Findabair: La esperanza de los Aen Seidhe", quote: "Daede sian caente, Aen Seidhe en'allane ael coeden..." },
      sc_ciaran: {
        name: "Ciaran aep Easnillien",
        quote: "La libertad se firmará con sangre, no con tinta."
      },
      sc_riordain: { name: "Riordain", quote: "Míralos fijamente a los ojos, deléitate con su terror. Luego da el golpe mortal." },
      sc_havekar_support: { name: "Contrabandista havekar", quote: "Lucho por quien pague mejor. O por quien sea más fácil de robar." },
      sc_havekar_support_1: { name: "Contrabandista havekar", quote: "Lucho por quien pague mejor. O por quien sea más fácil de robar." },
      sc_havekar_support_2: { name: "Contrabandista havekar", quote: "Lucho por quien pague mejor. O por quien sea más fácil de robar." },
      sc_dennis: { name: "Dennis Cranmer", quote: "Sé cumplir órdenes, así que toma tus consejos y métetelos por donde no te da el sol." },
      sc_mahakam: { name: "Defensor de Mahakam", quote: "Te lo digo yo, nacimos para la batalla: ¡les cortamos directo a las rodillas!" },
      sc_mahakam_1: { name: "Defensor de Mahakam", quote: "Te lo digo yo, nacimos para la batalla: ¡les cortamos directo a las rodillas!" },
      sc_barclay: { name: "Barclay Els", quote: "¿Nuestro aguamiel huele a orín? ¡Déjame arreglarlo rompiéndote la puta nariz!" },
      sc_isengrim: { name: "Isengrim Faoiltiarna", quote: "Lo comprenden en cuanto ven mi cicatriz: la certeza de una muerte inminente." },
      sc_dol_infantry_1: { name: "Batidor de Dol Blathanna", quote: "Olfatean como perros, corren como ciervos y matan como malditos hijos de puta." },
      sc_dol_infantry_2: { name: "Batidor de Dol Blathanna", quote: "Olfatean como perros, corren como ciervos y matan como malditos hijos de puta." },
      sc_dwarven: {
        name: "Hostigador enano",
        quote: "He trabajado siempre con un pico. Blandir un hacha no será ningún problema."
      },
      sc_dwarven_1: {
        name: "Hostigador enano",
        quote: "He trabajado siempre con un pico. Blandir un hacha no será ningún problema."
      },
      sc_dwarven_2: {
        name: "Hostigador enano",
        quote: "He trabajado siempre con un pico. Blandir un hacha no será ningún problema."
      },
      sc_eithne: {
        name: "Eithné",
        quote: "La reina dríada tiene ojos de plata fundida y un corazón de acero forjado."
      },
      sc_vrihedd_cadet: { name: "Cadete de Vrihedd", quote: "El odio arde más que el fuego y corta más profundo que cualquier espada." },
      sc_vrihedd_brigade_1: { name: "Brigada de Vrihedd", quote: "'¿Vrihedd? ¿Qué significa eso?' 'Problemas.'" },
      sc_saskia: { name: "Saesenthessis", quote: "Hermosa, pura, feroz: el icono perfecto para una rebelión." },
      sc_havekar_nurse: { name: "Sanadora havekar", quote: "Claro que te curaré. Pero te costará dinero." },
      sc_havekar_nurse_1: { name: "Sanadora havekar", quote: "Claro que te curaré. Pero te costará dinero." },
      sc_havekar_nurse_2: { name: "Sanadora havekar", quote: "Claro que te curaré. Pero te costará dinero." },
      sc_elf_skirmisher: { name: "Hostigador élfico", quote: "Al contrario de lo que se cree, los elfos no coleccionamos cabelleras humanas. Están llenas de piojos." },
      sc_elf_skirmisher_1: { name: "Hostigador élfico", quote: "Al contrario de lo que se cree, los elfos no coleccionamos cabelleras humanas. Están llenas de piojos." },
      sc_elf_skirmisher_2: { name: "Hostigador élfico", quote: "Al contrario de lo que se cree, los elfos no coleccionamos cabelleras humanas. Están llenas de piojos." },
      sc_dol_archer: { name: "Arquera de Dol Blathanna", quote: "Da un paso más, dh'oine. Te verás mejor con una flecha entre los ojos." },
      sc_milva: { name: "Milva", quote: "Con cada flecha que suelto, pienso en mi padre. Estaría orgulloso. Eso creo." },
      sc_iorveth: { name: "Iorveth", quote: "Rey o mendigo, ¿qué más da? Un dh'oine menos." },
      sc_vrihedd_brigade: { name: "Veterano de la Brigada Vrihedd", quote: "'¿Vrihedd? ¿Qué significa eso?' 'Problemas.'" },
      sc_yaevinn: { name: "Yaevinn", quote: "Somos las gotas de lluvia que juntas forman la violenta tempestad." },
      sc_toruviel: { name: "Toruviel", quote: "Te mataría con gusto en un combate cuerpo a cuerpo, pero apestas, humano." },
      sc_filavandrel: { name: "Filavandrel aen Fidhail", quote: "Aunque somos pocos y estamos dispersos, nuestros corazones arden con más fuerza que nunca." },
      sc_temptress: { name: "Ida Emean aep Sivney", quote: "Soy una sabia. Mi poder se basa en adquirir conocimientos, no en compartirlos." },
      sc_schirru: { name: "Schirru", quote: "Es el momento de mirar a la muerte a los ojos." },
      // --- SKELLIGE ---
      spe_mardroeme: { name: "Mardroeme", quote: "Si comes bastantes, el mundo nunca volverá a ser el mismo..." },
      spe_skellige_fleet: { name: "Flota de Skellige", quote: "¡Mirad el horizonte! ¡Ya vienen!" },
      spe_storm: { name: "Tormenta de Skellige", quote: "Esta no es una tormenta normal. Esta es la ira de los dioses." },
      sk_crach_an_craite: { name: "Crach an Craite", quote: "Un rey ha de ser sabio. Un rey ha de infundir respeto. Un rey ha de tener huevos." },
      sk_king_bran: { name: "Bran an Tuirseach", quote: "Nadie puede reemplazar a Bran. Aunque seguro lo intentarán." },
      sk_birna: { name: "Birna Bran", quote: "Skellige debe tener un rey fuerte. Cueste lo que cueste." },
      sk_madman_lugos: { name: "Lugos el Loco", quote: "¡AAAAAAAAARGH!" },
      sk_holger: { name: "Holger Manonegra", quote: "Brindemos por el emperador de Nilfgaard: ¡que su verga se quede flácida para siempre!" },
      sk_arnvald: { name: "Arnvald", quote: "Su nombre en la isla era sinónimo de lealtad. Durante un tiempo." },
      sk_kambi: { name: "Kambi", quote: "Cuando llegue el momento, el gallo Kambi cacareará y despertará a Hemdall" },
      sk_shield_maiden_1: { name: "Dama del Escudo del clan Drummond", quote: "Se estrellarán contra nuestros escudos como olas en una costa rocosa." },
      sk_shield_maiden_2: { name: "Dama del Escudo del clan Drummond", quote: "Se estrellarán contra nuestros escudos como olas en una costa rocosa." },
      sk_shield_maiden_3: { name: "Dama del Escudo del clan Drummond", quote: "Se estrellarán contra nuestros escudos como olas en una costa rocosa." },
      sk_draig: { name: "Draig Bon-Dhu", quote: "Escuchen el relato de las heroicas hazañas del clan An Craite" },
      sk_donar: { name: "Donar an Hindar", quote: "He reunido a todos los jarls. Ahora expongan sus argumentos." },
      sk_craite_warrior_1: { name: "Guerrero del clan An Craite", quote: "¡Traeré tanta gloria a los An Craite que los bardos se quedarán afónicos de cantar mis alabanzas!" },
      sk_craite_warrior_2: { name: "Guerrero del clan An Craite", quote: "¡Traeré tanta gloria a los An Craite que los bardos se quedarán afónicos de cantar mis alabanzas!" },
      sk_dimun: {
        name: "Pirata del clan Dimun",
        quote: "Puedo ver el miedo en sus ojos. Me temen... ¡Temen al clan Dimun!"
      },
      sk_heymaey: {
        name: "Escaldo del clan Heymaey",
        quote: "Las hazañas del clan Heymaey pasarán a la historia"
      },
      sk_tordarroch: {
        name: "Armero del clan Tordarroch",
        quote: "Te estás ganando una paliza."
      },
      sk_olaf: {
        name: "Olaf",
        quote: "Muchos han intentado derrotar a Olaf. Pero no podrán contártelo, pues están muertos."
      },
      sk_svanrige: {
        name: "Svanrige",
        quote: "El emperador también consideró que fue rey por accidente. Al principio."
      },
      sk_udalryk: {
        name: "Udalryk",
        quote: "¡Aaaaargh! ¡Vengan a buscarme si tienen huevos!"
      },
      sk_cerys: { name: "Cerys", quote: "Me llaman Gavilana, ¿sabes por qué? Porque como ratas como tú en el desayuno." },
      sk_hemdall: { name: "Hemdall", quote: "Cuando llegue la hora del Frío blanco, Hemdall hará sonar la llamada a la batalla." },
      sk_hjalmar: { name: "Hjalmar an Craite", quote: "¡En lugar de llorar a los caídos, brindemos por su memoria!" },
      sk_young_berserker_1: { name: "Joven berserker", quote: "¿Me estás provocando?" },
      sk_young_berserker_2: { name: "Joven berserker", quote: "¡Sangre para Svalblod! ¡Cráneos para su trono!" },
      sk_young_berserker_3: { name: "Joven berserker", quote: "¡Golpéame! ¡Vamos, más fuerte! ¿A esto le llamas dolor?" },
      sk_transformed_young_berserker: { name: "Joven berserker transformado", quote: "¡Rooaaar!" },
      sk_vildkaarl: { name: "Vildkaarl", quote: "¡Matar, aplastar, rajar!" },
      sk_berserker: { name: "Berserker", quote: "Los mercenarios luchan por monedas. Los caballeros se baten por honor. Él mata por sangre." },
      sk_transformed_vildkaarl: { name: "Vildkaarl transformado", quote: "Los vi luchar una vez en mi vida... y con una vez bastó." },
      sk_transformed_berserker: { name: "Berserker transformado", quote: "¿Este oso te sabe raro?" },
      sk_blueboy: { name: "Lugos el Amoratado", quote: "Estoy a punto de vomitar de tanto aburrimiento" },
      sk_gremist: { name: "Gremist", quote: "Un archidruida, un maestro de la alquimia y el viejo más gruñón de las Islas." },
      sk_brokva_archer: { name: "Arquero del clan Brokvar", quote: "Así que puedes acertar a un blanco en movimiento a doscientos pasos. Yo también. Durante una tormenta." },
      sk_ermion: { name: "Armiño", quote: "Solo los ignorantes desprecian la importancia de los mitos." },
      sk_war_longship: { name: "Barcoluengo de guerra", quote: "Dicen que el corazón de Hemdall se agranda cada vez que los barcoluengos zarpan para saquear." },
      sk_light_longship: { name: "Barcoluengo ligero", quote: "¿Escapar de ellos? ¿En las aguas de Skellige? Buena suerte" },
      // --- REDANIA ---
      spe_execution: { name: "Ejecución", quote: "¡No puedo respirar, maldita sea! ¿No pueden quemar a estos desgraciados en otro sitio?" },
      spe_royal_decree: { name: "Decreto real", quote: "...por la presente decreto lo siguiente..." },
      spe_decoration: { name: "Condecoración", quote: "¡Ni riqueza ni fama, sino intenciones verdaderas: eso es lo que hace un héroe de ti!" },
      spe_royal_guards: { name: "Guardia Real de Radovid", quote: "Harán cualquier cosa por su rey. Saben lo que les hará si se niegan." },
      re_radovid_king_redania: { name: "Radovid: Rey de Redania", quote: "Juez. Jurado. Verdugo. Rey." },
      re_radovid_mad_king: { name: "Radovid: El Rey Loco", quote: "Un rey debe ser despiadado con sus enemigos y generoso con sus amigos." },
      re_radovid_strategist: { name: "Radovid: Estratega", quote: "Dicen que el ajedrez enseña a pensar estratégicamente. ¡Menuda sarta de tonterías!" },
      re_redanian_knight_1: { name: "Caballero redaniano", quote: "¡Por la gloria! ¡Por Radovid!" },
      re_redanian_knight_2: { name: "Caballero redaniano", quote: "¡No puedes detener a un caballo de caballería al galope!" },
      re_priscilla: { name: "Priscilla", quote: "Imagina a Jaskier con vestido y te harás una idea general." },
      re_redanian_elite: { name: "Élite redaniana", quote: "Moriré por Redania, mataré por Redania… ¡Incluso comeré gusanos por Redania!" },
      re_olgierd: { name: "Olgierd von Everec", quote: "Al menos ahora sabes que no pierdo la cabeza fácilmente." },
      re_trollololo: { name: "Trollololo", quote: "Yo unir ejército rey Radovid. Tener orden: vigilar barquitos." },
      re_gaunter_odimm: { name: "Gaunter O'Dimm", quote: "Siempre concede exactamente lo que deseas. Ese es el problema." },
      re_gaunter_odimm_darkness: { name: "Gaunter O'Dimm: Oscuridad", quote: "No temas a las sombras, sino a la luz." },
      re_black_cat_dog: { name: "Gato Negro y Perro", quote: "Preferimos guardarnos nuestros nombres. Piensa en nosotros como... amigos de la casa." },
      re_vlodimir_von_everec: { name: "Vlodimir von Everec", quote: "A Vlodimir le gustaba pasarlo bien en vida y echó mucho de menos divertirse tras su muerte." },
      re_caretaker: { name: "El Cuidador", quote: "Hay más cosas en el cielo y en la tierra de las que han soñado todos los filósofos del mundo." },
      re_graden: { name: "Graden", quote: "Al principio quemábamos cualquier tomo de magia negra que encontrábamos. Últimamente decidimos que sería sabio leerlos primero." },
      re_shani: { name: "Shani", quote: "Soy médica. Suelo saber lo que hago cuando receto algo." },
      re_iris_von_everec: { name: "Iris von Everec", quote: "Recuerdo muy poco... Sin embargo, cuando pienso en mi rosa, empiezo a recordar lo que fue." },
      re_ewald_borsodi: { name: "Ewald Borsodi", quote: "He trazado este plan durante más de un año, pero ha llegado la hora de actuar. ¿Puedo contar con tu ayuda?" },
      re_horst_borsodi: { name: "Horst Borsodi", quote: "Mi casa de subastas es, ante todo, un lugar de reunión para la élite de la élite." },
      re_sigi_reuven: { name: "Sigi Reuven", quote: "¿Seguro que no te resulta ni un poco familiar...?" },
      re_phillippa: { name: "Philippa Eilhart", quote: "Philippa Eilhart, aunque muy atractiva, era decididamente muy poco amable." },
      re_foot_soldier_1: { name: "Infante redaniano", quote: "Moriré por Redania, mataré por Redania… ¡Hasta comeré gusanos por Redania!" },
      re_foot_soldier_2: { name: "Infante redaniano", quote: "Moriré por Redania, mataré por Redania… ¡Hasta comeré gusanos por Redania!" },
      re_agent: { name: "Agente redaniano", quote: "Ocho veces campeón de escondite en solitario." },
      re_archer: { name: "Arquero redaniano", quote: "Lo último que oirás será el chasquido de la cuerda del arco al soltarse." },
      // --- TOUSSAINT ---
      spe_toussaint_wine: { name: "Vino de Toussaint", quote: "¡En honor a nuestros nobles caballeros, festejaremos desde el anochecer hasta la primera luz del alba!" },
      to_anna_henrietta_duchess: { name: "Anna Henrietta: Duquesa de Toussaint", quote: "Nobles caballeros, os saludo." },
      to_anna_henrietta_ladyship: { name: "Anna Henrietta: Su Ilustrísima Señoría", quote: "La impertinencia es lo único que no puedo tolerar." },
      to_anna_henrietta_little_weasel: { name: "Anna Henrietta: Comadreja", quote: "Habéis jurado vuestros votos, habéis preparado cuerpo y alma. Ha llegado la hora de ponerlos a prueba." },
      to_gregoire_gorgon: { name: "Grégoire de Gorgon", quote: "¿Grégoire? ¿Esa montaña de músculo envuelta en armadura? ¡Claro que he oído hablar de él! ¿Quién no?" },
      to_knight_errant_1: { name: "Caballero andante", quote: "Abandona la senda de la vergüenza y te perdonaremos la vida." },
      to_knight_errant_2: { name: "Caballero andante", quote: "Abandona la senda de la vergüenza y te perdonaremos la vida." },
      to_bootblack: { name: "Limpiabotas", quote: "No estarás buscando trabajo, ¿verdad? Haríamos un buen dúo." },
      to_toussaint_knight_1: { name: "Caballero de Toussaint", quote: "Juro por la garza que pagarás con tu propia sangre." },
      to_toussaint_knight_2: { name: "Caballero de Toussaint", quote: "Juro por la garza que pagarás con tu propia sangre." },
      to_toussaint_knight_3: { name: "Caballero de Toussaint", quote: "Juro por la garza que pagarás con tu propia sangre." },
      to_minstrel: { name: "Juglar", quote: "Había un caballero que bebió con vino, cabalgando por el camino, señor; y allí encontró a una hermosa dama, entre los montones de heno, señor..." },
      to_regis: { name: "Regis", quote: "Los más educados me considerarían un monstruo. Un engendro que bebe sangre." },
      to_regis_higher_vampire: { name: "Regis: Vampiro superior", quote: "Su mirada hipnotiza en un sueño profundo. Luego bebe hasta saciarse, se convierte en murciélago y se aleja volando." },
      to_damien_tour: { name: "Damien de la Tour", quote: "Serví bien a Beauclair. Al menos... espero haberlo hecho." },
      to_dettlaff: { name: "Dettlaff", quote: "No amaba como un hombre, sino como un animal. Locamente, profundamente, incondicionalmente. Salvajemente." },
      to_dettlaff_higher_vampire: { name: "Dettlaff: Vampiro superior", quote: "No amaba como un hombre, sino como un animal. Locamente, profundamente, incondicionalmente. Salvajemente." },
      to_champion: { name: "Campeón del torneo", quote: "¡Tu presencia en este torneo es una afrenta a mi honor!" },
      to_milton: { name: "Milton de Peyrac-Peyran", quote: "Reluciendo bajo los rayos del sol de Beauclair, era inconfundible este caballero andante que portaba la cabeza de un gran toro blanco en su escudo." },
      to_lui_alberni: { name: "Lui Alberni", quote: "Algunos afirman que Golyat fue antaño un famoso caballero..." },
      to_lui_alberni_golyat: { name: "Lui Alberni: Golyat", quote: "Algunos afirman que Golyat fue antaño un famoso caballero..." },
      to_barnabas: { name: "Barnabas Basil-Foulty", quote: "Os serviré como mayordomo de Corvo Bianco." },
      to_vivienne: { name: "Vivienne", quote: "Vivienne es un bicho un poco raro para ser dama de compañía. ¡Pero por los dioses, no se puede negar su belleza y gracia!" },
      to_vivienne_oriole: { name: "Vivienne: Oropéndola", quote: "¿A quién no le gustaría vivir libre como un pájaro? Bueno, pregúntale a Vivienne de Tabris." },
      to_marlene: { name: "Marlene: Tumularia", quote: "Nadie se sentará a cenar contigo a tu mesa, ninguna cuchara que tengas te saciará, nunca más desearás ver tu reflejo en el espejo." },
      to_orianna: { name: "Orianna", quote: "Lobos duermen entre los árboles, murciélagos se mecen en la brisa..." },
      to_orianna_bruxa: { name: "Orianna", quote: "...pero un alma yace ansiosa, bien despierta, temiendo la estirpe de necrófagos, brujas y espectros." },
      to_artorius_vigo: { name: "Artorius Vigo", quote: "Se dice que creó una ilusión tan realista que él mismo empezó a creerla..." },
      to_witch_lynx_crag: { name: "Bruja del Risco del Lince", quote: "Vive en una choza en lo alto del Risco del Lince y es temida por muchos lugareños." },
      to_guillaume: { name: "Guillaume de Launfal", quote: "Guillaume era el modelo mismo de caballero andante: el estandarte vivo de Toussaint." },
      to_palmerin: { name: "Palmerin de Launfal", quote: "Corría el rumor de que el estimado barón Palmerin de Launfal había caído en un profano romance con una súcubo." },
      to_duchess_informant: { name: "Informante de la duquesa", quote: "Anna Henrietta despierta cada mañana con el canto de sus pájaros cantores." },
      to_prophet_lebioda: { name: "Profeta Lebioda", quote: "Sé juez y gobernante de ti mismo, pues solo tú responderás de tus actos ante ti." },
      to_roderick: { name: "Roderick de Dun Tynne", quote: "Roderick vivía como un recluso, evitando a la sociedad en general." },
      to_unseen_elder: { name: "Anciano Oculto", quote: "Nadie, ni siquiera entre los vampiros superiores, sabe exactamente cuántos años tiene el Anciano Oculto." },
      to_syanna: { name: "Sylvia Anna", quote: "Majestad... La princesa ha sido tocada por la maldición del Sol Negro. Me temo que no hay esperanza..." },
      to_lady_lake: { name: "Dama del Lago", quote: "Toma esta espada como señal de mi favor. Durante siglos yació en estas profundidades, esperando... por ti." },
      // --- VELEN ---
      spe_curse: { name: "Maldición", quote: "Quienquiera que venga aquí morirá entre terribles agonías." },
      ve_lady_wood_whispess: { name: "Damas del Bosque: Susurradora", quote: "Seré tu mejor... y tu última." },
      ve_lady_wood_brewess: { name: "Damas del Bosque: Cocinera", quote: "Te cortaremos en pedazos, muchacho. Harás un buen caldo." },
      ve_lady_wood_weavess: { name: "Damas del Bosque: Tejedora", quote: "Siento tu dolor. Veo tu miedo..." },
      ve_ghost_tree: { name: "El Espíritu del Árbol", quote: "Mucho misterio rodea al espíritu, pero algo parece seguro: las Moiras la mataron y luego capturaron su espíritu y lo aprisionaron en el árbol." },
      ve_cutthroat: { name: "Degollador", quote: "Ahhh, nada tan reconfortante como el sonido de la sangre gorgoteando." },
      ve_angry_peasants: { name: "Campesinos furiosos", quote: "¿Quieres saber cuál es su problema? Siempre tienen hambre." },
      ve_deserter_1: { name: "Desertor", quote: "Que le den al ejército." },
      ve_deserter_2: { name: "Desertor", quote: "¡Que le den al rey!" },
      ve_marauder_1: { name: "Merodeador", quote: "Torturaremos al mercader y venderemos los caballos." },
      ve_marauder_2: { name: "Merodeador", quote: "¡Es porque somos libres de hacer lo que queramos! ¡Ja, ja, ja!" },
      ve_abandoned_girl: { name: "Niña abandonada", quote: "Los campesinos locales dejan niños en el bosque como ofrenda a las Damas del Bosque." },
      ve_bloody_baron: { name: "Barón Sanguinario", quote: "No he sido un buen padre. ¡Pero sin duda he sido un buen guerrero!" },
      ve_water_hag: { name: "Bruja del agua", quote: "La gente dice que las brujas del agua son las esposas de los sumergidos. Si es verdad, no me extraña que tengan tan mal genio." },
      ve_allgod: { name: "Tododiós", quote: "¡Haced vuestros sacrificios o enfrentaos a la ira divina! Más vale que la comida sea buena o preparaos para afrontar mi cólera de todos modos." },
      ve_drowner: { name: "Sumergido", quote: "Aunque el brujo codicia el oro, por dar muerte a un sumergido no le darás sino un penique de plata, o tres medios peniques, a lo sumo." },
      ve_ghoul_1: { name: "Necrófago", quote: "Si los necrófagos forman parte del Círculo de la Vida... entonces es un maldito círculo vicioso." },
      ve_ghoul_2: { name: "Necrófago", quote: "Un visitante frecuente de los campos de batalla." },
      ve_hungry_wolves_1: { name: "Lobos hambrientos", quote: "Rodeados por aquella manada de lobos, nos sentimos como tres cerditos." },
      ve_hungry_wolves_2: { name: "Lobos hambrientos", quote: "Los lobos salieron del bosque, devoraron el ganado y luego rodearon la casa. Aullaban como locos." },
      ve_hungry_wolves_3: { name: "Lobos hambrientos", quote: "'Tranquilos, sé cómo domar lobos...' — Últimas palabras de Dunbar el Cazador." },
      ve_hungry_wolves_4: { name: "Lobos hambrientos", quote: "Como con cualquier bestia, lidia con ellos de forma rápida y cuidadosa." },
      ve_noonwraith: { name: "Dama del mediodía", quote: "Nacen de alguna horrible tragedia ligada a un amor desdichado." },
      ve_penitent: { name: "Penitente", quote: "Los lugares que acecha este monstruo se cubren rápidamente de niebla y oscuridad. Quienes se pierden en ellas rara vez regresan con los vivos." },
      ve_nightwraith: { name: "Dama de la noche", quote: "¿Cuánto daño puede hacer una mujer pálida y demacrada, envuelta en un vestido desgarrado? Mucho, al parecer." },
      ve_fiend: { name: "Demonio", quote: "Un demonio parece un ciervo. Un ciervo enorme y malvado." },
      ve_chort: { name: "Chort", quote: "Los chorts son más pequeños que los demonios, cierto. Pero siguen siendo lo bastante grandes para matar." },
      ve_fugas: { name: "Fugas", quote: "Je, ¿dándome órdenes? ¿Tú? ¿Un humano?" },
      ve_tamara_strenger: { name: "Tamara Strenger", quote: "Una vez que el calor del Fuego ha encendido tu corazón, te da fuerza y te guía por la senda de la verdad el resto de tu vida." },
      ve_johnny: { name: "Johnny", quote: "Pedro Pérez picó al príncipe Próximo un puñado de pimientos picantes junto al Pontar." },
      ve_thecla: { name: "Thecla", quote: "Era una anciana muy vieja y ciega a la que los lugareños consideraban sabia." },
      ve_anna_strenger: { name: "Anna Strenger", quote: "Anna odiaba tanto a su marido que estaba dispuesta a hacer cualquier cosa con tal de librarse de él... y del hijo que había puesto en su interior." },
      ve_pellar: { name: "El Adivino", quote: "Reunid espíritus para este velatorio, que un alma errante no quede desamparada, oíd mi llamada, mi humilde súplica, desatad sus cadenas, dejadla libre." },

      // --- CACERÍA SALVAJE ---
      spe_dimensional_door: { name: "Portal dimensional", quote: "Muy útil para viajar a otras dimensiones y traer el apocalipsis sobre el mundo." },
      spe_white_frost_1: { name: "Frío blanco", quote: "¡Es el principio del fin!" },
      spe_white_frost_2: { name: "Frío blanco", quote: "¡Es el principio del fin!" },
      spe_white_frost_3: { name: "Frío blanco", quote: "¡Es el principio del fin!" },
      wh_eredin_commander: { name: "Eredin: Comandante de los Dearg Ruadhri", quote: "¿Alguna última palabra?" },
      wh_auberon_king: { name: "Auberon Muircetach: Rey de los Aen Elle", quote: "Tras haber vivido más de seiscientos cincuenta años, poco queda que emocione." },
      wh_winter_queen: { name: "Reina del Invierno: Destructora de Mundos", quote: "La verdad no es más que una esquirla de hielo." },
      wh_caranthir_navigator: { name: "Caranthir Ar-Feiniel: Hechicero-Navegante", quote: "Un hijo predilecto que eligió una vida de villanía." },
      wh_imlerith_general: { name: "Imlerith: General de la Cacería Salvaje", quote: "Las hermanas dijeron que vendrías. Te vieron llegar en la superficie del agua." },
      wh_wild_hunt_warrior_1: { name: "Guerrero de la Cacería Salvaje", quote: "Se acerca el Frío blanco." },
      wh_wild_hunt_warrior_2: { name: "Guerrero de la Cacería Salvaje", quote: "Considera una broma excelente partir los cráneos de los vivos con los cráneos de los muertos." },
      wh_imlerith: { name: "Imlerith", quote: "Se jactaba de que ningún arma atravesaría jamás su armadura. Y tenía razón... incluso en la muerte." },
      wh_cirilla: { name: "Cirilla", quote: "Zireael posee un gran poder que no puede controlar." },
      wh_avallach: { name: "Avallac'h", quote: "Los humanos tienen... gustos peculiares." },
      wh_wild_hunt_rider_1: { name: "Jinete de la Cacería Salvaje", quote: "Primero los cuernos de búfalo sobre sus yelmos irrumpen en la vista, luego la cresta entre ellos." },
      wh_wild_hunt_rider_2: { name: "Jinete de la Cacería Salvaje", quote: "La cabalgata de espectros sobre caballos no muertos galopando por el cielo." },
      wh_wild_hunt_rider_3: { name: "Jinete de la Cacería Salvaje", quote: "PINTAN el cielo de nieve y la tierra de fuego." },
      wh_aen_elle_conqueror_1: { name: "Conquistador Aen Elle", quote: "El fin de un mundo puede ser el comienzo de otro." },
      wh_aen_elle_conqueror_2: { name: "Conquistador Aen Elle", quote: "¡Si no se someten, serán expulsados!" },
      wh_aen_elle_conqueror_3: { name: "Conquistador Aen Elle", quote: "Para su noble estirpe la moralidad no es más que un capricho del que disfrutan otros. Más concretamente, los que pierden." },
      wh_wild_hunt_hound_1: { name: "Sabueso de la Cacería Salvaje", quote: "¡Gritad '¡Estragos!' y soltad a los perros de la guerra!" },
      wh_wild_hunt_hound_2: { name: "Sabueso de la Cacería Salvaje", quote: "¿Quién es un buen chico? Bueno, desde luego él no." },
      wh_nithral: { name: "Nithral", quote: "La cabalgata personal de Eredin incluye solo a los más brutales y feroces de los Aen Elle." },
      wh_geels: { name: "Ge'els", quote: "Las pinturas deben transmitir emoción, no palabras." },
      wh_naglfar_taskmaster: { name: "Capataz del Naglfar", quote: "Se asegura de que el barco siga a flote exprimiendo la esencia vital de esas insignificantes alimañas humanas." },
      wh_naglfar_crew: { name: "Tripulación del Naglfar", quote: "Los humanos no saben qué impulsa al Naglfar. Para quienes descubren la verdad... bueno, ya es demasiado tarde." },
      wh_naglfar_cartographer: { name: "Cartógrafo del Naglfar", quote: "¡Ya casi llegamos, mi señor!" },
      wh_naglfar: { name: "Naglfar", quote: "El Naglfar librará la batalla final entre el bien y el mal conocida como Ragh nar Roog." },
      wh_navigator_1: { name: "Navegante", quote: "Son magos poderosos que tenían la capacidad de manipular el espacio y abrir portales entre diferentes mundos." },
      wh_navigator_2: { name: "Navegante", quote: "Guiaban a los Jinetes de la Cacería por senderos místicos a través del tiempo y el espacio para alcanzar otros mundos." },
      wh_navigator_3: { name: "Navegante", quote: "Todos ellos son aprendices de Avallac'h." },
      // --- UNIVERSO THE WITCHER (PARTE 1) ---
      wu_vilgefortz_magician_kovir: { name: "Vilgefortz: Mago de Kovir", quote: "La naturaleza carece del conocimiento del pensamiento filosófico." },
      wu_tissaia: { name: "Tissaia de Vries", quote: "No entrarán aquí. ¡Nadie invitó a esos lacayos realistas que cumplen las órdenes de sus reyes cortos de miras!" },
      wu_rats_giselher: { name: "Las Ratas: Giselher", quote: "¿Quiere hacernos enfadar? Dejad que hable ese bastardo." },
      wu_rats_asse: { name: "Las Ratas: Asse", quote: "Llevaba tres días cazando nilfgaardianos, enloquecido por el deseo de venganza por lo que los merodeadores le habían hecho a su familia." },
      wu_rats_iskra: { name: "Las Ratas: Iskra", quote: "La velocidad agitó su hermoso cabello oscuro, revelando una pequeña oreja puntiaguda adornada con un pendiente de filigrana." },
      wu_rats_kayleigh: { name: "Las Ratas: Kayleigh", quote: "Había despertado entre humo, fuego y sangre, tendido entre los cadáveres de sus padres adoptivos y hermanos." },
      wu_rats_mistle: { name: "Las Ratas: Mistle", quote: "Tras el tocón apareció una joven de cabello rubio corto, con jubón rojo y botas altas y relucientes por encima de la rodilla." },
      wu_rats_reef: { name: "Las Ratas: Reef", quote: "Cuidar de los heridos no era costumbre entre los asesinos de los escuadrones especiales nilfgaardianos." },
      wu_ralf_blunden: { name: "Ralf Blunden", quote: "El sello distintivo del Profesor es su sofisticada elección de palabras y sus comentarios ingeniosos." },
      wu_bomb_heaver: { name: "Lanzabombas", quote: "¡Cuidado con las cabezas!" },
      wu_gascon_light_cavalry: { name: "Caballería ligera de Gascon", quote: "¡Comienza la persecución!" },
      wu_gascon_slinger: { name: "Honderos de Gascon", quote: "Cuanto más grandes son, más fácil es acertarles." },
      wu_gascon_infiltrator: { name: "Infiltrado de Gascon", quote: "Tenemos un trabajo que hacer." },
      wu_gascon: { name: "Gascon", quote: "Los Perros Callejeros de Spalla... ¿sois vos quien los lidera? ¿A vos os llaman el Duque de los Perros?" },
      wu_dorregaray: { name: "Dorregaray de Vole", quote: "Dorregaray es un aficionado a los monstruos, aunque ha desarrollado su propio sistema de clasificación." },
      wu_ortolan: { name: "Gran Maestre Ortolan", quote: "Fue un mago legendario que estuvo a cargo de los experimentos realizados en el castillo de Rissberg." },
      wu_coral: { name: "Coral", quote: "Su verdadero nombre era Astrid Lyttneyd Ásgeirrfinnbjornsdottir, pero eso nunca cabía en ningún formulario." },
      wu_leo_bonhart: { name: "Leo Bonhart", quote: "¿Así que no temes a la muerte? Entonces mira a esa pequeña Rata. Esto es la muerte." },
      wu_azar_javed: { name: "Azar Javed", quote: "Esta vez has meado contra un tornado." },
      wu_strays_spalla: { name: "Perros Callejeros de Spalla", quote: "Te aliviaré del peso de esa bolsa." },
      wu_gerhart_aelle: { name: "Gerhart de Aelle", quote: "Gerhart de Aelle, alias Hen Gedymdeith, fue el hechicero vivo más anciano... hasta su muerte durante el golpe de Thanedd." },
      wu_lydia_bredevoort: { name: "Lydia van Bredevoort", quote: "Ya fuera con pincel o con hechicería, no había suceso, emoción o escena más allá del poder de representación de Lydia. Salvo la alegría." },
      wu_dana_meadbh: { name: "Dana Méadbh", quote: "Sobre las hierbas que cubrían el claro flotaba una reina de cabellos dorados. La Reina de los Campos." },
      wu_rience: { name: "Rience", quote: "Me encanta ver sufrir a la gente." },
      wu_visenna: { name: "Visenna", quote: "La cicatriz quedará, por supuesto. Una nueva para tu colección." },
      wu_operator: { name: "El Operador", quote: "Mientras el tiempo y el espacio colapsan ante nosotros, se expanden detrás de nosotros..." },
      wu_cosimo_malaspina: { name: "Cosimo Malaspina: Maestro de Mutaciones", quote: "Los niños le piden regalos constantemente. No sabe por qué, pero le ayuda a encontrar sujetos para sus experimentos." },
      wu_coen: { name: "Coën", quote: "No existe tal cosa como una pelea justa. Cada ventaja y cada oportunidad que surge se aprovecha en combate." },
      wu_stygga_castle: { name: "Castillo de Stygga", quote: "Los brujos de la Escuela del Gato no se quedaron mucho tiempo en el castillo de Stygga. Ni en ningún otro lugar, en realidad." },
      wu_vesemir: { name: "Vesemir", quote: "Si te van a ahorcar, pide agua. Cualquier cosa puede pasar antes de que la traigan." },
      wu_haern_caduch: { name: "Haern Caduch", quote: "Tallada en la roca helada de las montañas Amell, la ubicación de la abandonada Escuela del Oso sigue siendo un secreto bien guardado." },
      wu_ivo_belhaven: { name: "Ivo de Belhaven", quote: "No es de razón de lo que carezco, sino de emoción." },
      wu_lambert: { name: "Lambert", quote: "Esa es la clase de negociación que entiendo." },
      wu_keldar: { name: "Keldar", quote: "¡Humanoides obtusos y descerebrados! ¿Qué queréis decir con 'no lo sé'? ¡Iríais a cazar vampiros con el ídolo de Lebioda untado en ajo!" },
      wu_ivar: { name: "Ivar Mal de Ojo", quote: "Hay una historia terrible detrás de cada cicatriz; te sorprendería saber cuántas son ciertas." },
      wu_gorthur_gvaed: { name: "Gorthur Gvaed", quote: "Había muchos pergaminos y manuscritos sobre la leyenda de la Cacería Salvaje en la fortaleza... y por una buena razón." },
      wu_kaer_morhen: { name: "Kaer Morhen", quote: "Los huesos en el fondo del foso de la fortaleza permanecen como recordatorio de una masacre nacida del odio." },
      wu_kaer_seren: { name: "Kaer Seren", quote: "La colección literaria de Kaer Seren era su mayor tesoro y la envidia de un grupo de magos demasiado ambiciosos." },
      wu_gezras: { name: "Gezras de Leyda", quote: "Acepta un contrato de los Aen Seidhe antes que de un dh'oine cualquier día, pues es mucho menos probable que recibas un cuchillo entre las costillas en lugar de monedas." },
      wu_geralt_1: { name: "Geralt de Rivia", quote: "Si eso es lo que hace falta para salvar el mundo, es mejor dejar que sucumba." },
      wu_gaetan: { name: "Gaetan", quote: "¿Asesinarme solo para ahorrar unas pocas coronas? ¿Y se supone que debo proteger a hijos de puta así?" },
      wu_brehen: { name: "Brehen", quote: "Conocido como el Gato de Iello. Un apodo ganado no por su origen, sino por masacrar campesinos allí." },
      wu_gerd: { name: "Gerd", quote: "Fue contratado para matar a un dragón, una sirena y una estrige. También lo perseguían un caballero vengativo, cazarrecompensas y bandidos." },
      wu_warrit: { name: "Warrit el Omnividente", quote: "Modificando ligeramente la señal Supirre, Warrit obtuvo la capacidad de verlo... todo." },
      wu_erland: { name: "Erland de Larvik", quote: "Erland fundó la Escuela del Grifo, esperando que sus valores caballerescos elevaran la reputación de los brujos entre la gente común." },
      wu_arnaghad: { name: "Arnaghad", quote: "El trabajo de un brujo es matar monstruos y cobrar monedas. Ni más, ni menos." },
      wu_letho: { name: "Letho de Gulet", quote: "Los brujos nunca mueren en sus camas." },
      wu_eskel: { name: "Eskel", quote: "Soy un simple brujo, Lobo. No lucho contra dragones, no confraternizo con reyes y no me acuesto con hechiceras..." },
      wu_kolgrim: { name: "Kolgrim", quote: "La fortuna solo le sonreía si venía acompañada de un golpe de muy mala suerte." },
      // --- UNIVERSO THE WITCHER (PARTE 2) ---
      wu_swallow_potion: { name: "Poción Golondrina", quote: "Simbolizando la primavera y el rejuvenecimiento, la golondrina dio nombre a esta poción que acelera la cicatrización de las heridas." },
      spe_sign_igni: { name: "Señal: Igni", quote: "Un giro de los dedos de un brujo puede encender una lámpara... o incinerar a un enemigo." },
      spe_sign_quen: { name: "Señal: Quen", quote: "Geralt, sintiendo el sabor férreo de la sangre en la boca, gritó un conjuro con los dedos abiertos en la señal de Quen." },
      spe_sign_axii: { name: "Señal: Axii", quote: "Geralt hace la señal de Axii con los dedos de su mano derecha sobre la cabeza del corcel y susurra el encantamiento." },
      spe_sign_aard: { name: "Señal: Aard", quote: "Una ráfaga de energía concentrada que golpea todo a su paso. Genial para cuando olvidas tus llaves." },
      spe_sign_yrden: { name: "Señal: Yrden", quote: "Se tumbó junto a los restos momificados de Adda, trazando la señal de Yrden en la cara interna de la tapa de su sarcófago." },
      wu_alzur_maker: { name: "Alzur: El Creador de Hechizos", quote: "Un rebelde... marginado... caballero... e incluso hechicero, si puedes creerlo." },
      wu_koshchey: { name: "Koshchey", quote: "Si te digo que el koshchey es la muerte, irás al arroyo de todos modos, ¿verdad?" },
      wu_doppler_1: { name: "Doppler", quote: "Seguiré mi camino y me perderé entre la multitud." },
      wu_idr: { name: "Idr", quote: "¿Quién es un buen chico? — Idarran" },
      wu_iris_von_everec: { name: "Iris von Everec", quote: "Recuerdo muy poco... Sin embargo, cuando pienso en mi rosa, empiezo a recordar lo que fue." },
      wu_sarah: { name: "Sarah", quote: "¡La pequeña Sarah quiere jugar!" },
      wu_djinn: { name: "Djinn", quote: "Un djinn, buenos señores, cumple solo tres deseos. Una vez liberado, huye hacia dimensiones desconocidas." },
      wu_myrgtabrakke: { name: "Myrgtabrakke", quote: "Nunca te interpongas entre una madre dragón y sus crías." },
      wu_vincent_meis: { name: "Vincent Meis", quote: "De día, capitán de la guardia de la ciudad de Wyzima. De noche, vengador despiadado y defensor de los oprimidos." },
      wu_raging_bear: { name: "Oso furioso", quote: "¿Domado? Ay, muchacho, la gente puede entrenar osos, pero eso no significa en absoluto que los dome..." },
      wu_iris_companions_1: { name: "Compañeros de Iris: Perro Negro", quote: "Preferimos guardarnos nuestros nombres. Piensa en nosotros como... amigos de la casa." },
      wu_iris_companions_2: { name: "Compañeros de Iris: Gato Negro", quote: "Preferimos guardarnos nuestros nombres. Piensa en nosotros como... amigos de la casa." },
      wu_vlodimir_von_everec: { name: "Vlodimir von Everec", quote: "A Vlodimir le gustaba pasarlo bien en vida y echó mucho de menos divertirse tras su muerte." },
      wu_phoenix: { name: "Fénix", quote: "¿Qué fue primero, el huevo o la gallina? Comparado con el enigma que es el fénix, esa pregunta parece trivial." },
      wu_boris: { name: "Boris", quote: "Tras probar el sabor de la carne humana, no comerá ninguna otra cosa." },
      wu_marlene_trastamara: { name: "Marlene de Trastamara", quote: "Nadie se sentará a cenar contigo a tu mesa, ninguna cuchara te saciará, nunca más desearás ver tu reflejo en el espejo." },
      wu_idarran_ulivo: { name: "Idarran de Ulivo", quote: "Tras probar el sabor de la carne humana, no comerá ninguna otra cosa." },
      wu_mad_kiyan: { name: "Kiyan el Loco", quote: "Vivimos en una plácida isla de ignorancia en medio de negros mares de infinitud, y no estaba previsto que viajáramos lejos." },
      wu_cicada: { name: "Cigarra", quote: "Ivo Mierce, más conocido por su apodo Cigarra, era un criminal y guardaespaldas." },
      wu_nivellen: { name: "Nivellen", quote: "¡Huye, hombre mortal! ¡Te devoraré! ¡Te haré pedazos!" },
      wu_vilgefortz_sorcerer: { name: "Vilgefortz: Hechicero de Roggeveen", quote: "Has confundido las estrellas reflejadas en la superficie del lago por la noche con los cielos." },
      wu_doppler_2: { name: "Doppler", quote: "Seguiré mi camino y me perderé entre la multitud." },
      wu_pellar: { name: "El Adivino", quote: "Reunid espíritus para este velatorio, que un alma errante no quede desamparada, oíd mi llamada, mi humilde súplica, desatad sus cadenas, dejadla libre." },
      wu_kelpie: { name: "Kelpie", quote: "En el norte, 'Kelpie' era un monstruo marino..." },
      wu_vysogota: { name: "Vysogota de Corvo", quote: "Yo, Vysogota de Corvo, no creo en la existencia de los dioses." },
      wu_angouleme: { name: "Angoulême", quote: "¡Malditos embusteros! ¡No sois más que estafadores!" },
      wu_tea_vea_1: { name: "Téa y Véa", quote: "Su sable, desenvainado más rápido de lo que el ojo podía ver, cortó el aire." },
      wu_tea_vea_2: { name: "Téa y Véa", quote: "Su sable, desenvainado más rápido de lo que el ojo podía ver, cortó el aire." },
      wu_iola: { name: "Iola", quote: "La sacerdotisa negó lentamente con la cabeza, sorbió por la nariz y se secó una lágrima." },
      wu_rhapsodic_melody: { name: "Melodía rapsódica", quote: "La guerra no es tan horrible cuando le pones una melodía pegadiza." },
      wu_nenneke: { name: "Nenneke", quote: "Pocos saben más sobre curación que Nenneke." },
      wu_kalkstein: { name: "Adalbertus Kalkstein", quote: "Antes de que Kalkstein partiera de este mundo, nos dejó unas palabras bastante poco halagadoras sobre nuestro gracioso rey..." },
      wu_gerd_2: { name: "Gerd", quote: "Justo y valiente, nunca temió a la muerte. Tal hombre tuvimos en el brujo Gerd." },
      wu_lambert_2: { name: "Lambert", quote: "Lambert, Lambert, qué cabrón." },
      wu_eskel_2: { name: "Eskel", quote: "Te oí jadear a tres millas de distancia. Simplemente no quería ceder ese punto de ventaja." },
      wu_sheenaz: { name: "Sh'eenaz", quote: "¡Las excusas, las estúpidas e ingenuas excusas: ni una pizca de dedicación!" },
      wu_george_kagen: { name: "George de Kagen", quote: "En lugar de monstruos, solo encontró aldeanos encendiendo hogueras falsas para hundir y saquear todos los barcos que llegaban." },
      wu_leo: { name: "Leo", quote: "Habría atrapado la flecha si tan solo le hubieran avisado." },
      wu_renfri: { name: "Renfri", quote: "En este cuento de hadas, la princesa y el monstruo son la misma persona." },
      wu_gimpy_gerwin: { name: "Gerwin el Cojo", quote: "Mantén a esas alimañas con correa corta. ¡Y no temas usar ese látigo!" },
      wu_fugas: { name: "Fugas", quote: "Je, ¿dándome órdenes? ¿Tú? ¿Un humano?" },
      wu_barnabas: { name: "Barnabas Beckenbauer", quote: "¡Creo que este te va a gustar mucho!" },
      wu_torque: { name: "Torque", quote: "Donde un elfo no puede ir por sí mismo, envía a un diablo." },
      wu_deserter_1: { name: "Desertor", quote: "Es curioso que cada segundo desertor sea un voluntario." },
      wu_deserter_2: { name: "Desertor", quote: "Es curioso que cada segundo desertor sea un voluntario." },
      wu_deserter_3: { name: "Desertor", quote: "Es curioso que cada segundo desertor sea un voluntario." },
      wu_bloody_baron: { name: "Barón Sanguinario", quote: "No he sido un buen padre, lo sé, pero... quizá no sea demasiado tarde." },
      wu_essi_daven: { name: "Essi Daven", quote: "Cuando no tienes talento, no tienes el lujo de elegir a tu público." },
      wu_fercart: { name: "Fercart", quote: "Los peones nunca sabrán de las manos invisibles que los maniobran hacia una perdición segura." },
      wu_artaud_terranova: { name: "Artaud Terranova", quote: "La ambición puede ser cegadora." },
      wu_auckes: { name: "Auckes", quote: "Letho tiene un plan... ¿qué podría salir mal?" },
      wu_serrit: { name: "Serrit", quote: "Hacemos lo que debemos. No me avergüenzo de ello." },
      wu_junod: { name: "Junod de Belhaven", quote: "Corre el rumor de que nació de un amor inusual entre una giganta y un enano MUY valiente." },
      wu_berengar: { name: "Berengar", quote: "Convencer a los vodyanoi de que no sacrificaran la vaca premiada no fue tarea fácil." },
      wu_stregobor: { name: "Stregobor", quote: "Seré sincero, aunque por mi propio bien no debería." },
      wu_renew: { name: "Renovar", quote: "Medicus curat, magicae sanat." },
      wu_prophet_lebioda: { name: "Profeta Lebioda", quote: "Sé juez y gobernante de ti mismo, pues solo tú responderás de tus actos ante ti." },
      wu_johnny: { name: "Johnny", quote: "Pedro Pérez picó al príncipe Próximo un puñado de pimientos picantes junto al Pontar." },
      wu_istredd: { name: "Istredd", quote: "El amor puede hacer que uno haga locuras. La pérdida del amor, aún más." },
      wu_salma: { name: "Salma", quote: "No soy de las que mienten. Ni mato sin motivo." },
      wu_field_marshal_duda: { name: "Mariscal de Campo Duda", quote: "¡Brillantes! ¡Brillantes!" },
      // --- LYRIA Y RIVIA ---
      spe_lyria_rivia_morale: { name: "Lyria y Rivia: Aumento de moral", quote: "¡Por Lyria y Rivia!" },
      lr_meve_princess: { name: "Meve: La Princesa de Lyria", quote: "Los dioses velan por nosotros, saldremos ilesos de la refriega." },
      lr_rivian_mauler: { name: "Aporreador riviano", quote: "Uf, estos tipos pueden ser un verdadero dolor de cabeza." },
      lr_grey_rider: { name: "Jinete gris", quote: "No son el acero y la sangre los que ganan las guerras, sino la información." },
      lr_prince_anseis: { name: "Príncipe Anséis", quote: "¡Tu presencia en este torneo es una afrenta a mi honor!" },
      lr_royal_guard: { name: "Guardia real", quote: "Cada uno debe servir con lealtad incondicional y poseer una mandíbula endiabladamente apuesto." },
      lr_landsknecht: { name: "Lansquenete lyrio", quote: "Mejor no reírse de sus estúpidos sombreros. Créeme." },
      lr_knighthood: { name: "Caballería", quote: "Arrodíllate como un hombre común, levántate como caballero." },
      lr_reynard_odo: { name: "Reynard Odo", quote: "Bajo el mando de vuestro esposo serví diez años, bajo el vuestro otros ocho." },
      lr_war_wagon: { name: "Carromato de guerra", quote: "¡Heno fuera, arqueros adentro! ¡Vamos, vamos, vamos!" },
      lr_wagenburg: { name: "Wagenburg", quote: "Los dh'oine pueden convertir cualquier cosa en un arma. Incluso un simple carro..." },
      lr_gascon: { name: "Gascon", quote: "¡Hago lo que solía hacer y me pagan por ello!" },
      lr_pikeman: { name: "Piquero riviano", quote: "¡Baja de tu pedestal y enfréntate a mí!" },
      lr_light_cavalry: { name: "Caballería ligera", quote: "Mantened la calma, todos. Y estad alerta." },
      lr_rayla: { name: "Rayla", quote: "Las excepciones son un camino directo a la sangre humana derramada. Todos los Scoia'tael deben morir." },
      lr_wagon: { name: "Carromato", quote: "El conductor juraba que llevaba semillas. Pero las semillas no tintinean en los baches del camino..." },
      lr_lyrian_cavalry: { name: "Caballería lyria", quote: "Un jinete no vale menos que su corcel. Y los caballos lyrios están entre los mejores del Continente." },
      lr_hajduk: { name: "Haiduque lyrio", quote: "Guerra, guerra... para qué diablos sirve..." },
      spe_wyvern_shield: { name: "Escudo de escamas de Wyverno", quote: "Más resistente que un escudo normal y mucho más elegante." },
      spe_mantlet: { name: "Mantelete", quote: "Algo así como el hijo bastardo de un escudo y una empalizada." },
      spe_watchman: { name: "Vigía", quote: "Ni siquiera puedo ver por encima de este maldito trasto." },
      spe_garrison: { name: "Guarnición", quote: "Toc, toc... ¿hay alguien en casa?" },
      lr_meve_white_queen: { name: "Meve: La Reina Blanca", quote: "Yo he tomado mi decisión. Hora de que tomes la tuya." },
      lr_piercing_missile: { name: "Proyectil perforante", quote: "No hay armadura que no pueda ser atravesada." },
      lr_trebuchet: { name: "Trabuquete lyrio", quote: "¿Sientes eso? La tierra tiembla cada vez que la Gran Bertha lanza una piedra." },
      lr_arbalest: { name: "Ballestero lyrio", quote: "¡Puedo dar en el blanco a cien pasos! Aunque quizá no con mi primer disparo, claro..." },
      lr_sapper: { name: "Zapador riviano", quote: "El primer nilfgaardiano que intentó colarse tras nuestras líneas era un cabrón bastante escurridizo." },
      lr_villem: { name: "Príncipe Villem", quote: "El muchacho no es apto para llevar la corona. No tiene suficiente ingenio ni valor." },
      lr_scout: { name: "Explorador", quote: "Si nuestros exploradores no regresan, damos media vuelta." },
      lr_winch: { name: "Cabrestante", quote: "Es un cabrestante. No hay mucho de qué hablar." },
      lr_banner: { name: "Estandarte lyrio", quote: "¿Nuestro emblema? Un águila negra. ¿El destino de nuestros enemigos? Pura miseria." },
      lr_scytheman_1: { name: "Guadañero lyrio", quote: "A los nuestros alimentan, y a nuestros enemigos hacen sangrar." },
      lr_scytheman_2: { name: "Guadañero lyrio", quote: "Mi espíritu está dispuesto y de qué manera, pero estas malditas botas me están matando." },
      lr_scytheman_3: { name: "Guadañero lyrio", quote: "Hay un tiempo para cosechar, un tiempo para sembrar... y un tiempo para morir..." },
      lr_caldwell: { name: "Conde Caldwell", quote: "Majestad... Que la reina interrogue a plebeyos, vaya, simplemente no es apropiado..." },
      lr_carroballista: { name: "Carrobalista", quote: "Esta balista va sobre el carro." },
      lr_siege: { name: "Asedio", quote: "No hay fortaleza que no pueda tomarse. Solo hay fortalezas que no vale la pena tomar." },
      lr_onager: { name: "Onagro riviano", quote: "¡Por Riviaaa!" },
      lr_blacksmith: { name: "Herrero lyrio", quote: "Sacar algo de la nada... mi especialidad." },

      // --- SINDICATO (PARTE 1) ---
      sy_carlo_varese: { name: "Carlo Varese: Cuchilla", quote: "Mis cerdos no pasarán hambre hoy gracias a ti." },
      sy_francis_bedlam: { name: "Francis Bedlam: Rey de los Mendigos", quote: "Tú lo llamas tributo, yo lo llamo impuestos." },
      sy_cyprian_wiley: { name: "Cyprian Wiley: Bastardo Hijo", quote: "Una guerra con Bastardo hará que las alcantarillas de Novigrado corran rojas de sangre." },
      sy_gudrun_bjornsdottir: { name: "Gudrun Bjornsdottir: Reina Pirata", quote: "Encontró su libertad entre aguas azules y viento salado." },
      sy_cyrus_hemmelfart: { name: "Cyrus Hemmelfart: Jerarca de Novigrado", quote: "Bajo toda esa lujuria, codicia y vanidad, se esconde un hombre honorable." },
      sy_sigi_reuven: { name: "Sigi Reuven", quote: "¿Seguro que no te resulta ni un poco familiar...?" },
      sy_flyndr_crew: { name: "Tripulación del Flyndr", quote: "Miserables y ladrones borrachos de grog, derramamiento de sangre y botín... ¿podrías esperar una tripulación mejor?" },
      spe_dimeritium_shackles: { name: "Grilletes de dimerita", quote: "Terranova gritó, se tambaleó, se arqueó hacia atrás, se inclinó hacia adelante y luego tuvo arcadas y gimió. Estaba claro de qué estaban hechas sus esposas." },
      sy_flaming_rose_footman: { name: "Soldado de a pie de la Rosa Llameante", quote: "Cualquiera puede unirse a la Orden: un caballero, un campesino, incluso un brujo." },
      sy_bare_knuckle_brawler: { name: "Púgil a puño limpio", quote: "¿Eso es todo lo que queda de él? Creo que voy a vomitar..." },
      sy_witch_hunter: { name: "Cazador de brujas", quote: "Abrigos largos, sombreros de ala ancha y sonrisas torcidas: los cazadores de brujas son difíciles de pasar por alto." },
      sy_witch_hunter_executioner: { name: "Verdugo cazador de brujas", quote: "Sería una verdadera lástima si cortara algo de tu hermoso cabello." },
      sy_casino_bouncers: { name: "Gorilas del casino", quote: "Bastardo dijo que nuestras feas caras espantaban todo el dinero. No veo bien cómo ayuda esto..." },
      sy_caleb_menge: { name: "Caleb Menge", quote: "¡Engañadores, herejes, brujas! ¡Inundan nuestra ciudad, corrompen nuestra virtud y amenazan nuestro modo de vida!" },
      sy_greater_brothers: { name: "Hermanos Mayores", quote: "¿Un ariete? No hace falta, lo resolveremos de otra manera." },
      sy_eternal_fire_inquisitor: { name: "Inquisidor del Fuego Eterno", quote: "¡La luz ardiente del Fuego Eterno lo revela todo!" },
      sy_eternal_fire_priest_1: { name: "Sacerdote del Fuego Eterno", quote: "Acercaos, ovejas mías, acercaos más. ¡Que el Fuego Eterno caliente vuestras almas!" },
      sy_eternal_fire_priest_2: { name: "Sacerdote del Fuego Eterno", quote: "Acercaos, ovejas mías, acercaos más. ¡Que el Fuego Eterno caliente vuestras almas!" },
      sy_eternal_fire_priest_3: { name: "Sacerdote del Fuego Eterno", quote: "Acercaos, ovejas mías, acercaos más. ¡Que el Fuego Eterno caliente vuestras almas!" },
      sy_roderick_wett: { name: "Roderick de Wett", quote: "El conde de Wett es excepcionalmente repugnante y arrogante, pero al menos disfruta de una partidita de póker de dados de vez en cuando." },
      sy_ulrich: { name: "Ulrich", quote: "Cuando la Orden fue disuelta, los que no se unieron a los cazadores de brujas formaron los Caballeros Caídos, de los cuales Ulrich se convirtió en Gran Maestre." },
      sy_inquisitional_pyres: { name: "Piras inquisitoriales", quote: "El fuego purifica." },
      sy_imke: { name: "Imke", quote: "Tan pronto como captó la atención de Gudrun, buscó explotarla." },
      sy_professor: { name: "El Profesor", quote: "Me temo que nuestro conventículo puede acabar desastrosamente para ti." },
      sy_salamandra_assassin: { name: "Asesino de la Salamandra", quote: "Un nombre y una bolsa llena de oro. Eso es todo lo que necesito." },
      sy_salamandra_assassin_2: { name: "Asesino de la Salamandra", quote: "Un nombre y una bolsa llena de oro. Eso es todo lo que necesito." },
      sy_walter_veritas: { name: "Walter Veritas", quote: "En una ciudad que se alimenta de mentiras, la verdad puede ser un arma." },
      sy_passiflora: { name: "Passiflora", quote: "Vienen más peregrinos aquí que al Templo del Fuego Eterno..." },
      sy_fence: { name: "Perista", quote: "Prefiero el término conservador." },
      sy_azar_javed: { name: "Azar Javed: Renegado", quote: "El hechicero no solo manipula con destreza el poder del fuego, podría decirse que el fuego se ha convertido en parte de su propio ser." },
      // --- SINDICATO (PARTE 2) ---
      sy_savolla: { name: "Savolla", quote: "Los mutágenos de brujo son un tesoro olvidado. Es hora de que el mundo conozca su potencial." },
      sy_madame_luiza: { name: "Madame Luiza", quote: "Nos hemos acostado con más hombres que todos los barracones del ejército de Redania juntos." },
      sy_saul_navarette: { name: "Saúl de Navarette", quote: "Un entendido con bolsillos sin fondo y un alma negra como el alquitrán." },
      sy_cleaver_gang_1: { name: "Banda de Cuchilla", quote: "Con ambos brazos atados a la espalda, recuerda que dijiste. Así que siéntete libre de empezar a patearme el culo cuando te apetezca." },
      sy_cleaver_gang_2: { name: "Banda de Cuchilla", quote: "Vestido con volantes o coraza de acero de Mahakam... no habría importado." },
      sy_cleaver_gang_3: { name: "Banda de Cuchilla", quote: "Quienes intentan engañar a Cuchilla se llevan un brusco despertar... y un aterrizaje forzoso." },
      sy_cleaver_gang_4: { name: "Banda de Cuchilla", quote: "No hace falta ser tacaño, amigo. Hay de sobra para todos." },
      sy_mutant_killer: { name: "Asesino mutante", quote: "Tienes que llevarlo con correa, bozal y anteojeras, o habrá problemas." },
      sy_moreelse: { name: "Moreelse", quote: "Algunos cazadores de brujas creían que erradicar a magos y hechiceras haría del mundo un lugar mejor. Otros no necesitaban tal justificación." },
      sy_graden: { name: "Graden", quote: "Al principio quemábamos cualquier tomo de magia negra que encontrábamos. Últimamente decidimos que sería sabio leerlos primero." },
      sy_robber_1: { name: "Salteador", quote: "¡Y-ya te di todas mis monedas!" },
      sy_robber_2: { name: "Salteador", quote: "¡Y-ya te di todas mis monedas!" },
      sy_robber_3: { name: "Salteador", quote: "¡Y-ya te di todas mis monedas!" },
      sy_robber_4: { name: "Salteador", quote: "¡Y-ya te di todas mis monedas!" },
      sy_tamara_strenger: { name: "Tamara Strenger", quote: "Una vez que el calor del Fuego ha encendido tu corazón, te da fuerza y te guía por la senda de la verdad el resto de tu vida." },
      sy_nathaniel_pastodi: { name: "Nathaniel Pastodi", quote: "Novigrado: donde lo imposible se vuelve posible. Un torturador profesional convertido en reverendo, por ejemplo." },
      sy_jacques_aldersberg: { name: "Jacques de Aldersberg", quote: "El conocimiento es mi carga. Solo yo puedo evitar una calamidad." },
      sy_igor_hook: { name: "Igor el Garfio", quote: "En la esquina izquierda, un shaelmaar sediento de sangre, y en la esquina dere... oh, mierda... ¡Se acabó la pelea, retened las apuestas!" },
      sy_fallen_rayla: { name: "Rayla la Caída", quote: "Abatida por las flechas de quienes había cazado. O eso creían muchos. La Salamandra tenía otros planes para ella." },
      sy_sausage_maker: { name: "El Salchichero", quote: "Deshacerme de cadáveres y hacer salchichas, a eso me dedico." },
      sy_octavia_hale: { name: "Vigilantes: Octavia Hale", quote: "Ay de todos aquellos que se encuentren en el lado equivocado de Octavia Hale, la autoproclamada buscadora... y castigadora de renombre mundial." },
      sy_fabian_hale: { name: "Vigilantes: Fabian Hale", quote: "Fabian se enorgullece mucho de su trabajo, con cada 'victoria' grabada en su piel como recordatorio permanente de recuerdos muy gratos." },
      sy_ignatius_hale: { name: "Vigilantes: Ignatius Hale", quote: "Es un buen chico." },
      sy_gellert_bleinheim: { name: "Hermanos Bleinheim: Gellert", quote: "¿Cómo le irá a mi hermano en el bosque, me pregunto...?" },
      sy_roland_bleinheim: { name: "Hermanos Bleinheim: Roland", quote: "¿Cómo le irá a mi hermano en las alcantarillas, me pregunto...?" },
      sy_caesar_bilzen: { name: "Caesar Bilzen", quote: "Ávido pescador, coleccionista meticuloso y una auténtica pieza." },
      sy_rico_meiersdorf: { name: "Rico Meiersdorf", quote: "Nunca me gustaron mucho las abejas." },
      sy_cleric_flaming_rose: { name: "Clérigo de la Rosa Llameante", quote: "Tenemos dos ojos, dos oídos, pero una sola lengua, para que miremos y escuchemos el doble de lo que hablamos." },
      sy_eternal_fire_disciple: { name: "Discípulo del Fuego Eterno", quote: "Mirad en vuestros corazones, queridos hermanos. ¿Acaso no arde en ellos el desprecio por la injusticia?" },
      sy_tidecloack_ransacker: { name: "Saqueador de Capa de Marea", quote: "Hay más riqueza en Novigrado que en todo Skellige... y el número de pobres infelices a la altura." },
      sy_salamandra_lackey: { name: "Lacayo de la Salamandra", quote: "Se espera que los lacayos realicen sus primeros cinco trabajos sin paga, demostrando su pasión por el oficio." },
      sy_mutant: { name: "Mutante", quote: "Con las herramientas adecuadas puedes moldear el cuerpo humano como arcilla húmeda." },
      sy_salamandra_mage: { name: "Mago de la Salamandra", quote: "Encender un fuego calienta a la gente por un día, pero prenderles fuego..." },
      sy_sewer_raider: { name: "Asaltante de las cloacas", quote: "Construido para mover mierda, pero mueve monedas igual de bien." },
      sy_inquisitor_helveed: { name: "Gran Inquisidor Helveed", quote: "Ningún pecador miserable escapará de su destino en el Fuego. De eso me aseguraré yo." },
      sy_boris: { name: "Boris", quote: "Tras probar el sabor de la carne humana, no comerá ninguna otra cosa." },
      sy_halfling_safecracker: { name: "Reventador de cajas fuertes mediano", quote: "Con un oído tan agudo como el suyo, podría haber sido músico. Por desgracia, uno no se hace rico tan rápido con aplausos." },
      sy_hammond: { name: "Hammond", quote: "Una vez lo confundieron con una cría de ballena y casi lo arponean. Evita nadar desde entonces." },
      sy_sir_skewertooth: { name: "Sir Dientepincho", quote: "¡Aquí está! ¡Mi caballero de armadura porcina!" },
      sy_ferko: { name: "Ferko el Escultor", quote: "Algunos lo llaman matonismo vulgar. Pero yo lo considero la más alta forma de arte." },
      sy_hvitr_aelydia: { name: "Hvitr y Aelydia", quote: "Inseparables. Invencibles. Irresponsables." },
      sy_bincy_blumerholdt: { name: "Bincy Blumerholdt", quote: "En todo Novigrado, tiene los pies más peludos y las manos más pegajosas." },
      sy_freak_show_1: { name: "Espectáculo de fenómenos", quote: "¿Qué quieres decir con 'por qué'? ¡La partida empezaba a alargarse!" },
      sy_freak_show_2: { name: "Espectáculo de fenómenos", quote: "El jefe siempre se lleva la mayor diversión. A decir verdad, prefiero mirar de todos modos." },
      sy_freak_show_3: { name: "Espectáculo de fenómenos", quote: "Un juego donde la buena puntería se considera subjetiva." },
      sy_freak_show_4: { name: "Espectáculo de fenómenos", quote: "¿Por qué esa cara tan larga, amigo?" },
      sy_mutated_hound_1: { name: "Sabuesos mutados", quote: "No podíamos decidir cómo llamarlo y simplemente surgió así..." },
      sy_mutated_hound_2: { name: "Sabuesos mutados", quote: "Del mejor amigo del hombre hicimos su peor enemigo." },
      sy_adriano_mink: { name: "Adriano el Visón", quote: "Aquí mismo, preciosa. Siéntate en el regazo de papi." },
      sy_beggar: { name: "Mendigo", quote: "Di lo que quieras sobre su técnica, creo que captó tu lado bueno." },
      sy_payroll_specialist: { name: "Especialista en nóminas", quote: "Los guardias en Novigrado trabajan por muy poco dinero, pero viven como reyes. Otra paradoja más de la Ciudad Libre..." },
      sy_arena_endrega: { name: "Endriago de la arena", quote: "Fuerte como un buey, tonto como una piedra." },
      sy_arena_ghoul: { name: "Necrófago de la arena", quote: "Encajará perfecto en tu arena. Como un chucho lamiendo tu plato después de cenar." },
      sy_tatterwing: { name: "Alajirón", quote: "Parece un poco aletargada. Un par de pinchazos rápidos en las costillas deberían animarla." },
      sy_temple_guard: { name: "Guardia del templo", quote: "¡Alto! ¿Quién va? ¿Juramentado del Fuego o hereje?" },
      sy_lieutenant_herst: { name: "Teniente von Herst", quote: "La caída de la Orden no fue tan dura para él como para los demás." },
      sy_mutant_maker: { name: "Creador de mutantes", quote: "Soy un científico, de verdad. No puedo evitar que los profesores de Oxenfurt tuvieran miras demasiado estrechas para apreciar mis métodos de investigación." },
      sy_sea_jackal: { name: "Chacal marino", quote: "¿Alguna vez le has quitado anillos a un cadáver que lleva dos semanas en remojo? ¿No? Entonces no te quejes." },
      sy_fallen_knight: { name: "Caballero caído", quote: "Abandonó la lucha justa y la llama en su interior hace tiempo que se apagó." },
      sy_sukrus: { name: "Sukrus", quote: "Uno de tantos que buscaron fortuna en Novigrado. Y uno de tantos más que nunca la encontraron." },
      sy_kurt: { name: "Kurt", quote: "Oye, Kurt, averigua por qué grita Merigold, si necesita algo. ¿Un hierro candente en la lengua, tal vez?" },
      sy_whoreson_senior: { name: "Bastardo Padre", quote: "De tal palo, tal astilla." },
      sy_lonely_champion: { name: "Campeón solitario", quote: "Mientras continúe la lucha justa, la Orden y su llama perduran." },
      sy_failed_experiment: { name: "Experimento fallido", quote: "Incluso los experimentos fallidos pueden cumplir un propósito. ¿De qué otro modo se supone que uno amplíe los límites del conocimiento?" },
      sy_frightener: { name: "Espantajo de Savolla", quote: "Los brujos pensaron que los matones de la Salamandra no atravesarían los muros de Kaer Morhen. Los brujos se equivocaron." },
      sy_stolen_mutagens: { name: "Mutágenos robados", quote: "Como el tráfico de órganos... pero mucho más lucrativo." },
      spe_vivaldi_bank: { name: "Banco Vivaldi", quote: "¡Lamentamos perder tu negocio, pero te deseamos lo mejor!" },
      // --- ZERRIKANIA ---
      ze_zerrikanterment: { name: "Zerrikanterment", quote: "Cuenta la leyenda que quemó los bosques alrededor de Zerrikania, aislándola del mundo tras desiertos y páramos." },
      ze_baal_zebuth: { name: "Baal-Zebuth", quote: "Dios del cielo húmedo y oscuro, se cree que es el polo opuesto de Raróg." },
      ze_rarog: { name: "Raróg", quote: "Feroz deidad del fuego y del cielo cálido, se cree que es el polo opuesto de Baal-Zebuth." },
      ze_villentretenmerth: { name: "Villentretenmerth", quote: "También se hace llamar Borkh Tres Grajos... no se le dan muy bien los nombres." },
      ze_myrgtabrakke: { name: "Myrgtabrakke", quote: "Nunca te interpongas entre una madre dragón y sus crías." },
      ze_merineaevelth: { name: "Merineaevelth", quote: "Reina de Zerrikania y fundadora de las Faithel." },
      ze_saulrenith: { name: "Saulrenith", quote: "Impulsiva y violenta: no es la combinación de rasgos con la que uno querría jugar." },
      ze_tea_vea_1: { name: "Téa y Véa", quote: "Su sable, desenvainado más rápido de lo que el ojo podía ver, cortó el aire." },
      ze_tea_vea_2: { name: "Téa y Véa", quote: "Su sable, desenvainado más rápido de lo que el ojo podía ver, cortó el aire." },
      ze_faithel_1: { name: "Faithel", quote: "Su objetivo es encontrar un dragón, honrarlo y jurarle lealtad." },
      ze_faithel_2: { name: "Faithel", quote: "Su objetivo es encontrar un dragón, honrarlo y jurarle lealtad." },
      ze_faithel_3: { name: "Faithel", quote: "Su objetivo es encontrar un dragón, honrarlo y jurarle lealtad." },
      ze_myrgot: { name: "Myrgot", quote: "Marcado por la vergüenza, Myrgot jamás regresó a Caingorn tras su deshonrosa derrota en la justa ante el piadoso caballero Eyck de Denesle." },
      ze_lilit_niya: { name: "Lilit-Niya", quote: "El Sol Negro anunció el regreso de Lilit —honrada en Oriente como Niya— y la extinción de la humanidad." },
      ze_ocvist: { name: "Ocvist", quote: "El Amo de la Montaña de Cuarzo, el Destructor, el Asesino de Trajano. En su tiempo libre le gustan los largos paseos y las cenas a la luz de las velas." },
      ze_keltullis: { name: "Keltullis", quote: "Lucharon contra ella durante un siglo antes de darse cuenta de que no se iría a ninguna parte. Así que hicieron un trato: ella no los molesta y ellos le dan lo que necesita." },
      ze_ostreverg: { name: "Ostreverg", quote: "Hace mucho tiempo el dragón Ostreverg asoló y saqueó el sagrado Templo de Freya en las islas Skellige." },
      ze_germinus: { name: "Germinus", quote: "El dragón valoraba sus tesoros por encima de todo, desatando su ira contra cualquiera que los amenazara." },
      ze_azar_javed: { name: "Azar Javed", quote: "El hechicero no solo manipula con destreza el poder del fuego, podría decirse que el fuego se ha convertido en parte de su propio ser." },
      ze_bart: { name: "Bart", quote: "Un buen vigilante debe ser lo bastante descerebrado como para que cualquier idea de traicionar a su amo sea imposible." },
      ze_venomous_basilisk: { name: "Basilisco venenoso", quote: "¡El basilisco es la criatura más venenosa del mundo! ¡Pues el basilisco es el rey de todas las serpientes!" },
      ze_giant_spotted_spider: { name: "Araña moteada gigante", quote: "Toda bestia que vaga por el bosque es su presa, incluso los elefantes." },
      ze_emetouka: { name: "Emetouka", quote: "Su cuerno tiene un valor inmenso, sobre todo porque muchos murieron intentando cazarlos." },
      ze_leopard_1: { name: "Leopardo", quote: "Muchas de sus presas han confundido su estado relajado con seguridad; los leopardos simplemente saben que las alcanzarán enseguida." },
      ze_leopard_2: { name: "Leopardo", quote: "Muchas de sus presas han confundido su estado relajado con seguridad; los leopardos simplemente saben que las alcanzarán enseguida." },
      ze_tiger_1: { name: "Tigre", quote: "La bestia favorita de la reina. Después de los dragones, obviamente." },
      ze_tiger_2: { name: "Tigre", quote: "La bestia favorita de la reina. Después de los dragones, obviamente." },
      ze_jackals: { name: "Chacales", quote: "No son los más peligrosos, pero sorprendentemente sí una de las bestias salvajes más odiadas de la zona." },
      ze_boa: { name: "Boa", quote: "Peligro viviente de asfixia." },
      ze_python: { name: "Pitón", quote: "'¡Mira ese árbol caído tan raro! ¡Oh, mierda, se mueve hacia nosotros!'" },
      ze_viper: { name: "Víbora", quote: "'Tuve que huir de mi casa, alguna maldita víbora la había convertido en su guarida.'" },
      ze_hyenas: { name: "Hienas", quote: "'Esos malditos desgraciados siempre cazan en manada. Mataron todas mis gallinas y no pude hacer nada.'" },
      ze_collective_trance: { name: "Trance colectivo", quote: "Los zerrikanos tienen la antigua tradición de reunirse, compartir una fuerte decocción psicodélica y escapar de la dura realidad." },
      ze_hippotoxotai_1: { name: "Hippotoxotai", quote: "Solo nubes de polvo, flechas y muerte." },
      ze_hippotoxotai_2: { name: "Hippotoxotai", quote: "Solo nubes de polvo, flechas y muerte." },
      ze_hippotoxotai_3: { name: "Hippotoxotai", quote: "Solo nubes de polvo, flechas y muerte." },
      ze_skuda_amazon_1: { name: "Amazona skuda", quote: "Su legendaria puntería es muy real." },
      ze_skuda_amazon_2: { name: "Amazona skuda", quote: "'No necesito cortarme un pecho para dar en el blanco a toda velocidad.'" },
      ze_bomb_maker_1: { name: "Fabricante de bombas zerrikano", quote: "El negocio de las bombas zerrikanas está... en pleno auge." },
      ze_bomb_maker_2: { name: "Fabricante de bombas zerrikano", quote: "El negocio de las bombas zerrikanas está... en pleno auge." },
      ze_heavy_fire_scorpion: { name: "Escorpión de fuego pesado zerrikano", quote: "No es lo mejor para tomar ciudades, pero sí genial para reducirlas a cenizas." },
      ze_free_warrior_1: { name: "Guerrero libre", quote: "'Mmm, ¡esa sensación de libertad tras derrotar a tu enemigo!'" },
      ze_free_warrior_2: { name: "Guerrero libre", quote: "Primero deja que su presa se pierda en la jungla, luego comienza la cacería." },
      ze_free_warrior_3: { name: "Guerrero libre", quote: "Pocos en los reinos del norte pueden permitirse su espada." },
      ze_free_warrior_4: { name: "Guerrero libre", quote: "'¿Ves esa cosa corriendo por allí? Haré que se detenga.'" },
      ze_free_warrior_5: { name: "Guerrero libre", quote: "'Al principio pensé que era uno de esos leopardos, ¿sabes? Hasta que vi la lanza y me di cuenta de que era una mujer.'" },
      ze_first_faithel_kia: { name: "Primera Faithel Kia", quote: "Antaño amiga íntima de Merineaevelth, fue la primera encargada de encontrar y proteger a los divinos dragones del mundo." },
      ze_apucunpture_healer: { name: "Sanador acupuntor", quote: "Puede que te sorprenda, pero estas agujas calman el dolor." },
      ze_canyon_herbalist: { name: "Herborista del cañón", quote: "Es fácil perderse en el cañón, pero conocer sus hierbas es un don poco común." },
      ze_high_priestess_nia: { name: "Suma Sacerdotisa Nia", quote: "Se han librado batallas en su nombre. Cada una más sangrienta que la anterior." },
      ze_dragon_priestess_lua: { name: "Sacerdotisa Dragón Lua", quote: "Dominar los arcanos de la magia dracónica no es poca hazaña." },
      ze_rainforest_pathfinder: { name: "Batidor de la selva", quote: "¿Cómo cruzar el bosque de Sar'gaedd? Toma un mapa, mira dónde está la aldea tribal más cercana y contrata a un guía local." },
      ze_steppes_nomad_1: { name: "Nómada de las estepas", quote: "Se necesita entereza y unidad para sobrevivir en estas vastas estepas." },
      ze_steppes_nomad_2: { name: "Nómada de las estepas", quote: "Se necesita entereza y unidad para sobrevivir en estas vastas estepas." },
      ze_war_elephant: { name: "Elefante de guerra", quote: "Es difícil encontrar diarios sobre cómo es ver cargar hacia ti a un batallón de elefantes zerrikanos, pues requiere supervivientes." },
      ze_behemoth: { name: "Behemoth", quote: "Una bestia tan enorme que sus montones de estiércol bastaban para dar cobijo a familias enteras. Si no fuera por el hedor, claro." },
      ze_balladeer: { name: "Trovador", quote: "Es sabido que la reina zerrikana era una mujer dura y que solo la voz meliflua de un hábil cantor podía penetrar la dura coraza alrededor de su corazón." },
      ze_alchemist: { name: "Alquimista zerrikano", quote: "'¿Y si le pongo un poco de esto también...?'" },
      ze_yellow_witch_korath: { name: "Bruja Amarilla de Korath", quote: "Un hombre olvidó una vez su título completo y la llamó por error 'bruja de arena'. Ahora su cráneo lacado adorna su bastón." },
      ze_sandworm: { name: "Gusano de arena", quote: "A pesar de su enorme tamaño, muchos sienten que se acerca demasiado tarde." },
      spe_giant_spider_web: { name: "Telarañas gigantes", quote: "Zerrikania alberga arañas tan grandes que pueden atrapar elefantes en sus telarañas." },
      spe_tse_tse_flies: { name: "Moscas tse-tsé", quote: "Las moscas son especialmente repulsivas: ponen sus huevos en el cuerpo humano y las larvas maduran dentro de la cabeza del huésped." },
      spe_dragon_wrath: { name: "Ira del dragón", quote: "Cielos ennegrecidos por jirones de humo, el verdor desapareció de un golpe ígneo." },
      // --- OFIR ---
      ofir_nibras: { name: "Nibras: Malliq de Ofir", quote: "Un majestuoso gobernante de una tierra lejana y exótica, famosa por su riqueza, descubrimientos científicos y poderoso ejército." },
      ofir_aamad_wise: { name: "Aamad el Sabio", quote: "El mago real del malliq de Ofir." },
      ofir_nibras_gale: { name: "Nibras el Vendaval", quote: "El temporal que barre las dunas." },
      ofir_aamad: { name: "Aamad el Mago de la Corona", quote: "Silencio, perro. Mataste a nuestro príncipe y pagarás por ello." },
      ofir_caravan_guard: { name: "Guardia de caravana", quote: "Hay muchas formas de morir en el desierto. No solo de sed." },
      ofir_fortuneteller: { name: "Adivina", quote: "Las estrellas le susurran; ella responde en profecía." },
      ofir_cavalry: { name: "Caballería inmortal", quote: "Quizá los camellos no son tan veloces como los caballos. Pero al menos no mueren después de dos días en el desierto." },
      ofir_cataphract_1: { name: "Catafracta", quote: "Caballería pesada de choque cuya carga puede barrer formaciones enteras de infantería en cuestión de segundos." },
      ofir_cataphract_2: { name: "Catafracta", quote: "Los necios creían que la armadura ofiri era oro puro. Muchos pagaron con su vida intentando hacerse con un trozo." },
      ofir_cataphract_3: { name: "Catafracta", quote: "La veloz embestida de estos jinetes destroza las formaciones de infantería como frágil loza de barro." },
      ofir_vanguard: { name: "Vanguardia de caravana", quote: "No es fácil encontrar el camino entre las dunas movedizas." },
      ofir_king_cobra: { name: "Cobra rey", quote: "Mientras toque, bailará. Pero cuando pare..." },
      ofir_merchant: { name: "Mercader", quote: "Tengo eso que deseas, así como eso que nunca has visto antes..." },
      ofir_radeyah: { name: "Radeyah", quote: "Puedes esconder muchas cosas detrás de una sonrisa hermosa." },
      ofir_war_chariot: { name: "Carro de guerra", quote: "El carruaje se dirigió a la muchedumbre y sus enemigos cayeron al piso como el trigo ante la guadaña." },
      ofir_traveling_merchant: { name: "Mercader viajero", quote: "¿Mis mercancías? Las mejores bajo el sol. Solo no preguntes cómo las conseguí." },
      ofir_sunsetwanderers: { name: "Caminantes del atardecer", quote: "Parecía que Jaskier tenía la intención de viajar con el brujo, incluso hasta los confines del mundo." },
      ofir_saer_quan: { name: "Saer Quan", quote: "Todo tigre es peligroso. Sobre todo el que le toma el gusto a la carne humana." },
      ofir_assassin: { name: "Maraal, Asesino de la Corona", quote: "Quien sabe demasiado, muere demasiado pronto." },
      ofir_war_elephant: { name: "Elefante de guerra ofiri", quote: "Es como un demonio, pero calvo y con una nariz que cuelga hasta el piso. ¿Qué? ¡No, te lo estás inventando!" },
      ofir_desert_banshee: { name: "Banshee del desierto", quote: "¿Te preocupa morir de sed en las arenas? Relájate. No llegarás tan lejos." },
      ofir_runewright: { name: "Creador de runas", quote: "Mucho poder yace en las palabras. Pero no es fácil encantarlo en el acero." },
      ofir_dulla: { name: "Dulla kh'Amanni", quote: "Mis mercancías no tienen precio. Por suerte para ti, acepto contratos como pago." },
      spe_ofir_sandstorm: { name: "Tormenta de arena", quote: "En el mejor de los casos, arena entre los dientes. En el peor, enterrado vivo." },
      ofir_fathaa: { name: "Vieja Fathaa", quote: "Peligroso y difícil este ritual. Muy hábil en ilusiones ha de ser el mago para forzar a un quareen a adoptar la forma de un muerto." },
      ofir_djinn1: { name: "Djinn", quote: "Un djinn, buenos señores, cumple solo tres deseos. Una vez liberado, huye hacia dimensiones desconocidas." },
      ofir_djinn2: { name: "Djinn", quote: "Dicen que un djinn puede conceder cualquier deseo. Bueno, quizá sí. Pero solo después de destruirte primero." },
      ofir_djinn3: { name: "Djinn", quote: "Viví en una botella una vez, pero prefiero las lámparas ofiri, mucho más cómodas." },
      spe_ofir_horn: { name: "Cuerno de comandante", quote: "Más uno a la moral, menos tres al oído." },
      ofir_desert_serpent: { name: "Serpiente del desierto", quote: "El comandante más astuto de la caballería ofiri. Dicen que podía tender una emboscada incluso en un desierto yermo." },
      ofir_ofieri_prince: { name: "Príncipe de Ofir", quote: "Una vez se comparó con la rana del cuento de hadas, aquella a la que hay que besar para convertirla en príncipe. Un error fatal..." },
      ofir_toad_prince: { name: "Príncipe Sapo", quote: "Grande. Malo. Feo. Vive en las cloacas." },
      ofir_rider_1: { name: "Jinete ofiri", quote: "Hasta el más pequeño de nuestros niños cabalga, y nuestros caballos superan en ingenio a la mayoría de los hombres." },
      ofir_rider_2: { name: "Jinete ofiri", quote: "'¡Creía que los ofiris montaban camellos!' 'Tu dura cabeza es la que parece de camello, ¡dispara ya!'" },
      ofir_ofieri_mage: { name: "Aamad", quote: "Un mago de la corte. Tomó con entusiasmo el mando en la búsqueda del príncipe... quien misteriosamente desapareció en algún lugar de Redania." },
      ofir_aamads_guard_1: { name: "Guardia de Aamad", quote: "Mi padre me enseñó que la lealtad está por encima de todo. Quien no puede cumplir su palabra no es mejor que una bestia salvaje." },
      ofir_aamads_guard_2: { name: "Guardia de Aamad", quote: "El mago selecciona personalmente a sus guardias para ejecutar los encargos más importantes del gobernante." },
      ofir_warrior_1: { name: "Guerrero ofiri", quote: "La columna vertebral del ejército ofiri: infantería letal y altamente capaz de recibir el golpe principal." },
      ofir_warrior_2: { name: "Guerrero ofiri", quote: "Con su valor y furiosa embestida, intimidan de inmediato a sus enemigos." },
      ofir_matta: { name: "Matta Hu'uri", quote: "Las hechiceras usan la magia para hipnotizar. Yo uso el baile." },
      ofir_envoy_1: { name: "Enviado ofiri", quote: "Hemos venido de tierras lejanas, trayendo generosos obsequios de nuestro gobernante." },
      ofir_envoy_2: { name: "Enviado ofiri", quote: "Incluso los enviados ofiris corrientes visten con más lujo que los reyes del Norte." },
      ofir_envoy_3: { name: "Enviado ofiri", quote: "Le encanta el vino caro, la charla política y apuñalar a la gente por la espalda." },
      ofir_ifrit_1: { name: "Ifrit", quote: "Si las dunas empiezan a moverse, reza para que sea solo el viento." },
      ofir_ifrit_2: { name: "Ifrit", quote: "Si las dunas empiezan a moverse, reza para que sea solo el viento." },
      ofir_ifrit_3: { name: "Ifrit", quote: "Si las dunas empiezan a moverse, reza para que sea solo el viento." },
      ofir_archmage_1: { name: "Archimago", quote: "Hay muchos magos en el mundo, pero solo unos pocos poseen el conocimiento para controlar criaturas mágicas." },
      ofir_archmage_2: { name: "Archimago", quote: "En el Sur, magia y ciencia son una sola cosa. Los sabios son tanto hechiceros como eruditos." },
      ofir_chernobog: { name: "Piedra rúnica de Chernobog", quote: "" },
      ofir_perun: { name: "Piedra rúnica de Perun", quote: "" },
      ofir_svarog: { name: "Piedra rúnica de Svarog", quote: "" },
      ofir_triglav: { name: "Piedra rúnica de Triglav", quote: "Bajo las arenas de Ofir aprendemos que hasta los dioses pueden ser despojados de su armadura." },
      ofir_veles: { name: "Piedra rúnica de Veles", quote: "Potencia la intensidad de las señales y refuerza estilos centrados en la magia." },
      ofir_dazhbog: { name: "Piedra rúnica de Dazhbog", quote: "Cuidado. Aún está caliente." },
      ofir_morana: { name: "Piedra rúnica de Morana", quote: "Me desmayo con solo mirarla..." },
      ofir_devana: { name: "Piedra rúnica de Devana", quote: "¡Mis hojas están tan afiladas que pueden cortar papel!" },
      ofir_zoria: { name: "Piedra rúnica de Zoria", quote: "Siento un escalofrío palpable emanando de esta piedra rúnica... ¿habré hecho algo para herir sus sentimientos?" },
      ofir_stribog: { name: "Piedra rúnica de Stribog", quote: "Los maestros rúnicos ofiris pueden combinarlas en palabras rúnicas de increíble poder." },
      ofir_zaira: { name: "Zaira", quote: "Su salud, su belleza, más radiante que nunca. Se recuperó, pero... había cambiado." },
      ofir_quareen: { name: "Quareen", quote: "El mago que desee forzar a un quareen a adoptar la forma de un muerto debe ser excepcionalmente hábil en ilusiones." },

      // --- NOVIGRADO ---
      nv_sigismund: { name: "Sigismund Dijkstra: El Astuto", quote: "Novigrado es una ciudad libre. Y pienso mantenerla así." },
      nv_sigismund2: { name: "Sigismund Dijkstra: El Político", quote: "El Gwent se parece mucho a la política, solo que más honesto." },
      nv_cyrus_hemmelfart: { name: "Cyrus Hemmelfart: Jerarca de Novigrado", quote: "Bajo toda esa lujuria, codicia y vanidad, se esconde un hombre honorable." },
      nv_philippa: { name: "Philippa Eilhart", quote: "Pronto el poder de los reyes se marchitará, y la Logia ocupará el lugar que le corresponde." },
      nv_dijkstra: { name: "Sigismund Dijkstra", quote: "El Gwent es como la política, solo que más honesto." },
      nv_priscilla: { name: "Priscilla", quote: "Imagínate a Jaskier con un vestido y te puedes hacer una idea." },
      nv_margarita: { name: "Margarita Laux", quote: "Solo me interesa el bien de Aretusa y de mis pupilas." },
      nv_eibhear_hattori: { name: "Eibhear Hattori", quote: "¿Lo único que puede rivalizar con sus espadas? Sus albóndigas." },
      nv_novigrad: { name: "Novigrado", quote: "En la ciudad libre de Novigrado, uno siempre es libre de hacer lo que quiera." },
      nv_inquisitional_pyres: { name: "Piras inquisitoriales", quote: "¡No puedo respirar, maldita sea! ¿No pueden quemar a estos desgraciados en otro sitio?" },
      nv_field_marshal_duda: { name: "Duda", quote: "Conoce cien palabras; ochenta son insultos, y el resto conectores." },
      nv_iris: { name: "Iris von Everec", quote: "El amor perdura más allá del velo." },
nv_catanddog: { name: "Gato y Perro", quote: "..." },
nv_corinne: { name: "Corinne", quote: "¿Sabes cuándo una leyenda se torna profecía? Cuando gana creyentes." },
nv_renegade_mage: { name: "Mago renegado", quote: "Espero que sea cuero quemado lo que huelo..." },
nv_cantarella: { name: "Cantarella", quote: "Los hombres necesitan seducción constante. Para ello, la mística y la sofisticación son lo mejor." },
nv_hubert_rejk: { name: "Hubert Rejk", quote: "El forense es una persona calmada y tranquila. Incluso trata los cuerpos con suma delicadeza." },
nv_katakan: { name: "Katakan", quote: "Novigrado requiere rejuvenecimiento... ¡un renacimiento!" },
nv_imke: { name: "Imke", quote: "Tan pronto captó la atención de Gudrun, hizo todo lo posible por explotarla." },
nv_dudu_biberveldt: { name: "Dudu Biberveldt", quote: "Un mimo, entre los muchos otros nombres para los de su clase: cambiantes, dobles, duplicados... o dopplers." },
nv_doppler: { name: "Doppler", quote: "Los humanos odian tanto a los dopplers que la mera ejecución no basta; los encierran en arcilla y los cuecen vivos." },
nv_aphotecary: { name: "Boticaria Ojos Cerrados", quote: "Tras morir su marido en un trágico accidente, se dedicó por completo a su trabajo." },
nv_caesar_bilzen: { name: "Caesar Bilzen", quote: "Hábil pescador, cobrador meticuloso y alguien realmente único." },
nv_marquise_serenity: { name: "Marquesa Serenity", quote: "Si buscas algo diferente, ¿qué te parece una ronda de Gwent?" },
nv_passiflora_1: { name: "Seductora astuta", quote: "Cuanto más dulces son sus palabras, más amargas son tus pérdidas." },
nv_passiflora_2: { name: "Duraznos de Passiflora", quote: "Te confundirán, te romperán el corazón y te vaciarán la bolsa." },
nv_passiflora_3: { name: "Una noche en el Passiflora", quote: "Vienen más peregrinos aquí que al Templo del Fuego Eterno..." },
nv_ferko: { name: "Ferko el Escultor", quote: "Algunos lo llaman vandalismo. Pero yo creo que es arte en su forma más pura." },
nv_zoltan: { name: "Zoltan Chivay", quote: "La vida sin viejos camaradas y bebida es como una mujer sin trasero." },
nv_sarah: { name: "Sarah", quote: "¡La pequeña Sarah quiere jugar!" },
nv_djinn: { name: "Djinn", quote: "Un djinn, buenos señores, cumple solo tres deseos. Una vez liberado, huye hacia dimensiones desconocidas." },
nv_kalkstein: { name: "Adalbertus Kalkstein", quote: "Antes de que Kalkstein nos abandonara, nos dejó unas palabras poco halagadoras sobre nuestro amable rey..." },
nv_salma: { name: "Salma", quote: "No soy de las que mienten. Ni mato sin motivo." }
},
        abilities: {
      clear: {
        name: "Tiempo despejado",
        description: "Elimina los efectos de todas las cartas de clima (Escarcha heladora, Niebla impenetrable y Lluvia torrencial)."
      },
      frost: {
        name: "Escarcha heladora",
        description: "Cambia la fuerza de todas las cartas de combate cuerpo a cuerpo de ambos jugadores a 1."
      },
      white_frost: {
        name: "Frío blanco",
        description: "Establece en 1 la fuerza de todas las cartas en las 2 filas correspondientes para ambos jugadores."
      },
      fog: {
        name: "Niebla impenetrable",
        description: "Cambia la fuerza de todas las cartas de combate a distancia para ambos jugadores a 1."
      },
      fog_summoning: {
        name: "Invocación de niebla impenetrable",
        description: "Cuando cualquier jugador juega Niebla impenetrable, roba esta carta de tu mazo o pila de descarte y juégala. La niebla no afecta a esta unidad."
      },
      rain: {
        name: "Lluvia torrencial",
        description: "Cambia la fuerza de todas las cartas de combate de asedio para ambos jugadores a 1."
      },
      storm: {
        name: "Tormenta de Skellige",
        description: "Reduce a 1 la fuerza de todas las unidades en las filas cuerpo a cuerpo/a distancia, o en las filas asedio/a distancia."
      },
      sandstorm: {
        name: "Tormenta de arena",
        description: "Reduce a 1 la fuerza de todas las unidades de combate cuerpo a cuerpo y a distancia (solo unidades que no sean héroes)."
      },
      sandstorm_immunity: {
        name: "Inmunidad a tormenta de arena",
        description: "La tormenta de arena no afecta a esta unidad."
      },
      spider_web: {
        name: "Telarañas gigantes",
        description: "Establece en 1 la fuerza de todas las cartas de combate cuerpo a cuerpo para ambos jugadores."
      },
      tse_tse: {
        name: "Moscas tse-tsé",
        description: "Establece en 1 la fuerza de todas las cartas de combate a distancia para ambos jugadores."
      },
      dragon_wrath: {
        name: "Ira del dragón",
        description: "Establece en 1 la fuerza de todas las cartas de combate de asedio para ambos jugadores."
      },
      hero: {
        name: "Héroe",
        description: "No le afecta ninguna habilidad o carta especial."
      },
      decoy: {
        name: "Señuelo",
        description: "Intercámbiala por una carta del campo de batalla para devolverla a tu mano."
      },
      horn: {
        name: "Cuerno de comandante",
        description: "Duplica la fuerza de todas las cartas de unidades de esa fila. Limitado a 1 por fila."
      },
      mardroeme: {
        name: "Mardroeme",
        description: "Provoca la transformación de todas las cartas Berserker que estén en la misma fila."
      },
      berserker: {
        name: "Berserker",
        description: "Se transforma en un oso cuando hay una carta Mardroeme en su fila."
      },
      scorch: {
        name: "Quemadura",
        description: "Descártala después de jugarla. Elimina las cartas más fuertes en el campo de batalla."
      },
      scorch_c: {
        name: "Quemadura cuerpo a cuerpo",
        description: "Elimina las unidades de combate cuerpo a cuerpo más fuertes de tu enemigo si la fuerza combinada de todas sus unidades cuerpo a cuerpo es de 10 o más."
      },
      scorch_r: {
        name: "Quemadura a distancia",
        description: "Elimina las unidades de combate a distancia más fuertes de tu enemigo si la fuerza combinada de todas sus unidades a distancia es de 10 o más."
      },
      scorch_s: {
        name: "Quemadura de asedio",
        description: "Elimina las unidades de combate de asedio más fuertes de tu enemigo si la fuerza combinada de todas sus unidades de asedio es de 10 o más."
      },
      cull: {
        name: "Purga",
        description: "Destruye las cartas más débiles del campo de batalla."
      },
      agile: {
        name: "Ágil",
        description: "Puede colocarse en la fila de combate cuerpo a cuerpo o a distancia. No puede moverse una vez colocada."
      },
      agile_cr: {
        name: "Ágil cuerpo a cuerpo/distancia",
        description: "Puede colocarse en la fila de combate cuerpo a cuerpo o a distancia. No puede moverse una vez colocada."
      },
      agile_cs: {
        name: "Ágil cuerpo a cuerpo/asedio",
        description: "Puede colocarse en la fila de combate cuerpo a cuerpo o de asedio. No puede moverse una vez colocada."
      },
      agile_rs: {
        name: "Ágil distancia/asedio",
        description: "Puede colocarse en la fila de combate a distancia o de asedio. No puede moverse una vez colocada."
      },
      agile_crs: {
        name: "Ágil cuerpo a cuerpo/distancia/asedio",
        description: "Puede colocarse en cualquier fila de combate. No puede moverse una vez colocada."
      },
      muster: {
        name: "Asamblea",
        description: "Encuentra cartas que tengan el mismo nombre en tu mazo y juégalas de inmediato."
      },
      spy: {
        name: "Espía",
        description: "Colócala en el campo de batalla de tu rival (las cartas se sumarán a su total) y saca 2 cartas de tu mazo.",
        description_toussaint: "Colócala en el campo de batalla de tu rival. Mira 3 cartas de tu mazo, toma 1 en tu mano y baraja las otras 2 en el mazo."
      },
      medic: {
        name: "Médico",
        description: "Elige una carta de tu montón de descarte y juégala de inmediato (no puede ser una carta de Héroe o una carta especial)."
      },
      morale: {
        name: "Aumento de moral",
        description: "Añade +1 a todas las unidades de la fila (salvo a sí misma)."
      },
      bond: {
        name: "Lazo estrecho",
        description: "Colócala junto a una carta con el mismo nombre para duplicar la fuerza de ambas cartas."
      },
      avenger: {
        name: "Vengador",
        description: "Cuando esta carta abandona el campo de batalla, invocará una carta de unidad poderosa en su lugar."
      },
      cintra_slaughter: {
        name: "Matanza de Cintra",
        description: "Al usar la carta especial Matanza de Cintra, destruye todas las unidades de tu lado del tablero que tengan la habilidad Matanza de Cintra y luego roba tantas cartas como unidades destruidas."
      },
      foltest_king: {
        description: "Elige una carta de Niebla impenetrable o Lluvia torrencial de tu mazo y juégala al instante."
      },
      foltest_lord: {
        description: "Elimina los efectos de clima (Escarcha heladora, Lluvia torrencial y Niebla impenetrable) en juego."
      },
      foltest_siegemaster: {
        description: "Duplica la fuerza de tus unidades de asedio (a menos que haya también un Cuerno de comandante en esa fila)."
      },
      foltest_steelforged: {
        description: "Destruye la unidad (o unidades) de asedio más fuerte de tu enemigo si la fuerza combinada de sus unidades de asedio es +10."
      },
      foltest_son: {
        description: "Elimina las unidades de combate a distancia más fuertes de tu enemigo si la fuerza combinada de esas unidades es de 10 o más."
      },
      emhyr_imperial: {
        description: "Roba a tu mano una unidad descartada de tu rival que no sea héroe. Luego pon cualquier carta de tu mano al fondo de tu mazo."
      },
      emhyr_emperor: {
        description: "Mira 4 cartas al azar de la mano de tu rival. Elige una. El rival debe jugar esta carta en su próximo turno (si no pasa)."
      },
      emhyr_whiteflame: {
        description: "Pasiva: Al usar espías o emisarios, puedes robar cartas del mazo de tu rival en lugar del tuyo (máx. 3 cartas por batalla)."
      },
      emhyr_relentless: {
        description: "Destruye una unidad o carta de héroe de tu campo de batalla. Luego roba a tu mano cualquier carta de espía o emisario de tu mazo."
      },
      emhyr_invader: {
        description: "Juega una carta de unidad o héroe de la pila de descarte de cada jugador en su respectivo lado del campo."
      },
      eredin_bringer_of_death: {
        name: "Eredin : Portador de la Muerte",
        description: "Restaura a tu mano una carta de unidad de tu pila de descarte."
      },
      eredin_destroyer: {
        description: "Descarta 2 cartas y roba 1 carta de tu elección de tu mazo."
      },
      eredin_king: {
        description: "Elige cualquier carta de clima de tu mazo y juégala al instante."
      },
      eredin_treacherous: {
        description: "Duplica la fuerza de todas las cartas espía (afecta a ambos jugadores)."
      },
      francesca_queen: {
        description: "Destruye las unidades de combate cuerpo a cuerpo más fuertes de tu enemigo si la fuerza combinada de todas sus unidades cuerpo a cuerpo es 10 o más."
      },
      francesca_beautiful: {
        description: "Duplica la fuerza de todas tus unidades de combate a distancia (a menos que haya también un Cuerno de comandante en esa fila)."
      },
      francesca_daisy: {
        description: "Al inicio de la partida, roba 13 cartas. Elige 2 y barájalas en tu mazo para empezar con una mano de 11 cartas."
      },
      francesca_pureblood: {
        description: "Elige 3 o menos cartas de unidad y/o héroe que estén en el campo de batalla del rival. Mueve estas cartas a cualquier otra fila del rival."
      },
      francesca_hope: {
        description: "Elige 4 o menos cartas de unidad y/o héroe que estén en tu campo de batalla. Mueve estas cartas a cualquier otra de tus filas."
      },
      crach_an_craite: {
        description: "Baraja de vuelta en sus mazos todas las cartas del cementerio de cada jugador. Puedes conservar una de las cartas en el cementerio."
      },
      king_bran: {
description: "Una vez por partida, al inicio de cualquier ronda: roba una Tormenta de Skellige de tu mazo. Esta ronda, reduce a la mitad todos los efectos de clima sobre tus cartas."
},
birna: {
description: "Roba de tu mazo cualquier carta con habilidad Mardroeme u Hombre lobo. Las unidades se juegan de inmediato, las especiales se añaden a tu mano."
},
madman_lugos: {
description: "Una vez por partida, al inicio de cualquier ronda, tu rival debe mostrarte 2 cartas al azar de su mano. Elige una y descártala."
},
holger_blakhand: {
description: "Establece la fuerza de una carta hasta 10. Se reinicia tras la ronda. (2 usos/batalla)."
},
      radovid_king_redania: {
        description: "Roba tres cartas de tu mazo (excluyendo cartas especiales, espías y emisarios). Juega una de inmediato y baraja las otras dos de vuelta en el mazo."
      },
      radovid_mad_king: {
        description: "Destruye la carta más fuerte del campo de batalla (debe ser una unidad o un héroe). Si hay varias cartas más fuertes, elige y destruye solo una de ellas."
      },
      radovid_strategist: {
        description: "Elige una carta de héroe en tu campo de batalla. Devuélvela a tu mano."
      },
      anna_henrietta_duchess: {
        description: "Elige una carta de héroe de tu cementerio y juégala de inmediato."
      },
      anna_henrietta_ladyship: {
        description: "Elige un Monstruo de Toussaint de segunda forma en el campo de batalla para jugar su forma más débil. Puedes transformarlo de nuevo más tarde."
      },
      anna_henrietta_little_weasel: {
        description: "Elige una carta de héroe enemiga y elimina su estado de Héroe."
      },
      lady_wood_whispess: {
        description: "Toma en tu mano desde tu pila de descarte 3 o menos cartas de unidad que hayan muerto en la ronda actual."
      },
      lady_wood_brewess: {
        description: "Cuando se active tu habilidad de facción: roba 2 cartas en lugar de 1. Juega una y baraja la otra de vuelta en tu mazo."
      },
      lady_wood_weavess: {
        description: "Roba una carta de Maldición de tu mazo y juégala de inmediato."
      },
      ghost_tree: {
        description: "Destruye la carta de unidad más débil del campo de batalla (cualquier jugador). Si hay varias, elige una."
      },
      eredin_commander: {
        description: "Elige en tu campo de batalla dos o menos cartas de unidad y/o héroe y tómalas en tu mano."
      },
      auberon_king: {
        description: "Roba de tu mazo o cementerio cualquier cantidad de cartas de Navegante. Luego elige en tu mano la misma cantidad de cartas y devuélvelas a cualquier lugar del mazo."
      },
      winter_queen: {
        description: "Roba cualquier carta especial de tu mazo y juégala de inmediato."
      },
      caranthir_navigator: {
        description: "Puedes abrir dos portales dimensionales al mismo tiempo (pero solo si hay al menos un navegante en cada una de estas 2 filas)."
      },
      imlerith_general: {
        description: "Pasiva: Imlerith protegerá a los Navegantes de la destrucción."
      },
      queen_calanthe: {
        description: "Juega una unidad y luego roba una carta de tu mazo."
      },
      fake_ciri: {
        description: "Descarta una carta de tu mano y luego roba dos cartas de tu mazo."
      },
      radovid_stern: {
        description: "Descarta 2 cartas y roba 1 carta de tu elección de tu mazo."
      },
      radovid_ruthless: {
        description: "Cancela la habilidad de quemadura durante una ronda."
      },
      vilgefortz_magician_kovir: {
        description: "Reduce a la mitad la fuerza de todas las cartas espía (afecta a ambos jugadores)."
      },
      cosimo_malaspina: {
        description: "Destruye las unidades cuerpo a cuerpo más fuertes de tu enemigo si la fuerza combinada de todas sus unidades cuerpo a cuerpo es 10 o más."
      },
      resilience: {
        name: "Resiliencia",
        description: "Permanece en el campo de batlla la siguiente ronda si otra unidad aliada tiene una habilidad en común."
      },
      witcher_wolf_school: {
        name: "Escuela del Lobo",
        description: "Potencia en 2 cada unidad de esta escuela por cada carta de la misma escuela."
      },
      witcher_viper_school: {
        name: "Escuela de la Víbora",
        description: "Potencia en 2 cada unidad de esta escuela por cada carta de la misma escuela."
      },
      witcher_bear_school: {
        name: "Escuela del Oso",
        description: "Potencia en 2 cada unidad de esta escuela por cada carta de la misma escuela."
      },
      witcher_cat_school: {
        name: "Escuela del Gato",
        description: "Potencia en 2 cada unidad de esta escuela por cada carta de la misma escuela."
      },
      witcher_griffin_school: {
        name: "Escuela del Grifo",
        description: "Potencia en 2 cada unidad de esta escuela por cada carta de la misma escuela."
      },
      shield: {
        name: "Escudo",
        description: "Protege a las unidades de la fila contra todas las habilidades excepto los efectos de clima."
      },
      seize: {
        name: "Someter",
        description: "Mueve las unidades cuerpo a cuerpo más débiles del rival a tu lado del campo de batalla. Sus habilidades dejarán de funcionar."
      },
      lock: {
        name: "Bloqueo",
        description: "Bloquea/cancela la habilidad de la siguiente unidad jugada en esa fila (ignora unidades sin habilidades y héroes)."
      },
      knockback: {
        name: "Empuje",
        description: "Empuja todas las unidades de la fila seleccionada (cuerpo a cuerpo o a distancia) hacia la fila de asedio, ignora escudos."
      },
      alzur_maker: {
        description: "Destruye una de tus unidades en el campo de batalla e invoca un Koshchey."
      },
      vilgefortz_sorcerer: {
        description: "Despeja todos los efectos de clima en juego."
      },
      toussaint_wine: {
        name: "Vino de Toussaint",
        description: "Colocado en la fila cuerpo a cuerpo o a distancia, potencia en dos todas las unidades de la fila seleccionada. Limitado a uno por fila."
      },
      meve_princess: {
        description: "Si el rival tiene un total de 10 o más en una fila, destruye las cartas más fuertes de esa fila (afecta solo al lado del rival del campo de batalla)."
      },
      shield_c: {
        name: "Escudo cuerpo a cuerpo",
        description: "Protege a las unidades en la fila cuerpo a cuerpo de todas las habilidades excepto efectos de clima."
      },
      shield_r: {
        name: "Escudo a distancia",
        description: "Protege a las unidades en la fila a distancia de todas las habilidades excepto efectos de clima."
      },
      shield_s: {
        name: "Escudo de asedio",
        description: "Protege a las unidades en la fila de asedio de todas las habilidades excepto efectos de clima."
      },
      meve_white_queen: {
        description: "Todas las cartas de médico pueden elegir dos cartas de unidad de la pila de descarte (afecta a ambos jugadores)."
      },
      carlo_varese: {
        description: "Si el rival tiene un total de 10 o más en una fila, destruye las cartas más fuertes de esa fila (afecta solo al lado del rival del campo de batalla)."
      },
      francis_bedlam: {
        description: "Envía todas las cartas de unidad espía al cementerio del lado en el que estén."
      },
      cyprian_wiley: {
        description: "Apodérate de las unidades con menor fuerza de la fila cuerpo a cuerpo del rival."
      },
      gudrun_bjornsdottir: {
        description: "Invoca a la Tripulación de Flyndr."
      },
      cyrus_hemmelfart: {
        description: "Juega una carta de Grilletes de dimerita en cualquiera de las filas del rival."
      },
      cyrus_hemmelfart1: {
        description: "Una vez por partida: Juega una carta de Piras inquisitoriales en la fila correspondiente."
      },
      azar_javed: {
        description: "Destruye la carta de héroe más débil del enemigo (máx. 1 carta)."
      },
      bank: {
        name: "Banco",
        description: "Roba una carta de tu mazo."
      },
      witch_hunt: {
        name: "Caza de brujas",
        description: "Destruye la unidad más débil en la fila opuesta. Si hay varias, elige una."
      },
      zerrikanterment: {
        description: "Se duplica la cantidad de potenciación de los adoradores."
      },
      baal_zebuth: {
        description: "Selecciona 2 cartas de la pila de descarte de tu rival y barájalas de vuelta en su mazo."
      },
      rarog: {
        description: "Roba a tu mano una carta al azar de la pila de descarte (cualquier carta) y luego baraja el resto de vuelta en el mazo."
      },
      whorshipper: {
        name: "Adorador",
        description: "Potencia en 1 todas las unidades adoradas en tu lado del campo de batalla."
      },
      whorshipped: {
        name: "Adorado",
        description: "Potenciado en 1 por todos los adoradores presentes en tu lado del campo de batalla."
      },
      inspire: {
        name: "Inspirar",
        description: "Todas las unidades con habilidad Inspirar toman la fuerza base más alta de las unidades Inspirar en tu lado del campo de batalla. Sigue viéndose afectada por el clima."
      },
      comrade: {
        name: "Camarada",
        description: "Una vez por ronda, esta carta puede evitar la destrucción de otra carta en su lado del campo de batalla, incluyéndose a sí misma."
      },
      invoke: {
        name: "Invocar",
        description: "Invoca del mazo una de las cartas asociadas disponibles."
      },
      emissary: {
        name: "Emisario",
        description: "Colócala en el campo de batalla enemigo. Roba 1 carta o mira las 4 primeras cartas de tu mazo para reordenarlas o enviarlas al fondo. Una vez por ronda."
      },
      necrophage: {
        name: "Necrófago",
        description: "Elige hasta 2 cartas de unidad de tu pila de descarte y barájalas de vuelta en tu mazo."
      },
      goetia: {
        name: "Goecia",
        description: "Colócala en tu campo de batalla y toma 1 carta de tu mazo a tu mano, luego elige 1 carta cualquiera de tu mano y barájala en tu mazo."
      },
      ambush: {
        name: "Engaño",
        description: "Colócala en cualquier fila. Si el rival juega una unidad o héroe en esta fila, roba 2 cartas y envía esta carta a la pila de descarte."
      },
      skellige_fleet: {
        name: "Flota de Skellige",
        description: "Colócala en tu campo de batalla y roba al instante la primera carta de tu mazo O roba las 2 primeras cartas al final de esta ronda. En una ronda no puedes robar más de 3 cartas mediante Flota de Skellige."
      },
      royal_decree: {
        name: "Decreto real",
        description: "Usa la habilidad de tu líder."
      },
      summon_one_of: {
        name: "Invocar uno de",
        description: "Invoca desde cualquier lugar (mazo, cementerio o mano) una de las cartas asociadas a elección."
      },
      immortal: {
        name: "Inmortal",
        description: "La carta permanece en el campo de batalla durante 2 rondas y no puede ser destruida por otra habilidad."
      },
      monster_toussaint: {
        name: "Monstruo de Toussaint",
        description: "A partir del siguiente turno puedes descartar esta carta del campo de batalla para jugar al instante su segunda forma más fuerte."
      },
      aerondight: {
        name: "Aerondight",
        description: "Colócala en tu campo de batalla. Luego, mueve tu unidad más fuerte a la fila de asedio y triplica su fuerza."
      },
      bait: {
        name: "Cebo",
        description: "Colócala en tu campo de batalla y roba de tu mazo una carta con habilidad Lazo estrecho. Juégala al instante."
      },
      soothsayer: {
        name: "Vidente",
        description: "Colócala en tu campo de batalla. Por cada carta con Vidente en tu lado del campo, puedes robar 1 carta adicional."
      },
      curse: {
        name: "Maldición",
        description: "Colócala en tu campo de batalla o en el del rival en cualquier fila. La siguiente carta de unidad (no héroe) que se coloque en esta fila será destruida y sus habilidades no funcionarán."
      },
      door: {
        name: "Portal dimensional",
        description: "Mientras esté activo, roba 1 carta de tu mazo al final de cada uno de tus turnos. Si su fila coincide con la de este portal, juégala de inmediato; si no, devuélvela al mazo. Si no tiene fila, puedes jugarla o devolverla al mazo."
      },
      door_o: {
        name: "Abrir portal dimensional",
        description: "Abre el portal dimensional de la fila en la que se encuentra, si no hay otro abierto."
      },
      sage: {
        name: "Sabio",
        description: "Colócala en tu campo de batalla y roba 4 cartas de tu mazo. Míralas y devuélvelas a la parte superior o inferior del mazo en el orden que elijas."
      },
      zirael: {
        name: "Zirael",
        description: "Colócala en tu campo de batalla. Revela 5 cartas de tu mazo y elige hasta 2 para añadirlas a tu mano. Baraja el resto de vuelta en el mazo."
      },
      naglfar: {
        name: "Naglfar",
        description: "Colócala en tu campo de batalla y roba 2 cartas o menos de tu mazo que contengan la palabra 'Naglfar' en su nombre y juégalas al instante."
      },
      omen: {
        name: "Presagio",
        description: "Crea una copia de Gato y Perro y añádela a tu mano."
      },
      trade: {
        name: "Comercio",
        description: "Elige 1 carta del mazo enemigo y cámbiala por 1 runa de tu mazo (ambas van a sus respectivas manos)."
      },
      adaptive: {
        name: "Adaptable",
        description: "Cuando le afecta el clima, la fuerza base de esta unidad es 2 (no 1)."
      },
      morale_c: {
        name: "Aumento de moral cuerpo a cuerpo",
        description: "Otorga un aumento de moral a la fila de combate cuerpo a cuerpo desde la ranura especial."
      },
      morale_r: {
        name: "Aumento de moral a distancia",
        description: "Otorga un aumento de moral a la fila de combate a distancia desde la ranura especial."
      },
      morale_s: {
        name: "Aumento de moral de asedio",
        description: "Otorga un aumento de moral a la fila de asedio desde la ranura especial."
      },
      ofiri_envoy: {
        name: "Enviado de Ofir",
        description: "Colócala en el campo del rival. Roba 1 carta del mazo del rival y 1 del tuyo, o roba 2 cartas de tu mazo."
      },
      ofir_aamad: {
        name: "Aamad, el Sabio",
        description: "Cada vez que robas una carta, ganas +1 de fuerza total para esta ronda de forma permanente (se reinicia a 0 al completar la ronda)."
      },
      nibras: {
        description: "Roba 3 cartas de tu mazo, excepto cartas especiales, espías o enviados. Juega una y baraja las otras 2 de vuelta en tu mazo."
      },
      ofir_aamad_crown: {
        description: "Comienza la partida con el Príncipe de Ofir en tu campo de batalla."
      },
      nibras_gale: {
        description: "Una vez por partida, puedes mirar las 3 cartas superiores del mazo de tu rival. Añade una a tu mano y pon las restantes en su pila de descarte."
      },
      chernobog: {
        name: "Chernobog",
        description: "Duplica la fuerza de cualquier carta de unidad en tu fila de combate cuerpo a cuerpo. Se descarta tras jugarse."
      },
      perun: {
        name: "Perun",
        description: "Añade +5 de fuerza a cualquier carta de unidad en tu fila a distancia. Se descarta tras jugarse."
      },
      triglav: {
        name: "Debilitamiento de Triglav",
        description: "Elige una carta de héroe enemiga y debilítala eliminando su estado de Héroe. Se descarta tras jugarse."
      },
      veles: {
        name: "Veles",
        description: "Mueve tu carta de unidad más fuerte a la fila de asedio. Mientras esté allí, su fuerza se duplica. Se descarta tras jugarse."
      },
      morana: {
        name: "Morana",
        description: "Elige una unidad enemiga en la fila cuerpo a cuerpo y reduce su fuerza a 1. Se descarta tras jugarse."
      },
      svarog: {
        name: "Svarog",
        description: "Elige una unidad enemiga en la fila de asedio y reduce su fuerza a 1. Se descarta tras jugarse."
      },
      devana: {
        name: "Devana",
        description: "Reduce a 2 la fuerza de todas las unidades enemigas que no sean héroes en la fila a distancia. Se descarta tras jugarse."
      },
      zoria: {
        name: "Zoria",
        description: "Congela la fila de combate cuerpo a cuerpo del rival. Se descarta tras jugarse."
      },
      stribog: {
        name: "Stribog",
        description: "Mueve a tu campo de batalla las unidades enemigas a distancia con menor fuerza. Se descarta tras jugarse."
      },
      rune_call: {
        name: "Forja de runas",
        description: "Elige y añade una carta de Runa de tu mazo a tu mano."
      },
      clairvoyance: {
        name: "Clarividencia",
        description: "Elige entre mirar las 3 cartas superiores de tu mazo O mirar 3 cartas al azar de la mano de tu rival."
      },
      wish1: {
        name: "Deseo malicioso 1",
        description: "Elige 1 de 3 cartas al azar de la mano enemiga. Coste: Destruye tu unidad más fuerte que no sea héroe (Fuerza ≥ 6)."
      },
      wish2: {
        name: "Deseo malicioso 2",
        description: "Elige 1 de las 3 cartas superiores de tu mazo. Coste: Destruye tu unidad más fuerte que no sea héroe (Fuerza ≥ 6). Esta carta es inmune."
      },
      wish3: {
        name: "Deseo malicioso 3",
        description: "Destruye 1 unidad enemiga que no sea héroe. Coste: Destruye tu unidad más fuerte que no sea héroe (Fuerza ≥ 7). Esta carta es inmune."
      },
      doppler: {
        name: "Doppler",
        description: "Elige una unidad enemiga (no héroe ni especial) de la fila opuesta y transfórmate en una copia básica de ella (solo estadísticas, sin habilidades)."
      },
      decoration: {
        name: "Condecoración",
        description: "Asciende a una unidad aliada al estado de Héroe."
      },
      novigrad_sigismund: {
        name: "Sigismund Dijkstra",
        description: "Una vez por partida, evita la primera muerte de una unidad aliada."
      },
      novigrad_sigismund2: {
        name: "Sigismund Dijkstra",
        description: "Si tu rival juega un espía contra ti, roba 1 carta."
      }
    },
    factions: {
      realms: {
        name: "Reinos del Norte",
        description: "Roba una carta de tu mazo cada vez que pierdas una ronda."
      },
      nilfgaard: {
        name: "Imperio Nilfgaardiano",
        description: "Gana cualquier ronda que termine en empate."
      },
      monsters: {
        name: "Monstruos",
        description: "Una vez por batalla, al final de la ronda, puedes devolver una carta a tu mano."
      },
      scoiatael: {
        name: "Scoia'tael",
        description: "Decide quién juega el primer turno en cada ronda."
      },
      skellige: {
        name: "Skellige",
        description: "Al inicio de la tercera ronda, juega al azar 2 cartas del cementerio en el campo de batalla."
      },
      witcher_universe: {
        name: "Universo Witcher",
        description: "Puede saltar un turno una vez por ronda."
      },
      toussaint: {
        name: "Toussaint",
        description: "Inicio de partida: Cambia 3 cartas en lugar de 2. Tu turno: Transforma un monstruo de Toussaint en su siguiente forma en lugar de jugar una carta."
      },
      lyria_rivia: {
        name: "Lyria y Rivia",
        description: "Aplica un aumento de Moral en la fila seleccionada (aumenta en 1 todas las unidades en este turno)."
      },
      syndicate: {
        name: "Sindicato",
        description: "Comienza la partida con la carta de héroe Sigi Reuven en el campo de batalla."
      },
      zerrikania: {
        name: "Zerrikania",
        description: "Restaura una unidad a tu elección de tu pila de descartes cada vez que pierdas una ronda."
      },
      redania: {
        name: "Redania",
        description: "Puede saltar un turno una vez por partida."
      },
      velen: {
        name: "Velen",
        description: "Cuando una unidad sea destruida, roba una carta al final del turno. Cada unidad con Vidente activa otorga +1 robo."
      },
      wild_hunt: {
        name: "Cacería Salvaje",
        description: "Comienza la partida con 11 cartas en tu mano en lugar de 10. Al inicio de cada ronda, elige una nueva carta de líder para usar su habilidad."
      },
      novigrad: {
        name: "Ciudad Libre de Novigrado",
        description: "Tras robar tu mano inicial, puedes volver a cambiar 1 carta adicional."
      },
      ofir: {
        name: "Ofir",
        description: "Una vez por partida, puedes buscar una carta de clima en tu mazo y jugarla."
      }
    }
  }
};

let currentLang = localStorage.getItem('gwent_lang') || 'en';

function applyTranslations() {
  document.body.setAttribute('data-lang', currentLang);
  document.querySelectorAll('[data-i18n]').forEach(el => {
    if (!el.dataset.default) {
      el.dataset.default = el.textContent;
    }
    const key = el.getAttribute('data-i18n');
    const translated = TRANSLATIONS[currentLang]?.ui?.[key];
    el.textContent = translated || el.dataset.default;
  });

  // Actualiza el texto de los botones de idioma
  document.querySelectorAll('.lang-toggle-btn').forEach(btn => {
    btn.textContent = (currentLang === 'en') ? '🌐 ES' : '🌐 EN';
  });
}

function getFactionText(factionKey) {
  const original = typeof factions !== "undefined" ? factions[factionKey] : null;
  if (!original) return { name: "", description: "" };
  const trans = TRANSLATIONS[currentLang]?.factions?.[factionKey];
  return {
    name: trans?.name || original.name,
    description: trans?.description || original.description
  };
}

function getAbilityText(abilityKey, faction) {
  const original = typeof ability_dict !== "undefined" ? ability_dict[abilityKey] : null;
  if (!original) return { name: "", description: "" };
  const trans = TRANSLATIONS[currentLang]?.abilities?.[abilityKey];
  
  let desc = trans?.description || original.description || "";
  if (abilityKey === "spy" && faction === "toussaint") {
    desc = trans?.description_toussaint || original.description_toussaint || desc;
  }

  desc = desc.replace(/^(<p>)?<b>(Habilidad de Líder|Leader ability):\s*<\/b>\s*(<\/p>)?/i, "");
  desc = desc.replace(/^(Habilidad de Líder|Leader ability):\s*/i, "");
  
  return {
    name: trans?.name || original.name || "",
    description: desc
  };
}


function getCardText(cardKey) {
  const original = typeof card_dict !== "undefined" ? card_dict[cardKey] : null;
  if (!original) return { name: "", quote: "" };
  const trans = TRANSLATIONS[currentLang]?.cards?.[cardKey];
  return {
    name: trans?.name || original.name || "",
    quote: trans?.quote || original.quote || ""
  };
}

function getUIText(key, fallback, vars = {}) {
  let text = TRANSLATIONS[currentLang]?.ui?.[key] || fallback;
  for (const [k, v] of Object.entries(vars)) {
    text = text.replace(`{${k}}`, v);
  }
  return text;
}

function toggleLanguage() {
  if (typeof tocar === "function") tocar("explaining", false);
  currentLang = (currentLang === 'en') ? 'es' : 'en';
  localStorage.setItem('gwent_lang', currentLang);
  applyTranslations();

  // Aquí conectaremos el refresco dinámico de facciones/cartas
  if (typeof refreshDynamicTranslations === 'function') {
    refreshDynamicTranslations();
  }
}
function refreshDynamicTranslations() {
  if (typeof dm !== "undefined" && dm) {
    // 1. Actualiza facción (título y descripción)
    if (dm.faction) {
      const fText = getFactionText(dm.faction);
      if (dm.elem && dm.elem.getElementsByTagName("h1")[0]) dm.elem.getElementsByTagName("h1")[0].innerHTML = fText.name;
      const descEl = document.getElementById("faction-description");
      if (descEl) descEl.innerHTML = fText.description;
    }

    // 2. Actualiza la carta del líder
    if (dm.leader?.card && dm.leader_elem && typeof getPreviewElem === "function") {
      getPreviewElem(dm.leader_elem.children[1], dm.leader.card);
    }

    // 3. Actualiza tarjetas de colección (bank) y mazo (deck)
    if (typeof getPreviewElem === "function" && typeof card_dict !== "undefined") {
      [dm.bank, dm.deck].forEach(arr => {
        if (Array.isArray(arr)) arr.forEach(item => {
          if (item?.elem && card_dict[item.index]) getPreviewElem(item.elem, card_dict[item.index], item.count);
        });
      });
    }

    // 4. Actualiza facción del mazo rival si no es aleatorio
    if (typeof game !== "undefined" && !game.randomOPDeck && dm.op_deck_index > 0 && typeof premade_deck !== "undefined") {
      const opDeck = premade_deck[dm.op_deck_index - 1];
      const opNameEl = document.getElementById("op-deck-name");
      if (opDeck && opNameEl) opNameEl.innerHTML = getFactionText(opDeck.faction).name || opDeck.title;
    }
  }
}

document.addEventListener('DOMContentLoaded', () => {
  applyTranslations();
  refreshDynamicTranslations();
});

