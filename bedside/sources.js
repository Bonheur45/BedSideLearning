/* Learn BedSide - reference documents.
   Every citation in bedside/data/*.js points at one of these keys.
   pageOffset (PDF only): PDF page = printed page + pageOffset, used to deep-link "#page=". */
window.BEDSIDE_SOURCES = {
  NNCP: {
    short: "NNCP 2020",
    name: "Rwanda National Neonatal Care Protocol, 3rd edition, 2020",
    file: "docs/Rwanda_National_Neonatal_Care_Protocol_2020.txt"
  },
  ETAT: {
    short: "ETAT 2022",
    name: "Rwanda Basic Paediatric Protocol (ETAT), June 2022 edition",
    file: "docs/Rwanda_Basic_Paediatric_ETAT_Protocol_June_2022.pdf",
    pageOffset: 8
  },
  GEN: {
    short: "General practice",
    name: "Not in the supplied protocols. General clinical reasoning, to be verified by the team."
  }
};
