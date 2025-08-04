# Buscar CEP

Este é um projeto Angular que permite a busca de endereços através do CEP e o gerenciamento de um histórico dessas buscas em tempo real.

## Recursos Principais e Desafios Implementados

### Recursos

- **Angular (versão 16+)**: Estrutura e organização do projeto.
- **Angular Material**: Utilizado para componentes de UI como `MatToolbar`, `MatInput`, `MatButton` e `MatTable`.
- **HttpClient**: Responsável por fazer as requisições à API do ViaCEP para buscar os endereços.
- **RxJS** (`BehaviorSubject`): Utilizado no serviço compartilhado para gerenciar o estado da lista de CEPs e permitir a comunicação em tempo real entre os componentes `BuscaCep` e `ListaCEP`.
- **ngx-mask**: Implementação da máscara de CEP para garantir o formato correto no input.
- **MatSnackBar**: Exibição de toasts para feedback de sucesso, aviso e erro.
- **Lazy Loading**: Implementação de carregamento lazy para os módulos `Home` e `CEP`, melhorando e otimizando o carregamento apenas do modulo requisitado pelo usuario.
- **Padrões e Estrutura Angular**: Seguindo as melhores práticas do Angular, o projeto utiliza uma arquitetura baseada em módulos, serviços injetáveis, componentes reutilizáveis e separação clara de responsabilidades entre camadas de apresentação, lógica de negócio e acesso a dados.

### Desafios

- **Comunicação entre Componentes**: A principal arquitetura do projeto foi a utilização de um serviço para compartilhar dados entre componentes, uma abordagem mais robusta que o uso de `eventEmitters` para este cenário.
- **Gerenciamento de Estado de Loading**: Implementação de um `BehaviorSubject` no serviço para controlar e exibir um `MatProgressSpinner` no botão de busca enquanto a requisição está em andamento.
- **Personalização de Tema**: Sobrescrever a cor primária padrão do Angular Material na `mat-toolbar` e nos botões com estilos personalizados, usando seletores específicos.
- **Layout Responsivo**: Criação de um layout flexível que se adapta a diferentes tamanhos de tela, usando Flexbox e Media Queries para alinhar o input e o botão de forma eficiente.
- **Implementação de Lazy Loading**: Configuração do roteamento com carregamento sob demanda dos módulos, reduzindo o bundle inicial e melhorando a experiência do usuário na aplicação
- **Arquitetura Modular**: Estruturação do projeto seguindo o padrão de módulos do Angular, garantindo escalabilidade, manutenibilidade e reutilização de código através de uma organização hierárquica bem definida.

## Instalação e Uso

1. **Pré-requisitos**: Certifique-se de ter o Node.js e o Angular CLI instalados.
   `

2. **Instale as dependências**:

   ```bash
   npm install
   ```

3. **Execute o servidor de desenvolvimento**:

   ```bash
   ng serve
   ```

   Navegue até `http://localhost:4200/`. A aplicação será recarregada automaticamente se você alterar qualquer arquivo.

## Deploy

Para criar um build de produção, use o comando:

```bash
ng build
```
