// QUI SI AGGIUNGONO MATERIALI E APP.
// Copia una riga { ... }, cambia i testi tra virgolette e lascia la virgola in fondo.
//   classe:  1, 2, 3, 4 o 5
//   link:    un indirizzo https://... oppure un file caricato nella cartella "file" (file/nome.pdf)
//   arte:    l'illustrazione (nomi in arte.js). Se non la metti, ne compare una generica.
const MATERIALI = [
  { classe: 1, arte: "fairplay", titolo: "Inventiamo un gioco di fair play", testo: "Il lavoro di gruppo, la scheda del gioco e come si viene valutati.", tipo: "Consegna e griglia", link: "consegne/fair-play.html" },
  { classe: 2, arte: "tema", titolo: "Il tema argomentativo", testo: "Come costruirlo dopo il film Le dolcissime e che cosa conta nel voto.", tipo: "Indicazioni e griglia", link: "consegne/tema-argomentativo.html" },
  { classe: 3, arte: "circuito", titolo: "Circuit training", testo: "Progettate e conducete una lezione. Con glossario degli esercizi in inglese.", tipo: "Consegna e griglia", link: "consegne/circuit-training.html" },
  { classe: 3, arte: "integratori", titolo: "Gli integratori alimentari", testo: "Che cosa promettono, che cosa dicono le prove, come leggere le etichette.", tipo: "Dispensa PDF, 11 pagine", link: "file/integratori-alimentari.pdf" },
  { classe: 4, arte: "diario", titolo: "Il diario alimentare di una settimana", testo: "La consegna, le schede da compilare e una giornata di esempio.", tipo: "Consegna e schede", link: "consegne/diario-alimentare.html" },
  { classe: 4, arte: "ascolto", titolo: "Disturbi del comportamento alimentare", testo: "Che cosa sono, da dove nascono, come si curano.", tipo: "Dispensa PDF, 6 pagine", link: "file/disturbi-alimentari.pdf", aiuto: true },
  { classe: 5, arte: "video", titolo: "Sport, diritti e potere", testo: "Il video di gruppo: cinque episodi da raccontare, discutere e giudicare.", tipo: "Consegna e griglia", link: "consegne/sport-diritti-potere.html" },
];
const APP = [
  { arte: "peso", titolo: "Getto del peso", testo: "Carica il video di un lancio e misura angolo, altezza e velocità di rilascio.", link: "https://vaiomatteo-droid.github.io/getto-del-peso_LES/" },
  { arte: "plank", titolo: "Plank Check", testo: "La fotocamera controlla se caviglia, ginocchio, anca e spalla sono in linea.", link: "plank/plank-check.html" },
];
