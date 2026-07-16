# ARCHITECTURE.md — Arquitetura técnica SURTO

> Stack, estrutura de pastas e convenções. Todo agente de engenharia lê isto antes de escrever código.

---

## 1. Stack

| Camada | Escolha | Motivo |
|---|---|---|
| Framework | **Next.js 15** (App Router) | SSR na landing (SEO/perf), RSC no admin, uma base só |
| Linguagem | **TypeScript** (strict) | Contrato entre agentes — tipo é documentação executável |
| Estilo | **Tailwind CSS** + tokens custom | Tokens do `DESIGN-SYSTEM.md` viram config, não classe solta |
| Banco | **PostgreSQL** | Relacional: pedidos, estoque, envios têm relação de verdade |
| ORM | **Prisma** | Schema declarativo, migrations versionadas, tipos gerados |
| Auth (admin) | **Auth.js** (credentials) | Suficiente para admin fechado |
| Gráficos | **Recharts** | Estilizável até o osso — precisa obedecer a paleta |
| Animação | **CSS + Intersection Observer**; Motion só onde CSS não dá conta | Bundle leve; motion carrega dado, não peso |
| Validação | **Zod** | Uma fonte de verdade para form + API |
| Testes | **Vitest** + **Playwright** | Unidade + e2e no fluxo crítico |

**Não usamos:** biblioteca de componentes pronta (shadcn, MUI). O design system é a identidade — componente genérico mata a marca.

---

## 2. Estrutura de pastas

```
surto/
├─ docs/                    ← contexto obrigatório dos agentes
│  ├─ BRAND.md
│  ├─ DESIGN-SYSTEM.md
│  ├─ REFERENCES.md
│  ├─ ARCHITECTURE.md
│  └─ BACKLOG.md
│
├─ prisma/
│  ├─ schema.prisma
│  └─ seed.ts              ← dados fictícios realistas (agente surto-data)
│
├─ src/
│  ├─ app/
│  │  ├─ (site)/           ← landing pública
│  │  │  ├─ page.tsx
│  │  │  ├─ produto/
│  │  │  ├─ tecnologia/
│  │  │  └─ reservar/
│  │  │
│  │  ├─ (admin)/          ← área interna, auth obrigatória
│  │  │  ├─ layout.tsx
│  │  │  ├─ dashboard/     ← visão geral (bento grid)
│  │  │  ├─ vendas/
│  │  │  ├─ financeiro/
│  │  │  ├─ logistica/     ← estoque, envios, rotas
│  │  │  ├─ produto/       ← telemetria dos dispositivos
│  │  │  └─ clientes/
│  │  │
│  │  └─ api/
│  │
│  ├─ components/
│  │  ├─ ui/               ← primitivos (Button, Card, Metric, Table)
│  │  ├─ site/             ← seções da landing
│  │  ├─ admin/            ← widgets do dashboard
│  │  └─ brand/            ← Gamma (símbolo), Waveform, Grain, Glitch
│  │
│  ├─ lib/
│  │  ├─ db.ts
│  │  ├─ auth.ts
│  │  └─ format.ts         ← moeda BRL, data, número (sempre pt-BR)
│  │
│  ├─ styles/
│  │  └─ tokens.css        ← ÚNICO lugar com valores de cor/espaço
│  │
│  └─ types/
│
└─ public/
   ├─ img/                 ← webp otimizado
   └─ fonts/               ← Archivo Black, Space Grotesk (self-hosted)
```

---

## 3. Modelo de dados (v1)

```prisma
model Product {
  id          String   @id @default(cuid())
  sku         String   @unique          // SRT-001
  name        String
  priceCents  Int                       // sempre centavos, nunca float
  weightGrams Int
  createdAt   DateTime @default(now())
  inventory   Inventory[]
  orderItems  OrderItem[]
}

model Customer {
  id        String   @id @default(cuid())
  email     String   @unique
  name      String
  city      String
  state     String                       // UF
  createdAt DateTime @default(now())
  orders    Order[]
  devices   Device[]
}

model Order {
  id          String      @id @default(cuid())
  number      Int         @unique        // 1042
  customerId  String
  customer    Customer    @relation(fields: [customerId], references: [id])
  status      OrderStatus @default(PENDING)
  totalCents  Int
  createdAt   DateTime    @default(now())
  items       OrderItem[]
  shipment    Shipment?
  payment     Payment?
}

enum OrderStatus { PENDING PAID PICKING SHIPPED DELIVERED CANCELLED REFUNDED }

model OrderItem {
  id         String  @id @default(cuid())
  orderId    String
  productId  String
  quantity   Int
  priceCents Int                         // preço no momento da compra
  order      Order   @relation(fields: [orderId], references: [id])
  product    Product @relation(fields: [productId], references: [id])
}

model Payment {
  id          String        @id @default(cuid())
  orderId     String        @unique
  order       Order         @relation(fields: [orderId], references: [id])
  method      PaymentMethod
  status      PaymentStatus
  amountCents Int
  feeCents    Int                        // taxa da adquirente
  paidAt      DateTime?
}

enum PaymentMethod { PIX CARD BOLETO }
enum PaymentStatus { PENDING APPROVED DECLINED REFUNDED }

model Warehouse {
  id        String      @id @default(cuid())
  code      String      @unique          // CD-SP
  city      String
  state     String
  inventory Inventory[]
  shipments Shipment[]
}

model Inventory {
  id          String    @id @default(cuid())
  productId   String
  warehouseId String
  quantity    Int
  reserved    Int       @default(0)
  product     Product   @relation(fields: [productId], references: [id])
  warehouse   Warehouse @relation(fields: [warehouseId], references: [id])
  @@unique([productId, warehouseId])
}

model Shipment {
  id           String         @id @default(cuid())
  orderId      String         @unique
  order        Order          @relation(fields: [orderId], references: [id])
  warehouseId  String
  warehouse    Warehouse      @relation(fields: [warehouseId], references: [id])
  carrier      String                     // Correios, Loggi, Jadlog
  trackingCode String?
  status       ShipmentStatus @default(PREPARING)
  costCents    Int
  shippedAt    DateTime?
  deliveredAt  DateTime?
  etaAt        DateTime?
}

enum ShipmentStatus { PREPARING IN_TRANSIT OUT_FOR_DELIVERY DELIVERED FAILED RETURNED }

// Telemetria — o diferencial: a marca vende estado, então ela mede estado
model Device {
  id         String    @id @default(cuid())
  serial     String    @unique           // SRT-A7X-0042
  customerId String?
  customer   Customer? @relation(fields: [customerId], references: [id])
  activatedAt DateTime?
  sessions   Session[]
}

model Session {
  id            String   @id @default(cuid())
  deviceId      String
  device        Device   @relation(fields: [deviceId], references: [id])
  startedAt     DateTime
  durationSec   Int
  focusScore    Int                       // 0-100
  peakState     NeuralState
  surgeCount    Int      @default(0)      // quantas vezes atingiu gama
}

enum NeuralState { ALPHA BETA GAMMA }
```

**Convenções:**
- Dinheiro **sempre em centavos** (`Int`). Nunca `Float`. Formatação só na borda (UI).
- Datas em UTC no banco; formatação em `America/Sao_Paulo` na UI.
- IDs `cuid()`. Números legíveis pro humano (`Order.number`) são separados.

---

## 4. Convenções de código

- **Server Components por padrão.** `"use client"` só quando há estado ou evento.
- Data fetching no server. Nada de `useEffect` buscando dado.
- Nenhum valor de cor/espaço hardcoded fora de `tokens.css` / config do Tailwind.
- Componente que não obedece o `DESIGN-SYSTEM.md` não passa em review (agente `surto-critic`).
- Nomes em inglês no código; **conteúdo e UI em pt-BR**.
- Um componente = um arquivo. Sem barrel files gigantes.

---

## 5. Ambientes

```
dev    → local, Postgres em Docker, dados de seed
prod   → Vercel + Neon (Postgres serverless)
```

Variáveis: `DATABASE_URL`, `AUTH_SECRET`, `NEXT_PUBLIC_SITE_URL`. Nunca commitadas.

---

## 6. Performance (piso)

- Lighthouse ≥ 95 na landing.
- Imagens: WebP/AVIF, `next/image`, lazy abaixo da dobra.
- Fontes self-hosted, `font-display: swap`, subset latin.
- Sem biblioteca de animação na landing — CSS puro.
