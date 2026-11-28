
const input = document.getElementById("command");
const output = document.getElementById("terminal-output");

let ocupado = false;

// Tempo de espera
function esperar(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

// Efeito de digitação
async function digitarLento(texto, classe = "", velocidade = 90, pausa = 1800) {
    const linha = document.createElement("p");

    if (classe) {
        linha.className = classe;
    }

    output.appendChild(linha);

    for (const letra of texto) {
        linha.textContent += letra;

        output.scrollTop = output.scrollHeight;

        await esperar(velocidade);
    }

    // Espera para a pessoa conseguir ler
    await esperar(pausa);
}

// Executar comandos
async function executar(comando) {

    const cmd = comando.toLowerCase().trim();

    if (!cmd || ocupado) return;

    escreverComando(comando);

    if (cmd === "clear") {
        output.innerHTML = "";
        return;
    }

    ocupado = true;
    input.disabled = true;

    try {
        switch (cmd) {

            case "help":
                await digitarLento("COMANDOS DISPONÍVEIS:", "yellow");
                await digitarLento("help    - Lista os comandos");
                await digitarLento("hack    - Inicia uma invasão fictícia");
                await digitarLento("love    - Acessa um arquivo secreto");
                await digitarLento("67      - Ativa o modo SIXSEVEN");
                await digitarLento("joke    - Conta uma piada");
                await digitarLento("whoami  - Identifica o usuário");
                await digitarLento("clear   - Limpa o terminal");
                break;

            case "hack":
                await digitarLento("[+] Inicializando sistema...", "green", 100);
                await digitarLento("[+] Procurando conexão...", "green", 100);
                await digitarLento("[+] Analisando arquivos...", "green", 100);
                await digitarLento("[+] Quebrando firewall fictício...", "green", 110);
                await digitarLento("[!] ACESSO CONCEDIDO!", "green", 140, 2500);
                await digitarLento("Você acaba de roubar... um biscoito. 🍪", "yellow", 90, 3000);
                break;

            case "love":
                await digitarLento("[ACCESSING SECRET FILE...]", "yellow", 100);
                await digitarLento("Localizando arquivo: marianna.txt", "green");
                await digitarLento("Abrindo arquivo secreto...", "green", 100, 2500);
                await digitarLento("Alguém acha sua presença muito especial. ♡", "pink", 120, 3500);
                break;

            case "67":
                await digitarLento("Inicializando protocolo SIXSEVEN...", "green", 100);
                await digitarLento("██████╗  ███████╗", "green", 60);
                await digitarLento("SIX SEVENNNNN 🗣️🔥", "yellow", 120, 3000);
                await digitarLento("SYSTEM STATUS: 67/67", "green", 100);
                await digitarLento("Você desbloqueou o nível máximo de aleatoriedade.");
                break;

            case "joke":
                const piadas = [
                    "Por que o computador foi ao médico? Porque estava com vírus KKKKK.",
                    "Qual é o animal mais hacker? O mouse. 🐭",
                    "Erro 404: graça não encontrada.",
                    "Você não é Wi-Fi, mas chamou minha atenção."
                ];

                await digitarLento(
                    piadas[Math.floor(Math.random() * piadas.length)],
                    "yellow",
                    100,
                    3000
                );
                break;

            case "whoami":
                await digitarLento("Consultando identidade...", "green");
                await digitarLento("Usuária identificada: MARIANNA", "yellow");
                await digitarLento("Cargo: CEO de apertar botões sem saber.");
                await digitarLento("Nível de perigo: 67%", "green");
                break;

            default:
                await digitarLento("Comando não encontrado: " + cmd, "pink");
                await digitarLento("Digite help para ver os comandos.");
        }

    } finally {
        ocupado = false;
        input.disabled = false;
        input.focus();
    }
}

// Mostra o comando digitado
function escreverComando(comando) {
    const linha = document.createElement("p");

    linha.className = "green";
    linha.textContent = "guest@sixseven:~$ " + comando;

    output.appendChild(linha);
    output.scrollTop = output.scrollHeight;
}

// Detecta quando ela aperta ENTER
input.addEventListener("keydown", function(event) {

    if (event.key === "Enter") {

        const comando = input.value;

        input.value = "";

        executar(comando);
    }
});
