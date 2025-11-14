# Guide de Déploiement sur GitHub Pages

Ce guide vous explique comment déployer votre portfolio sur GitHub Pages pour qu'il soit visible par tous.

## 📋 Prérequis

1. Un compte GitHub
2. Git installé sur votre ordinateur
3. Node.js et npm installés

## 🚀 Étapes de Déploiement

### Étape 1: Créer un dépôt GitHub

1. Allez sur [GitHub.com](https://github.com) et connectez-vous
2. Cliquez sur le bouton **"+"** en haut à droite, puis sélectionnez **"New repository"**
3. Nommez votre dépôt (par exemple: `Portfolio`)
4. Choisissez **Public** (pour GitHub Pages gratuit)
5. **Ne cochez PAS** "Initialize this repository with a README"
6. Cliquez sur **"Create repository"**

### Étape 2: Initialiser Git dans votre projet (si pas déjà fait)

Ouvrez PowerShell dans le dossier de votre projet et exécutez:

```powershell
git init
git add .
git commit -m "Initial commit"
```

### Étape 3: Connecter votre projet à GitHub

```powershell
git remote add origin https://github.com/VOTRE_USERNAME/Portfolio.git
git branch -M main
git push -u origin main
```

**Remplacez `VOTRE_USERNAME` par votre nom d'utilisateur GitHub.**

### Étape 4: Installer gh-pages

```powershell
npm install --save-dev gh-pages
```

### Étape 5: Modifier package.json

Le fichier `package.json` a déjà été configuré avec:
- `"homepage": "https://Asmaeabouhadid.github.io/Portfolio"` (modifiez avec votre username si différent)
- Les scripts `predeploy` et `deploy`

**Si votre username GitHub est différent de "Asmaeabouhadid", modifiez la ligne `homepage` dans `package.json`.**

### Étape 6: Déployer sur GitHub Pages

```powershell
npm run deploy
```

Cette commande va:
1. Construire votre application (`npm run build`)
2. Déployer le dossier `build` sur la branche `gh-pages` de votre dépôt

### Étape 7: Activer GitHub Pages

1. Allez sur votre dépôt GitHub
2. Cliquez sur **Settings** (Paramètres)
3. Dans le menu de gauche, cliquez sur **Pages**
4. Sous **Source**, sélectionnez **Deploy from a branch**
5. Choisissez la branche **gh-pages** et le dossier **/ (root)**
6. Cliquez sur **Save**

### Étape 8: Accéder à votre site

Votre portfolio sera disponible à l'adresse:
```
https://VOTRE_USERNAME.github.io/Portfolio
```

**Note:** Il peut prendre quelques minutes pour que le site soit accessible.

## 🔄 Mettre à jour votre site

Chaque fois que vous modifiez votre portfolio:

1. Commitez vos changements:
```powershell
git add .
git commit -m "Description de vos modifications"
git push
```

2. Déployez à nouveau:
```powershell
npm run deploy
```

## ⚠️ Notes importantes

- **Username GitHub:** Assurez-vous que le `homepage` dans `package.json` correspond à votre username GitHub
- **Nom du dépôt:** Si vous avez nommé votre dépôt différemment de "Portfolio", modifiez aussi le `homepage`
- **Branche principale:** GitHub utilise maintenant `main` comme branche par défaut (au lieu de `master`)

## 🐛 Résolution de problèmes

### Le site ne s'affiche pas
- Vérifiez que GitHub Pages est activé dans les Settings
- Attendez 5-10 minutes après le déploiement
- Vérifiez l'URL (elle doit correspondre à votre username et nom de dépôt)

### Erreur lors du déploiement
- Vérifiez que vous êtes connecté à GitHub: `git config --global user.name` et `git config --global user.email`
- Assurez-vous que `gh-pages` est installé: `npm install --save-dev gh-pages`

### Les images ne s'affichent pas
- Vérifiez que les chemins des images commencent par `/` (ex: `/ambul.jpeg` et non `ambul.jpeg`)
- Les images doivent être dans le dossier `public/`

## 📝 Exemple de commandes complètes

```powershell
# 1. Initialiser Git (si pas déjà fait)
git init
git add .
git commit -m "Initial commit"

# 2. Connecter à GitHub (remplacez USERNAME)
git remote add origin https://github.com/USERNAME/Portfolio.git
git branch -M main
git push -u origin main

# 3. Installer gh-pages
npm install --save-dev gh-pages

# 4. Déployer
npm run deploy
```

## 🎉 Félicitations!

Votre portfolio est maintenant en ligne et accessible à tous! Partagez le lien avec vos contacts, recruteurs, et sur vos réseaux sociaux.

