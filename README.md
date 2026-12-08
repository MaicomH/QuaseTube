<div align="center">

# 🎬 QuaseTube

**Uma plataforma de vídeos feita com AdonisJS, Edge e Bootstrap.**
Publique vídeos do YouTube ou do seu computador, busque, assista e gerencie o seu canal.

![AdonisJS](https://img.shields.io/badge/AdonisJS-7-5A45FF?logo=adonisjs&logoColor=white)
![Node](https://img.shields.io/badge/Node.js-%3E%3D24-339933?logo=nodedotjs&logoColor=white)
![Bootstrap](https://img.shields.io/badge/Bootstrap-5.3-7952B3?logo=bootstrap&logoColor=white)
![SQLite](https://img.shields.io/badge/SQLite-003B57?logo=sqlite&logoColor=white)

</div>

---

## 📖 Sobre o projeto

O **QuaseTube** é um site de vídeos inspirado em plataformas como o YouTube, desenvolvido como trabalho da disciplina **Programação para Web** (UFRRJ). Só quem tem conta entra no site: é preciso se cadastrar ou fazer login para assistir e publicar.

## ✨ Funcionalidades

- 🔐 **Cadastro, login e logout** com autenticação por sessão
- 🏠 **Página inicial** com vídeos sorteados a cada visita
- 📚 **Página de vídeos** com todos os vídeos publicados
- 🔎 **Busca** por título, descrição ou canal
- ▶️ **Player nos cards**: toca vídeos do YouTube (iframe) ou arquivos enviados do computador
- 📝 **Detalhes** do vídeo expansíveis no próprio card
- 🎥 **Estúdio** para publicar vídeos por **link do YouTube** ou **arquivo do PC** (arrastar e soltar), com **thumbnail personalizada** e prévia ao vivo
- ✏️ **Editar e remover** os próprios vídeos (só o dono do vídeo pode alterar)
- 👤 **Perfil** com avatar personalizável (cor e símbolo), prévia ao vivo e edição do nome
- 👥 **Lista de usuários** cadastrados
- 🌗 **Tema claro e escuro**

## 🧰 Tecnologias

| Camada                | Tecnologia                                          |
| --------------------- | --------------------------------------------------- |
| Framework             | [AdonisJS 7](https://adonisjs.com) (kit Hypermedia) |
| Templates             | [Edge](https://edgejs.dev)                          |
| Banco de dados        | SQLite                                              |
| ORM                   | Lucid                                               |
| Validação             | VineJS                                              |
| Estilo                | Bootstrap 5.3                                       |
| JavaScript no cliente | JavaScript puro e Alpine.js                         |
| Build                 | Vite                                                |

## ✅ Requisitos do trabalho

| Requisito                  | Onde está                                                                                      |
| -------------------------- | ---------------------------------------------------------------------------------------------- |
| Estilização                | Bootstrap, tema escuro sincronizado e CSS próprio em `resources/css`                           |
| JavaScript no cliente      | Player dos cards, prévia do link, arrastar e soltar, prévia do avatar e confirmação ao remover |
| Componentização e layout   | `resources/views/components` (layout `site`, `video_card`, `footer`...)                        |
| Autenticação e autorização | Sessão (cadastro e login); cada usuário só edita e remove os próprios vídeos                   |
| Validação dos dados        | VineJS em `app/validators`, além da validação nos formulários                                  |
| ORM                        | Lucid, com models em `app/models` e migrations em `database/migrations`                        |

## 🚀 Como rodar o projeto

**Pré-requisitos:** [Node.js](https://nodejs.org) 24 ou superior e [Git](https://git-scm.com).

```bash
# 1. Clone o repositório
git clone https://github.com/MaicomH/site-videos-adonis.git
cd site-videos-adonis

# 2. Instale as dependências
npm install

# 3. Crie o arquivo de ambiente
cp .env.example .env        # no Windows (PowerShell): copy .env.example .env

# 4. Gere a chave da aplicação
node ace generate:key

# 5. Crie as tabelas do banco
node ace migration:run

# 6. Inicie o servidor
npm run dev
```

Abra **http://localhost:3333** no navegador.

### 🌱 Dados de exemplo (opcional)

1. Com o servidor rodando, **crie uma conta** em `/signup`.
2. Em outro terminal, rode:

```bash
node ace db:seed
```

Isso cadastra uma lista de vídeos de exemplo na conta criada. Pode ser executado mais de uma vez sem duplicar os vídeos.

## 🗺️ Principais rotas

| Rota                 | O que faz                                                  |
| -------------------- | ---------------------------------------------------------- |
| `/signup` e `/login` | Cadastro e login                                           |
| `/`                  | Página inicial com vídeos em destaque                      |
| `/videos`            | Todos os vídeos e resultado das buscas (`/videos?q=termo`) |
| `/estudio`           | Publicar, editar e remover os seus vídeos                  |
| `/perfil`            | Editar nome e avatar                                       |
| `/usuarios`          | Lista de usuários cadastrados                              |

## 📁 Estrutura

```text
app/
  controllers/      # lógica de cada tela (vídeos, estúdio, perfil, usuários)
  models/           # User e Video (Lucid)
  validators/       # regras de validação (VineJS)
database/
  migrations/       # estrutura das tabelas
  seeders/          # vídeos de exemplo
resources/
  views/
    components/     # layout e peças reutilizáveis (video_card, footer...)
    pages/          # telas do site
  css/ e js/        # estilos e scripts do cliente
start/
  routes.ts         # rotas da aplicação
public/uploads/     # vídeos e thumbnails enviados (não vai para o Git)
```

## 🛣️ Próximos passos

- [ ] Autorização por papel (administrador) e área de administração
- [ ] Paginação das listas
- [ ] Factories para gerar dados de teste
- [ ] Testes automatizados

## 👨‍💻 Autor

Feito por **Maicom** · [GitHub](https://github.com/MaicomH)

---

> Projeto acadêmico, desenvolvido para fins de estudo.
