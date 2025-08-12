/**
 * Using HTML, Bootstrap, and JavaScript create a single page website that contains the following:
A Bootstrap styled table representing your choice of data.
A Bootstrap styled form that allows a user to add a new row to the table when clicking on submit.
 * 
 */

/**What do I need?
 * 
 * My Button...on click, add information to the table
 * 
 * How do I get infomration> - form the <input> fields ...and their .value()
 * Need: firstName, lastName, favoriteColor - store that in a variable
 * Find a way to get the # value
 * Way to get the values from the form...when we submit...then append() the info to the table
 * 
 * 
 * so ...we need to get values with: getElementById()
 * which means, we need ID's on our values
 */

// Get a reference to the submit button from the DOM
const formButton = document.getElementById('formSubmit')

// Counter variable to keep track of row numbers in the table
let number = 0

// Add an event listener so that when the button is clicked, a function runs
formButton.addEventListener('click', (event) => {
    // Prevent the default form submission (so page doesn't reload)
    event.preventDefault()

    // Get values from each input field in the form
    let firstName = document.getElementById('firstName').value
    let lastName = document.getElementById('lastName').value
    let favoriteColor = document.getElementById('favoriteColor').value

    // Create a new table row element <tr>
    let newTableRow = document.createElement('tr')

    // Create a <td> for the row number and set its content
    let numberNode = document.createElement('td')
    numberNode.innerHTML = number
    // Add the number cell to the new row
    newTableRow.append(numberNode)

    // Create a <td> for first name, set its text, and append to the row
    let firstNameNode = document.createElement('td')
    firstNameNode.innerHTML = firstName
    newTableRow.append(firstNameNode)

    // Create a <td> for last name, set its text, and append to the row
    let lastNameNode = document.createElement('td')
    lastNameNode.innerHTML = lastName
    newTableRow.append(lastNameNode)

    // Create a <td> for favorite color, set its text, and append to the row
    let favoriteColorNode = document.createElement('td')
    favoriteColorNode.innerHTML = favoriteColor
    newTableRow.append(favoriteColorNode)

    // Append the completed row to the table body in the DOM
    document.getElementById('tBody').appendChild(newTableRow)

    // Clear out the form inputs after adding the row
    document.getElementById('firstName').value = ''
    document.getElementById('lastName').value = ''
    document.getElementById('favoriteColor').value = ''

    // Increment the row number counter so the next entry is numbered correctly
    number++
})