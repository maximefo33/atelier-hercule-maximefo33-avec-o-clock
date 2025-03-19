//Étape 2 - Objet

const Hercule = {

    firstname: 'Hercule',
    job: 'Demi-dieu',
    age: 35 ,
    department: 75,
    arm: 60.5,
    inRelationship: true


}


//Étape 3 - Tableau

// ont recuper la fonction fillProfil dans le ficher base et ont lui donne notre object en arguments
base.fillProfil(Hercule)
 


const Friend =['Jupiter', 'Junon', 'Alcmène', 'Déjanire']

//console.log(Friend);
// ont recuper la fonction printFriends dans le ficher base et ont lui donne notre Tableau en arguments
base.printFriends(Friend) 
// ont recuper la fonction setBestFriend dans le ficher base et ont lui donne notre Tableau plus le première index du Tableau  en arguments
base.setBestFriend(Friend[0])

//Étape 4 - DOM

//je crée un élément grâce document.createElement('')
const newTitelElement = document.createElement('h1');
newTitelElement.className = 'banner__title';
newTitelElement.textContent = 'Vous consultez le profil de Hercule';

const headerBanner = document.getElementById('header-banner');

// j'appelle la methode appendchilld qui ajout le titre 
headerBanner.appendChild(newTitelElement);

//Étape 5 - Boucle 


for(let travaux = 0; travaux <= 11; travaux++){

    base.displayWork(travaux)
}

// Étape 6 - Condition
const  availability = document.getElementById('availability')
const hour = base.getHour()

if( hour >=8 && hour <=20 ){
    message = 'Disponible'
    availability.textContent = message

}
else{
    message = 'Non disponible'
    availability.textContent = message
}