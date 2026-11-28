const getString = window.location.search;
const formInfo = new URLSearchParams(getString);

document.querySelector('#results').innerHTML = `
    <p> First Name: ${formInfo.get('first')} </p>
    <p> Last Name: ${formInfo.get('last')}</p>
    <p> Email: ${formInfo.get('email')}</p>
    <p> Mobile Number: ${formInfo.get('phone-number')}</p>
    <p> Business Name: ${formInfo.get('org-name')}</p>
    <p> Current Date: ${formInfo.get('timestamp')}</p>
    
`;