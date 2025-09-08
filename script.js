
//Write an async function called findDog() that:
async function findDog() {
//Gets the dog ID from the input field.
const dogId = document.getElementById('dogId').value;
const dogInfoDiv = document.getElementById('dogInfo');
//Validates that an ID is entered (show an error if it is blank).
if (!dogId) {
  dogInfoDiv.innerText = "please enter a dog ID"
  return
}
//Uses fetch() to call the API: https://dog-vidi.vercel.app/dogs//{i/d}
try {  
  const response = await fetch(`https://dog-vidi.vercel.app/dogs/${dogId}`);

//If the response is successful, displays the dog's name, breed, //and age in the #dogInfo div using template literals.

//If the response is not ok (invalid ID), displays "Dog not //////found!".
if (!response.ok) {
  dogInfoDiv.innerText = "dog not found"
  return
}

const dog = await response.json()

//Use try...catch to handle errors and show "Dog not found!" if the API call fails.

dogInfoDiv.innerHTML = `
  <p>Name: ${dog.name}</p>
  <p>Breed: ${dog.breed}</p>
  <p style="color:${dog.age <= 3 ? 'green' : 'blue'}">Age: ${dog.age}</p>
`;
} catch (error) {
dogInfoDiv.innerText= "Dog not found!";
}
}
//Style the dog's age dynamically:
//Age ≤ 3 → text color should be green
//Age > 3 → text color should be blue
//Use an inline onclick attribute on the button in index.html instead of addEventListener to call findDog().
//*/


