import type { Locale } from "./types";

export interface LocalizedSkillQuestEntry {
  summary: { tr: string; en: string };
  questBrief: { tr: string; en: string };
  questCriteria: { tr: string[]; en: string[] };
}

export const SKILL_QUEST_CATALOG: Record<string, LocalizedSkillQuestEntry> = {
  "java-core": {
    summary: {
      tr: "Maven/Gradle JVM mimarisi, Java 17/21 ve Kotlin mühendisliği.",
      en: "Maven/Gradle JVM architecture, Java 17/21, and Kotlin engineering.",
    },
    questBrief: {
      tr: "Tekrarlanabilir wrapper ve katı derleme ayarlarıyla Java 21 veya Kotlin Maven/Gradle servisi kur.",
      en: "Bootstrap a Java 21 or Kotlin Maven/Gradle service with reproducible wrappers and strict compilation.",
    },
    questCriteria: {
      tr: [
        "Java 21 veya Kotlin JVM hedefle",
        "Maven veya Gradle wrapper ekle",
        "JUnit 5 birim testleri yaz",
      ],
      en: [
        "Target Java 21 or Kotlin JVM",
        "Include Maven or Gradle wrapper",
        "Add JUnit 5 unit tests",
      ],
    },
  },
  "spring-boot": {
    summary: {
      tr: "Üretime hazır REST API, Actuator probları, Ktor ve katmanlı servisler.",
      en: "Production-ready REST APIs, Actuator probes, Ktor, and layered services.",
    },
    questBrief: {
      tr: "Actuator sağlık probları ve katı DTO validasyonu içeren Spring Boot 3 REST API kur.",
      en: "Build a production Spring Boot 3 or Ktor REST API exposing health probes and strict DTO validation.",
    },
    questCriteria: {
      tr: [
        "spring-boot-starter-web ve actuator ekle",
        "/actuator/health readiness ve liveness problarını aç",
        "Bean Validation ile istek gövdelerini doğrula",
      ],
      en: [
        "Configure web starter and Actuator health probes",
        "Expose /actuator/health readiness and liveness probes",
        "Validate request payloads with Bean Validation",
      ],
    },
  },
  "nodejs-backend": {
    summary: {
      tr: "Express, Fastify, Hono veya NestJS tabanlı sunucu tarafı API servisleri.",
      en: "Server-side API services built with Express, Fastify, Hono, or NestJS.",
    },
    questBrief: {
      tr: "Şema doğrulamalı ve temiz hata yönetimli bir Node.js HTTP servisi yayınla.",
      en: "Stand up a typed Node.js HTTP API (Express, Fastify, NestJS, or Hono) with schema validation.",
    },
    questCriteria: {
      tr: [
        "Express, Fastify veya NestJS ekle",
        "İstek gövdelerini Zod ile doğrula",
        "Health check endpoint'i sun",
      ],
      en: [
        "Add Express, Fastify, NestJS, or Hono",
        "Validate request payloads with Zod",
        "Expose a readiness health endpoint",
      ],
    },
  },
  "python-core": {
    summary: {
      tr: "Modern Python paketleme (pyproject.toml, requirements) ve tip güvenliği.",
      en: "Modern Python packaging (pyproject.toml, requirements) and type safety.",
    },
    questBrief: {
      tr: "pyproject.toml, tip ipuçları ve sabitlenmiş bağımlılıklarla temiz bir Python projesi yapılandır.",
      en: "Structure a clean Python project with pyproject.toml, type hints, and pinned dependencies.",
    },
    questCriteria: {
      tr: [
        "pyproject.toml içinde proje metaverilerini tanımla",
        "Çalışma zamanı ve geliştirme bağımlılıklarını sabitle",
        "pytest birim testleri ekle",
      ],
      en: [
        "Define project metadata in pyproject.toml",
        "Pin runtime and dev dependencies",
        "Add pytest unit tests",
      ],
    },
  },
  "python-web": {
    summary: {
      tr: "FastAPI, Django veya Flask ile yüksek verimli Python web servisleri.",
      en: "High-throughput Python web services with FastAPI, Django, or Flask.",
    },
    questBrief: {
      tr: "Pydantic doğrulamasıyla FastAPI, Django veya Flask tabanlı tip güvenli Python REST API yayınla.",
      en: "Ship a type-safe Python REST API using FastAPI, Django, or Flask with Pydantic validation.",
    },
    questCriteria: {
      tr: [
        "FastAPI, Django veya Flask yapılandır",
        "Pydantic istek/yanıt modellerini zorunlu kıl",
        "API uç noktaları için entegrasyon testleri yaz",
      ],
      en: [
        "Configure FastAPI, Django, or Flask",
        "Enforce Pydantic request/response models",
        "Write integration tests for API endpoints",
      ],
    },
  },
  "go-backend": {
    summary: {
      tr: "Eşzamanlı Go mikroservisleri ve HTTP framework'leri (Gin, Echo, Fiber, Chi).",
      en: "Concurrent Go microservices and HTTP frameworks (Gin, Echo, Fiber, Chi).",
    },
    questBrief: {
      tr: "go.mod, yapılandırılmış yönlendirme (Gin/Echo/Fiber/Chi) ve tablo tabanlı testlerle hızlı Go servisi geliştir.",
      en: "Build a fast Go service with go.mod, structured routing (Gin/Echo/Fiber/Chi), and table-driven tests.",
    },
    questCriteria: {
      tr: [
        "Go 1.22+ hedefleyen go.mod oluştur",
        "Graceful shutdown destekli HTTP sunucusu aç",
        "*_test.go test kapsamı ekle",
      ],
      en: [
        "Create go.mod targeting Go 1.22+",
        "Expose an HTTP server with graceful shutdown",
        "Add *_test.go table-driven test coverage",
      ],
    },
  },
  "dotnet-backend": {
    summary: {
      tr: "Modern .NET 8/9 ASP.NET Core Web API ve bağımlılık enjeksiyonu.",
      en: "Modern .NET 8/9 ASP.NET Core Web APIs and dependency injection.",
    },
    questBrief: {
      tr: "Tip güvenli minimal endpoint, sağlık kontrolleri ve xUnit testleriyle ASP.NET Core 8/9 API kur.",
      en: "Create an ASP.NET Core 8/9 API with typed minimal endpoints, health checks, and xUnit tests.",
    },
    questCriteria: {
      tr: [
        "net8.0 veya net9.0 Web SDK hedefle",
        "Health check ve OpenAPI yapılandır",
        "xUnit veya NUnit test projesi ekle",
      ],
      en: [
        "Target net8.0 or net9.0 Web SDK",
        "Configure health checks and OpenAPI",
        "Add an xUnit or NUnit test project",
      ],
    },
  },
  "rust-systems": {
    summary: {
      tr: "Bellek güvenli sistem programlama, sahiplik, eşzamanlılık ve asenkron çalışma ortamları (Tokio, Axum, Actix).",
      en: "Memory-safe systems programming, ownership, concurrency, and async runtimes (Tokio, Axum, Actix).",
    },
    questBrief: {
      tr: "Cargo, Tokio ve Axum veya Actix-web ile sıfır maliyetli asenkron bir Rust sistem servisi geliştir.",
      en: "Build a zero-cost async Rust systems service with Cargo, Tokio, and Axum or Actix-web.",
    },
    questCriteria: {
      tr: [
        "Cargo.toml içine Tokio + Axum/Actix-web ekle",
        "Sıfır clippy uyarısı zorunlu kıl",
        "cargo test entegrasyon kontrollerini ekle",
      ],
      en: [
        "Add Tokio + Axum/Actix-web to Cargo.toml",
        "Enforce zero clippy warnings",
        "Add cargo test integration checks",
      ],
    },
  },
  "graphql-grpc": {
    summary: {
      tr: "Şema odaklı GraphQL, Apollo, tRPC ve yüksek hızlı gRPC/Protobuf sözleşmeleri.",
      en: "Schema-first GraphQL, Apollo, tRPC, and high-speed gRPC/Protobuf contracts.",
    },
    questBrief: {
      tr: "Sıkı tip üretimiyle şema odaklı GraphQL, tRPC veya gRPC/Protobuf API sözleşmesi sun.",
      en: "Deliver a schema-first GraphQL, tRPC, or gRPC/Protobuf API contract with strict type generation.",
    },
    questCriteria: {
      tr: [
        "GraphQL, Apollo, tRPC veya gRPC bağımlılığı ekle",
        "Tip güvenli şema/proto sözleşmesi tanımla",
        "Resolver ve kontratları testlerle doğrula",
      ],
      en: [
        "Add GraphQL, Apollo, tRPC, or gRPC dependency",
        "Define a typed schema or proto contract",
        "Verify resolvers and contracts with tests",
      ],
    },
  },
  "api-security": {
    summary: {
      tr: "Çok dilli JWT/OAuth2/OIDC doğrulama, Helmet/CORS ve hız sınırlama.",
      en: "Polyglot JWT/OAuth2/OIDC validation, Helmet/CORS, and rate limiting.",
    },
    questBrief: {
      tr: "Durumsuz JWT/OAuth2 doğrulaması, IP/kullanıcı Rate Limiting ve sıkı CORS katmanı kur.",
      en: "Implement stateless JWT/OAuth2 validation, IP/user rate limiting, and a strict CORS layer.",
    },
    questCriteria: {
      tr: [
        "JWT/OAuth2 veya Spring Security/Helmet bağımlılığını ekle",
        "Açık CORS origin allowlist tanımla",
        "401/403/429 güvenlik sınır testleri yaz",
      ],
      en: [
        "Add JWT/OAuth2 or Spring Security/Helmet dependency",
        "Define an explicit CORS origin allowlist",
        "Write 401/403/429 security boundary tests",
      ],
    },
  },
  typescript: {
    summary: {
      tr: "Modern ES6+ JavaScript, bundler'lar (Vite/ESM) ve katı TypeScript disiplini.",
      en: "Modern ES6+ JavaScript, bundlers (Vite/ESM), and strict TypeScript discipline.",
    },
    questBrief: {
      tr: "Temiz ESM modülleri ve lint kurallarıyla modern ES6+ JavaScript veya strict TypeScript kod tabanı kur.",
      en: "Establish a modern ES6+ JavaScript or strict TypeScript codebase with clean ESM modules and linting.",
    },
    questCriteria: {
      tr: [
        "Modern ESM (\"type\": \"module\") veya Vite/bundler kurulumu yap",
        "Tip güvenliği bonusu için strict TypeScript (\"strict\": true) ekle",
        "lint ve typecheck/build komutlarını tanımla",
      ],
      en: [
        "Configure modern ESM (\"type\": \"module\") or Vite/bundler",
        "Enable strict TypeScript (\"strict\": true) for type-safety bonus",
        "Define lint and typecheck/build scripts",
      ],
    },
  },
  react: {
    summary: {
      tr: "Bileşen odaklı arayüz mühendisliği ve erişilebilir etkileşim.",
      en: "Component-driven UI engineering and accessible interaction design.",
    },
    questBrief: {
      tr: "Yükleme, boş ve hata durumlarını eksiksiz kapsayan erişilebilir bir React arayüzü inşa et.",
      en: "Build an accessible React interface covering loading, empty, and error states completely.",
    },
    questCriteria: {
      tr: [
        "Semantik HTML kontrolleri ve klavye erişimi sağla",
        "Loading, empty ve error durumlarını eksiksiz işle",
        "prefers-reduced-motion tercihine uy",
      ],
      en: [
        "Provide semantic HTML controls and keyboard navigation",
        "Handle loading, empty, and error states completely",
        "Respect prefers-reduced-motion preferences",
      ],
    },
  },
  nextjs: {
    summary: {
      tr: "Hibrit SSR/RSC mimarisi, route handler'lar ve standalone derleme.",
      en: "Hybrid SSR/RSC architecture, route handlers, and standalone builds.",
    },
    questBrief: {
      tr: "Standalone konteyner çıktısı ve sunucu route handler'ları ile Next.js App Router uygulaması geliştir.",
      en: "Build a Next.js App Router application with standalone container output and server route handlers.",
    },
    questCriteria: {
      tr: [
        "next/font tipografi yapılandırmasını kur",
        "output: 'standalone' ayarla",
        "next lint ve next build kontrollerini sıfır hatayla geçir",
      ],
      en: [
        "Configure next/font typography",
        "Set output: 'standalone'",
        "Pass next lint and next build with zero errors",
      ],
    },
  },
  "tailwind-css": {
    summary: {
      tr: "Tasarım token'ları, erişilebilir bileşenler ve duyarlı düzenler.",
      en: "Design tokens, accessible UI primitives, and responsive layouts.",
    },
    questBrief: {
      tr: "CSS değişken tabanlı Tailwind token sistemi ve özel hareket eğrileri tanımla.",
      en: "Define a CSS-variable-backed Tailwind token system and custom motion curves.",
    },
    questCriteria: {
      tr: [
        "Semantik renk token'ları ve 4.5:1 kontrast sağla",
        "Display, sans ve mono font değişkenlerini bağla",
        "Tek tip Lucide ikon seti kullan",
      ],
      en: [
        "Provide semantic color tokens with 4.5:1 contrast",
        "Wire display, sans, and mono font variables",
        "Use a consistent Lucide icon set",
      ],
    },
  },
  "vue-nuxt": {
    summary: {
      tr: "Vue 3 Composition API ve full-stack Nuxt web uygulamaları.",
      en: "Vue 3 Composition API and full-stack Nuxt web applications.",
    },
    questBrief: {
      tr: "Composition API ve modüler composable yapısıyla tip güvenli bir Vue 3 veya Nuxt uygulaması geliştir.",
      en: "Build a type-safe Vue 3 or Nuxt application using the Composition API and modular composables.",
    },
    questCriteria: {
      tr: [
        "TypeScript destekli Vue 3 veya Nuxt ekle",
        "Yeniden kullanılabilir composable fonksiyonları ayır",
        "Vitest bileşen testleri ekle",
      ],
      en: [
        "Add Vue 3 or Nuxt with TypeScript support",
        "Extract reusable composable functions",
        "Add Vitest component tests",
      ],
    },
  },
  angular: {
    summary: {
      tr: "Kurumsal Angular standalone bileşenleri, RxJS ve bağımlılık enjeksiyonu.",
      en: "Enterprise Angular standalone components, RxJS, and dependency injection.",
    },
    questBrief: {
      tr: "Standalone bileşenler, Signals/RxJS ve strict template ayarlarıyla modern bir Angular uygulaması kur.",
      en: "Set up a modern Angular app with standalone components, Signals/RxJS, and strict templates.",
    },
    questCriteria: {
      tr: [
        "@angular/core standalone mimarisini yapılandır",
        "tsconfig içinde strictTemplates etkinleştir",
        "Çekirdek servisleri birim testleriyle kapsa",
      ],
      en: [
        "Configure @angular/core standalone architecture",
        "Enable strictTemplates in tsconfig",
        "Cover core services with unit tests",
      ],
    },
  },
  svelte: {
    summary: {
      tr: "Derlenen reaktif Svelte arayüzleri ve SvelteKit sunucu odaklı mimari.",
      en: "Compiled reactive Svelte interfaces and SvelteKit server-first architecture.",
    },
    questBrief: {
      tr: "Sunucu load fonksiyonları ve aşamalı iyileştirme ile yalın bir Svelte / SvelteKit uygulaması yayınla.",
      en: "Ship a lean Svelte / SvelteKit app with server load functions and progressive enhancement.",
    },
    questCriteria: {
      tr: [
        "TypeScript destekli Svelte veya SvelteKit kur",
        "Veri yükleme için sunucu load fonksiyonları kullan",
        "CI içinde build ve typecheck doğrulaması ekle",
      ],
      en: [
        "Set up Svelte or SvelteKit with TypeScript",
        "Use server load functions for data fetching",
        "Add build and typecheck checks in CI",
      ],
    },
  },
  "state-data-layer": {
    summary: {
      tr: "İstemci önbellek ve durum yönetimi (TanStack Query, Redux Toolkit, Zustand, Pinia).",
      en: "Client cache and state management (TanStack Query, Redux Toolkit, Zustand, Pinia).",
    },
    questBrief: {
      tr: "TanStack Query, Redux Toolkit, Zustand veya Pinia ile sunucu durumunu ve önbelleği temiz yönet.",
      en: "Manage server state and caching cleanly with TanStack Query, Redux Toolkit, Zustand, or Pinia.",
    },
    questCriteria: {
      tr: [
        "TanStack Query, Zustand, Redux Toolkit veya Pinia entegre et",
        "Stale, error ve retry durumlarını eksiksiz işle",
        "Gereksiz ağ şelalelerini (waterfall) önle",
      ],
      en: [
        "Integrate TanStack Query, Zustand, Redux Toolkit, or Pinia",
        "Handle stale, error, and retry states cleanly",
        "Prevent unnecessary network waterfalls",
      ],
    },
  },
  "mobile-cross": {
    summary: {
      tr: "React Native, Expo veya Flutter ile çapraz platform mobil uygulamalar.",
      en: "Cross-platform mobile apps with React Native, Expo, or Flutter.",
    },
    questBrief: {
      tr: "React Native/Expo veya Flutter ile çevrimdışı dayanıklı çapraz platform mobil istemci geliştir.",
      en: "Build an offline-resilient cross-platform mobile client using React Native/Expo or Flutter.",
    },
    questCriteria: {
      tr: [
        "React Native/Expo veya Flutter pubspec.yaml yapılandır",
        "Navigasyon ve durum katmanını temiz ayır",
        "Widget veya bileşen testleri ekle",
      ],
      en: [
        "Configure React Native/Expo or Flutter pubspec.yaml",
        "Separate navigation and state layers cleanly",
        "Add widget or component tests",
      ],
    },
  },
  postgresql: {
    summary: {
      tr: "PostgreSQL, MySQL, SQLite ve tipli ORM'ler (JPA, Prisma, Drizzle, EF Core, SQLAlchemy).",
      en: "PostgreSQL, MySQL, SQLite, and typed ORMs (JPA, Prisma, Drizzle, EF Core, SQLAlchemy).",
    },
    questBrief: {
      tr: "PostgreSQL üzerinde parametreli sorgular ve şema disiplini ile kalıcılık sağla.",
      en: "Persist data on PostgreSQL with parameterized queries and strict schema discipline.",
    },
    questCriteria: {
      tr: [
        "PostgreSQL sürücüsü ve JPA/Prisma bağla",
        "Üretimde open-in-view kapat",
        "Testcontainers ile sorguları doğrula",
      ],
      en: [
        "Wire PostgreSQL driver and JPA/Prisma",
        "Disable open-in-view in production",
        "Verify queries with Testcontainers",
      ],
    },
  },
  mongodb: {
    summary: {
      tr: "Esnek JSON/DAG doküman kalıcılığı, Mongoose/ODM ve indeksleme.",
      en: "Flexible JSON/DAG document persistence, Mongoose/ODM, and indexing.",
    },
    questBrief: {
      tr: "Ağaç/DAG anlık görüntülerini MongoDB koleksiyonlarında indekslenmiş anahtarlarla sakla.",
      en: "Store tree/DAG snapshots in MongoDB collections with indexed lookup keys.",
    },
    questCriteria: {
      tr: [
        "spring-boot-starter-data-mongodb ekle",
        "Kanonikal arama anahtarını indeksle",
        "İç içe DAG dokümanlarını kaydet ve oku",
      ],
      en: [
        "Add MongoDB driver or Mongoose/Spring Data",
        "Index canonical lookup keys",
        "Persist and query nested DAG documents",
      ],
    },
  },
  redis: {
    summary: {
      tr: "Düşük gecikmeli önbellek, dağıtık hız sınır sayaçları ve pub/sub.",
      en: "Low-latency caching, distributed rate-limit counters, and pub/sub.",
    },
    questBrief: {
      tr: "Atomik dağıtık rate-limit sayaçları ve sıcak profil önbelleği için Redis entegre et.",
      en: "Integrate Redis for atomic distributed rate-limit counters and hot profile caching.",
    },
    questCriteria: {
      tr: [
        "Spring Data Redis veya ioredis ekle",
        "TTL bağlı atomik sayaç işlemleri uygula",
        "Önbellek kesintisinde güvenli fallback sağla",
      ],
      en: [
        "Add Spring Data Redis or ioredis",
        "Implement atomic TTL-backed counter operations",
        "Provide safe fallback when cache is unavailable",
      ],
    },
  },
  "apache-kafka": {
    summary: {
      tr: "Apache Kafka, RabbitMQ, NATS veya BullMQ ile olay güdümlü akışlar.",
      en: "Event-driven streams with Apache Kafka, RabbitMQ, NATS, or BullMQ.",
    },
    questBrief: {
      tr: "KRaft modunda Apache Kafka ile domain event yayınlayıcı ve idempotent tüketici kur.",
      en: "Build a domain event publisher and idempotent consumer on KRaft-mode Apache Kafka.",
    },
    questCriteria: {
      tr: [
        "spring-kafka bağımlılığını ekle",
        "Kullanıcı anahtarlı domain event yayınla",
        "EmbeddedKafka ile idempotency testi geçir",
      ],
      en: [
        "Add Kafka/broker client dependency",
        "Publish user-keyed domain events",
        "Pass idempotency tests with EmbeddedKafka",
      ],
    },
  },
  "search-vector-db": {
    summary: {
      tr: "Elasticsearch, OpenSearch, pgvector, Qdrant veya Pinecone ile arama/vektör indeksleme.",
      en: "Full-text and vector indexing with Elasticsearch, OpenSearch, pgvector, Qdrant, or Pinecone.",
    },
    questBrief: {
      tr: "Elasticsearch, OpenSearch, pgvector, Qdrant veya Pinecone ile tam metin veya vektör arama katmanı kur.",
      en: "Build a full-text or vector search layer with Elasticsearch, OpenSearch, pgvector, Qdrant, or Pinecone.",
    },
    questCriteria: {
      tr: [
        "Elasticsearch, OpenSearch, pgvector, Qdrant veya Pinecone istemcisi ekle",
        "Açık indeks eşlemeleri veya vektör boyutları tanımla",
        "Arama alaka düzeyi test senaryoları yaz",
      ],
      en: [
        "Add Elasticsearch, OpenSearch, pgvector, Qdrant, or Pinecone client",
        "Define explicit index mappings or vector dimensions",
        "Write search relevance test cases",
      ],
    },
  },
  docker: {
    summary: {
      tr: "Çok aşamalı build, root olmayan imajlar ve Compose orkestrasyonu.",
      en: "Multi-stage builds, non-root images, and Compose orchestration.",
    },
    questBrief: {
      tr: "Root olmayan kullanıcıyla çalışan çok aşamalı (multi-stage) Dockerfile ile uygulamanı paketle.",
      en: "Package your application with a multi-stage Dockerfile running as a non-root user.",
    },
    questCriteria: {
      tr: [
        "Çok aşamalı FROM ... AS build/runtime yapısı kullan",
        "Özel bir non-root USER tanımla",
        "Slim, alpine veya distroless taban imajı seç",
      ],
      en: [
        "Use a multi-stage FROM ... AS build/runtime structure",
        "Define a dedicated non-root USER",
        "Choose a slim, alpine, or distroless base image",
      ],
    },
  },
  kubernetes: {
    summary: {
      tr: "Deployment, Service, sağlık probları, güvenlik bağlamı ve HPA.",
      en: "Deployment, Service, health probes, security context, and HPA.",
    },
    questBrief: {
      tr: "Sağlık probları, root olmayan güvenlik bağlamı ve HPA içeren Kubernetes manifestleri yaz.",
      en: "Author Kubernetes manifests with health probes, non-root security context, and HPA.",
    },
    questCriteria: {
      tr: [
        "readinessProbe ve livenessProbe tanımla",
        "runAsNonRoot ve capabilities drop ALL uygula",
        "autoscaling/v2 HorizontalPodAutoscaler ekle",
      ],
      en: [
        "Define readinessProbe and livenessProbe",
        "Enforce runAsNonRoot and drop ALL capabilities",
        "Add autoscaling/v2 HorizontalPodAutoscaler",
      ],
    },
  },
  terraform: {
    summary: {
      tr: "Terraform, OpenTofu veya Pulumi ile bildirimsel bulut altyapısı.",
      en: "Declarative cloud infrastructure with Terraform, OpenTofu, or Pulumi.",
    },
    questBrief: {
      tr: "Sürüm sabitli sağlayıcılar, değişken doğrulama ve çıktılarla Terraform IaC katmanı kur.",
      en: "Build a Terraform IaC layer with pinned providers, variable validation, and outputs.",
    },
    questCriteria: {
      tr: [
        "required_version ve provider sürüm kısıtı tanımla",
        "Değişkenlere validation blokları ekle",
        "Kaynak ARN/adlarını outputs.tf ile dışa aktar",
      ],
      en: [
        "Pin required_version and provider versions",
        "Add validation blocks to input variables",
        "Export resource ARNs/names via outputs.tf",
      ],
    },
  },
  "aws-cloud": {
    summary: {
      tr: "AWS SDK, şifreli S3, Presigned URL ve en az yetkili IAM.",
      en: "AWS SDK, encrypted S3, Presigned URLs, and least-privilege IAM.",
    },
    questBrief: {
      tr: "Public Access Block, SSE şifreleme, TLS zorunluluğu ve en az yetkili IAM ile S3 kur.",
      en: "Configure S3 with Public Access Block, SSE encryption, TLS enforcement, and least-privilege IAM.",
    },
    questCriteria: {
      tr: [
        "4 Public Access Block bayrağını true yap",
        "SSE-S3 ve DenyInsecureTransport politikası ekle",
        "IAM yetkisini yalnızca ilgili bucket ARN'i ile sınırla",
      ],
      en: [
        "Enable all 4 Public Access Block flags",
        "Add SSE-S3 and DenyInsecureTransport policy",
        "Scope IAM permissions strictly to the target bucket ARN",
      ],
    },
  },
  "gcp-azure-cloud": {
    summary: {
      tr: "Google Cloud Platform ve Microsoft Azure SDK/IaC kaynak yönetimi.",
      en: "Google Cloud Platform and Microsoft Azure SDK/IaC resource management.",
    },
    questBrief: {
      tr: "En az yetkili IAM ve IaC ile Google Cloud Platform veya Microsoft Azure servislerini entegre et.",
      en: "Integrate Google Cloud Platform or Microsoft Azure services using least-privilege IAM and IaC.",
    },
    questCriteria: {
      tr: [
        "GCP veya Azure SDK / Terraform sağlayıcısını yapılandır",
        "Workload Identity veya Managed Identity kimlik doğrulaması kullan",
        "Şifreli depolama veya bilgi işlem kaynaklarını bildirimsel tanımla",
      ],
      en: [
        "Configure GCP or Azure SDK / Terraform provider",
        "Use Workload Identity or Managed Identity authentication",
        "Declare encrypted storage or compute resources",
      ],
    },
  },
  "github-actions": {
    summary: {
      tr: "GitHub Actions ve GitLab CI ile otomatik build, lint ve dağıtım hatları.",
      en: "Automated build, lint, and deploy pipelines with GitHub Actions and GitLab CI.",
    },
    questBrief: {
      tr: "Her PR üzerinde test, lint ve üretim derlemesini otomatik doğrulayan CI boru hattı kur.",
      en: "Set up a CI pipeline that automatically verifies tests, lint, and production builds on every PR.",
    },
    questCriteria: {
      tr: [
        ".github/workflows/ altında CI akışı tanımla",
        "En az yetkili GITHUB_TOKEN izinleri ver",
        "Build ve test kapılarını zorunlu tut",
      ],
      en: [
        "Define CI workflow under .github/workflows/",
        "Grant least-privilege GITHUB_TOKEN permissions",
        "Enforce build and test quality gates",
      ],
    },
  },
  "automated-testing": {
    summary: {
      tr: "JUnit/Testcontainers, Vitest/Playwright, pytest, go test ve xUnit test paketleri.",
      en: "JUnit/Testcontainers, Vitest/Playwright, pytest, go test, and xUnit test suites.",
    },
    questBrief: {
      tr: "CI boru hattına bağlı birim, MockMvc ve Testcontainers entegrasyon test paketi kur.",
      en: "Build a unit, MockMvc, and Testcontainers integration test suite wired into CI.",
    },
    questCriteria: {
      tr: [
        "Testcontainers veya Playwright/Vitest ekle",
        "CI içinde testleri otomatik koştur",
        "Hata ve güvenlik sınırlarını test et",
      ],
      en: [
        "Add Testcontainers or Playwright/Vitest",
        "Run tests automatically inside CI",
        "Test error paths and security boundaries",
      ],
    },
  },
  "ai-ml-core": {
    summary: {
      tr: "PyTorch, TensorFlow, JAX, scikit-learn, Keras ve XGBoost ile model eğitimi ve çıkarım.",
      en: "Model training and inference with PyTorch, TensorFlow, JAX, scikit-learn, Keras, and XGBoost.",
    },
    questBrief: {
      tr: "PyTorch, TensorFlow, JAX veya scikit-learn ile tekrarlanabilir bir ML modeli eğit, değerlendir ve dışa aktar.",
      en: "Train, evaluate, and export a reproducible ML model using PyTorch, TensorFlow, JAX, or scikit-learn.",
    },
    questCriteria: {
      tr: [
        "Bir ML çerçevesi bağımlılığı ekle (PyTorch/TensorFlow/JAX/scikit-learn)",
        "Eğitim ve değerlendirme metriklerini tekrarlanabilir biçimde kaydet",
        "Çıkarım kodunu birim testleriyle birlikte yayınla",
      ],
      en: [
        "Add an ML framework dependency (PyTorch/TensorFlow/JAX/scikit-learn)",
        "Track reproducible training and evaluation metrics",
        "Ship inference code with unit tests",
      ],
    },
  },
  "llm-genai": {
    summary: {
      tr: "Transformers, LangChain, LlamaIndex, OpenAI/Anthropic SDK'ları, vLLM ve Ollama ile LLM uygulamaları.",
      en: "LLM applications with Transformers, LangChain, LlamaIndex, OpenAI/Anthropic SDKs, vLLM, and Ollama.",
    },
    questBrief: {
      tr: "Prompt şablonları, retrieval destekli bağlam ve güvenli çıktı doğrulamasıyla bir LLM uygulaması geliştir.",
      en: "Build an LLM application with prompt templates, retrieval grounding, and safe output validation.",
    },
    questCriteria: {
      tr: [
        "LLM SDK veya Transformers/LangChain yığınını entegre et",
        "Prompt'ları retrieval ve açık bağlam sınırlarıyla besle",
        "Prompt/çıktı güvenlik kuralları için testler ekle",
      ],
      en: [
        "Integrate an LLM SDK or Transformers/LangChain stack",
        "Ground prompts with retrieval and explicit context limits",
        "Add tests for prompt/output guardrails",
      ],
    },
  },
  "mlops-serving": {
    summary: {
      tr: "MLflow, W&B, DVC, ONNX Runtime, Ray, BentoML ve Triton ile deney takibi, pipeline ve model servisi.",
      en: "Experiment tracking, pipelines, and model serving with MLflow, W&B, DVC, ONNX Runtime, Ray, BentoML, and Triton.",
    },
    questBrief: {
      tr: "Bir modeli MLOps araçlarıyla paketle, takip et ve izlenen bir çıkarım uç noktası arkasında sun.",
      en: "Package, track, and serve a model behind a monitored inference endpoint using MLOps tooling.",
    },
    questCriteria: {
      tr: [
        "MLflow, W&B veya DVC ile deneyleri takip et",
        "Modeli ONNX'e aktar veya BentoML/Triton ile sun",
        "Çıkarım servisine gecikme ve sağlık kontrolleri ekle",
      ],
      en: [
        "Track experiments with MLflow, W&B, or DVC",
        "Export the model to ONNX or serve via BentoML/Triton",
        "Add latency and health checks for the inference service",
      ],
    },
  },
  "embedded-c": {
    summary: {
      tr: "PlatformIO, Arduino, ESP-IDF, STM32, AVR ve C/C++ araç zincirleriyle çıplak metal ve HAL firmware.",
      en: "Bare-metal and HAL firmware with PlatformIO, Arduino, ESP-IDF, STM32, AVR, and C/C++ toolchains.",
    },
    questBrief: {
      tr: "PlatformIO, ESP-IDF, STM32 veya Arduino ile çıplak metal veya HAL tabanlı bir firmware projesi geliştir.",
      en: "Build a bare-metal or HAL firmware project with PlatformIO, ESP-IDF, STM32, or Arduino.",
    },
    questCriteria: {
      tr: [
        "Hedef geliştirme kartı ve firmware çerçevesini yapılandır",
        "GPIO/çevre birimi sürücü mantığını ana döngüden ayır",
        "Host tarafı veya donanım döngüsünde birim testleri ekle",
      ],
      en: [
        "Configure an embedded target board and framework",
        "Implement GPIO/peripheral driver logic outside the main loop",
        "Add host-side or hardware-in-the-loop unit tests",
      ],
    },
  },
  "embedded-rtos": {
    summary: {
      tr: "FreeRTOS, Zephyr, ESP-IDF, RT-Thread, NuttX ve CMSIS-RTOS ile gerçek zamanlı firmware.",
      en: "Real-time firmware with FreeRTOS, Zephyr, ESP-IDF, RT-Thread, NuttX, and CMSIS-RTOS.",
    },
    questBrief: {
      tr: "FreeRTOS, Zephyr veya ESP-IDF üzerinde deterministik zamanlamalı çok görevli bir firmware uygulaması tasarla.",
      en: "Design a multitasking firmware application on FreeRTOS, Zephyr, or ESP-IDF with deterministic timing.",
    },
    questCriteria: {
      tr: [
        "Sınırlı önceliklerle en az iki RTOS görevi oluştur",
        "Meşgul bekleme yerine kuyruk/semafor kullan",
        "Yığın yüksek su izini ve watchdog güvenliğini ölç",
      ],
      en: [
        "Create at least two RTOS tasks with bounded priorities",
        "Use queues/semaphores instead of busy-wait loops",
        "Measure stack high-water marks and watchdog safety",
      ],
    },
  },
  "embedded-rust": {
    summary: {
      tr: "embedded-hal, cortex-m, Embassy, RTIC, ESP-HAL ve probe-rs ile bellek güvenli firmware.",
      en: "Memory-safe firmware with embedded-hal, cortex-m, Embassy, RTIC, ESP-HAL, and probe-rs.",
    },
    questBrief: {
      tr: "embedded-hal, cortex-m, Embassy veya RTIC ile no_std bir embedded Rust firmware geliştir.",
      en: "Develop a no_std embedded Rust firmware using embedded-hal, cortex-m, Embassy, or RTIC.",
    },
    questCriteria: {
      tr: [
        "Embedded hedef ve no_std çalışma ortamını yapılandır",
        "embedded-hal trait'leri üzerinden bir çevre birimini sür",
        "defmt/probe-rs tanılaması veya testler ekle",
      ],
      en: [
        "Configure an embedded target and no_std runtime",
        "Drive a peripheral through embedded-hal traits",
        "Add defmt/probe-rs diagnostics or tests",
      ],
    },
  },
  "c-cpp-systems": {
    summary: {
      tr: "CMake, Make, Meson, Bazel ve C/C++ araç zincirleriyle düşük seviyeli sistem kodları.",
      en: "Native systems code with CMake, Make, Meson, Bazel, C/C++ toolchains, and low-level craft.",
    },
    questBrief: {
      tr: "CMake veya Meson, katı uyarılar ve sanitizer'larla taşınabilir bir C/C++ sistem aracı geliştir.",
      en: "Build a portable C/C++ systems utility with CMake or Meson, strict warnings, and sanitizers.",
    },
    questCriteria: {
      tr: [
        "Katı uyarılarla CMake/Meson/Make derlemesi yapılandır",
        "Net sahiplik kurallarıyla bellek yönetimini güvenceye al",
        "CI içinde ASan/UBSan testlerini etkinleştir",
      ],
      en: [
        "Configure a CMake/Meson/Make build with strict warnings",
        "Manage memory safely with clear ownership rules",
        "Enable ASan/UBSan tests in CI",
      ],
    },
  },
  "linux-kernel-ebpf": {
    summary: {
      tr: "Linux kernel modülleri, eBPF gözlemlenebilirliği, POSIX sistem çağrıları ve io_uring.",
      en: "Linux kernel modules, eBPF observability, POSIX system calls, io_uring, and low-level daemons.",
    },
    questBrief: {
      tr: "Gerçek kernel olaylarını güvenli biçimde inceleyen bir Linux kernel modülü veya eBPF izleyici yaz.",
      en: "Write a Linux kernel module or eBPF tracer that inspects real kernel events safely.",
    },
    questCriteria: {
      tr: [
        "Yüklenebilir bir kernel modülü veya libbpf programı uygula",
        "Kernel bağlamında bloklayan işlemlerden kaçın ve sınırları doğrula",
        "Tekrarlanabilir bir test veya izleme demosu sağla",
      ],
      en: [
        "Implement a loadable kernel module or libbpf program",
        "Avoid blocking operations and validate bounds in kernel context",
        "Provide a reproducible test or trace demonstration",
      ],
    },
  },
  "zig-asm-wasm": {
    summary: {
      tr: "Zig, assembly (.s/.asm), linker script'leri ve WebAssembly hedefleriyle düşük seviyeli geliştirme.",
      en: "Low-level builds with Zig, assembly (.s/.asm), linker scripts, and WebAssembly targets.",
    },
    questBrief: {
      tr: "Zig, assembly veya WebAssembly ile tekrarlanabilir derlemeye sahip düşük seviyeli bir araç yayınla.",
      en: "Ship a low-level utility using Zig, assembly, or WebAssembly with a reproducible build.",
    },
    questCriteria: {
      tr: [
        "Zig veya WebAssembly hedef derlemesini yapılandır",
        "Performans kritik bir rutin veya bellek düzeni uygula",
        "Dışa aktarılan davranış için otomatik testler ekle",
      ],
      en: [
        "Configure a Zig or WebAssembly target build",
        "Implement a performance-critical routine or memory layout",
        "Add automated tests for exported behavior",
      ],
    },
  },
};

export function getLocalizedSkillSummary(
  skillId: string,
  fallback: string,
  locale: Locale
): string {
  return SKILL_QUEST_CATALOG[skillId]?.summary[locale] ?? fallback;
}

export function getLocalizedQuestBrief(
  targetSkillId: string,
  fallback: string,
  locale: Locale
): string {
  return SKILL_QUEST_CATALOG[targetSkillId]?.questBrief[locale] ?? fallback;
}

export function getLocalizedQuestCriteria(
  targetSkillId: string,
  fallback: string[],
  locale: Locale
): string[] {
  return SKILL_QUEST_CATALOG[targetSkillId]?.questCriteria[locale] ?? fallback;
}
