# AcademiaApp - App de Academia

Um aplicativo completo para gerenciamento de treinos de academia desenvolvido com React Native e Expo.

## 🚀 Funcionalidades

### 📱 Telas Principais
- **Home**: Dashboard com resumo do progresso e acesso rápido aos treinos
- **Meus Treinos**: Lista de treinos disponíveis com detalhes completos
- **Exercícios**: Biblioteca de exercícios com filtros e informações detalhadas
- **Progresso**: Gráficos de evolução e estatísticas de treino
- **Perfil**: Configurações e informações do usuário

### 💪 Treino A - Peito e Tríceps
- **Modal de Detalhes**: Visualização completa do treino com exercícios, séries e dicas
- **Tela de Execução**: Interface dedicada para realizar o treino com:
  - Vídeo demonstrativo de cada exercício
  - Imagem dos músculos ativados
  - Dicas específicas de execução
  - **Controle de séries** com progresso visual
  - Cronômetro de descanso com vibração (últimos 5 segundos)
  - **Navegação por gestos** (deslizar para trocar exercícios)
  - Progresso em tempo real

### ⏱️ Cronômetro Inteligente
- Timer de descanso configurável por exercício (10 segundos para testes)
- Vibração do celular nos últimos 5 segundos
- Opção de pular descanso
- Interface visual clara e intuitiva

### 🎯 Controle de Séries
- **Indicadores visuais**: Círculos mostrando progresso das séries
- **Série atual**: Destaque em azul (#007AFF)
- **Séries concluídas**: Destaque em verde (#34C759)
- **Séries pendentes**: Cinza claro
- **Feedback**: Alerta quando todas as séries são concluídas

### 👆 Navegação por Gestos
- **Deslizar para direita**: Exercício anterior
- **Deslizar para esquerda**: Próximo exercício
- **Sensibilidade**: 50px de movimento mínimo
- **Limites**: Não permite navegar além do primeiro/último exercício

### 🎯 Exercícios Incluídos
1. **Supino Reto** (4x8-12, 60kg, 10s descanso)
2. **Supino Inclinado** (3x10-12, 45kg, 10s descanso)
3. **Flexão de Braço** (3x15-20, Peso corporal, 10s descanso)
4. **Extensão de Tríceps** (3x12-15, 20kg, 10s descanso)

## 🛠️ Tecnologias Utilizadas

- **React Native** com Expo
- **TypeScript** para tipagem
- **React Navigation** para navegação
- **Expo Vector Icons** para ícones
- **AsyncStorage** para persistência de dados
- **React Native Chart Kit** para gráficos
- **React Native Gesture Handler** para gestos

## 📦 Instalação

1. Clone o repositório:
```bash
git clone <url-do-repositorio>
cd AcademiaApp
```

2. Instale as dependências:
```bash
npm install
```

3. Execute o projeto:
```bash
npx expo start
```

4. Escaneie o QR code com o app Expo Go no seu celular

## 📱 Como Usar

### Visualizar Treino
1. Acesse a aba "Treinos"
2. Clique em "Ver Detalhes" do Treino A
3. Visualize todos os exercícios e informações

### Executar Treino
1. Clique em "Iniciar" no card do Treino A ou "Iniciar Treino" no modal
2. Siga os exercícios na ordem apresentada
3. **Conclua cada série** clicando em "Concluir Série X"
4. Use o cronômetro de descanso entre as séries
5. **Navegue por gestos** deslizando para os lados
6. Complete todos os exercícios para finalizar o treino

### Controle de Séries
- **Indicadores visuais**: Veja o progresso das séries no topo
- **Série atual**: Círculo azul com número da série
- **Séries concluídas**: Círculos verdes
- **Séries pendentes**: Círculos cinzas
- **Feedback**: Alerta quando todas as séries são concluídas

### Cronômetro de Descanso
- **Inicia automaticamente** após concluir uma série
- **Timer mostra** o tempo restante
- **Vibração** nos últimos 5 segundos
- **Opção de pular** descanso se necessário

### Navegação por Gestos
- **Deslizar para direita**: Exercício anterior
- **Deslizar para esquerda**: Próximo exercício
- **Sensibilidade**: 50px de movimento mínimo
- **Limites**: Não permite navegar além do primeiro/último exercício

## 🎨 Design

- Interface moderna e intuitiva
- Cores consistentes (#007AFF como cor principal)
- Ícones claros e informativos
- Layout responsivo para diferentes tamanhos de tela
- **Indicadores visuais** para progresso das séries

## 🔧 Estrutura do Projeto

```
src/
├── navigation/          # Configuração de navegação
├── screens/            # Telas do aplicativo
├── types/              # Definições TypeScript
└── components/         # Componentes reutilizáveis
```

## 📈 Próximas Funcionalidades

- [ ] Adicionar vídeos reais dos exercícios
- [ ] Implementar imagens dos músculos ativados
- [ ] Sistema de progresso e histórico
- [ ] Mais treinos e exercícios
- [ ] Configurações personalizadas
- [ ] Sincronização com backend
- [ ] Configuração de tempo de descanso personalizado
- [ ] Sistema de notas por exercício

## 🤝 Contribuição

Sinta-se à vontade para contribuir com o projeto! Abra uma issue ou envie um pull request.

## 📄 Licença

Este projeto está sob a licença MIT. 