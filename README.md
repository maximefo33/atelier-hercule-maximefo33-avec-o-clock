# Parcours Javascript

Il est de retour ! Le grand Hercule part à la conquête des réseaux sociaux.

Tu trouveras dans ce projet une intégration HTML/CSS aux petits oignons.

Par contre côté javascript, il manque certaines opérations, ça manque d'interactions. C'est là que tu entres en jeu.

Commence par prendre connaissance du projet tu trouveras :
- Un fichier `index.html` quasiment opérationnel
- Des fichiers `css`, tu peux regarder mais en principe tout est ok il n'y a pas besoin de les modifier
- Un fichier `base.js` qui contient déjà des choses prêtes à l'emploi, tu vas l'utiliser donc tu devras sans doute y jeter un œil pour te l'approprier, mais **tu n'as pas à le modifier**
- Un fichier `exo.js` vide, c'est principalement **dans ce fichier que tu vas travailler**

## Étape 1 - Exécuter quelque chose

- Ça commence mal, j'ai voulu commencer avec un `console.log` dans `exo.js` mais j'ai une erreur en console, tu sais voir ce qui ne va pas et rectifier le tir ? 🤭

## Étape 2 - Objet

_A partir de là tout ce que tu écris se passe dans_ `exo.js`

- Dans notre programme on a besoin de représenter l'entité _Hercule_
- Il est caractérisé par les informations suivantes (je t'ai mis les noms à donner à tes propriétés) :
  - Son nom `firstname` est Hercule
  - Son travail `job` est Demi-dieu
  - Son âge `age` est de 35 ans
  - Son numéro de département `department` est le 75
  - Son tour de bras `arm` est de 60,5 centimètres
  - Le fait de vivre en couple `inRelationship` est _Oui_ il est en couple
- Définis un objet pour représenter tout ça, à l'intérieur choisis les types de valeur judicieusement

🧪 Place au test
- J'ai prévu une méthode `fillProfil` dans l'objet `base` (il est dans `base.js` si tu souhaites y jeter un œil), elle sert à remplir les informations du profil dans la page et attend un objet en argument ça tombe bien
- Exécute `base.fillProfil()` en lui passant en argument l'objet que tu viens de créer, si tout se passe bien tu devrais voir le profil complété dans la page. 👍

### Étape 3 - Tableau

- Cette fois-ci on veut représenter les amis d'Hercule.
- Pour cela on va créer un tableau qui contiendra les noms des 4 amis d'Hercule : _Jupiter, Junon, Alcmène et Déjanire_

🧪 Place au test 
- J'ai prévu une autre méthode dans `base` qui s'appelle `printFriends`, elle attend un tableau en argument. Exécute là et passe lui ton tableau pour faire apparaître la liste des amis

🧪 Et un deuxième test
- J'ai prévu une autre méthode dans `base` pour afficher cette fois-ci **le meilleur ami**. Allez je te dis rien, regarde dans `base` pour la trouver, j'ai tout documenté. Tu auras besoin de l'exécuter, tu dois lui passer la première valeur de ton tableau, c'est lui le meilleur ami d'Hercule 😁 Si tout va bien tu vois son nom apparaître à côté du cœur.

### Étape 4 - DOM

- Il manque un titre dans ma page, je te demande de le créer **uniquement en JS**
- Crée une balise `h1`
- Donne lui la classe `banner__title`
- Ecris dedans `Vous consultez le profil de Hercule`
- Insère la dans l'élément possédant l'id `header-banner`, tu devrais voir ton titre apparaître en haut à droite

### Étape 5 - Boucle

- On doit afficher tous mes travaux
- La méthode `displayWork` de l'objet `base` permet d'afficher 1 seul des travaux à la fois. Elle prend un paramètre je te laisse regarder
- L'idée c'est de compter de 0 à 11 et d'appeler à chaque fois la méthode `displayWork`

### Étape 6 - Condition

- On va afficher la disponibilité d'Hercule suivant l'heure qu'il est ⏰
- Entre 8 et 20 heures Hercule est _Disponible_, sinon il est _Non disponible_
- Pour connaître l'heure tu peux utiliser la méthode `getHour` de l'objet `base` si tu veux
- Tu vas afficher l'information de disponibilité dans l'élément qui a l'id `availability`
- Tu peux également ajouter une classe `off` sur cet élément lorsque Hercule est _Non disponible_ ça passera la pastille en rouge

### Étape 7 - Fonction

- Les fonctions c'est ma passion. Je voudrais que tu crées une fonction pour générer un pseudo
- Elle doit pouvoir recevoir 2 informations en paramètres : 
  - Un prénom
  - Un numéro de département
- Elle doit utiliser ces informations pour générer un pseudo type `Prénom-du-NuméroDeDépartement`, par exemple en exécutant la fonction avec le prénom `Toto` et le département `10` on doit obtenir `Toto-du-10`
- Il faut que ta fonction retourne cette valeur

Place à l'exécution
- Exécute ta fonction en lui passant le prénom Hercule et son numéro de département (on l'a définis à l'étape 2)
- Utilise la valeur récupérée pour écrire le pseudo dans l'élément possédant l'id `profil-name`

### Étape 8 - Event

- On va faire fonctionner le menu en haut à gauche !
- Écoute l'événement `click` sur l'élément possédant l'id `menu-toggler`

J'ai déjà prévu une classe `banner--open` qui ajoute les styles nécessaires pour voir le menu, tu dois l'ajouter ou la retirer sur l'élément ayant l'id `header-banner`
- Quand l'élément `header-banner` a déjà la classe `banner--open` (lors du click sur `menu-toggler`), on veut la lui retirer
- Quand l'élément `header-banner` n'a pas la classe `banner--open` (toujours au moment d'un click), on veut la lui ajouter

Si tout va bien tu vois apparaître le menu au clic, puis si tu recliques il disparaît 🙌

### Étape 9 - Event bis

- Cette fois-ci on va réagir à la soumission du formulaire en haut à droite qui possède l'id `contact`
- Je ne veux pas que la page s'actualise lorsqu'on valide le formulaire
- A la place il faut afficher une boîte de dialogue en alerte qui dit `Hercule ne souhaite pas être dérangé`

---

_Ça commence à faire pas mal de chose, si tu n'as pas le temps de tout traiter dans le temps imparti pas de panique. Tu pourras toujours utiliser ces exercices au delà de ce délai pour t'entrainer !_

### Bonus Étape 10 - Algo

La programmation c'est comme une recette de cuisine, il faut décrire nos étapes une par une pour faire un bon résultat
- On veut afficher le pourcentage de votes pour Hercule et pour César sur la droite
- Le nombre de vote de chacun est accessible via la propriété `vote` de l'objet `base`
- La formule pour calculer un pourcentage est `valeurRelative / valeurTotale * 100`
- Tu pourras afficher tes calculs dans les 2 éléments possédant la classe `people__popularity` présents pour Hercule dans l'élément avec l'id `#trends-hercule` et pour César dans l'élément avec l'id `#trends-cesar`
- La cerise sur le gâteau serait de donner une largeur aux 2 éléments qui ont la classe `people__bar`, ce sont les 2 petites barres oranges, si on utilise le pourcentage calculé comme largeur ça devrait être chouette
- A toi d'assembler les morceaux 🤔

### Bonus Étape 11 - Objet avancé

- Si tu ne l'as pas déjà fait, reprend tout ce que tu as fais jusqu'à présent dans un gros objet
- Tu pourras ranger les valeurs que tu as définis en propriétés de l'objet
- Tu pourras ranger tes fonctions en méthodes de l'objet
- Vas-y par petits morceaux et contrôle au fur et à mesure pour être sûr de ne rien casser, ce serait dommage 😝

### Super Bonus Étape 12 - Algo, la totale

- Tu trouveras des informations représentant des tâches dans la propriété `activities` de l'objet `base`
- Ta mission est d'afficher les titres des activités dans la liste présente dans l'élément avec l'id `activities` (qui est pour le moment caché en css)
- Attention on ne veut afficher que les tâches d'Hercule, et uniquement celles qui sont terminées
