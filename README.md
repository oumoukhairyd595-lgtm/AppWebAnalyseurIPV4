# 🔍 Analyseur IPv4 & Calculateur de Sous-Réseaux

Outil pédagogique interactif pour l'analyse et la configuration des réseaux IPv4 avec animations pédagogiques et support du mode sombre.

## 📋 Table des matières

- [Fonctionnalités](#fonctionnalités)
- [Installation](#installation)
- [Utilisation](#utilisation)
- [Structure du projet](#structure-du-projet)
- [Technologies](#technologies)
- [Auteur](#auteur)

---

## ✨ Fonctionnalités

### 1. 📊 Analyseur d'Adresse IPv4 (Mode Interactif)

- **Validation en temps réel** des adresses IPv4
- **Détermination automatique** de la classe d'adresse (A, B, C, D, E)
- **Calcul du masque par défaut** selon la classe
- **Affichage des adresses** de réseau et de broadcast
- **Conversion CIDR** automatique
- **Explications pédagogiques** pour chaque paramètre

### 2. 🧮 Calculateur de Sous-Réseaux (Mode Pédagogique)

- **Division en sous-réseaux** avec nombre spécifique
- **Calcul basé sur le nombre d'hôtes** requis
- **Support des masques CIDR et décimaux**
- **Synchronisation automatique** entre formats de masques
- **Animations pédagogiques** montrant les étapes de calcul
- **Tableaux détaillés** avec :
  - Numéro du sous-réseau
  - Adresse réseau
  - Première adresse utilisable
  - Dernière adresse utilisable
  - Adresse de broadcast
  - Nombre d'hôtes disponibles

### 3. 🌙 Thème Sombre/Clair

- **Toggle facile** entre modes clair et sombre
- **Sauvegarde de préférence** en localStorage
- **Interface responsive** et accessible
- **Animations fluides** entre les thèmes

---

## 🚀 Installation

### Prérequis

- Un navigateur web moderne (Chrome, Firefox, Safari, Edge)
- Aucune dépendance externe requise

### Étapes

1. Téléchargez ou clonez le projet
2. Assurez-vous que les fichiers sont dans le même répertoire :
   - `index.html`
   - `app.js`
   - `Style.css`
3. Ouvrez `index.html` dans votre navigateur

```bash
# Ou ouvrir directement
open index.html  # macOS
start index.html # Windows
xdg-open index.html # Linux
```

---

## 📖 Utilisation

### Analyseur d'Adresse IPv4

1. **Saisissez une adresse IPv4** dans le champ d'entrée
   - Format : `xxx.xxx.xxx.xxx` (ex: `192.168.1.15`)
   - Chaque octet doit être entre 0 et 255
   - La validation se fait en temps réel

2. **Consultez les informations affichées** :
   - Classe d'adresse
   - Masque par défaut
   - Notation CIDR
   - Adresse réseau
   - Adresse de broadcast
   - Explication pédagogique

### Calculateur de Sous-Réseaux

1. **Entrez l'adresse réseau** (ex: `192.168.1.0`)

2. **Choisissez le masque** (deux formats possibles) :
   - **Format CIDR** : `/24` (0 à 32)
   - **Format décimal** : `255.255.255.0`
   - ✨ Les deux formats se synchronisent automatiquement

3. **Sélectionnez le type de calcul** :
   - **Par nombre de sous-réseaux** : Divisez le réseau en N sous-réseaux
   - **Par nombre d'hôtes** : Créez des sous-réseaux de N hôtes

4. **Entrez la valeur** corresponde au type choisi

5. **Cliquez sur "Calculer"**

6. **Consultez les résultats** :
   - Étapes pédagogiques détaillées
   - Tableau complet des sous-réseaux
   - Toutes les adresses importantes pour chaque sous-réseau

---

## 📁 Structure du Projet

```
OumouKhairyDiallo-AnalyseurIPV4/
├── index.html          # Structure HTML
├── app.js              # Logique JavaScript (classes et utilitaires)
├── Style.css           # Styles et thèmes
└── README.md           # Documentation (ce fichier)
```

### Structure JavaScript

Le fichier `app.js` contient 5 classes principales :

```javascript
// 1. ThemeManager
// Gère le basculement entre mode clair et mode sombre

// 2. NetworkUtils
// Utilitaires pour les calculs réseau
// - Validation IPv4 et masques
// - Conversion CIDR ↔ Décimal
// - Calcul d'adresses réseau/broadcast
// - Détermination de classe

// 3. InteractiveAnalyzer
// Analyseur interactif d'adresses IPv4
// - Validation en temps réel
// - Affichage dynamique des résultats

// 4. PedagogicalSubnetCalculator
// Calculateur de sous-réseaux avec pédagogie
// - Génération de sous-réseaux
// - Affichage de tableaux détaillés
// - Animations pédagogiques

// 5. Initialisation DOMContentLoaded
// Lance les classes au chargement de la page
```

---

## 🛠️ Technologies

| Technologie           | Version | Utilisation                    |
| --------------------- | ------- | ------------------------------ |
| **HTML5**             | -       | Structure                      |
| **CSS3**              | -       | Styles, animations, responsive |
| **JavaScript (ES6+)** | -       | Logique, classes, calculs      |
| **localStorage**      | API Web | Sauvegarde des préférences     |

### Caractéristiques utilisées

- Classes ES6
- Template literals
- Array methods (map, filter, join)
- Gestion d'événements DOM
- Variables CSS (Custom Properties)
- Media queries pour responsive design

---

## 📚 Exemples d'Utilisation

### Exemple 1 : Analyser une adresse IP

```
Entrée : 192.168.1.100
Résultat :
- Classe : C
- Masque par défaut : 255.255.255.0
- CIDR : /24
- Réseau : 192.168.1.0
- Broadcast : 192.168.1.255
```

### Exemple 2 : Diviser un réseau en 4 sous-réseaux

```
Réseau : 192.168.1.0
Masque : /24
Type : Nombre de sous-réseaux
Valeur : 4
Résultat :
- Nouveau masque : /26
- 4 sous-réseaux de 62 hôtes chacun
- Détail de chaque sous-réseau dans un tableau
```

### Exemple 3 : Créer des sous-réseaux pour 30 hôtes

```
Réseau : 10.0.0.0
Masque : /8
Type : Nombre d'hôtes
Valeur : 30
Résultat :
- Nouveau masque : /27
- Jusqu'à 8 sous-réseaux possibles
- Chaque sous-réseau peut contenir 30 hôtes
```

---

## 🎨 Thème Sombre/Clair

L'application supportre deux thèmes :

### Mode Clair (par défaut)

- Fond blanc/gris clair
- Texte noir/gris foncé
- Idéal pour l'utilisation diurne

### Mode Sombre

- Fond gris/noir foncé
- Texte blanc/gris clair
- Réduction de la fatigue oculaire

**Toggle** : Utilisez le bouton 🌙/☀️ en haut à droite

**Sauvegarde** : Votre préférence de thème est automiquement sauvegardée

---

## ⚙️ Fonctionnalités Techniques

### Validation des Entrées

- Vérification du format IPv4 (4 octets, chaque octet 0-255)
- Validation des masques CIDR (0-32)
- Validation des masques décimaux (bits 1 suivis de bits 0)
- Messages d'erreur explicites

### Calculs Réseau

- Conversion décimal ↔ CIDR
- Calcul d'adresses réseau et broadcast
- Génération de plages de sous-réseaux
- Calcul du nombre d'hôtes disponibles

### Accessibilité

- Attributs ARIA pour les boutons
- Labels associés aux inputs
- Contraste suffisant en tous thèmes
- Navigation au clavier supportée

---

## 🐛 Débogage

Si vous rencontrez des problèmes :

1. **Ouvrez la console du navigateur** (F12 → Onglet Console)
2. **Vérifiez les messages d'erreur** affichés
3. **Assurez-vous que les 3 fichiers** (HTML, JS, CSS) sont dans le même dossier
4. **Actualisez la page** (Ctrl+F5 ou Cmd+Shift+R)

---

## 📝 Format de Fichiers

### index.html

Structure HTML5 avec :

- Section analyseur d'adresse IPv4
- Section calculateur de sous-réseaux
- Animations pédagogiques
- Toggle de thème

### app.js

Code JavaScript avec :

- Classes ES6 pour organisation modulaire
- Gestion complète des calculs réseau
- Gestion d'événements
- Manipulation du DOM

### Style.css

Feuille de styles avec :

- Variables CSS pour les thèmes
- Media queries (responsive)
- Animations fluides
- Design moderne et épuré

---

## 🎯 Cas d'Usage

Cet outil est idéal pour :

- 📚 **Étudiants** : Apprendre les concepts de subnetting
- 👨‍🏫 **Enseignants** : Démonstrations en classe
- 🔧 **Administrateurs Réseau** : Calculs rapides de subnets
- 🏢 **Planification Réseau** : Préparation d'architectures réseau
- 📖 **Révision** : Préparation d'examens (Cisco, CompTIA, etc.)

---

## 📋 Fonctionnalités Futures Possibles

- [ ] Export en PDF des résultats
- [ ] Import/Export de configurations réseau
- [ ] Mode hors-ligne (Progressive Web App)
- [ ] Support IPv6
- [ ] Calcul de routes VLSM avancées
- [ ] Mode sombre par défaut selon préférence système
- [ ] Historique des calculs
- [ ] Partage de résultats
- [ ] Langues supplémentaires

---

## 📄 Licence

Libre d'utilisation pour usage éducatif

---

## 👨‍💻 Auteur

**Oumou Khairy Diallo**

Créé : 2024
Mise à jour : 2026

---

## 📞 Support

Pour des questions ou des suggestions d'amélioration, n'hésitez pas à documenter les problèmes.

---

## 🙏 Remerciements

Outil créé à des fins pédagogiques pour faciliter l'apprentissage des réseaux IPv4 et du subnetting.

---

**Bon apprentissage ! 🎓📚**
