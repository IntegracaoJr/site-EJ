export interface Edital{
  "semestre": string,
  "descricao": string,
  "link": string,
  "status": string
  "tipo": string
}

export const editais:Edital[] = [
  {
    "semestre": "2026/1",
    "descricao": "Consulte o edital do processo seletivo do primeiro semestre de 2026 da EJ PUC Minas Barreiro.",
    "link": "https://drive.google.com/file/d/12-SCCpQ9NzM__BGsQnpJx7jw2UBGzyPA/view?usp=sharing",
    "status": "fechado",
    "tipo" : "edital"
  },
  {
    "semestre": "2026/2",
    "descricao": "Consulte o edital do 1º processo seletivo do segundo semestre de 2026 da EJ PUC Minas Barreiro.",
    "link": "https://drive.google.com/file/d/12-SCCpQ9NzM__BGsQnpJx7jw2UBGzyPA/view?usp=sharing",
    "status": "fechado",
    "tipo" : "edital"
  },
  {
    "semestre": "2026/2",
    "descricao": "O 2º processo seletivo do segundo semestre de 2026 da EJ PUC Minas Barreiro não possui edital por ter sido realizado de forma simplificada.",
    "link": "",
    "status": "fechado",
    "tipo" : "edital"
  }

]