from cryptography.fernet import Fernet
import os

CHAVE_ARQUIVO = "chave.key"

# ===============================
# GERAR OU CARREGAR CHAVE
# ===============================
def carregar_ou_criar_chave():
    if not os.path.exists(CHAVE_ARQUIVO):
        chave = Fernet.generate_key()
        with open(CHAVE_ARQUIVO, "wb") as arquivo:
            arquivo.write(chave)
        print("✅ Chave criada com sucesso.")
    else:
        with open(CHAVE_ARQUIVO, "rb") as arquivo:
            chave = arquivo.read()
    return chave


# ===============================
# CRIPTOGRAFAR ARQUIVO
# ===============================
def criptografar_arquivo(fernet):
    arquivo = input("teste.txt")

    if not os.path.exists(arquivo):
        print("❌ Arquivo não encontrado.")
        return

    with open(arquivo, "rb") as file:
        dados = file.read()

    dados_criptografados = fernet.encrypt(dados)

    with open(arquivo, "wb") as file:
        file.write(dados_criptografados)

    print("🔒 Arquivo criptografado com sucesso!")


# ===============================
# DESCRIPTOGRAFAR ARQUIVO
# ===============================
def descriptografar_arquivo(fernet):
    arquivo = input("Nome do arquivo para descriptografar: ")

    if not os.path.exists(arquivo):
        print("❌ Arquivo não encontrado.")
        return

    with open(arquivo, "rb") as file:
        dados = file.read()

    try:
        dados_descriptografados = fernet.decrypt(dados)
    except Exception:
        print("❌ Erro: chave inválida ou arquivo não criptografado.")
        return

    with open(arquivo, "wb") as file:
        file.write(dados_descriptografados)

    print("🔓 Arquivo descriptografado com sucesso!")


# ===============================
# MENU PRINCIPAL
# ===============================
def menu():
    chave = carregar_ou_criar_chave()
    fernet = Fernet(chave)

    while True:
        print("\n=== MENU ===")
        print("1 - Criptografar arquivo")
        print("2 - Descriptografar arquivo")
        print("0 - Sair")

        opcao = input("Escolha uma opção: ")

        if opcao == "1":
            criptografar_arquivo(fernet)
        elif opcao == "2":
            descriptografar_arquivo(fernet)
        elif opcao == "0":
            print("👋 Encerrando o programa.")
            break
        else:
            print("❌ Opção inválida.")


# ===============================
# EXECUÇÃO
# ===============================
menu()