// ===============================
// ARRAY DE PERSONAGENS INICIAIS
// Universo Naruto
// ===============================

const personagens = [
    {
        nome: "Naruto Uzumaki",
        classe: "Ninja",
        level: 20,
        habilidades: ["Rasengan", "Modo Sábio", "Clone das Sombras"],
        status: { hp: 220, mana: 180, ataque: 90 }
    },
    {
        nome: "Sasuke Uchiha",
        classe: "Ninja",
        level: 19,
        habilidades: ["Chidori", "Sharingan", "Amaterasu"],
        status: { hp: 200, mana: 170, ataque: 95 }
    },
    {
        nome: "Kakashi Hatake",
        classe: "Jounin",
        level: 25,
        habilidades: ["Raikiri", "Sharingan", "Clones"],
        status: { hp: 180, mana: 200, ataque: 85 }
    }
];

// ===============================
// SELEÇÕES
// ===============================

const catalogo = document.querySelector("#catalogoPersonagens");
const contador = document.querySelector("#contadorPersonagens");

const campoNome = document.querySelector("#campoNome");
const campoClasse = document.querySelector("#campoClasse");
const campoLevel = document.querySelector("#campoLevel");
const campoHabilidades = document.querySelector("#campoHabilidades");
const campoHp = document.querySelector("#campoHp");
const campoMana = document.querySelector("#campoMana");
const campoAtaque = document.querySelector("#campoAtaque");
const btnAdicionar = document.querySelector("#btnAdicionarPersonagem");

// ===============================
// FUNÇÃO RENDERIZAR CATÁLOGO
// ===============================

function renderizarCatalogo() {
    catalogo.innerHTML = "";

    personagens.forEach(personagem => {
        const poderTotal =
            personagem.status.hp +
            personagem.status.mana +
            personagem.status.ataque;

        const colDiv = document.createElement("div");
        colDiv.className = "col-md-4";

        colDiv.innerHTML = `
            <div class="card h-100 shadow-sm">
                <div class="card-body">
                    <h3 class="card-title h5">${personagem.nome}</h3>
                    <p class="text-muted">
                        ${personagem.classe} — Level ${personagem.level}
                    </p>

                    <h6>Habilidades</h6>
                    <p class="small">
                        ${personagem.habilidades.join(", ")}
                    </p>

                    <h6>Status</h6>
                    <ul class="list-unstyled small">
                        <li><strong>HP:</strong> ${personagem.status.hp}</li>
                        <li><strong>Chakra:</strong> ${personagem.status.mana}</li>
                        <li><strong>Ataque:</strong> ${personagem.status.ataque}</li>
                    </ul>

                    <span class="badge badge-poder mt-2">
                        Poder Total: ${poderTotal}
                    </span>
                </div>
            </div>
        `;

        catalogo.appendChild(colDiv);
    });

    atualizarContador();
}

// ===============================
// CONTADOR
// ===============================

function atualizarContador() {
    contador.textContent = personagens.length;
}

// ===============================
// ADICIONAR PERSONAGEM
// ===============================

function adicionarPersonagem() {
    if (campoNome.value.trim() === "" || campoClasse.value.trim() === "") {
        alert("Nome e classe são obrigatórios.");
        return;
    }

    const habilidadesArray = campoHabilidades.value
        .split(",")
        .map(h => h.trim())
        .filter(h => h !== "");

    const novoPersonagem = {
        nome: campoNome.value.trim(),
        classe: campoClasse.value.trim(),
        level: parseInt(campoLevel.value) || 1,
        habilidades: habilidadesArray,
        status: {
            hp: parseInt(campoHp.value) || 100,
            mana: parseInt(campoMana.value) || 100,
            ataque: parseInt(campoAtaque.value) || 50
        }
    };

    personagens.push(novoPersonagem);
    renderizarCatalogo();

    campoNome.value = "";
    campoClasse.value = "";
    campoLevel.value = "";
    campoHabilidades.value = "";
    campoHp.value = "";
    campoMana.value = "";
    campoAtaque.value = "";
    campoNome.focus();
}

btnAdicionar.addEventListener("click", adicionarPersonagem);

// ===============================
// PRIMEIRA RENDERIZAÇÃO
// ===============================

renderizarCatalogo();