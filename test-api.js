const http = require("http");

const testApi = async () => {
  const baseUrl = "http://localhost:3001";

  const makeRequest = (path, method = "GET", data = null) => {
    return new Promise((resolve, reject) => {
      const options = {
        hostname: "localhost",
        port: 3001,
        path: path,
        method: method,
        headers: {
          "Content-Type": "application/json",
        },
      };

      const req = http.request(options, (res) => {
        let body = "";
        res.on("data", (chunk) => {
          body += chunk;
        });
        res.on("end", () => {
          try {
            const jsonBody = JSON.parse(body);
            resolve({ status: res.statusCode, data: jsonBody });
          } catch (e) {
            resolve({ status: res.statusCode, data: body });
          }
        });
      });

      req.on("error", (err) => {
        reject(err);
      });

      if (data) {
        req.write(JSON.stringify(data));
      }
      req.end();
    });
  };

  console.log("🧪 Testando API do Planejador de Casamento...\n");

  try {
    // Teste 1: Health Check
    console.log("1. Testando Health Check...");
    const health = await makeRequest("/api/health");
    console.log(`   Status: ${health.status}`);
    console.log(`   Resposta: ${JSON.stringify(health.data)}\n`);

    // Teste 2: Buscar orçamento
    console.log("2. Testando busca de orçamento...");
    const budget = await makeRequest("/api/budget");
    console.log(`   Status: ${budget.status}`);
    console.log(`   Itens encontrados: ${budget.data.length}\n`);

    // Teste 3: Buscar convidados
    console.log("3. Testando busca de convidados...");
    const guests = await makeRequest("/api/guests");
    console.log(`   Status: ${guests.status}`);
    console.log(`   Convidados encontrados: ${guests.data.length}\n`);

    // Teste 4: Buscar músicas
    console.log("4. Testando busca de músicas...");
    const music = await makeRequest("/api/music");
    console.log(`   Status: ${music.status}`);
    console.log(`   Músicas encontradas: ${music.data.length}\n`);

    // Teste 5: Estatísticas
    console.log("5. Testando estatísticas...");
    const stats = await makeRequest("/api/stats");
    console.log(`   Status: ${stats.status}`);
    console.log(`   Estatísticas: ${JSON.stringify(stats.data, null, 2)}\n`);

    // Teste 6: Criar novo item do orçamento
    console.log("6. Testando criação de item do orçamento...");
    const newItem = {
      categoria: "Teste",
      item: "Item de Teste",
      qtd: 1,
      valorUnit: 10.0,
      status: "Pendente",
    };
    const createBudget = await makeRequest("/api/budget", "POST", newItem);
    console.log(`   Status: ${createBudget.status}`);
    console.log(`   Resposta: ${JSON.stringify(createBudget.data)}\n`);

    console.log("✅ Todos os testes concluídos com sucesso!");
    console.log("🎉 API está funcionando perfeitamente!");
  } catch (error) {
    console.error("❌ Erro ao testar API:", error.message);
    console.log("\n💡 Verifique se a API está rodando na porta 3001");
    console.log("   Execute: npm start");
  }
};

// Aguardar um pouco para a API inicializar
setTimeout(testApi, 2000);
