# Inventário de telas — AcademiaApp

> **Fase 1 concluída:** mapeamento e classificação antes de mover arquivos.  
> Atualizado em: jul/2026

## Legenda

| Campo | Significado |
|-------|-------------|
| **Papel** | `professor` · `aluno` · `shared` |
| **Status** | `ok` já na pasta correta · `mover` precisa mudar de pasta · `revisar` decisão pendente · `orphan` sem uso no navigator |
| **Styles** | `separado` tem `.styles.ts` · `inline` estilos no `.tsx` · `misto` ambos |

---

## Resumo

| Grupo | Quantidade | Observação |
|-------|------------|------------|
| Professor | 8 | Já em `teacher/` |
| Aluno | 3 | Já em `student/` |
| Aluno (raiz) | 3 | Precisam ir para `student/` |
| Compartilhado (raiz) | 4 | Precisam ir para `shared/` |
| Órfã / legado (raiz) | 1 | `ExercisesScreen` — import morto |

**Total:** 19 telas mapeadas

---

## Professor (`src/screens/teacher/`)

| Tela | Pasta atual | Rota(s) | Navigator | Styles | Status |
|------|-------------|---------|-----------|--------|--------|
| `DietasScreen` | `Diets/` | Tab `Dietas` | `ProfessorTabs` | separado | ok |
| `MontarDietaScreen` | `MountDiet/` | `MontarDieta` | Tab stack + `RootStack` | separado (+ inline residual) | ok |
| `MontarTreinoScreen` | `MountTraining/` | Tab `Exercises` · `MontarTreino` | `ProfessorTabs` + `RootStack` | separado | ok |
| `MontarTreinoAlunoScreen` | `MountTrainingStudent/` | `MontarTreinoAluno` | Tab stack + `RootStack` | inline | ok |
| `ProgressoAlunoScreen` | `StudentProgress/` | Tab `Progress` | `ProfessorTabs` | separado | ok |
| `CadastrarAlunoScreen` | `RegisterStudent/` | `CadastrarAluno` | `RootStack` | inline | ok |
| `VisualizarProgressoAlunoScreen` | `ViewStudentProgress/` | `VisualizarProgressoAluno` | `RootStack` | inline | ok |
| `RegistrarProgressoAlunoScreen` | `RegisterStudentProgress/` | `RegistrarProgressoAluno` | `RootStack` | inline | ok |

**Navegação interna (professor):**
- `ProgressoAlunoScreen` → `VisualizarProgressoAluno` · `RegistrarProgressoAluno`
- `MontarTreinoScreen` → `MontarTreinoAluno` · `CadastrarAluno`
- `DietasScreen` → `MontarDieta`
- `HomeScreen` (shared) → `Exercises` · `CadastrarAluno` · `ProgressoAluno` · `Dietas`

---

## Aluno (`src/screens/student/`)

| Tela | Pasta atual | Rota(s) | Navigator | Styles | Status |
|------|-------------|---------|-----------|--------|--------|
| `WorkoutsScreen` | `WorkoutsScreen/` | Tab `Workouts` | `AlunoTabs` → `WorkoutsHomeStack` | separado | ok |
| `WorkoutExecutionScreen` | `WorkoutExecutionScreen/` | `WorkoutExecution` | `AlunoHomeStack` + `WorkoutsHomeStack` | separado | ok |
| `DietasAlunoScreen` | `DietasAlunoScreen/` | Tab `Dietas` | `AlunoTabs` | separado | ok |

---

## Aluno — ainda na raiz (`src/screens/`)

| Tela | Arquivo atual | Rota(s) | Navigator | Styles | Destino proposto | Status |
|------|---------------|---------|-----------|--------|------------------|--------|
| `ProgressScreen` | `ProgressScreen.tsx` | Tab `Progress` | `AlunoTabs` apenas | inline | `student/ProgressScreen/` | mover |
| `WorkoutDetailScreen` | `WorkoutDetailScreen.tsx` | `WorkoutDetail` | `RootStack` | inline | `student/WorkoutDetailScreen/` | mover |
| `ExerciseDetailScreen` | `ExerciseDetailScreen.tsx` | `ExerciseDetail` | `RootStack` | inline | `student/ExerciseDetailScreen/` | mover |

**Notas:**
- `ProgressScreen` é **exclusiva do aluno** (professor usa `ProgressoAlunoScreen`).
- `WorkoutDetailScreen` e `ExerciseDetailScreen` estão no `RootStack`, mas **nenhuma tela chama `navigate('WorkoutDetail')` ou `navigate('ExerciseDetail')` hoje** — rotas registradas, porém sem fluxo ativo. Mantê-las em `student/` por contexto (detalhe de treino/exercício do aluno).

---

## Compartilhado — ainda na raiz (`src/screens/`)

| Tela | Arquivo atual | Rota(s) | Navigator | Styles | Destino proposto | Status |
|------|---------------|---------|-----------|--------|------------------|--------|
| `RoleSelectionScreen` | `RoleSelectionScreen.tsx` | `RoleSelection` | `RootStack` (entrada) | inline | `shared/auth/RoleSelectionScreen/` | mover |
| `LoginScreen` | `LoginScreen.tsx` | `Login` | `RootStack` | inline | `shared/auth/LoginScreen/` | mover |
| `HomeScreen` (professor) | `teacher/Home/HomeScreen.tsx` | `Home` | `ProfessorHomeStack` | `.styles.ts` | `teacher/Home/` | concluído |
| `HomeScreen` (aluno) | `student/Home/HomeScreen.tsx` | `Home` | `AlunoHomeStack` | `.styles.ts` | `student/Home/` | concluído |
| `ProfileScreen` (professor) | `teacher/Profile/ProfileScreen.tsx` | Tab `Profile` | `ProfessorTabs` | `.styles.ts` | `teacher/Profile/` | concluído |
| `ProfileScreen` (aluno) | `student/Profile/ProfileScreen.tsx` | Tab `Profile` | `AlunoTabs` | `.styles.ts` | `student/Profile/` | concluído |

**Decisão fase 8:** Home e Profile divididos por role (`teacher/` + `student/`). `shared/` ficou só com auth.

---

## Órfã / legado — raiz

| Tela | Arquivo atual | Uso | Destino proposto | Status |
|------|---------------|-----|------------------|--------|
| `ExercisesScreen` | `ExercisesScreen.tsx` | Importada em `AppNavigator.tsx`, **nunca registrada** como `<Screen>`. Tab `Exercises` do professor usa `MontarTreinoScreen`. | Remover na fase 11 ou arquivar | orphan |

---

## Mapa visual (estado atual → alvo)

```
src/screens/
├── INVENTORY.md                    ← este arquivo
│
├── [RAIZ — a mover]
│   ├── LoginScreen.tsx             → shared/auth/
│   ├── RoleSelectionScreen.tsx     → shared/auth/
│   ├── HomeScreen.tsx              → shared/ (revisar split futuro)
│   ├── ProfileScreen.tsx           → shared/
│   ├── ProgressScreen.tsx          → student/
│   ├── WorkoutDetailScreen.tsx     → student/
│   ├── ExerciseDetailScreen.tsx    → student/
│   └── ExercisesScreen.tsx         → REMOVER (orphan)
│
├── teacher/                        ✓ 8 telas — ok
│   ├── Diets/
│   ├── MountDiet/
│   ├── MountTraining/
│   ├── MountTrainingStudent/
│   ├── RegisterStudent/
│   ├── StudentProgress/
│   ├── ViewStudentProgress/
│   └── RegisterStudentProgress/
│
└── student/                        ✓ 3 telas — ok (+ 3 a receber da raiz)
    ├── DietasAlunoScreen/
    ├── WorkoutsScreen/
    └── WorkoutExecutionScreen/
```

---

## Checklist — Fase 1

- [x] Mapear todas as telas do projeto
- [x] Classificar em professor / aluno / shared
- [x] Documentar telas já organizadas em `teacher/` e `student/`
- [x] Classificar telas na raiz com destino proposto
- [x] Identificar telas órfãs (`ExercisesScreen`)
- [x] Identificar rotas registradas sem navegação ativa (`WorkoutDetail`, `ExerciseDetail`)
- [x] Registrar decisões pendentes (`HomeScreen`, `ProfileScreen`)

---

## Checklist — Fase 2 (padrão de pasta e estilos)

- [x] Documentar convenções em `CONVENTIONS.md`
- [x] Extrair estilos inline para `.styles.ts` (13 telas)
- [x] Colocar telas soltas da raiz em pastas próprias (8 telas)
- [x] Adicionar `index.ts` (barrel export) em todas as pastas de tela
- [x] Atualizar imports no `AppNavigator.tsx`
- [x] Remover import morto de `ExercisesScreen` no navigator
- [ ] Renomear pastas do aluno para inglês (fase 3, junto com moves para `shared/`)

---

## Checklist — Fase 3 (separação shared / student)

- [x] Criar `shared/` e `shared/auth/`
- [x] Mover `LoginScreen` e `RoleSelectionScreen` → `shared/auth/`
- [x] Mover `HomeScreen` e `ProfileScreen` → `shared/`
- [x] Mover `ProgressScreen`, `WorkoutDetailScreen`, `ExerciseDetailScreen` → `student/`
- [x] Renomear pastas do aluno (`StudentDiets`, `Workouts`, `WorkoutExecution`)
- [x] Remover `ExercisesScreen` (órfã, substituída por `MontarTreinoScreen`)
- [x] Corrigir imports relativos e atualizar `AppNavigator.tsx`
- [x] Validar TypeScript (`tsc --noEmit`)

---

## Checklist — Fase 4 (navegação por role)

- [x] Criar `ProfessorNavigator.tsx` (tabs + home stack do professor)
- [x] Criar `AlunoNavigator.tsx` (tabs + stacks do aluno)
- [x] Criar `RootNavigator.tsx` (auth + rotas globais)
- [x] Simplificar `AppNavigator.tsx` (só `NavigationContainer`)
- [x] Validar TypeScript (`tsc --noEmit`)

---

## Checklist — Fase 5 (tipos de navegação)

- [x] Criar `src/types/navigation/root.ts`
- [x] Criar `src/types/navigation/professor.ts`
- [x] Criar `src/types/navigation/aluno.ts`
- [x] Criar `src/types/navigation/index.ts` (barrel)
- [x] Reexportar em `src/types/index.ts` (compatibilidade)
- [x] Atualizar navigators e `WorkoutsScreen` para usar tipos centralizados
- [x] Validar TypeScript (`tsc --noEmit`)

---

## Checklist — Fase 6 (componentes reutilizáveis)

- [x] Criar `src/components/SearchInput`
- [x] Criar `src/components/SearchButton`
- [x] Criar `src/components/StudentSearchSection`
- [x] Criar hook `src/hooks/useStudentSearch`
- [x] Aplicar em `MontarTreinoScreen`, `ProgressoAlunoScreen`, `DietasScreen`
- [x] Remover estilos duplicados das telas
- [x] Validar TypeScript (`tsc --noEmit`)

---

## Checklist — Fase 7 (centralização de mocks)

- [x] Criar `src/mocks/` com tipos e dados por domínio
- [x] Unificar lista de alunos em `mockStudents`
- [x] Extrair dietas, exercícios, treinos e gráficos de progresso
- [x] Atualizar telas para importar de `../../../mocks`
- [x] Script `generate-mocks.js` para regeneração futura
- [x] Validar TypeScript (`tsc --noEmit`)

---

## Checklist — Fase 8 (Home e Profile por role)

- [x] Decisão: dividir `HomeScreen` e `ProfileScreen` por role (sem condicionais `useUserRole`)
- [x] Criar `teacher/Home/` e `student/Home/`
- [x] Criar `teacher/Profile/` e `student/Profile/`
- [x] Remover `shared/HomeScreen` e `shared/ProfileScreen`
- [x] Atualizar `ProfessorNavigator` e `AlunoNavigator`
- [x] Validar TypeScript (`tsc --noEmit`)

---

## Checklist — Fase 9 (smoke test)

### Automatizado (executado)

- [x] `npx tsc --noEmit` — sem erros
- [x] `npx expo export --platform android` — bundle OK (1221 módulos)
- [x] `node scripts/smoke-test-imports.js` — imports dos navigators resolvem

### Fluxo professor (rotas registradas)

| Passo | Rota / ação | Status estático |
|-------|-------------|-----------------|
| Entrada | `RoleSelection` → `Login` (professor) | OK |
| Tabs | Início, Montar Treino, Progresso, Dietas, Perfil | OK |
| Home → Montar Treino | tab `Exercises` | OK |
| Home → Cadastrar Aluno | `CadastrarAluno` (root stack) | OK |
| Home → Progresso | stack `ProgressoAluno` | OK |
| Home → Dietas | tab `Dietas` | OK |
| Progresso → Ver / Registrar | `VisualizarProgressoAluno`, `RegistrarProgressoAluno` (root) | OK |
| Dietas → Montar dieta | `MontarDieta` (root / home stack) | OK |
| Montar Treino → aluno | `MontarTreinoAluno` | OK |

### Fluxo aluno (rotas registradas)

| Passo | Rota / ação | Status estático |
|-------|-------------|-----------------|
| Entrada | `RoleSelection` → `Login` (aluno) | OK |
| Tabs | Início, Treinos, Progresso, Dietas, Perfil | OK |
| Home → Iniciar treino | `Workouts` → `WorkoutExecution` | OK |
| Treinos → execução | `WorkoutExecution` | OK |
| Home → Progresso / Dietas | tabs `Progress` / `Dietas` | OK |

### Pendências conhecidas (não bloqueiam build)

- Nenhuma pendência crítica de navegação no fluxo aluno.

### Manual no dispositivo (recomendado)

1. Professor: login → percorrer as 5 tabs → buscar aluno em Progresso e Dietas → abrir montar dieta/treino.
2. Aluno: login → Início → Iniciar Treino → voltar → Progresso e Dietas.
3. Voltar (seta) em Home de cada role → `RoleSelection`.

---

## Checklist — Fase 10 (limpeza final)

- [x] Remover arquivos órfãos na raiz de `src/screens/` (já removidos nas fases anteriores)
- [x] Remover pastas legadas (`student/WorkoutsScreen`, `DietasAlunoScreen`, `WorkoutExecutionScreen`, `shared/HomeScreen`, `shared/ProfileScreen`)
- [x] Remover código morto em `DietasScreen` (ramo `role === 'aluno'`)
- [x] Atualizar `scripts/extract-screen-styles.js` (paths obsoletos)
- [x] Validar TypeScript e imports (`tsc`, `smoke-test-imports.js`)
- [ ] `screens/README.md` — adiado (não solicitado)

### Estrutura final de `src/screens/`

```
src/screens/
├── CONVENTIONS.md
├── INVENTORY.md
├── shared/auth/          (Login, RoleSelection)
├── teacher/              (Home, Profile, Diets, Mount*, Register*, StudentProgress, View*)
└── student/              (Home, Profile, Workouts, WorkoutExecution, StudentDiets, ProgressScreen, WorkoutDetail, ExerciseDetail)
```
