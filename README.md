<div align="center">

# 🦆 Duck Pop — Phygital 3D Collectibles & NFC Platform

# www.duckpop.com.br

**3D-Printed Collectibles Authenticated via NFC with Interactive 3D Viewer & Digital Shelf**  
*Plataforma Phygital de Colecionáveis 3D com Chip NFC, Visualizador 3D Interativo e Estante Digital*

<p>
  <img src="https://img.shields.io/badge/Next.js-000000?style=for-the-badge&logo=nextdotjs&logoColor=white" alt="Next.js" />
  <img src="https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Flutter_Mobile-02569B?style=for-the-badge&logo=flutter&logoColor=white" alt="Flutter" />
  <img src="https://img.shields.io/badge/Firebase-FFCA28?style=for-the-badge&logo=firebase&logoColor=black" alt="Firebase" />
  <img src="https://img.shields.io/badge/Vitest-6E9F18?style=for-the-badge&logo=vitest&logoColor=white" alt="Vitest" />
</p>

> 🔒 **Architecture & Case Study Showcase** — Commercial source code is maintained in a private repository.  
> *Repositório de Vitrine & Arquitetura — O código-fonte comercial é mantido em repositório privado.*

</div>

---

## 🇺🇸 Overview & Key Features | 🇧🇷 Visão Geral & Funcionalidades

<table>
  <tr>
    <td width="50%" valign="top">
      <h3>🇺🇸 English</h3>
      <p><strong>Duck Pop</strong> bridges physical 3D-printed collectibles and digital ownership. Each physical collectible carries a unique embedded <strong>NFC chip</strong> tied to an interactive 3D digital twin and verified collector account.</p>
      <ul>
        <li><strong>NFC Tag Verification:</strong> Tap-to-verify authenticity and link physical collectibles to a user's account.</li>
        <li><strong>Interactive 3D Viewer:</strong> Real-time 3D model inspection directly in the browser and mobile companion app.</li>
        <li><strong>Digital Collector's Shelf:</strong> Curated showcase of owned editions, rarity tiers, and collection progress.</li>
        <li><strong>Store &amp; Admin Backoffice:</strong> Full catalog management, edition releases, and inventory administration.</li>
        <li><strong>Quality &amp; Emulator Suite:</strong> Automated unit, security rules, and Cloud Functions testing against Firebase Emulators with Vitest.</li>
      </ul>
    </td>
    <td width="50%" valign="top">
      <h3>🇧🇷 Português</h3>
      <p>A <strong>Duck Pop</strong> conecta colecionáveis físicos impressos em 3D à posse digital verificada. Cada peça possui um <strong>chip NFC exclusivo</strong> vinculado ao seu modelo 3D interativo e à conta do colecionador.</p>
      <ul>
        <li><strong>Autenticação via NFC:</strong> Leitura do chip físico para validar autenticidade e vincular propriedade digital.</li>
        <li><strong>Visualizador 3D Interativo:</strong> Inspeção em tempo real do modelo 3D de cada edição no navegador e mobile.</li>
        <li><strong>Estante Digital:</strong> Galeria personalizada com edições conquistadas, categorias e raridades.</li>
        <li><strong>Loja &amp; Painel Admin:</strong> Gestão completa de edições, catálogo, estoque e colecionadores.</li>
        <li><strong>Testes Automatizados:</strong> Suíte completa com Vitest + Firebase Emulators validando regras do Firestore, Storage, Auth e Functions.</li>
      </ul>
    </td>
  </tr>
</table>

---

## 🏗️ System Architecture • Arquitetura do Sistema

```mermaid
flowchart LR
    NFC["Physical 3D Collectible\n(Embedded NFC Tag)"] --> APP["Web (Next.js / TS)\n& Mobile Companion (Flutter)"]

    subgraph Platform["Duck Pop Cloud Platform"]
        AUTH["Firebase Auth"]
        FN["Cloud Functions\n(NFC Claim & Validation)"]
        DB[("Firestore\n(Editions, Owners & Store)")]
        ST[("Cloud Storage\n(3D Assets & Media)")]
    end

    APP --> AUTH
    APP --> FN
    FN --> DB
    APP --> ST
```

---

## 🛠️ Tech Stack

| Layer | Technologies |
| :--- | :--- |
| **Web Frontend** | Next.js (App Router), TypeScript, Interactive 3D Rendering, Responsive CSS |
| **Mobile Companion** | Flutter & Dart (NFC hardware scanning & mobile shelf) |
| **Backend & Hosting** | Firebase App Hosting, Cloud Functions, Firestore, Cloud Storage, Security Rules |
| **Testing & Tooling** | Vitest, Testing Library, Firebase Local Emulator Suite, ESLint, Prettier |

---

<div align="center">
  <sub>Developed by <a href="https://github.com/ImDaviMarques">Davi Marques</a></sub>
</div>
