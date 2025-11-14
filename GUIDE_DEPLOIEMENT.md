# 🚀 Guide de Déploiement sur GitHub Pages

## 📋 Prérequis

- Un compte GitHub (gratuit)
- Git installé sur votre ordinateur
- Node.js et npm installés

## 🎯 Étapes pour Déployer votre Portfolio

### Étape 1 : Créer un dépôt sur GitHub

1. Allez sur [github.com](https://github.com) et connectez-vous
2. Cliquez sur le **"+"** en haut à droite → **"New repository"**
3. Nommez votre dépôt : `Portfolio` (ou un autre nom)
4. Choisissez **Public** (nécessaire pour GitHub Pages gratuit)
5. **Ne cochez PAS** "Initialize with README"
6. Cliquez sur **"Create repository"**

### Étape 2 : Préparer votre projet localement

Ouvrez PowerShell dans le dossier de votre projet (`C:\Users\Pc\Desktop\Portfolio`) et exécutez :

```powershell
# Initialiser Git (si pas déjà fait)
git init

# Ajouter tous les fichiers
git add .

# Faire le premier commit
git commit -m "Initial commit - Portfolio"
```

### Étape 3 : Connecter votre projet à GitHub

**Remplacez `VOTRE_USERNAME` par votre nom d'utilisateur GitHub** (ex: `Asmaeabouhadid`)

```powershell
# Ajouter le dépôt distant
git remote add origin https://github.com/VOTRE_USERNAME/Portfolio.git

# Renommer la branche en main
git branch -M main

# Envoyer votre code sur GitHub
git push -u origin main
```

### Étape 4 : Installer les dépendances et gh-pages

```powershell
# Installer toutes les dépendances
npm install

# Installer gh-pages (pour le déploiement)
npm install --save-dev gh-pages
```

### Étape 5 : Vérifier la configuration dans package.json

Le fichier `package.json` doit contenir :
- `"homepage": "https://VOTRE_USERNAME.github.io/Portfolio"`

**Si votre username est différent, modifiez cette ligne dans `package.json`**

### Étape 6 : Déployer sur GitHub Pages

```powershell
npm run deploy
```

Cette commande va :
1. Construire votre application (`npm run build`)
2. Créer une branche `gh-pages` sur GitHub
3. Déployer votre site sur cette branche

### Étape 7 : Activer GitHub Pages

1. Allez sur votre dépôt GitHub : `https://github.com/VOTRE_USERNAME/Portfolio`
2. Cliquez sur **Settings** (Paramètres)
3. Dans le menu de gauche, cliquez sur **Pages**
4. Sous **Source**, sélectionnez :
   - **Branch** : `gh-pages`
   - **Folder** : `/ (root)`
5. Cliquez sur **Save**

### Étape 8 : Accéder à votre site

Votre portfolio sera disponible à :
```
https://VOTRE_USERNAME.github.io/Portfolio
```

⏱️ **Note** : Il peut prendre 2-5 minutes pour que le site soit accessible.

---

## 🔄 Mettre à jour votre site

Chaque fois que vous modifiez votre portfolio :

```powershell
# 1. Ajouter vos modifications
git add .

# 2. Faire un commit
git commit -m "Description de vos modifications"

# 3. Envoyer sur GitHub
git push

# 4. Déployer à nouveau
npm run deploy
```

---

## ⚠️ Résolution de problèmes

### Le site ne s'affiche pas
- ✅ Vérifiez que GitHub Pages est activé dans Settings → Pages
- ✅ Attendez 5-10 minutes après le déploiement
- ✅ Vérifiez l'URL (doit correspondre à votre username et nom de dépôt)

### Erreur "gh-pages not found"
```powershell
npm install --save-dev gh-pages
```

### Erreur lors de git push
Vérifiez que vous êtes connecté à GitHub :
```powershell
git config --global user.name "Votre Nom"
git config --global user.email "votre.email@example.com"
```

### Les images ne s'affichent pas
- ✅ Vérifiez que les chemins commencent par `/` (ex: `/ambul.jpeg`)
- ✅ Les images doivent être dans le dossier `public/`

---

## 📝 Commandes complètes (copier-coller)

```powershell
# Dans le dossier de votre projet
cd C:\Users\Pc\Desktop\Portfolio

# Initialiser Git
git init
git add .
git commit -m "Initial commit"

# Connecter à GitHub (remplacez VOTRE_USERNAME)
git remote add origin https://github.com/VOTRE_USERNAME/Portfolio.git
git branch -M main
git push -u origin main

# Installer et déployer
npm install
npm install --save-dev gh-pages
npm run deploy
```

---

## 🎉 Félicitations !

Votre portfolio est maintenant en ligne ! Partagez le lien avec vos contacts et recruteurs.

**URL de votre site** : `https://VOTRE_USERNAME.github.io/Portfolio`

