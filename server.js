const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
const sqlite3 = require("sqlite3").verbose();
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Caminho para o banco de dados
const dbPath = path.join(__dirname, "wedding.db");
const db = new sqlite3.Database(dbPath);

// Middleware para logs
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} - ${req.method} ${req.path}`);
  next();
});

// ==================== ROTAS DE ORÇAMENTO ====================

// GET - Listar todos os itens do orçamento
app.get("/api/budget", (req, res) => {
  db.all("SELECT * FROM budget ORDER BY categoria, item", (err, rows) => {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    res.json(rows);
  });
});

// GET - Buscar item específico do orçamento
app.get("/api/budget/:id", (req, res) => {
  const { id } = req.params;
  db.get("SELECT * FROM budget WHERE id = ?", [id], (err, row) => {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    if (!row) {
      res.status(404).json({ error: "Item não encontrado" });
      return;
    }
    res.json(row);
  });
});

// POST - Criar novo item no orçamento
app.post("/api/budget", (req, res) => {
  const { categoria, item, qtd, valorUnit, valorPago, status } = req.body;

  if (!categoria || !item || !qtd || !valorUnit) {
    res
      .status(400)
      .json({ error: "Campos obrigatórios: categoria, item, qtd, valorUnit" });
    return;
  }

  db.run(
    "INSERT INTO budget (categoria, item, qtd, valorUnit, valorPago, status) VALUES (?, ?, ?, ?, ?, ?)",
    [categoria, item, qtd, valorUnit, valorPago || 0, status || "Pendente"],
    function (err) {
      if (err) {
        res.status(500).json({ error: err.message });
        return;
      }
      res
        .status(201)
        .json({ id: this.lastID, message: "Item criado com sucesso" });
    }
  );
});

// PUT - Atualizar item do orçamento
app.put("/api/budget/:id", (req, res) => {
  const { id } = req.params;
  const { categoria, item, qtd, valorUnit, valorPago, status } = req.body;

  db.run(
    "UPDATE budget SET categoria = ?, item = ?, qtd = ?, valorUnit = ?, valorPago = ?, status = ?, updatedAt = CURRENT_TIMESTAMP WHERE id = ?",
    [categoria, item, qtd, valorUnit, valorPago, status, id],
    function (err) {
      if (err) {
        res.status(500).json({ error: err.message });
        return;
      }
      if (this.changes === 0) {
        res.status(404).json({ error: "Item não encontrado" });
        return;
      }
      res.json({ message: "Item atualizado com sucesso" });
    }
  );
});

// DELETE - Deletar item do orçamento
app.delete("/api/budget/:id", (req, res) => {
  const { id } = req.params;

  db.run("DELETE FROM budget WHERE id = ?", [id], function (err) {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    if (this.changes === 0) {
      res.status(404).json({ error: "Item não encontrado" });
      return;
    }
    res.json({ message: "Item deletado com sucesso" });
  });
});

// ==================== ROTAS DE CONVIDADOS ====================

// GET - Listar todos os convidados
app.get("/api/guests", (req, res) => {
  db.all("SELECT * FROM guests ORDER BY grupo, nome", (err, rows) => {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    res.json(rows);
  });
});

// GET - Buscar convidado específico
app.get("/api/guests/:id", (req, res) => {
  const { id } = req.params;
  db.get("SELECT * FROM guests WHERE id = ?", [id], (err, row) => {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    if (!row) {
      res.status(404).json({ error: "Convidado não encontrado" });
      return;
    }
    res.json(row);
  });
});

// POST - Criar novo convidado
app.post("/api/guests", (req, res) => {
  const { nome, grupo, rsvp, lado } = req.body;

  if (!nome || !grupo || !lado) {
    res.status(400).json({ error: "Campos obrigatórios: nome, grupo, lado" });
    return;
  }

  db.run(
    "INSERT INTO guests (nome, grupo, rsvp, lado) VALUES (?, ?, ?, ?)",
    [nome, grupo, rsvp || "Pendente", lado],
    function (err) {
      if (err) {
        res.status(500).json({ error: err.message });
        return;
      }
      res
        .status(201)
        .json({ id: this.lastID, message: "Convidado criado com sucesso" });
    }
  );
});

// PUT - Atualizar convidado
app.put("/api/guests/:id", (req, res) => {
  const { id } = req.params;
  const { nome, grupo, rsvp, lado } = req.body;

  db.run(
    "UPDATE guests SET nome = ?, grupo = ?, rsvp = ?, lado = ?, updatedAt = CURRENT_TIMESTAMP WHERE id = ?",
    [nome, grupo, rsvp, lado, id],
    function (err) {
      if (err) {
        res.status(500).json({ error: err.message });
        return;
      }
      if (this.changes === 0) {
        res.status(404).json({ error: "Convidado não encontrado" });
        return;
      }
      res.json({ message: "Convidado atualizado com sucesso" });
    }
  );
});

// DELETE - Deletar convidado
app.delete("/api/guests/:id", (req, res) => {
  const { id } = req.params;

  db.run("DELETE FROM guests WHERE id = ?", [id], function (err) {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    if (this.changes === 0) {
      res.status(404).json({ error: "Convidado não encontrado" });
      return;
    }
    res.json({ message: "Convidado deletado com sucesso" });
  });
});

// ==================== ROTAS DE MÚSICAS ====================

// GET - Listar todas as músicas
app.get("/api/music", (req, res) => {
  db.all("SELECT * FROM music ORDER BY id", (err, rows) => {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    res.json(rows);
  });
});

// GET - Buscar música específica
app.get("/api/music/:id", (req, res) => {
  const { id } = req.params;
  db.get("SELECT * FROM music WHERE id = ?", [id], (err, row) => {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    if (!row) {
      res.status(404).json({ error: "Música não encontrada" });
      return;
    }
    res.json(row);
  });
});

// POST - Criar nova música
app.post("/api/music", (req, res) => {
  const { momento, musica, artista, status } = req.body;

  if (!momento || !musica) {
    res.status(400).json({ error: "Campos obrigatórios: momento, musica" });
    return;
  }

  db.run(
    "INSERT INTO music (momento, musica, artista, status) VALUES (?, ?, ?, ?)",
    [momento, musica, artista || "", status || "Pendente"],
    function (err) {
      if (err) {
        res.status(500).json({ error: err.message });
        return;
      }
      res
        .status(201)
        .json({ id: this.lastID, message: "Música criada com sucesso" });
    }
  );
});

// PUT - Atualizar música
app.put("/api/music/:id", (req, res) => {
  const { id } = req.params;
  const { momento, musica, artista, status } = req.body;

  db.run(
    "UPDATE music SET momento = ?, musica = ?, artista = ?, status = ?, updatedAt = CURRENT_TIMESTAMP WHERE id = ?",
    [momento, musica, artista, status, id],
    function (err) {
      if (err) {
        res.status(500).json({ error: err.message });
        return;
      }
      if (this.changes === 0) {
        res.status(404).json({ error: "Música não encontrada" });
        return;
      }
      res.json({ message: "Música atualizada com sucesso" });
    }
  );
});

// DELETE - Deletar música
app.delete("/api/music/:id", (req, res) => {
  const { id } = req.params;

  db.run("DELETE FROM music WHERE id = ?", [id], function (err) {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    if (this.changes === 0) {
      res.status(404).json({ error: "Música não encontrada" });
      return;
    }
    res.json({ message: "Música deletada com sucesso" });
  });
});

// ==================== ROTAS DE ESTATÍSTICAS ====================

// GET - Estatísticas gerais
app.get("/api/stats", (req, res) => {
  const stats = {};

  // Estatísticas do orçamento
  db.get(
    "SELECT SUM(qtd * valorUnit) as totalOrcado, SUM(valorPago) as totalPago FROM budget",
    (err, budgetRow) => {
      if (err) {
        res.status(500).json({ error: err.message });
        return;
      }

      stats.budget = {
        totalOrcado: budgetRow.totalOrcado || 0,
        totalPago: budgetRow.totalPago || 0,
        aPagar: (budgetRow.totalOrcado || 0) - (budgetRow.totalPago || 0),
      };

      // Estatísticas dos convidados
      db.get("SELECT COUNT(*) as total FROM guests", (err, guestsRow) => {
        if (err) {
          res.status(500).json({ error: err.message });
          return;
        }

        db.get(
          'SELECT COUNT(*) as confirmados FROM guests WHERE rsvp = "Confirmado"',
          (err, confirmedRow) => {
            if (err) {
              res.status(500).json({ error: err.message });
              return;
            }

            db.get(
              'SELECT COUNT(*) as pendentes FROM guests WHERE rsvp = "Pendente"',
              (err, pendingRow) => {
                if (err) {
                  res.status(500).json({ error: err.message });
                  return;
                }

                db.get(
                  'SELECT COUNT(*) as recusados FROM guests WHERE rsvp = "Recusado"',
                  (err, declinedRow) => {
                    if (err) {
                      res.status(500).json({ error: err.message });
                      return;
                    }

                    stats.guests = {
                      total: guestsRow.total,
                      confirmados: confirmedRow.confirmados,
                      pendentes: pendingRow.pendentes,
                      recusados: declinedRow.recusados,
                    };

                    // Estatísticas das músicas
                    db.get(
                      "SELECT COUNT(*) as total FROM music",
                      (err, musicTotalRow) => {
                        if (err) {
                          res.status(500).json({ error: err.message });
                          return;
                        }

                        db.get(
                          'SELECT COUNT(*) as definidas FROM music WHERE status = "Definido"',
                          (err, musicDefinedRow) => {
                            if (err) {
                              res.status(500).json({ error: err.message });
                              return;
                            }

                            stats.music = {
                              total: musicTotalRow.total,
                              definidas: musicDefinedRow.definidas,
                              pendentes:
                                musicTotalRow.total - musicDefinedRow.definidas,
                            };

                            res.json(stats);
                          }
                        );
                      }
                    );
                  }
                );
              }
            );
          }
        );
      });
    }
  );
});

// Rota de teste
app.get("/api/health", (req, res) => {
  res.json({
    status: "OK",
    message: "API do Planejador de Casamento funcionando!",
    timestamp: new Date().toISOString(),
  });
});

// Middleware de tratamento de erros
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: "Algo deu errado!" });
});

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`🚀 API do Planejador de Casamento rodando na porta ${PORT}`);
  console.log(`📊 Health check: http://localhost:${PORT}/api/health`);
  console.log(`📋 Endpoints disponíveis:`);
  console.log(`   - GET    /api/budget`);
  console.log(`   - POST   /api/budget`);
  console.log(`   - PUT    /api/budget/:id`);
  console.log(`   - DELETE /api/budget/:id`);
  console.log(`   - GET    /api/guests`);
  console.log(`   - POST   /api/guests`);
  console.log(`   - PUT    /api/guests/:id`);
  console.log(`   - DELETE /api/guests/:id`);
  console.log(`   - GET    /api/music`);
  console.log(`   - POST   /api/music`);
  console.log(`   - PUT    /api/music/:id`);
  console.log(`   - DELETE /api/music/:id`);
  console.log(`   - GET    /api/stats`);
});

// Graceful shutdown
process.on("SIGINT", () => {
  console.log("\n🛑 Encerrando servidor...");
  db.close((err) => {
    if (err) {
      console.error("Erro ao fechar banco de dados:", err.message);
    } else {
      console.log("✅ Banco de dados fechado com sucesso");
    }
    process.exit(0);
  });
});
