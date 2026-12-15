# Pöllö-ope: every Finnish line

Generated from `js/dialogue-fi.js` and `js/lessons.js` by
`node tools/dialogue-script.js`. Do not edit by hand: change the data and run it again.

Only the owl speaks. The pieces never talk; the owl introduces them.
Each line is `id<TAB>text`. The id is also the name for a recorded voice file
(`assets/audio/fi/<id>.mp3`). When several lines share a moment, the owl picks one
at random and avoids repeating itself. Notes in [brackets] say which piece or
situation a line is for.

Total: 459 lines.

## Greetings and starting a game

**welcome**: Home screen, when the app opens. The first line on the very first visit, the second on later visits.

```
welcome_1	Hei! Minä olen Pöllö-ope! Huhuu! Tervetuloa oppimaan shakkia kanssani!
welcome_2	Huhuu! Siellähän sinä olet! Onpa mukava nähdä sinua taas!
```

**home**: Home screen, when the child comes back to it from another screen.

```
home_1	Mitäs tänään tehtäisiin? Opetellaanko uusi nappula vai pelataanko pieni peli?
home_2	Valitse vain iso nappi, niin päästään seikkailuun!
```

**game_start**: A new game starts. The "friend" line is for two children playing on one device.

```
game_start_1	Sinä pelaat valkoisilla! Ja tiedätkö mitä? Valkoinen aloittaa aina!
game_start_2	Uusi peli alkaa! Sinä saat aloittaa valkoisilla!
game_start_friend	Kaveripeli! Nyt pelataan yhdessä. Valkoinen aloittaa, ja sitten vuorotellaan!   [when: friend]
```

**your_turn**: Two-player game (one device): after each move the owl says whose turn it is (white / black), unless it already said something about the move. The first line is not used yet.

```
your_turn_1	Sinun vuorosi! Mietitäänpä hyvä siirto.
your_turn_white	Valkoisen vuoro.   [when: w]
your_turn_black	Mustan vuoro.   [when: b]
```

## Touching pieces

**piece_touched**: The child picks up one of their own pieces: the owl names it. In lessons only the first time; in games less often as the child gets more experienced. Also when the child taps the big piece picture on a lesson's "meet" screen.

```
pawn_touched_1	Tämä on sotilas! Pieni mutta tärkeä nappula!   [pawn (sotilas)]
pawn_touched_2	Sotilas! Se kävelee eteenpäin, askel kerrallaan.   [pawn (sotilas)]
knight_touched_1	Hei! Tämä on ratsu! Se on melkoinen hyppymestari!   [knight (ratsu)]
knight_touched_2	Ratsu! Se hyppää L-kirjaimen muotoisesti. Hups vaan!   [knight (ratsu)]
bishop_touched_1	Tämä on lähetti! Se tykkää kulkea vinoja teitä.   [bishop (lähetti)]
bishop_touched_2	Lähetti! Se liukuu vinottain pitkin lautaa.   [bishop (lähetti)]
rook_touched_1	Tämä on torni! Se on vahva ja vakaa.   [rook (torni)]
rook_touched_2	Torni! Se kulkee suoraan, aivan kuin juna raiteillaan!   [rook (torni)]
queen_touched_1	Vau! Tässä on kuningatar! Hän on laudan vahvin nappula!   [queen (kuningatar)]
queen_touched_2	Tämä on kuningatar. Hän osaa kulkea melkein joka suuntaan!   [queen (kuningatar)]
king_touched_1	Tässä on kuningas. Hänestä täytyy pitää erityisen hyvää huolta!   [king (kuningas)]
king_touched_2	Kuningas! Hän on koko pelin tärkein nappula.   [king (kuningas)]
```

**piece_moves**: Explains how the selected piece moves: after the hint button with a piece selected, sometimes in games instead of just the name, and in lesson exercises together with the picture card of how the piece moves (after 2 wrong tries or a pause).

```
pawn_moves	Sotilas kulkee suoraan eteenpäin, yhden ruudun kerrallaan. Mutta ensimmäisellä siirrollaan se saa halutessaan hypätä kaksi ruutua!   [pawn (sotilas)]
pawn_moves_capture	Sotilas nappaa vastustajan nappulan vinottain. Yhden ruudun eteen ja sivulle!   [pawn (sotilas), when: capture]
knight_moves	Ratsu hyppää! Ensin kaksi ruutua suoraan, sitten yksi sivulle. Näin syntyy L-kirjain!   [knight (ratsu)]
bishop_moves	Lähetti liukuu vinottain niin pitkälle kuin tie on vapaa.   [bishop (lähetti)]
rook_moves	Torni kulkee suoraan! Ylös, alas ja sivuille. Minne vain, kunhan tie on vapaa!   [rook (torni)]
queen_moves	Kuningatar osaa kulkea sekä suoraan että vinottain. Hän on melkoinen moniosaaja!   [queen (kuningatar)]
king_moves	Kuningas ottaa yhden pienen askeleen kerrallaan. Hän voi mennä mihin suuntaan tahansa.   [king (kuningas)]
```

**opponent_touched**: The child taps an opponent's piece while it is their turn.

```
opp_touched_p	Tuo on vastustajan sotilas.   [pawn (sotilas)]
opp_touched_n	Kas vain, vastustajan ratsu! Muista varoa sen yllätyshyppyjä!   [knight (ratsu)]
opp_touched_b	Tuo on vastustajan lähetti.   [bishop (lähetti)]
opp_touched_r	Tuo on vastustajan torni.   [rook (torni)]
opp_touched_q	Oho! Tuo on vastustajan kuningatar. Pidetäänpä häntä silmällä!   [queen (kuningatar)]
opp_touched_k	Tuo on vastustajan kuningas.   [king (kuningas)]
opp_touched_generic	Tuo on vastustajan nappula. Keskitytäänpä nyt sinun nappuloihisi!
```

**not_your_turn**: The child taps or asks for a hint while the computer is thinking.

```
not_your_turn_1	Odota pieni hetki. Vastustajasi miettii vielä siirtoaan.
```

**lesson_wrong_piece**: In a lesson exercise, the child tries to move a different piece than the one being practised.

```
lesson_wrong_piece_1	Hups! Nyt harjoitellaan juuri tällä nappulalla. Etsitäänpä se laudalta!
```

## During a game

**move_good**: Sometimes after a good move (games only, less often over time).

```
move_good_1	Hyvä siirto!
move_good_2	Hienosti tehty!
move_good_3	Jes! Juuri noin!
move_good_4	Mahtavaa! Huhuu!
```

**move_explain**: Sometimes after a move, explaining why it was good: center = a move to the middle squares, develop = a knight or bishop leaves its starting row, pawn2 = the first time a pawn jumps two squares.

```
move_explain_center	Hyvä! Huomasitko, että keskustassa on paljon tärkeitä ruutuja?   [when: center]
move_explain_develop	Hienoa! Sait nappulan liikkeelle. Nyt se pääsee mukaan peliin!   [when: develop]
move_explain_pawn2	Katso, sotilas hyppäsi kaksi ruutua! Se saa tehdä niin vain ensimmäisellä siirrollaan.   [when: pawn2]
```

**capture**: The child captures a piece (games and lessons). The queen line is for capturing a queen.

```
capture_1	Nam! Sait napattua vastustajan nappulan!
capture_2	Hienosti napattu! Yksi vastustajan nappula vähemmän!
capture_q	Vau! Sinä nappasit kuningattaren! Aikamoinen saalis!   [queen (kuningatar)]
```

**captured_by_opponent**: The computer captures one of the child's pieces.

```
captured_by_opp_1	Hups! Vastustaja nappasi sinun nappulasi. Ei se mitään, peli jatkuu!
captured_by_opp_2	Oho! Yksi nappula meni. Mutta älä huoli, meillä on vielä monta siirtoa edessä!
```

**check_given**: The child gives check.

```
check_given_1	Shakki! Sinun siirtosi uhkaa vastustajan kuningasta!
```

**check_received**: The child's king is in check (also repeated as an idle nudge while in check).

```
check_received_1	Shakki! Voi ei, sinun kuninkaasi on vaarassa! Etsitään sille turvallinen paikka!
check_received_2	Varo! Kuninkaasi on uhattuna. Mietitään yhdessä, miten sen saa turvaan.
```

**checkmate_win**: Checkmate, the child wins. The "friend" line ends a two-player game.

```
checkmate_win_1	Shakkimatti! Sinä voitit! Huhuu! Aivan mahtavaa!
checkmate_friend	Shakkimatti! Peli päättyi. Hienosti pelattu teiltä molemmilta!   [when: friend]
```

**checkmate_loss**: Checkmate, the computer wins.

```
checkmate_loss_1	Shakkimatti. Tällä kertaa vastustaja voitti. Mutta tiedätkö mitä? Voimme aina pelata uuden pelin!
```

**stalemate**: Stalemate.

```
stalemate_1	Patti! Kumpikaan ei pääse siirtämään. Tällä kertaa peli päättyi tasan!
```

**game_over**: Another kind of draw (for example only kings left).

```
game_over_draw	Peli päättyi tasapeliin. Hienosti pelattu!
```

**promotion**: A pawn reaches the last row and becomes a queen.

```
promotion_1	Vau! Sotilas pääsi perille asti ja muuttui kuningattareksi! Mikä upea muodonmuutos!
```

**castle**: The child castles.

```
castle_1	Linnoitus! Kuningas ja torni tekivät yhteistyötä. Nyt kuningas pääsee turvallisempaan paikkaan!
```

## Explaining a move that is not allowed

**illegal**: The child tries a move that is not allowed. The owl says WHY (the reason is also drawn on the board). Also used by the hint button to explain the red "not here" squares.

```
ill_blocked_own	Hups! Tuossa on oma nappulasi tiellä. Kokeillaan toista reittiä!   [when: blocked_own]
ill_blocked_opp	Vastustajan nappula on tiellä. Nappulat eivät voi hypätä toistensa yli, paitsi ratsu!   [when: blocked_opp]
ill_own_piece	Tuossa ruudussa on jo oma nappulasi. Etsitäänpä toinen paikka!   [when: own_piece]
ill_knight	Ratsu ei kulje suoraan! Sen pitää hypätä L-kirjaimen muotoisesti!   [when: knight_shape]
ill_bishop	Lähetti kulkee vain vinottain. Kokeile jotakin vinoa reittiä!   [when: bishop_diagonal]
ill_rook	Torni kulkee vain suoraan. Ylös, alas tai sivuille!   [when: rook_straight]
ill_queen	Kuningatar kulkee suoraan tai vinottain. Se ei kuitenkaan voi mutkitella!   [when: queen_lines]
ill_king_far	Kuningas ottaa vain yhden askeleen kerrallaan. Ei siis liian pitkiä loikkia!   [when: king_too_far]
ill_pawn_back	Hups! Sotilas ei osaa kävellä taaksepäin. Se kulkee aina eteenpäin!   [when: pawn_backwards]
ill_pawn_side	Sotilas ei kulje sivuttain. Se menee vain eteenpäin!   [when: pawn_sideways]
ill_pawn_double	Muistatko? Sotilas saa hypätä kaksi ruutua vain aivan ensimmäisellä siirrollaan.   [when: pawn_double_not_start]
ill_pawn_far	Sotilas ottaa vain yhden askeleen kerrallaan. Paitsi ensimmäisellä siirrollaan se voi mennä kaksi!   [when: pawn_too_far]
ill_pawn_blocked	Sotilaan edessä on toinen nappula. Se ei voi syödä suoraan eteenpäin!   [when: pawn_blocked]
ill_pawn_diag	Sotilas kulkee suoraan, mutta syö vinottain. Hassu pieni nappula!   [when: pawn_capture_empty]
ill_king_attacked	Voi ei! Et voi siirtää kuningasta tuohon ruutuun. Vastustaja uhkaa sitä siellä!   [when: king_attacked_square]
ill_pinned	Varo! Jos siirrät tämän nappulan, oma kuninkaasi jää vaaraan. Etsitään toinen siirto!   [when: pinned]
ill_in_check	Kuninkaasi on shakissa! Nyt meidän täytyy ensin pelastaa se!   [when: in_check]
ill_castle_rights	Tällä kertaa linnoitus ei onnistu, koska kuningas tai torni on jo liikkunut.   [when: castle_no_rights]
ill_castle_blocked	Linnoitusta varten kuninkaan ja tornin välissä pitää olla tyhjää tilaa!   [when: castle_blocked]
ill_castle_check	Hups! Shakissa ei voi linnoittautua. Pelastetaan ensin kuningas!   [when: castle_in_check]
ill_castle_through	Kuningas ei saa kulkea uhatun ruudun yli. Sen täytyy pysyä turvassa koko matkan!   [when: castle_through_attack]
ill_generic	Tuonne ei tällä kertaa pääse. Katso vihreitä pisteitä! Ne näyttävät sallitut siirrot.
```

## A piece that cannot move at all

**stuck**: The child selects a piece that has no legal moves; the owl explains why.

```
stuck_blocked	Voi voi, tämä nappula on vähän jumissa! Muut nappulat ovat sen tiellä. Kokeillaan toista!   [when: blocked]
stuck_pawn	Sotilaan edessä on toinen nappula. Se ei pääse nyt eteenpäin.   [when: pawn_blocked]
stuck_own	Omat nappulat ovat vähän tiellä. Valitaanpa toinen nappula, jolla pääsee liikkeelle!   [when: own_piece]
stuck_pinned	Jos tämä nappula liikkuisi, oma kuninkaasi jäisi vaaraan. Siksi sen täytyy pysyä paikallaan.   [when: pinned]
stuck_check	Kuninkaasi on shakissa, eikä tämä nappula pysty pelastamaan sitä. Etsitään toinen vaihtoehto!   [when: in_check]
stuck_king	Kuninkaan ympärillä on vaarallisia ruutuja. Katsotaan, löytyisikö toinen turvallinen siirto!   [when: king_attacked_square]
stuck_generic	Tämä nappula ei pääse nyt liikkumaan. Kokeillaanpa jotakin toista!
```

## The hint button

**hint_select**: Hint pressed with no piece selected: the movable pieces glow.

```
hint_select_1	Valitse ensin jokin oma nappulasi! Näetkö, miten jotkin nappulat hohtavat? Ne pääsevät liikkumaan!
hint_select_2	Katso! Nämä hohtavat nappulat voivat liikkua. Kosketa yhtä ja katsotaan, mitä tapahtuu!
hint_select_check	Voi ei, kuninkaasi on shakissa! Vain tietyt siirrot voivat pelastaa sen. Hohtavat nappulat näyttävät vaihtoehdot!   [when: check]
```

**hint_demo**: Hint pressed a second time, or a lesson exercise after 4 wrong tries (or a long pause): a ghost piece shows one possible move.

```
hint_demo_1	Katso tarkkaan! Näin tämä nappula voisi liikkua!
```

**hint_selected**: Not used yet (the piece_moves lines are used instead).

```
hint_selected_1	Vihreät pisteet näyttävät, mihin tämä nappula voi mennä. Valitse niistä yksi!
hint_selected_capture	Huomaatko renkaan? Siinä oleva vastustajan nappula voidaan napata!   [when: capture]
```

**hint_illegal**: Not used yet (the illegal lines are used instead).

```
hint_illegal_1	Punaiset ruudut näyttävät, minne ei voi mennä. Katsotaanpa, miksi!
```

## When the child has not done anything for a while

**idle_none**: In games: about 13–20 seconds without a move, no piece selected. At most 3 nudges, further apart each time. (Lessons give their own help instead: see the lesson exercises.)

```
idle_none_1	Hmm... mietitkö seuraavaa siirtoa? Kosketa jotakin omaa nappulaasi, niin katsotaan yhdessä!
idle_none_2	Tarvitsetko pienen vinkin? Paina vilkkuvaa vinkkinappia, niin näytän, mitkä nappulat voivat liikkua!
idle_none_3	Ei ole mikään kiire! Mieti rauhassa. Valitse nappula, kun olet valmis.
```

**idle_selected**: The same, but a piece is selected.

```
idle_sel_p	Muistatko, miten sotilas liikkuu? Vinkkinappi näyttää, mihin se pääsee!   [pawn (sotilas)]
idle_sel_n	Hmm... miten ratsu hyppäsikään? Paina vilkkuvaa vinkkinappia, niin näytän!   [knight (ratsu)]
idle_sel_b	Lähetti tykkää vinoista reiteistä! Paina vinkkinappia, niin näytän, minne se voi liukua.   [bishop (lähetti)]
idle_sel_r	Torni kulkee suoraan. Katso vihreitä pisteitä ja valitse yksi!   [rook (torni)]
idle_sel_q	Kuningatar pääsee moneen paikkaan! Valitse jokin vihreistä ruuduista.   [queen (kuningatar)]
idle_sel_k	Kuningas ottaa vain yhden askeleen. Mikähän olisi turvallinen suunta?   [king (kuningas)]
```

**idle_after_illegal**: The same, shortly after a move that was not allowed.

```
idle_after_illegal_1	Ei se mitään! Kokeillaan uudestaan. Vinkkinappi auttaa sinua!
```

## The menus

**map**: The lesson map opens.

```
map_1	Tässä on oppituntien kartta! Kosketa hohtavaa ympyrää, niin aloitetaan.
map_2	Mihin seikkailuun lähdetään tänään? Valitse oppitunti!
```

**map_soon**: The child taps a greyed-out lesson that is not ready yet.

```
map_soon_1	Tämä oppitunti on vielä tulossa. Kokeillaan ensin muita!
```

**setup**: The game-choice screen opens (computer or a friend).

```
setup_1	Kenen kanssa pelataan? Voit pelata tietokonetta vastaan tai kaverin kanssa.
```

**album**: The sticker book opens. The "empty" line when no stickers have been earned yet.

```
album_1	Tässä on sinun tarrakirjasi! Katso, miten monta tarraa olet jo kerännyt!
album_empty	Tarrakirja on vielä tyhjä. Oppitunneista saat tarroja!   [when: empty]
```

## Lesson exercises

**star_collected**: A star is collected in a lesson exercise.

```
star_1	Tähti! Hienosti kerätty!
star_2	Jee! Sait uuden tähden!
star_3	Hienoa! Vielä yksi tähti odottaa!
```

**stars_done**: All stars of an exercise are collected (when the exercise has no line of its own).

```
stars_done_1	Kaikki tähdet kerätty! Vau, sinä olet taitava!
stars_done_2	Huhuu! Sinä teit sen! Olenpa ylpeä sinusta!
```

**tap_right**: Lesson 1 tap exercises: the right kind of square.

```
tap_right_1	Oikein! Löysit sen!
tap_right_2	Jes! Juuri oikea ruutu!
```

**tap_wrong**: Lesson 1 tap exercises: the wrong kind of square.

```
tap_wrong_1	Melkein! Ei haittaa. Kokeillaan vielä kerran!
```

**dead_end**: A piece can no longer reach a star (a pawn walked past it): the remaining stars blink and the exercise starts again.

```
deadend_pawn	Hups, sotilas käveli tähden ohi! Sotilas ei voi palata takaisin, joten aloitetaan alusta.   [pawn (sotilas)]
deadend_1	Hups, tähteen ei enää pääse. Aloitetaan alusta!
```

**lesson_done**: A lesson is finished (with the reward screen).

```
lesson_done_1	Oppitunti valmis! Katso, sait tähtiä ja uuden tarran! Hienoa työtä!
```

**master**: Instead of lesson_done, when the last unfinished lesson is completed and the Shakkimestari (chess master) sticker is earned.

```
master_1	Osaat nyt kaikki nappulat! Sait Shakkimestari-tarran!
```

**sticker**: Not used yet (the reward screen shows the sticker text).

```
sticker_1	Huhuu! Uusi tarra tarrakirjaan! Siitä tulee vielä upea kokoelma!
```

## Quizzes (the last step of each piece lesson, with no dots)

**test_help**: The child made 3 wrong tries in a row (or sat still through 2 nudges): the dots come back.

```
test_help_1	Autetaanpa vähän! Katso vihreitä pisteitä. Niihin tämä nappula voi liikkua.
test_help_2	Ei hätää! Näytän sinulle, mihin nappula pääsee.
```

**test_idle**: During a quiz while the dots are still hidden: after 2 wrong tries or a pause, with the picture card of how the piece moves.

```
test_idle_1	Mieti ihan rauhassa. Miten tämä nappula liikkuikaan?
test_idle_2	Kokeile vain! Jos siirto ei käy, minä kerron miksi.
```

**test_done**: The quiz is finished. The first line when done without help (3rd star), the "help" line when the dots had to be shown.

```
test_done_1	Vau! Osasit koko kokeen ihan itse! Ansaitsit kolmannen tähden!
test_done_help	Koe suoritettu! Hienosti tehty. Ensi kerralla osaat tämän ehkä vieläkin paremmin!   [when: help]
```

## Lessons, step by step

In the order the child hears them. Lines said at the start of a step stay on screen; "done" lines are said when the step is completed. A tap exercise's line is said again, with a picture of what to look for, when the child is stuck (2 wrong taps or a pause).

### Lesson 1: Shakkilauta

```
l1_intro	Tämä on shakkilauta! Sen päällä pelataan shakkia.   [step 1: The owl explains; the child presses Jatka]
l1_squares	Katso tarkkaan! Laudalla on monta ruutua. Osa on vaaleita ja osa tummia. Ne vuorottelevat kuin shakkiruudullinen matto!   [step 2: The owl explains; the child presses Jatka]
l1_tap_light	Etsitäänpä kolme vaaleaa ruutua! Kosketa niitä!   [step 3: Tap exercise]
l1_tap_light_done	Hienoa! Löysit vaaleat ruudut!   [step 3: step completed]
l1_tap_dark	Entäpä nyt? Löydätkö kolme tummaa ruutua? Kosketa niitä!   [step 4: Tap exercise]
l1_tap_dark_done	Aivan oikein! Löysit kaikki tummat ruudut!   [step 4: step completed]
l1_setup	Vau! Katso, nappulat asettuvat paikoilleen! Valkoiset tulevat tänne alas ja mustat tuonne ylös.   [step 5: The pieces walk to their starting squares]
l1_kings	Löydätkö molemmat kuninkaat? Katso niiden kruunuja. Niiden päällä on pieni risti!   [step 6: Tap exercise]
l1_kings_done	Hienoa! Löysit molemmat kuninkaat! Ne ovat koko pelin tärkeimmät nappulat!   [step 6: step completed]
```

### Lesson 2: Sotilas

```
l2_meet	Tässä on sotilas! Se on pieni mutta urhea. Se kulkee aina eteenpäin, ei koskaan taaksepäin!   [step 1: Meet the piece: its big picture fills the screen and the owl introduces it]
l2_demo	Katso! Ensimmäisellä siirrollaan sotilas voi hypätä kaksi ruutua. Sen jälkeen se kävelee yhden ruudun kerrallaan.   [step 2: Animated example (can be replayed)]
l2_try	Nyt on sinun vuorosi! Ohjaa sotilas tähtien luo. Minä kannustan täältä!   [step 3: Exercise: move the piece to the stars]
l2_capture_demo	Mutta tiesitkö, että sotilas syö eri tavalla kuin se kävelee? Se nappaa vinottain, yhden ruudun eteenpäin ja sivulle!   [step 4: Animated example (can be replayed)]
l2_capture_try	Nyt päästään syömään! Nappaa tähtien merkitsemät nappulat. Muista: suoraan edessä oleva nappula on tiellä!   [step 5: Exercise: move the piece to the stars]
l2_test	Pieni koe! Nyt en näytä vihreitä pisteitä. Muistatko vielä, miten sotilas liikkuu ja nappaa?   [step 6: QUIZ: collect the stars without the dots]
```

### Lesson 3: Torni

```
l3_meet	Tässä on torni! Se kulkee suoraan: ylös, alas ja sivuille.   [step 1: Meet the piece: its big picture fills the screen and the owl introduces it]
l3_demo	Katso, miten pitkälle torni osaa liukua! Se voi kulkea vaikka koko laudan halki yhdellä siirrolla!   [step 2: Animated example (can be replayed)]
l3_try	Nyt kerätään tähtiä! Kokeile, miten pitkälle tornilla pääsee.   [step 3: Exercise: move the piece to the stars]
l3_blocked	Hups! Torni ei osaa hypätä muiden nappuloiden yli. Jos joku on tiellä, täytyy löytää toinen reitti. Etsitäänpä tähdet!   [step 4: Exercise: move the piece to the stars]
l3_capture	Torni nappaa samalla tavalla kuin se liikkuu. Suoraan vaan! Nappaa kaikki tähtinappulat!   [step 5: Exercise: move the piece to the stars]
l3_test	Nyt on tornin koe! Kerää tähdet. En näytä tällä kertaa vihreitä pisteitä, mutta sinä osaat kyllä!   [step 6: QUIZ: collect the stars without the dots]
```

### Lesson 4: Lähetti

```
l4_meet	Tässä on lähetti! Se tykkää kulkea vinottain, aivan kuin laskisi liukumäkeä!   [step 1: Meet the piece: its big picture fills the screen and the owl introduces it]
l4_demo	Huomasitko jotain hauskaa? Lähetti pysyy aina samanvärisillä ruuduilla. Se aloittaa vaalealla ja kulkee vaaleilla, tai tummalla ja kulkee tummilla!   [step 2: Animated example (can be replayed)]
l4_try	Kerätäänpä tähdet lähetillä! Etsi sopiva vino reitti!   [step 3: Exercise: move the piece to the stars]
l4_blocked	Voi! Oma sotilas on yhdellä reitillä tiellä. Löydätkö toisen tien tähtien luo?   [step 4: Exercise: move the piece to the stars]
l4_capture	Nyt napataan tähtinappulat! Lähetti liukuu vinottain ja nappaa matkallaan!   [step 5: Exercise: move the piece to the stars]
l4_test	Lähetin koe alkaa! Löydätkö tien tähtien luo ilman vihreitä pisteitä? Minä uskon sinuun!   [step 6: QUIZ: collect the stars without the dots]
```

### Lesson 5: Ratsu

```
l5_meet	Tässä on ratsu! Se on shakin melkoinen hyppymestari!   [step 1: Meet the piece: its big picture fills the screen and the owl introduces it]
l5_demo	Katso tuota hyppyä! Kaksi ruutua suoraan ja yksi sivulle. Näin syntyy L-kirjain!   [step 2: Animated example (can be replayed)]
l5_try	Nyt ratsu pääsee tositoimiin! Kerää kaikki tähdet!   [step 3: Exercise: move the piece to the stars]
l5_jump	Tiesitkö, että ratsu on ainoa nappula, joka osaa hypätä muiden nappuloiden yli? Hups vaan, esteistä viis!   [step 4: Exercise: move the piece to the stars]
l5_capture	Ratsu nappaa siellä, minne se hyppää! Hypi tähtinappuloiden luo ja nappaa ne!   [step 5: Exercise: move the piece to the stars]
l5_test	Ratsun koe! Muistatko L-kirjaimen muotoisen hypyn? Kerää tähdet ilman vihreitä pisteitä!   [step 6: QUIZ: collect the stars without the dots]
```

### Lesson 6: Kuningatar

```
l6_meet	Tässä on kuningatar! Hän on koko laudan vahvin nappula!   [step 1: Meet the piece: its big picture fills the screen and the owl introduces it]
l6_demo	Kuningatar on melkoinen supernappula. Se osaa kulkea sekä suoraan että vinottain, aivan kuin torni ja lähetti yhdessä!   [step 2: Animated example (can be replayed)]
l6_try	Nyt kuningatar lähtee keräämään tähtiä! Katsotaan, miten pitkälle hän pääsee!   [step 3: Exercise: move the piece to the stars]
l6_capture	Kuningatar osaa napata nappuloita sekä suoraan että vinottain. Kerää kaikki tähtinappulat!   [step 4: Exercise: move the piece to the stars]
l6_test	Kuningattaren koe alkaa! Muista: suoraan ja vinottain. Löydätkö kaikki tähdet ilman apua?   [step 5: QUIZ: collect the stars without the dots]
```

### Lesson 7: Kuningas

```
l7_meet	Tässä on kuningas! Hän on koko pelin tärkein nappula, joten hänestä täytyy pitää hyvää huolta.   [step 1: Meet the piece: its big picture fills the screen and the owl introduces it]
l7_demo	Kuningas voi astua mihin suuntaan tahansa, mutta vain yhden ruudun kerrallaan. Pienin askelin!   [step 2: Animated example (can be replayed)]
l7_try	Nyt on kuninkaan vuoro! Vie hänet tähtien luo ja pidä hänet turvassa.   [step 3: Exercise: move the piece to the stars]
l7_danger	Katso tarkkaan! Kuningas ei saa mennä ruutuun, jota vastustaja uhkaa. Musta torni vartioi omaa linjaansa. Meidän täytyy löytää turvallinen reitti!   [step 4: Exercise: move the piece to the stars]
l7_capture	Kuningaskin osaa napata nappuloita! Mutta vain silloin, kun ruutu on turvallinen. Kokeilepa!   [step 5: Exercise: move the piece to the stars]
l7_test	Viimeinen koe! Vie kuningas tähtien luo, mutta varo vastustajan uhkaamia ruutuja. Sinä pystyt siihen!   [step 6: QUIZ: collect the stars without the dots]
```

## The learning subjects (in recording order)

Recorded as one file, in this order (`js/learn-fi.js`). Lines marked [right answer], [wrong answer] and so on are picked at random at that moment; the others are said by the learning screens by id.

### Learning: menu, praise and help

```
hub_1	Huhuu! Mitä opitaan tänään? Valitse kuva!
hub_2	Mitä haluaisit oppia tänään?
subj_colors	Värit! Opitaan värejä yhdessä.
subj_shapes	Muodot! Etsitään erilaisia muotoja.
subj_abc	Aakkoset! Opitaan kirjaimia.
subj_numbers	Numerot! Opitaan numeroita ja lasketaan yhdessä.
subj_math	Laskut! Harjoitellaan yhteen- ja vähennyslaskua.
subj_words	Ensimmäiset sanat! Opetellaan uusia sanoja.
subj_chess	Shakki! Opitaan, miten shakkinappulat liikkuvat.
right_1	Oikein!   [right answer]
right_2	Hienoa!   [right answer]
right_3	Juuri niin!   [right answer]
right_4	Mahtavaa, osasit!   [right answer]
right_5	Huhuu, oikein meni!   [right answer]
right_6	Hienosti tehty!   [right answer]
wrong_1	Ei ihan. Kokeillaan uudestaan!   [wrong answer]
wrong_2	Melkein! Katso tarkkaan.   [wrong answer]
wrong_3	Hups! Yritetään vielä kerran.   [wrong answer]
wrong_4	Ei se mitään. Oppimalla onnistuu!   [wrong answer]
wrong_5	Mietitäänpä yhdessä.   [wrong answer]
show_1	Katso, tässä se on!
listen_1	Kuuntele tarkkaan.
touch_1	Kosketa oikeaa kuvaa.
idle_1	Ei kiirettä! Saat miettiä rauhassa.   [child is quiet]
idle_2	Kuunnellaan ohje vielä kerran!   [child is quiet]
look_1	Katsopa tätä!
hint_1	Minulla on pieni vihje!
replay_1	Jos haluat kuulla uudestaan, kosketa minua.
done_1	Hienoa työtä! Tehtävä on valmis!   [exercise done]
star_get	Sait tähden!
sticker_new	Sait uuden tarran tarrakirjaan!
praise_1	Olet oppinut paljon!   [extra praise]
praise_2	Viisasta työtä!   [extra praise]
praise_3	Pöllömäisen hienoa!   [extra praise]
next_1	Mitä haluaisit oppia seuraavaksi?
```

### Learning: colours

```
col_intro	Opetellaan värejä yksi kerrallaan!
col_is_punainen	Tämä on punainen.
col_is_sininen	Tämä on sininen.
col_is_keltainen	Tämä on keltainen.
col_is_vihrea	Tämä on vihreä.
col_is_oranssi	Tämä on oranssi.
col_is_violetti	Tämä on violetti.
col_is_vaaleanpunainen	Tämä on vaaleanpunainen.
col_is_ruskea	Tämä on ruskea.
col_is_musta	Tämä on musta.
col_is_valkoinen	Tämä on valkoinen.
col_is_harmaa	Tämä on harmaa.
col_ask_punainen	Mikä näistä on punainen?
col_ask_sininen	Mikä näistä on sininen?
col_ask_keltainen	Mikä näistä on keltainen?
col_ask_vihrea	Mikä näistä on vihreä?
col_ask_oranssi	Mikä näistä on oranssi?
col_ask_violetti	Mikä näistä on violetti?
col_ask_vaaleanpunainen	Mikä näistä on vaaleanpunainen?
col_ask_ruskea	Mikä näistä on ruskea?
col_ask_musta	Mikä näistä on musta?
col_ask_valkoinen	Mikä näistä on valkoinen?
col_ask_harmaa	Mikä näistä on harmaa?
col_more	Nyt värejä on enemmän. Katso tarkkaan!
col_things	Etsitään värejä tutuista tavaroista!
col_same	Löydätkö samanvärisen esineen?
col_which	Minkä värinen tämä esine on?
col_mix_intro	Nyt sekoitetaan maalivärejä! Mitä väriä saamme?
col_mix_oranssi	Kun sekoitamme punaista ja keltaista, saamme oranssia!
col_mix_vihrea	Kun sekoitamme sinistä ja keltaista, saamme vihreää!
col_mix_violetti	Kun sekoitamme punaista ja sinistä, saamme violettia!
col_mix_vaaleanpunainen	Kun sekoitamme punaista ja valkoista, saamme vaaleanpunaista!
col_mix_harmaa	Kun sekoitamme mustaa ja valkoista, saamme harmaata!
col_mix_ask	Mitä väriä näistä syntyy?
```

### Learning: shapes

```
sh_intro	Opetellaan erilaisia muotoja!
sh_is_ympyra	Tämä on ympyrä. Se on pyöreä, eikä sillä ole kulmia.
sh_is_nelio	Tämä on neliö. Sillä on neljä yhtä pitkää sivua ja neljä kulmaa.
sh_is_kolmio	Tämä on kolmio. Sillä on kolme sivua ja kolme kulmaa.
sh_is_suorakulmio	Tämä on suorakulmio. Sillä on neljä kulmaa, ja vastakkaiset sivut ovat yhtä pitkät.
sh_is_soikio	Tämä on soikio. Se on pyöreä ja muistuttaa kananmunaa.
sh_is_tahti	Tämä on tähti. Siinä on viisi sakaraa.
sh_is_sydan	Tämä on sydän.
sh_is_vinonelio	Tämä on vinoneliö. Sillä on neljä yhtä pitkää sivua.
sh_ask_ympyra	Missä on ympyrä?
sh_ask_nelio	Missä on neliö?
sh_ask_kolmio	Missä on kolmio?
sh_ask_suorakulmio	Missä on suorakulmio?
sh_ask_soikio	Missä on soikio?
sh_ask_tahti	Missä on tähti?
sh_ask_sydan	Missä on sydän?
sh_ask_vinonelio	Missä on vinoneliö?
sh_things	Etsitään muotoja tutuista tavaroista!
sh_obj_ympyra	Mikä näistä on ympyrän muotoinen?
sh_obj_nelio	Mikä näistä on neliön muotoinen?
sh_obj_kolmio	Mikä näistä on kolmion muotoinen?
sh_obj_suorakulmio	Mikä näistä on suorakulmion muotoinen?
sh_obj_soikio	Mikä näistä on soikion muotoinen?
sh_obj_tahti	Mikä näistä on tähden muotoinen?
sh_corners	Montako kulmaa tässä muodossa on?
sh_sides	Montako sivua tässä muodossa on?
```

### Learning: the Finnish ABC

```
abc_intro	Opitaan kirjaimet yksi kerrallaan!
abc_names	Jokaisella kirjaimella on oma nimensä.
abc_listen	Kuuntele kirjaimen nimi ja katso, miltä se näyttää.
abc_which	Mikä kirjain tämä on?
abc_is_a	Tämä on aa. Aa niin kuin apina!
abc_is_b	Tämä on bee. Bee niin kuin banaani!
abc_is_c	Tämä on see. C-kirjainta käytetään esimerkiksi vierasperäisissä sanoissa ja nimissä.
abc_is_d	Tämä on dee. Dee niin kuin dinosaurus!
abc_is_e	Tämä on ee. Ee niin kuin etana!
abc_is_f	Tämä on äf. Äf niin kuin flamingo!
abc_is_g	Tämä on gee. Gee niin kuin gorilla!
abc_is_h	Tämä on hoo. Hoo niin kuin hiiri!
abc_is_i	Tämä on ii. Ii niin kuin iglu!
abc_is_j	Tämä on jii. Jii niin kuin jänis!
abc_is_k	Tämä on koo. Koo niin kuin kissa!
abc_is_l	Tämä on äl. Äl niin kuin lehmä!
abc_is_m	Tämä on äm. Äm niin kuin mansikka!
abc_is_n	Tämä on än. Än niin kuin norsu!
abc_is_o	Tämä on oo. Oo niin kuin omena!
abc_is_p	Tämä on pee. Pee niin kuin pallo!
abc_is_q	Tämä on kuu. Q-kirjainta käytetään esimerkiksi vierasperäisissä sanoissa ja nimissä.
abc_is_r	Tämä on är. Är niin kuin rapu!
abc_is_s	Tämä on äs. Äs niin kuin siili!
abc_is_t	Tämä on tee. Tee niin kuin tiikeri!
abc_is_u	Tämä on uu. Uu niin kuin ufo!
abc_is_v	Tämä on vee. Vee niin kuin vene!
abc_is_w	Tämä on kaksoisvee. W-kirjainta käytetään esimerkiksi joissakin nimissä ja vierasperäisissä sanoissa.
abc_is_x	Tämä on äks. Äks niin kuin röntgenkuvassa näkyvä X-kirjain!
abc_is_y	Tämä on yy. Yy niin kuin yksisarvinen!
abc_is_z	Tämä on tseta. Z-kirjainta käytetään esimerkiksi joissakin vierasperäisissä sanoissa.
abc_is_aa	Tämä on ruotsalainen oo. Å-kirjainta käytetään ruotsinkielisissä sanoissa ja nimissä.
abc_is_ae	Tämä on ää. Ää niin kuin ämpäri!
abc_is_oe	Tämä on öö. Öö niin kuin ötökkä!
abc_ask_a	Missä on aa?
abc_ask_b	Missä on bee?
abc_ask_c	Missä on see?
abc_ask_d	Missä on dee?
abc_ask_e	Missä on ee?
abc_ask_f	Missä on äf?
abc_ask_g	Missä on gee?
abc_ask_h	Missä on hoo?
abc_ask_i	Missä on ii?
abc_ask_j	Missä on jii?
abc_ask_k	Missä on koo?
abc_ask_l	Missä on äl?
abc_ask_m	Missä on äm?
abc_ask_n	Missä on än?
abc_ask_o	Missä on oo?
abc_ask_p	Missä on pee?
abc_ask_q	Missä on kuu?
abc_ask_r	Missä on är?
abc_ask_s	Missä on äs?
abc_ask_t	Missä on tee?
abc_ask_u	Missä on uu?
abc_ask_v	Missä on vee?
abc_ask_w	Missä on kaksoisvee?
abc_ask_x	Missä on äks?
abc_ask_y	Missä on yy?
abc_ask_z	Missä on tseta?
abc_ask_aa	Missä on ruotsalainen oo?
abc_ask_ae	Missä on ää?
abc_ask_oe	Missä on öö?
abc_find	Kuunnellaan kirjaimen nimi ja etsitään oikea kirjain!
abc_first	Millä kirjaimella tämä sana alkaa?
abc_same	Löydätkö saman kirjaimen?
abc_read	Luetaan kirjain yhdessä!
```

### Learning: numbers

```
num_intro	Opetellaan numeroita!
num_0	Nolla.
num_1	Yksi.
num_2	Kaksi.
num_3	Kolme.
num_4	Neljä.
num_5	Viisi.
num_6	Kuusi.
num_7	Seitsemän.
num_8	Kahdeksan.
num_9	Yhdeksän.
num_10	Kymmenen.
num_is_0	Tämä on numero nolla.
num_is_1	Tämä on numero yksi.
num_is_2	Tämä on numero kaksi.
num_is_3	Tämä on numero kolme.
num_is_4	Tämä on numero neljä.
num_is_5	Tämä on numero viisi.
num_is_6	Tämä on numero kuusi.
num_is_7	Tämä on numero seitsemän.
num_is_8	Tämä on numero kahdeksan.
num_is_9	Tämä on numero yhdeksän.
num_is_10	Tämä on numero kymmenen.
num_ask_0	Missä on numero nolla?
num_ask_1	Missä on numero yksi?
num_ask_2	Missä on numero kaksi?
num_ask_3	Missä on numero kolme?
num_ask_4	Missä on numero neljä?
num_ask_5	Missä on numero viisi?
num_ask_6	Missä on numero kuusi?
num_ask_7	Missä on numero seitsemän?
num_ask_8	Missä on numero kahdeksan?
num_ask_9	Missä on numero yhdeksän?
num_ask_10	Missä on numero kymmenen?
num_count	Lasketaan yhdessä!
num_howmany	Montako niitä on?
num_one_by_one	Lasketaan yksi kerrallaan!
num_touch	Kosketa numeroa, joka kertoo, montako niitä on.
num_zero	Nolla tarkoittaa, ettei mitään ole jäljellä.
num_all	Voitko laskea kaikki esineet?
```

### Learning: maths

```
math_add_intro	Nyt opetellaan yhteenlaskua!
math_add_explain	Yhteenlaskussa lisätään jotain lisää.
math_add_total	Montako niitä on nyt yhteensä?
math_plus_explain	Plus tarkoittaa, että lisätään.
word_plus	Plus.
word_equals	On yhtä kuin.
math_add_go	Lasketaan yhteen!
math_add_ask	Kuinka monta saamme, kun lisäämme nämä yhteen?
math_sub_intro	Nyt opetellaan vähennyslaskua!
math_sub_explain	Vähennyslaskussa otetaan jotain pois.
math_sub_left	Osa lähti pois. Montako jäi jäljelle?
math_minus_explain	Miinus tarkoittaa, että otetaan pois.
word_minus	Miinus.
math_sub_go	Vähennetään!
math_sub_left_2	Montako jää jäljelle?
math_look	Katsotaan laskua yhdessä!
math_touch	Laske ja kosketa oikeaa vastausta.
math_next	Mikä numero tulee seuraavaksi?
math_1p1	Kuinka paljon on yksi plus yksi?
math_2m1	Kuinka paljon on kaksi miinus yksi?
math_fingers	Voit laskea myös sormilla!
math_done	Hienoa! Osasit laskea!
```

### Learning: first words

```
words_intro	Opetellaan uusia sanoja!
words_listen_look	Kuuntele sana ja katso kuvaa.
word_kissa	Kissa.
word_koira	Koira.
word_hiiri	Hiiri.
word_janis	Jänis.
word_lehma	Lehmä.
word_hevonen	Hevonen.
word_kala	Kala.
word_ankka	Ankka.
word_siili	Siili.
word_talo	Talo.
word_auto	Auto.
word_pallo	Pallo.
word_kuu	Kuu.
word_aurinko	Aurinko.
word_puu	Puu.
word_kukka	Kukka.
word_omena	Omena.
word_banaani	Banaani.
word_mansikka	Mansikka.
word_kenka	Kenkä.
word_hattu	Hattu.
word_kirja	Kirja.
word_vene	Vene.
word_iglu	Iglu.
words_find	Kuuntele sana ja etsi oikea kuva.
words_what	Mikä tässä kuvassa on?
words_cat	Löydätkö kissan?
words_dog	Missä on koira?
words_strawberry	Etsi kuva, jossa on mansikka.
words_again	Kuunnellaan sana vielä kerran!
words_read	Luetaan yhdessä!
words_reads	Mitä tässä lukee?
words_match	Etsi kuva, joka sopii sanaan.
words_which	Mikä sana tässä lukee?
words_letters	Katso kirjaimia tarkkaan!
words_first	Millä kirjaimella sana alkaa?
words_you_read	Sinä luit sanan! Hienoa!
words_can_read	Osaat jo lukea sanoja!
```

### Learning: chess (subject menu)

```
chess_intro	Nyt opetellaan shakkia!
chess_pieces	Shakissa on erilaisia nappuloita.
chess_moves	Katsotaan, miten nappulat liikkuvat!
chess_each	Jokaisella nappulalla on oma tapansa liikkua.
chess_which	Mikä nappula tämä on?
chess_where	Mihin tämä nappula voi liikkua?
chess_look	Katso tarkkaan, mihin nappula voi mennä.
chess_right	Hienoa! Löysit oikean siirron!
chess_practice	Harjoittelemalla sinusta tulee taitava pelaaja!
```

### Learning: menu, praise and help

```
huhuu	Huhuu!
lets_see	Katsotaanpa!
think_1	Mietitään yhdessä.
wow_1	Vau! Mahtavaa!   [extra praise]
fast_1	Sinä opit nopeasti!   [extra praise]
again_1	Kokeillaan vielä!
no_hurry	Ei tarvitse kiirehtiä.   [child is quiet]
ready_1	Oletko valmis seuraavaan tehtävään?
what_next	Mitähän seuraavaksi tapahtuu?
new_task	Uusi tehtävä odottaa!
thanks_1	Kiitos, kun opit kanssani!
bye_1	Nähdään taas! Huhuu!
```

