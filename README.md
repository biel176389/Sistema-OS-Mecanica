# Sistema de O.S. da Mecânica

Aplicação web para abertura, distribuição, execução e acompanhamento de Ordens de Serviço da manutenção mecânica.

## Tecnologias
- HTML, CSS e JavaScript (ES Modules)
- Firebase Authentication (e-mail e senha)
- Cloud Firestore
- GitHub Pages (hospedagem da interface)

## Estrutura inicial
- `index.html`: entrada e estrutura da aplicação
- `assets/css/styles.css`: identidade visual e responsividade
- `assets/js/firebase-config.js`: inicialização do Firebase
- `assets/js/auth.js`: autenticação
- `assets/js/app.js`: controle da interface
- `firestore.rules`: regras iniciais restritivas do banco

## Configuração
O projeto Firebase utilizado é `sistema-os-fada1`.

A aplicação usa autenticação por e-mail e senha. O cadastro público não está habilitado: contas deverão ser criadas pelo administrador no Firebase Authentication.

## Segurança
As regras iniciais do Firestore bloqueiam toda leitura e escrita. Elas serão substituídas por regras específicas de perfil antes de qualquer módulo gravar ou consultar dados.

Nunca publique chaves privadas ou arquivos de conta de serviço. A configuração do Firebase para Web não substitui as regras de segurança do banco.

## Desenvolvimento local
Como a aplicação usa módulos JavaScript, execute-a por um servidor HTTP local (não abra o HTML diretamente via `file://`).