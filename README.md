# AcademiaApp (FitPlus)

Aplicativo de academia desenvolvido com **React Native** e **Expo**, com fluxos separados para **professor** e **aluno**: gestão de alunos, treinos, dietas e acompanhamento de progresso.

## Funcionalidades

### Professor
- Dashboard com ações rápidas (montar treino, cadastrar aluno, progresso, dietas)
- Montar treino e dieta por aluno (busca por nome/CPF)
- Visualizar e registrar progresso do aluno
- Perfil profissional

### Aluno
- Dashboard com resumo e atalhos
- Lista de treinos com detalhes e execução
- Acompanhamento de progresso
- Dietas e perfil pessoal

### Execução de treino
- Controle de séries com indicadores visuais
- Cronômetro de descanso com vibração
- Gráfico de evolução de cargas
- Navegação entre exercícios

## Tecnologias

- React Native + Expo
- TypeScript
- React Navigation (stack + bottom tabs)
- Expo Vector Icons
- React Native Chart Kit
- AsyncStorage

## Instalação

```bash
git clone https://github.com/JoaoPedro-26/fitplus.git
cd fitplus
npm install
npx expo start
```

Escaneie o QR code com o **Expo Go** ou rode em emulador (`npm run android` / `npm run ios`).

## Arquitetura do projeto

```
AcademiaApp/
├── App.tsx
├── index.ts
├── src/
│   ├── navigation/           # Navegação centralizada
│   │   ├── AppNavigator.tsx      # NavigationContainer
│   │   ├── RootNavigator.tsx     # Auth + stacks globais
│   │   ├── ProfessorNavigator.tsx
│   │   └── AlunoNavigator.tsx
│   │
│   ├── screens/              # Telas por papel (role)
│   │   ├── shared/auth/          # Login, RoleSelection
│   │   ├── teacher/              # Fluxo professor
│   │   └── student/              # Fluxo aluno
│   │
│   ├── components/           # UI reutilizável
│   │   ├── SearchInput/
│   │   ├── SearchButton/
│   │   └── StudentSearchSection/
│   │
│   ├── hooks/                # useStudentSearch
│   ├── mocks/                # Dados mock centralizados
│   ├── types/                # Tipos + navigation/
│   └── context/              # UserRoleContext
```

### Telas por grupo

**Auth** (`shared/auth/`)
| Tela | Descrição |
|------|-----------|
| RoleSelection | Escolha professor ou aluno |
| Login | Autenticação por papel |

**Professor** (`teacher/`)
| Pasta | Tela |
|-------|------|
| Home | Dashboard do professor |
| Profile | Perfil profissional |
| Diets | Gerenciar dietas dos alunos |
| MountDiet | Montar/editar dieta |
| MountTraining | Montar treino (busca aluno) |
| MountTrainingStudent | Montar treino do aluno |
| RegisterStudent | Cadastrar aluno |
| StudentProgress | Buscar aluno — progresso |
| ViewStudentProgress | Visualizar progresso |
| RegisterStudentProgress | Registrar progresso |

**Aluno** (`student/`)
| Pasta | Tela |
|-------|------|
| Home | Dashboard do aluno |
| Profile | Perfil pessoal |
| Workouts | Lista de treinos |
| WorkoutDetailScreen | Detalhes do treino |
| WorkoutExecution | Execução do treino |
| ExerciseDetailScreen | Detalhes do exercício |
| ProgressScreen | Evolução e estatísticas |
| StudentDiets | Dietas do aluno |

### Navegação

```
RootStack
├── RoleSelection
├── Login
├── ProfessorTabs          → tab bar professor
├── AlunoTabs              → tab bar aluno
├── MontarTreino / MontarTreinoAluno / MontarDieta
├── CadastrarAluno
├── VisualizarProgressoAluno / RegistrarProgressoAluno
├── WorkoutDetail          → detalhe do treino (aluno)
└── ExerciseDetail         → detalhe do exercício (aluno)
```

Cada tela segue o padrão de pasta:

```
{NomeDaPasta}/
  ├── NomeDaTela.tsx
  ├── NomeDaTela.styles.ts
  └── index.ts
```

Convenções detalhadas: [`src/screens/CONVENTIONS.md`](src/screens/CONVENTIONS.md)

### Componentes e dados compartilhados

| Módulo | Uso |
|--------|-----|
| `StudentSearchSection` + `useStudentSearch` | Busca de aluno (nome/CPF) nas telas do professor |
| `src/mocks/` | `mockStudents`, `mockWorkouts`, dietas, exercícios, progresso |
| `src/types/navigation/` | Tipos das rotas (`root`, `professor`, `aluno`) |

## Como usar (fluxo básico)

1. Abra o app → escolha **Professor** ou **Aluno**
2. Faça login (mock — qualquer e-mail/senha)
3. Navegue pelas abas inferiores
4. **Aluno:** Treinos → Ver Detalhes → Iniciar Treino
5. **Professor:** Progresso ou Dietas → buscar aluno → ação desejada

## Próximos passos

- [ ] Integração com backend/API
- [ ] Vídeos reais dos exercícios
- [ ] Persistência local com AsyncStorage
- [ ] Autenticação real
- [ ] Notificações de treino

## Licença

MIT
