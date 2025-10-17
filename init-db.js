const sqlite3 = require("sqlite3").verbose();
const path = require("path");

// Caminho para o banco de dados
const dbPath = path.join(__dirname, "wedding.db");
const db = new sqlite3.Database(dbPath);

// Dados iniciais - Atualizados com informações detalhadas
const initialBudget = [
  // DOCES - 4 doces por pessoa (90 pessoas = 360 unidades)
  {
    categoria: "Doces & Bolo",
    item: "Bem-casado",
    qtd: 100,
    valorUnit: 5.0,
    valorPago: 0,
    status: "Pendente",
  },
  {
    categoria: "Doces & Bolo",
    item: "Brigadeiro",
    qtd: 140,
    valorUnit: 1.5,
    valorPago: 0,
    status: "Pendente",
  },
  {
    categoria: "Doces & Bolo",
    item: "Beijinhos",
    qtd: 120,
    valorUnit: 1.5,
    valorPago: 0,
    status: "Pendente",
  },
  // EMBALAGENS
  {
    categoria: "Papelaria",
    item: "Embalagem brigadeiro/beijinho (Shopee)",
    qtd: 1,
    valorUnit: 126.99,
    valorPago: 0,
    status: "Pendente",
  },
  {
    categoria: "Papelaria",
    item: "Embalagem bem-casado (Shopee)",
    qtd: 1,
    valorUnit: 98.0,
    valorPago: 0,
    status: "Pendente",
  },
  // LEMBRANCINHAS - 1 por casal (80 unidades)
  {
    categoria: "Lembrancinhas",
    item: "Aromatizador (Shopee)",
    qtd: 80,
    valorUnit: 1.3,
    valorPago: 0,
    status: "Pendente",
  },
  {
    categoria: "Lembrancinhas",
    item: "Chaveiro (Shopee)",
    qtd: 80,
    valorUnit: 2.68,
    valorPago: 0,
    status: "Pendente",
  },
  {
    categoria: "Lembrancinhas",
    item: "Vela aromatizante (Shopee)",
    qtd: 80,
    valorUnit: 4.5,
    valorPago: 0,
    status: "Pendente",
  },
  // PADRINHOS - 3 mulheres e 3 homens
  {
    categoria: "Presentes",
    item: "Kit 5 caixas (Padrinhos)",
    qtd: 1,
    valorUnit: 170.0,
    valorPago: 0,
    status: "Pendente",
  },
  {
    categoria: "Presentes",
    item: "Kit 4 caixas + gravata/pulseira",
    qtd: 1,
    valorUnit: 279.6,
    valorPago: 0,
    status: "Pendente",
  },
  {
    categoria: "Presentes",
    item: "Kit 4 gravatas Marsala",
    qtd: 1,
    valorUnit: 79.0,
    valorPago: 0,
    status: "Pendente",
  },
  {
    categoria: "Presentes",
    item: "Kit 4 pulseiras",
    qtd: 1,
    valorUnit: 79.6,
    valorPago: 0,
    status: "Pendente",
  },
  {
    categoria: "Papelaria",
    item: "Manual dos padrinhos",
    qtd: 6,
    valorUnit: 3.33,
    valorPago: 0,
    status: "Pendente",
  },
  {
    categoria: "Presentes",
    item: "Bombons (Padrinhos)",
    qtd: 1,
    valorUnit: 10.0,
    valorPago: 0,
    status: "Pendente",
  },
  // PASTOR E CERIMÔNIA
  {
    categoria: "Presentes",
    item: "Caixa para Pastor Wagner (+frete)",
    qtd: 1,
    valorUnit: 28.5,
    valorPago: 0,
    status: "Pendente",
  },
  {
    categoria: "Itens Cerimônia",
    item: "Cesta das flores (Daminha)",
    qtd: 1,
    valorUnit: 51.29,
    valorPago: 0,
    status: "Pendente",
  },
  {
    categoria: "Presentes",
    item: "Caixa convite Daminha",
    qtd: 2,
    valorUnit: 17.5,
    valorPago: 0,
    status: "Pendente",
  },
  {
    categoria: "Presentes",
    item: "Caixa convite Pajem",
    qtd: 1,
    valorUnit: 19.0,
    valorPago: 0,
    status: "Pendente",
  },
];

const initialGuests = [
  {
    nome: "Socrates",
    grupo: "Família Rebeca",
    rsvp: "Pendente",
    lado: "Noiva",
  },
  { nome: "Sara", grupo: "Família Rebeca", rsvp: "Pendente", lado: "Noiva" },
  { nome: "Rizya", grupo: "Família Rebeca", rsvp: "Pendente", lado: "Noiva" },
  { nome: "Fidele", grupo: "Família Rebeca", rsvp: "Pendente", lado: "Noiva" },
  { nome: "Juliane", grupo: "Família Rebeca", rsvp: "Pendente", lado: "Noiva" },
  {
    nome: "Marido de Ju",
    grupo: "Família Rebeca",
    rsvp: "Pendente",
    lado: "Noiva",
  },
  { nome: "Anete", grupo: "Família Rebeca", rsvp: "Pendente", lado: "Noiva" },
  { nome: "Dede", grupo: "Família Rebeca", rsvp: "Pendente", lado: "Noiva" },
  { nome: "Izabely", grupo: "Família Rebeca", rsvp: "Pendente", lado: "Noiva" },
  { nome: "Edivan", grupo: "Família Rebeca", rsvp: "Pendente", lado: "Noiva" },
  {
    nome: "Vovó Helena",
    grupo: "Família Rebeca",
    rsvp: "Pendente",
    lado: "Noiva",
  },
  { nome: "Max", grupo: "Família Rebeca", rsvp: "Pendente", lado: "Noiva" },
  { nome: "Juliana", grupo: "Família Rebeca", rsvp: "Pendente", lado: "Noiva" },
  { nome: "Cassia", grupo: "Família Rebeca", rsvp: "Pendente", lado: "Noiva" },
  { nome: "Flavio", grupo: "Família Rebeca", rsvp: "Pendente", lado: "Noiva" },
  {
    nome: "Reginaldo",
    grupo: "Família Tiago",
    rsvp: "Pendente",
    lado: "Noivo",
  },
  { nome: "Gilvanda", grupo: "Família Tiago", rsvp: "Pendente", lado: "Noivo" },
  { nome: "Bia", grupo: "Família Tiago", rsvp: "Pendente", lado: "Noivo" },
  { nome: "Emanuel", grupo: "Família Tiago", rsvp: "Pendente", lado: "Noivo" },
  { nome: "Toinha", grupo: "Família Tiago", rsvp: "Pendente", lado: "Noivo" },
  {
    nome: "Regineide",
    grupo: "Família Tiago",
    rsvp: "Pendente",
    lado: "Noivo",
  },
  { nome: "Juliana", grupo: "Família Tiago", rsvp: "Pendente", lado: "Noivo" },
  { nome: "Reinaldo", grupo: "Família Tiago", rsvp: "Pendente", lado: "Noivo" },
  { nome: "Edaniele", grupo: "Família Tiago", rsvp: "Pendente", lado: "Noivo" },
  { nome: "Rakelly", grupo: "Família Tiago", rsvp: "Pendente", lado: "Noivo" },
  { nome: "Lucas", grupo: "Família Tiago", rsvp: "Pendente", lado: "Noivo" },
  { nome: "Leticia", grupo: "Família Tiago", rsvp: "Pendente", lado: "Noivo" },
  { nome: "Regina", grupo: "Família Tiago", rsvp: "Pendente", lado: "Noivo" },
  { nome: "Vanildo", grupo: "Família Tiago", rsvp: "Pendente", lado: "Noivo" },
  { nome: "Chica", grupo: "Família Tiago", rsvp: "Pendente", lado: "Noivo" },
  { nome: "Clara", grupo: "Família Tiago", rsvp: "Pendente", lado: "Noivo" },
  { nome: "Vanderbjo", grupo: "Amigos", rsvp: "Pendente", lado: "Ambos" },
  { nome: "Pedão", grupo: "Amigos", rsvp: "Pendente", lado: "Ambos" },
  { nome: "Daniela", grupo: "Amigos", rsvp: "Pendente", lado: "Ambos" },
  { nome: "Weverson", grupo: "Amigos", rsvp: "Pendente", lado: "Ambos" },
  { nome: "Talita", grupo: "Amigos", rsvp: "Pendente", lado: "Ambos" },
  {
    nome: "Filha mais velha de Weverson",
    grupo: "Amigos",
    rsvp: "Pendente",
    lado: "Ambos",
  },
  { nome: "Netinho", grupo: "Amigos", rsvp: "Pendente", lado: "Ambos" },
  { nome: "Bruno", grupo: "Amigos", rsvp: "Pendente", lado: "Ambos" },
  { nome: "Michael", grupo: "Amigos", rsvp: "Pendente", lado: "Ambos" },
  { nome: "Jessica", grupo: "Amigos", rsvp: "Pendente", lado: "Ambos" },
  { nome: "Ester", grupo: "Amigos", rsvp: "Pendente", lado: "Ambos" },
  { nome: "Ryan", grupo: "Amigos", rsvp: "Pendente", lado: "Ambos" },
  { nome: "Ingrid", grupo: "Amigos", rsvp: "Pendente", lado: "Ambos" },
  { nome: "Manel", grupo: "Amigos", rsvp: "Pendente", lado: "Ambos" },
  { nome: "Sthella", grupo: "Amigos", rsvp: "Pendente", lado: "Ambos" },
  { nome: "Antonny", grupo: "Amigos", rsvp: "Pendente", lado: "Ambos" },
  { nome: "Lohanna", grupo: "Amigos", rsvp: "Pendente", lado: "Ambos" },
  { nome: "Isabely", grupo: "Amigos", rsvp: "Pendente", lado: "Ambos" },
  { nome: "Daniele", grupo: "Amigos", rsvp: "Pendente", lado: "Ambos" },
  { nome: "Julia", grupo: "Amigos", rsvp: "Pendente", lado: "Ambos" },
  { nome: "Mara", grupo: "Amigos", rsvp: "Pendente", lado: "Ambos" },
  { nome: "Valeska", grupo: "Amigos", rsvp: "Pendente", lado: "Ambos" },
  { nome: "Pastor Wagner", grupo: "Staff", rsvp: "Pendente", lado: "Ambos" },
  { nome: "Irmã Paula", grupo: "Staff", rsvp: "Pendente", lado: "Ambos" },
  { nome: "Adriano", grupo: "Amigos", rsvp: "Pendente", lado: "Ambos" },
  { nome: "Manu", grupo: "Amigos", rsvp: "Pendente", lado: "Ambos" },
  { nome: "Handerson", grupo: "Amigos", rsvp: "Pendente", lado: "Ambos" },
  { nome: "Cerimonialista", grupo: "Staff", rsvp: "Pendente", lado: "Staff" },
  { nome: "Fotógrafo", grupo: "Staff", rsvp: "Pendente", lado: "Staff" },
];

const initialMusic = [
  {
    momento: "Músicas antes da cerimônia",
    musica: "A Definir",
    artista: "",
    status: "Pendente",
  },
  {
    momento: "Entrada da Bíblia",
    musica: "Ao Único",
    artista: "Aline Barros",
    status: "Definido",
  },
  {
    momento: "Entrada do Pastor",
    musica: "Ao Único",
    artista: "Aline Barros",
    status: "Definido",
  },
  {
    momento: "Entrada do Noivo",
    musica: "A Definir",
    artista: "",
    status: "Pendente",
  },
  {
    momento: "Entrada pai do noivo/mãe da noiva",
    musica: "A Definir",
    artista: "",
    status: "Pendente",
  },
  {
    momento: "Entrada dos Padrinhos",
    musica: "Dia Especial",
    artista: "",
    status: "Definido",
  },
  {
    momento: "Entrada da Daminha",
    musica: "Deus Está Aqui",
    artista: "Instrumental",
    status: "Definido",
  },
  {
    momento: "Entrada da Noiva",
    musica: "Marcha Nupcial + O Mundo Ideal",
    artista: "Instrumental",
    status: "Definido",
  },
  { momento: "Alianças", musica: "Benção", artista: "", status: "Definido" },
  {
    momento: "Votos do Casal",
    musica: "Deus Está Aqui",
    artista: "Instrumental",
    status: "Definido",
  },
  { momento: "Beijo", musica: "A Definir", artista: "", status: "Pendente" },
  {
    momento: "Momento de Adoração",
    musica:
      "Canção do Apocalipse / Preciso de Ti / Consagração / A Ele a Glória / Teu Santo Nome",
    artista: "",
    status: "Definido",
  },
  {
    momento: "Saída dos Noivos",
    musica: "2 Murch",
    artista: "",
    status: "Definido",
  },
  {
    momento: "Valsa",
    musica: "O Mundo Ideal",
    artista: "Aladdin (música)",
    status: "Definido",
  },
];

// Criar tabelas
db.serialize(() => {
  // Tabela de orçamento
  db.run(`CREATE TABLE IF NOT EXISTS budget (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    categoria TEXT NOT NULL,
    item TEXT NOT NULL,
    qtd INTEGER NOT NULL,
    valorUnit REAL NOT NULL,
    valorPago REAL DEFAULT 0,
    status TEXT DEFAULT 'Pendente',
    createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
    updatedAt DATETIME DEFAULT CURRENT_TIMESTAMP
  )`);

  // Tabela de convidados
  db.run(`CREATE TABLE IF NOT EXISTS guests (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    nome TEXT NOT NULL,
    grupo TEXT NOT NULL,
    rsvp TEXT DEFAULT 'Pendente',
    lado TEXT NOT NULL,
    createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
    updatedAt DATETIME DEFAULT CURRENT_TIMESTAMP
  )`);

  // Tabela de músicas
  db.run(`CREATE TABLE IF NOT EXISTS music (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    momento TEXT NOT NULL,
    musica TEXT NOT NULL,
    artista TEXT DEFAULT '',
    status TEXT DEFAULT 'Pendente',
    createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
    updatedAt DATETIME DEFAULT CURRENT_TIMESTAMP
  )`);

  // Inserir dados iniciais
  console.log("Inserindo dados iniciais...");

  // Inserir orçamento
  const budgetStmt = db.prepare(
    `INSERT INTO budget (categoria, item, qtd, valorUnit, valorPago, status) VALUES (?, ?, ?, ?, ?, ?)`
  );
  initialBudget.forEach((item) => {
    budgetStmt.run(
      item.categoria,
      item.item,
      item.qtd,
      item.valorUnit,
      item.valorPago,
      item.status
    );
  });
  budgetStmt.finalize();

  // Inserir convidados
  const guestsStmt = db.prepare(
    `INSERT INTO guests (nome, grupo, rsvp, lado) VALUES (?, ?, ?, ?)`
  );
  initialGuests.forEach((guest) => {
    guestsStmt.run(guest.nome, guest.grupo, guest.rsvp, guest.lado);
  });
  guestsStmt.finalize();

  // Inserir músicas
  const musicStmt = db.prepare(
    `INSERT INTO music (momento, musica, artista, status) VALUES (?, ?, ?, ?)`
  );
  initialMusic.forEach((music) => {
    musicStmt.run(music.momento, music.musica, music.artista, music.status);
  });
  musicStmt.finalize();

  console.log("Banco de dados inicializado com sucesso!");
});

db.close();
