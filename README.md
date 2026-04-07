# TP1 - SimpleStorage

## Objectifs du TP

**Ce que vous allez construire :**

Un contrat `SimpleStorage` qui :
- Stocke une valeur `uint256` sur la blockchain
- Expose des fonctions de lecture et d'écriture
- Emet un événement à chaque modification
- Contrôle l'accès en écriture (owner uniquement)

**Ce que vous allez maîtriser :**
- Installer et configurer Hardhat
- Ecrire un contrat Solidity complet
- Ecrire une suite de tests avec ethers.js
- Déployer sur Hardhat Network local
- Interagir avec un contrat depuis la console
- Lire les traces d'exécution et les erreurs

## Structure cible du projet

```
tp1-storage/
├── contracts/
│   └── SimpleStorage.sol
├── test/
│   └── SimpleStorage.test.js
├── scripts/
│   └── deploy.js
├── ignition/
│   └── modules/
│       └── SimpleStorage.js
├── .env
├── .gitignore
└── hardhat.config.js
```

**Livrable :** contrat déployé localement + suite de tests verte
