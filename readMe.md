# TypeScript — Setup & Workflow

## 1. Installation

npm i -g typescript # Installer TS globalement
npm list -g # Vérifier que TS est bien installé
tsc --version # Vérifier la version (alias : tsc -v)

# OU — installer uniquement dans le projet (sans -g)

npm i typescript

## 2. Initialisation du projet

tsc --init # Génère le fichier tsconfig.json (à configurer selon le projet)

## 3. Workflow de base

# 1. Créer ton fichier source

index.ts

# 2. Compiler en JS

tsc index # Génère index.js

# 3. Exécuter le JS

node index

## 4. Commandes utiles

tsc # Lance la compilation globale (lit le tsconfig.json)
tsc -w # Watch mode — recompile automatiquement à chaque sauvegarde
tsc -h # Aide

## ⚠️ Remarque importante

Le tsconfig.json généré par défaut est différent
de ce que vous trouverez sur Google ou via l'IA.
Toujours se référer à celui généré dans votre projet.
