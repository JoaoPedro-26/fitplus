# Convenções de telas — AcademiaApp

## Estrutura de pasta

Cada tela vive em sua própria pasta:

```
src/screens/{grupo}/{NomeDaPasta}/
  ├── NomeDaTela.tsx
  ├── NomeDaTela.styles.ts
  └── index.ts
```

### Grupos

| Grupo | Caminho | Quando usar |
|-------|---------|-------------|
| Professor | `teacher/` | Telas exclusivas do fluxo professor |
| Aluno | `student/` | Telas exclusivas do fluxo aluno |
| Compartilhado | `shared/` | Apenas auth (Login, RoleSelection) |
| Auth | `shared/auth/` | Login, seleção de papel |

### Estrutura atual (após fase 3)

```
src/screens/
├── shared/
│   └── auth/
│       ├── LoginScreen/
│       └── RoleSelectionScreen/
├── teacher/
│   ├── Home/                  → HomeScreen.tsx (professor)
│   ├── Profile/               → ProfileScreen.tsx (professor)
│   ├── Diets/
│   ├── MountDiet/
│   ├── MountTraining/
│   ├── MountTrainingStudent/
│   ├── RegisterStudent/
│   ├── StudentProgress/
│   ├── ViewStudentProgress/
│   └── RegisterStudentProgress/
└── student/
    ├── Home/                  → HomeScreen.tsx (aluno)
    ├── Profile/               → ProfileScreen.tsx (aluno)
    ├── StudentDiets/          → DietasAlunoScreen.tsx
    ├── Workouts/              → WorkoutsScreen.tsx
    ├── WorkoutExecution/      → WorkoutExecutionScreen.tsx
    ├── ProgressScreen/
    ├── WorkoutDetailScreen/
    └── ExerciseDetailScreen/
```

### Nomenclatura

| Elemento | Convenção | Exemplo |
|----------|-----------|---------|
| **Pasta** | Inglês, PascalCase, nome da feature | `MountTraining`, `StudentDiets` |
| **Arquivo `.tsx`** | Português, sufixo `Screen` | `MontarTreinoScreen.tsx` |
| **Arquivo `.styles.ts`** | Mesmo prefixo do `.tsx` | `MontarTreinoScreen.styles.ts` |
| **Export barrel** | `index.ts` reexporta default | `export { default } from './MontarTreinoScreen'` |

### Estilos

- Estilos **sempre** em `{NomeDaTela}.styles.ts`
- Export: `export const styles = StyleSheet.create({ ... })`
- Import na tela: `import { styles } from './{NomeDaTela}.styles'`
- Não usar `StyleSheet` no `.tsx` da tela (exceto estilos dinâmicos inline pontuais, ex.: `{ width: '85%' }`)

### Imports no navigator

Preferir barrel exports:

```ts
import MontarTreinoScreen from '../screens/teacher/MountTraining';
```

### Mapa de pastas alvo (aluno — concluído na fase 3)

| Pasta anterior | Pasta atual |
|----------------|-------------|
| `student/DietasAlunoScreen/` | `student/StudentDiets/` |
| `student/WorkoutsScreen/` | `student/Workouts/` |
| `student/WorkoutExecutionScreen/` | `student/WorkoutExecution/` |

## Navegação (`src/navigation/`)

| Arquivo | Responsabilidade |
|---------|------------------|
| `AppNavigator.tsx` | `NavigationContainer` + montagem raiz |
| `RootNavigator.tsx` | Auth, tabs por role, rotas globais do stack |
| `ProfessorNavigator.tsx` | Tab bar e stacks do professor |
| `AlunoNavigator.tsx` | Tab bar e stacks do aluno |

## Tipos de navegação (`src/types/navigation/`)

| Arquivo | Conteúdo |
|---------|----------|
| `root.ts` | `RootStackParamList` |
| `professor.ts` | `ProfessorStackParamList` |
| `aluno.ts` | `AlunoStackParamList`, `WorkoutsStackParamList` |
| `index.ts` | Reexport de todos os tipos acima |

Import preferencial nos navigators: `from '../types/navigation'`.  
Telas e outros módulos podem usar `from '../../types'` (reexport mantido).

## Componentes reutilizáveis (`src/components/`)

| Componente | Uso |
|------------|-----|
| `SearchInput` | Campo com ícone de lupa e botão limpar |
| `SearchButton` | Botão "Buscar" com ícone de lupa |
| `StudentSearchSection` | Input + botão (layout padrão professor) |

Hook relacionado: `useStudentSearch` em `src/hooks/` — filtro por nome/CPF com `hasSearched`.

## Mocks (`src/mocks/`)

| Arquivo | Conteúdo |
|---------|----------|
| `types.ts` | Tipos dos dados mock (aluno, dieta, exercício) |
| `students.mock.ts` | `mockStudents` — lista unificada para telas do professor |
| `diets.mock.ts` | `mariaSantosProfessorDiet`, `mockStudentDiet` |
| `exercises.mock.ts` | Exercícios de treino, execução e detalhe |
| `workouts.mock.ts` | `mockWorkouts` |
| `progress.mock.ts` | `mockWeightChartData`, `mockChartConfig` |

Regenerar mocks a partir das telas (se necessário): `node scripts/generate-mocks.js`

## Novo visual do aluno (branch `novo-layout`)

- Cores, raios e fontes: `src/theme.ts`. Não usar cores soltas nas telas do aluno.
- Componentes base: `src/components/ui` (`Screen`, `Card`, `Button`, `TabBar`, `Segmented`, `LineChart`...).
- `src/components/student/MethodSheet.tsx`: explicação de cada método de treino.
- Abas do aluno: Início, Treinos, Turma, Progresso, Perfil. As demais telas do aluno
  (execução, dieta, cargas, vídeo, turma) ficam no `RootNavigator` para cobrir as abas.
- Navegação tipada: `useRootNavigation()` em `src/navigation/useRootNavigation.ts`.
- Dados de exemplo do aluno: `student.mock.ts`, `studentWorkouts.mock.ts` (métodos e
  séries com descanso por linha), `studentDiet.mock.ts`, `turma.mock.ts`, `loads.ts`.
  O que o aluno muda (refeição feita, publicações, aplausos) fica só em memória.
- Os mocks antigos (`mockWorkouts`, `mockStudentDiet`...) continuam para não quebrar nada.
