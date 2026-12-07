# Mecanoo Lyon — mecanolyon.fr

Site **100 % statique** (HTML / CSS / JS) pour *Mecanoo Lyon*, électronique automobile
et diagnostic à Lyon : diagnostic valise OBD, clonage ECU/BSI, reprogrammation Stage 1
& Éthanol E85, solutions anti-pollution (FAP / EGR / AdBlue), réparation de bloc ABS,
mécanique & entretien, carrosserie &amp; peinture en cabine (four), devis photo WhatsApp, duplication de clé, suppression d'options et hub de guides.

> **Pas de backend.** Aucun Node.js, Express, Python à l'exécution, ni base de données.
> Le site est composé de fichiers statiques servis tels quels.

---

## Stack

| | |
|---|---|
| Front | HTML statique, CSS, JavaScript (vanilla) |
| CSS | **Tailwind compilé en statique** (`assets/tailwind.css`) — plus de CDN JIT |
| Icônes | **Sprite SVG local** (`assets/icons.svg`, 70 icônes Lucide) — sans JS |
| Hébergement | **GitHub Pages** |
| Domaine | `mecanolyon.fr` — déclaré par le fichier `CNAME` |
| Générateur | `generate-services.py` — Python 3, **stdlib seule**, aucune dépendance |
| Conteneur *(optionnel)* | `nginx:alpine` pour un aperçu local |

---

## Arborescence

```
mecanolyon/
├── index.html                    # Accueil
├── service-abs.html              # Réparation bloc ABS
├── service-mecanique-entretien.html  # Mécanique & entretien (Lyon / 69 / 01)
├── service-carrosserie-devis-photo.html  # Carrosserie & peinture en cabine (four), devis photo WhatsApp
├── service-diagnostic.html       # Diagnostic électronique (pilier)
├── service-ecu-clonage.html      # Clonage / programmation ECU-BSI
├── service-reprogrammation.html  # Reprog Stage 1 & Éthanol E85 (hub)
├── service-stage1.html           # Reprog Stage 1
├── service-flexfuel.html         # Conversion éthanol E85
├── service-antipollution.html    # Anti-pollution FAP/EGR/AdBlue (hub)
├── service-fap.html              # Suppression FAP/DPF
├── service-egr.html              # Suppression vanne EGR
├── service-adblue.html           # Dépannage / suppression AdBlue
├── service-immo-off.html         # Suppression d'immobiliseur
├── service-cle-voiture.html      # Duplication / programmation de clé
├── service-suppression-options.html  # Codage & désactivation d'options
├── actualites.html               # Guides & nouveautés (hub éditorial)
├── zone-intervention.html        # Zone d'intervention (Rhône / métropole lyonnaise)
├── thank-you.html                # Page de remerciement (noindex)
├── services/                     # Section « Clés & électronique » (URL propres)
│   ├── index.html                # Hub « Services clés auto & électronique »
│   ├── reproduction-cles-auto/index.html
│   ├── perte-totale-cles-lyon/index.html
│   ├── ouverture-vehicule-sans-cle/index.html
│   └── programmation-electronique-ecu/index.html
│
├── sitemap.xml                   # Sitemap (26 URL indexables)
├── robots.txt                    # + directive Sitemap
├── CNAME                         # Domaine personnalisé GitHub Pages
│
├── partials/                     # Composants partagés (markup unique)
│   └── navbar.html               # ⚠️ Source unique de la nav — éditez ICI
│
├── images/                       # Images référencées par les balises <img> / og:image
│   ├── seo-reparation-voiture-lyon_1.jpg   # générique (diagnostic / zone / accueil)
│   ├── service_mecanique.jpg               # pôle mécanique   (1344×756)
│   ├── service_carrosserie.jpg             # pôle carrosserie (cabine de peinture)
│   ├── service_cles.jpg                    # pôle clés auto
│   ├── service_electronique.jpg            # pôle électronique & calculateurs
│   └── carrosserie/                        # galerie de réalisations + vidéo
├── assets/                       # Scripts et assets partagés
│   ├── canonical-host.js         # Redirige www → domaine canonique
│   ├── nav.js                    # Dropdown « Nos services » + menu mobile
│   ├── tailwind.css              # ⚠️ CSS Tailwind compilé (artefact — ne pas éditer)
│   ├── tailwind.src.css          # Source (@tailwind base/components/utilities)
│   └── icons.svg                 # ⚠️ Sprite des 69 icônes Lucide (artefact)
├── tailwind.config.js            # Thème Tailwind (couleurs racing/ink) pour la compilation
│
├── generate-services.py          # ⚠️ Source de vérité des pages service-*.html
│                                 #    + des pages services/ (hub + 4 clés auto)
│                                 #    + injecte partials/navbar.html (sync_nav_pages)
├── .agent/                       # Configuration des agents (ignorée par git)
│
├── Dockerfile / nginx.conf / docker-compose.yml   # Aperçu local optionnel
├── .dockerignore / .gitignore
└── README.md
```

> **Pourquoi les HTML sont-ils à la racine ?** GitHub Pages ne réécrit pas les chemins
> ni ne sert de sous-dossier type `public/`. `index.html`, `sitemap.xml`, `robots.txt`
> et `CNAME` doivent rester à la racine pour que le site soit servi correctement.

---

## Lancer en local

Aucune dépendance à installer — ouvrez simplement le site :

```bash
python3 -m http.server 8080
# → http://localhost:8080
```

Ou via Docker Compose (nginx sur le port 8080) :

```bash
docker compose up --build
# → http://localhost:8080
```

### Régénérer les pages `service-*.html` et `services/`

Les pages de service et la section `services/` sont **générées**. Toute
modification manuelle dessus sera écrasée à la prochaine exécution : passez
toujours par `generate-services.py`.

```bash
python3 generate-services.py
```

- Modifiez les données / textes dans la table `SERVICES` (pages `service-*.html`),
  `KEY_SERVICES` (4 pages `services/<slug>/`) et `HUB` (hub `services/index.html`).
- Le script est **idempotent** : relancer ne change rien si les données n'ont pas bougé.
- **Visuels de héros** : le dictionnaire `HERO_IMAGES` (`slug → (fichier,
  largeur, hauteur)`) associe chaque page à l'image de **sa** famille
  (mécanique / carrosserie / clés / électronique) ; `DEFAULT_HERO_IMAGE` est le
  repli générique. Source unique → plus la même photo répétée sur tout le site.
  Les fichiers sont en `.jpg` **ASCII** : nginx n'expose pas l'extension
  `.jfif` et l'en-tête `X-Content-Type-Options: nosniff` en bloque l'affichage.
- **Routage** : les pages `services/<slug>/index.html` permettent des URL propres
  (`https://mecanolyon.fr/services/…`) compatibles GitHub Pages **et** nginx
  (`try_files $uri $uri/ $uri.html`). Les liens internes de ces pages sont
  préfixés via le token `prefix` (`""` à la racine, `"/"` sous `services/`).
- Après ajout d'une page, ajoutez-la aussi dans `sitemap.xml`.

### Compiler les assets (CSS Tailwind + icônes)

`assets/tailwind.css` et `assets/icons.svg` sont des **artefacts versionnés** :
GitHub Pages les sert tels quels, sans étape de build. Ils ne se régénèrent que
si vous changez le thème ou le jeu d'icônes — sinon, aucune action n'est requise.

**CSS** — Tailwind compilé en statique (plus de `cdn.tailwindcss.com`, qui était
un script bloquant exécutant le compilateur JIT dans le navigateur) :

```bash
# 1. Télécharger le binaire standalone (sans Node) — une seule fois
curl -sL -o /tmp/tailwind \
  https://github.com/tailwindlabs/tailwindcss/releases/download/v3.4.17/tailwindcss-linux-x64
chmod +x /tmp/tailwind

# 2. Compiler (minifié) depuis les sources
/tmp/tailwind build -c tailwind.config.js \
  -i assets/tailwind.src.css -o assets/tailwind.css --minify
```

Le `content` de `tailwind.config.js` scanne **toutes** les pages (`./ *.html`,
`./services/**/*.html`, `./assets/*.js`) : chaque classe utilisée est émise, la
purge ne peut rien éliminer à tort. Après avoir ajouté une classe dans le HTML,
recompilez pour qu'elle existe dans le CSS.

**Icônes** — sprite SVG local, remplaçant `unpkg.com/lucide@latest` (requête
tierce non versionnée) et l'exécution JS de `createIcons()` sur ~1 800 nœuds :

- Chaque icône est un `<symbol id="nom">` dans `assets/icons.svg`, référencée par
  `<svg class="…"><use href="/assets/icons.svg#nom"></use></svg>`.
- `currentColor` hérite du contexte : les icônes suivent la couleur du texte
  (`text-racing`, etc.) sans CSS dédiée. Zéro JS, zéro requête tierce, zéro CLS.
- Pour ajouter une icône : récupérez son SVG sur `lucide-static`, ajoutez un
  `<symbol>` (viewBox `0 0 24 24`, `fill="none" stroke="currentColor"
  stroke-width="2" stroke-linecap/linejoin="round"`), et référencez-le par `<use>`.
  Toutes les icônes utilisées dans le site doivent exister dans ce sprite.

---

## Composant de navigation (`partials/navbar.html`)

La nav existe **à un seul endroit** : `partials/navbar.html`. Elle est injectée à
la génération dans **toutes** les pages :

| Cible | Mécanisme |
|---|---|
| `service-*.html` (générées) | `render_nav(active)` dans `generate-services.py` |
| `index.html`, `zone-intervention.html` | `sync_nav_pages()` — remplace le bloc entre les marqueurs `<!-- nav:begin -->` … `<!-- nav:end -->` |

**Règles :**

- ✏️ Pour changer le menu (libellés, ordre, styles, état `hover`) : éditez
  **`partials/navbar.html`**, jamais une page.
- ⚠️ Ne pas éditer le markup *entre* `nav:begin` et `nav:end` : il est réécrit à
  chaque `python3 generate-services.py`.
- Le partial utilise des tokens `str.format` : **aucune accolade littérale**
  (`{` `}`) autorisée hors tokens (`{diag_class}`, `{abs_class}`, `{zone_class}`,
  `{mobile_*}`, `{home_href}`, `{services_href}`, `{faq_href}`, `{contact_href}`,
  `{prefix}`, `{keys_class}`, `{mobile_keys_class}`, `{keys_hub_href}`,
  `{ecu_class}`, `{mobile_ecu_class}`).
  `{prefix}` est `""` à la racine et `"/"` pour les pages sous `services/`.
  Un token manquant → le générateur s'arrête sur `KeyError`.
- Si les marqueurs `nav:begin` / `nav:end` sont supprimés d'une page, le
  générateur **sort en erreur** plutôt que de réécrire hors marqueurs.

**Structure actuelle du menu** (Mobile-First, `lg:` pour le desktop) :

- Liens de premier niveau : `Accueil` · `Nos services` ▾ · `Clés auto` ▾ ·
  `Électronique &amp; calculateurs` ▾ · `Actualités` · `Contact`.
- Le déroulant « Nos services » liste **exactement 5 prestations** : Clé de
  voiture, Mécanique &amp; Entretien, Carrosserie &amp; Devis Photo,
  Diagnostic auto, Reprogrammation &amp; Antipollution — plus un lien de pied
  « Voir toutes les prestations » (`{services_href}`). Aucun badge « Nouveau ».
- Le déroulant **« Clés auto »** (`#nav-keys`, anciennement « Clés &amp;
  électronique ») liste **3 prestations** vers les URL propres de `services/` :
  Reproduction de clés auto, Perte totale de clés, Ouverture de véhicule
  *(badge « Urgence »)* — plus un lien de pied « Les 3 services clés auto »
  (`{keys_hub_href}` → `services/`). **Programmation électronique ECU a été
  déplacée dans le pôle Électronique** pour séparer nettement clés et
  calculateurs.
- Le déroulant **« Électronique &amp; calculateurs »** (`#nav-ecu`, classe
  `{ecu_class}`) regroupe **7 prestations** sans duplication : Clonage
  calculateur moteur &amp; boîte (Plug &amp; Play), Virginisation BSI / UCH /
  BCM / ECU, Reset Crash Data après choc, Réparation de modules électroniques
  (compteurs, FRM BMW, EZS Mercedes), Suppression d'options, Suppression
  AdBlue, Programmation électronique ECU — plus un lien de pied « Toutes nos
  prestations » (`{services_href}`). Le même contenu est décliné dans
  l'accordéon mobile (`#m-ecu-item`, classe `{mobile_ecu_class}`).
- **Lisibilité** : chaque panneau porte son propre surtitre (miroir du libellé
  du bouton : `Nos services` / `Clés auto` / `Électronique &amp; calculateurs`)
  suivi du compteur, puis une note de prise en charge (`En garage à Lyon ·
  diagnostic avec déplacement`, `Accueil au garage à Lyon (69)`, `Sur place à
  Lyon ou colis sécurisé en France`) présente en desktop **et** en mobile.
  Les sous-titres sont raccourcis à ≤ 33 caractères et les panneaux sont en
  `whitespace-normal` (plus aucun `truncate`) : **zéro libellé ni description
  coupé** à1024 px comme en mobile.
- Le comportement (survol/clic/`Échap`/clic extérieur, accordéon mobile,
  icône burger `menu` ⇄ `x`) est porté par **`assets/nav.js`**, chargé en fin
  de partial (`defer`). `nav.js` supporte **N déroulants / N accordéons** via
  les attributs `data-nav-dd*` / `data-nav-acc*` : ajouter un groupe de menu = ajouter
  un bloc doté de ces attributs, sans toucher au JS. Il n'y a **aucune CSS custom** : les états « fermé »
  sont des classes Tailwind statiques du partial, `nav.js` ne fait qu'écrire
  les styles inline qui déclenchent la transition. Aucune classe générée à la
  volée → compatible CDN Tailwind et zéro CLS (menu fermé = 0 px).
- ⚠️ `nav.js` neutralise l'ancien listener inline qui basculait la classe
  `hidden` sur `#mobile-menu` (présent dans le `FOOTER` de
  `generate-services.py`, `index.html` et `zone-intervention.html`). Ce
  listener peut être supprimé sans risque : `assets/nav.js` est devenu la
  seule source d'état.

**Liens en attente de leur page** (à créer + à ajouter dans `sitemap.xml`) :
`actualites.html`, `service-cle-voiture.html`, `service-suppression-options.html`. Ils sont déjà en place dans le partial —
la checklist « aucun lien mort » ne sera verte qu'après leur création.

---

## Déploiement

Le site se déploie automatiquement sur GitHub Pages à chaque push sur `main`.

```bash
git add .
git commit -m "feat(seo): description du changement"
git push origin main
```

Le fichier `CNAME` contient `mecanolyon.fr` : c'est ce qui attache le domaine
personnalisé à la branche publiée.

---

## Checklist SEO avant chaque push

```bash
python3 generate-services.py          # 1. Régénérer (idempotent)
```

Vérifications à passer avant commit :

- [ ] **Liens internes** — aucun lien mort, ancres `#...` résolues
- [ ] **JSON-LD** — parsé sur les 25 pages qui en déclarent (`@graph` : LocalBusiness, Breadcrumb, Service/WebPage, FAQPage — `thank-you.html` est `noindex`)
- [ ] **1 seul `<h1>`** par page
- [ ] **Méta** — title 30–60 car., description 120–160 car.
- [ ] **`sitemap.xml`** — XML valide, toutes les URL existent, couvre les pages indexables
- [ ] **`robots.txt`** — contient `Sitemap: https://mecanolyon.fr/sitemap.xml`
- [ ] **Nav** — marqueurs `nav:begin` / `nav:end` intacts dans `index.html` et `zone-intervention.html`
- [ ] **Assets** — `src` / `href` pointant vers `images/` et `assets/` existants

---

## Notes de structure

- **`images/` et `assets/` sont volontairement séparés.** Les URLs absolues
  `https://mecanolyon.fr/images/…` apparaissent dans les `og:image`, `twitter:image`
  et le schema `LocalBusiness` : déplacer ce fichier créerait des 404 SEO.
- **Maillage interne** — chaque page service déclare ses liens associés via
  `related_links` dans `generate-services.py` (helper `related_block`).
- **Composants serrurerie / électronique (sans nom d'outil ni de marque).**
  Trois blocs Tailwind réutilisables sont définis dans `generate-services.py` —
  formulés uniquement en garanties et compétences génériques (conformité
  éditoriale) : `guarantees_block` (**Garanties & compétences** — équipement
  électronique de précision, taillage laser informatisé, diagnostic
  constructeur, intervention sans dégât), `why_choose_block` (**Pourquoi nous
  choisir** — intervention rapide Lyon & agglomération, devis gratuit,
  travail garanti, matériel de taillage haute précision) et
  `problems_resolved_block` (**Problèmes résolus** — « seule clé perdue »,
  « double rapide », « porte bloquée avec clés à l'intérieur », « calculateur
  en panne »).
  - *Bascule conditionnelle* : `garanties_block` + `why_choose_block` ne sont
    injectés dans `build_page` que si la spec porte `"pillar_blocks": True`
    (les 4 pages `services/<slug>/`) — les 14 pages historiques restent
    intactes. `problems_resolved_block` n'est pas dans `build_page` mais
    explicitement inséré dans `build_services_hub`.
  - *Accueil* : `index.html` (écrit à la main, hors générateur) affiche
    **Problèmes résolus** en `<section id="problemes-resolus">`, placé entre
    `#services-cles` et `#processus` ; ses cartes pointent en liens
    root-relative vers les 4 prestations. Ancre lisible par `#problemes-resolus`.
- **`.agent/`** est ignorée par git : configuration locale des agents, jamais déployée.
